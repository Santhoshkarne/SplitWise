const User=require("../models/user"); 
const jwt=require("jsonwebtoken");
const {upsertStreamUser,streamClient}=require("../lib/stream");

async function signup(req,res){
    const {email,password,fullName}=req.body;
    try{
        if(!email|| !password || !fullName){
            return res.status(400).json({message:"all field are required"})
        }
        if(password.length<6){
            return res.status(400).json({message:"password length shoud be more than 6"})
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }
       const existinguser=await User.findOne({email});
       if(existinguser){
            return res.status(400).json({message:"Email already exists"});
       }
       const idx=Math.floor(Math.random()*100)+1;
       const randomavatar=`https://avatar.iran.liara.run/public/${idx}.png`;

       const newUser= await User.create({
        email,
        fullName,
        password,
        profileImage:randomavatar,

       })
       await upsertStreamUser({
        id:newUser._id.toString(),
        name:newUser.fullName,
        image:newUser.profileImage,
       })
       const streamToken=streamClient.createToken(newUser._id.toString());
       console.log(`stream user created for ${newUser.fullName}`);
       const token=jwt.sign({userId:newUser._id},process.env.JWT_SECRET_KEY,
        {expiresIn:"7d"}
       )
       res.cookie("jwt",token,{
        maxAge:7*24*60*60*1000,
        httpOnly:true,
        sameSite:"strict",
        secure:process.env.NODE_ENV=="production",
       })
       res.status(201).json({success:true,user:newUser,streamToken});

    }catch(error){
       console.log("error in signup controller",error);
       res.status(500).json({message:"internal server error"});
    }
}

async function login(req,res){
    const {email,password}=req.body;
    try{
       if(!email || !password){
        res.status(400).json({message:"All fields are necessary"})
       }
       const user=await User.findOne({email});
       if(!user){
        res.status(401).json({message:"User Not Found"});
       }
       const isPasswordCorrect=await user.matchPassword(password);
       if(!isPasswordCorrect){
        res.status(401).json({message:"Invalid email or password"})
       }
       const token=jwt.sign({userId:user._id},process.env.JWT_SECRET_KEY,
        {expiresIn:"7d"}
       )
       res.cookie("jwt",token,{
        maxAge:7*24*60*60*1000,
        httpOnly:true,
        sameSite:"strict",
        secure:process.env.NODE_ENV=="production",
       })
       const streamToken=await streamClient.createToken(user._id.toString());
        res.status(201).json({success:true,user:user,streamToken});
    }catch(error){
       console.log("error in signup controller",error);
       res.status(500).json({message:"internal server error"});
    }
}

async function logout(req,res){
    res.clearCookie("jwt");
    res.status(200).json({success:true,message:"Logout Successful"});
}

async function onboard(req,res){
    
    try{
        const userid=req.user._id;
        const {fullName,mobileno,bio}=req.body;
        if(!fullName || !mobileno|| !bio){
            return res.status(400).json({message:"ALL FIELDS ARE REQUIRED"});
        }
        const updatedUser=await User.findByIdAndUpdate(userid,{
            ...req.body,
            isOnboarded:true,
        },{new:true})

        if(!updatedUser) return res.status(404).json({message:"user not found"});
        try{
        await upsertStreamUser({
            id:updatedUser._id.toString(),
            name:updatedUser.fullName,
            image:updatedUser.profileImage
        })
        console.log(`updated stream user ${updatedUser.fullName}`);
    }
    catch(streamError){
        console.log(streamError);
    }

        return res.status(200).json({message:"Onboarding completed successfuly"});
    }
    catch(error){
        console.log(error);
        return res.status(500).json({message:"internal server error"});
    }
}

module.exports={signup,login,logout,onboard};