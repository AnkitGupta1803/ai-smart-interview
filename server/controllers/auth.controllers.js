
import genToken from "../config/token.js";
import User from "../models/user.model.js";

export const googleAuth = async (req, res) => {

    try {

        const { name, email } = req.body;

        let user = await User.findOne({ email })

        // Existing user login
        if(user){

            let token = await genToken(user._id)

            res.cookie("token", token, {
                httpOnly: true,
                secure: true,
                sameSite: "none",
                maxAge: 7 * 24 * 60 * 60 * 1000
            })

            return res.status(200).json({
                message: "Login Successful",
                user,
                token
            })
        }

        // New user signup
        user = await User.create({ name, email })

        let token = await genToken(user._id)

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(201).json({
            message: "User Created Successfully",
            user,
            token
        })

    } catch (error) {

        console.log("Error in Google Auth", error);

        return res.status(500).json({
            message: "Internal Server Error"
        })

    }

}

export const logout = async (req, res) => {

    try {
        await res.clearCookie("token")
        return res.status(200).json({ message: "Logged Out Successfully" })

    } catch (error) {
        console.log("Error in Logout", error);
        return res.status(500).json({ message: "Internal Server Error" })

    }

}


