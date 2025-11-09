const express=require("express");
const {createGroup,joinGroup}=require("../controllers/group");
const protectRoute=require("../middleware/auth")

const router=express.Router();
router.use(protectRoute);

router.post("/creategroup",createGroup);
router.post("/joingroup",joinGroup);

module.exports=router;