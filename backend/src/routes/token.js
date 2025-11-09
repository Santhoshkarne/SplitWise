const express=require("express");
const protectRoute=require("../middleware/auth");
const User=require("../models/user");
const {streamClient}=require("../lib/stream");
const { StreamChat } = require("stream-chat");

const router=express.Router();

router.use(protectRoute);

router.get("/token",async(req,res)=>{
    const  user=User.findById(req.user._id);
    const streamToken=await streamClient.createToken(req.user._id);
    res.json({streamToken});
})

module.exports=router