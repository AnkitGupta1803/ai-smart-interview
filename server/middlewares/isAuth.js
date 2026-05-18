
import jwt from "jsonwebtoken"
const isAuth=async(req,res,next)=>{

    try {

        let {token}=req.cookies
        
        if(!token){
            return res.status(401).json({message:"Unauthorized"})
        }

        const verified=jwt.verify(token,process.env.JWT_SECRET)

        if(!verified){
            return res.status(401).json({message:"Unauthorized"})
        }

        req.userId=verified.userId
        next()
        
    } catch (error) {
        return res.status(401).json({message:"Unauthorized"})
    }

}

export default isAuth