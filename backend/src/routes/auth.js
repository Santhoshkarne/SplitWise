const express=require("express");
const {login,logout,signup,onboard}=require("../controllers/auth"); 
const protectRoute=require("../middleware/auth");

const router=express.Router();

router.post("/signup",signup)

router.post("/login",login)

router.get("/logout",logout)

router.post("/onboarding",protectRoute,onboard);

module.exports=router;
