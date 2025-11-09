const jwt=require("jsonwebtoken");
const User=require("../models/user");
const dotenv=require("dotenv");
dotenv.config();

const protectRoute = async(req,res,next)=>{
    const token=req.cookies.jwt;
    try{
        if(!token){
            return res.status(401).json({message:"unauthorized no token itself"});
        }
        const decode =jwt.verify(token,process.env.JWT_SECRET_KEY);
        if(!decode){
            return res.status(401).json({message:"user not authenticated"});
        }
        const user=await User.findById(decode.userId);
        if(!user){
            return res.status(401).json({message:"User not authenticated"});
        }
        req.user=user;
        next();
    }catch(error){
                console.log(error);
        return res.status(500).json({message:"internal server error"});

    }
}
module.exports=protectRoute;