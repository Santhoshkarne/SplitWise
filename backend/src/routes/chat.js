const express=require("express");
const {getStreamToken}=require("../controllers/chat");
const {protectRoute}=require("../middleware/auth");
const router=express.Router();
router.get("/token",protectRoute,getStreamToken);


module.export=router
