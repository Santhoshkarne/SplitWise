const express=require("express");
const protectRoute=require("../middleware/auth");
const {paid,expense}=require("../controllers/split");

const router=express.Router();
router.use(protectRoute);

router.post("/expense",expense);
router.post("/pay",paid);

module.exports=router;