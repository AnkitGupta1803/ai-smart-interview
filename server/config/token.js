import jwt  from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const genToken=async(userId)=>{
    try {
            
    const token= jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:"1d"})
    return token;
        
    } catch (error) {
        console.log("Error in Generating Token",error);
        throw new Error("Token Generation Failed")
        
    }

}

export default genToken;

