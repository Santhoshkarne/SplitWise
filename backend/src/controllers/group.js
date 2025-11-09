const Group=require("../models/group");
const User=require("../models/user");
const {streamClient}=require("../lib/stream");

async function createGroup(req,res){
    const generatecode=()=>{
    return Math.random().toString(36).substring(2,6).toUpperCase();
    }
    try{
     const {name,description}=req.body;
     const userId=req.user._id
     const code=generatecode();
     const currentUser=await User.findById(userId);
     const group=await Group.create({
        ...req.body,
        createdBy:userId,
        members:[userId],
        inviteCode:code
     });
         currentUser.groups.push(group._id);
         await currentUser.save();
         const channel = streamClient.channel("messaging", group._id.toString(), {
         name,
         members: [userId.toString()],
         created_by_id: userId.toString(),
});
await channel.create();
     return res.status(201).json({message:"The group is created"});
    }
    catch(error){
        console.log(error);
        return res.status(500).json({messgae:"Internal server error"});

    }

}

async function joinGroup(req,res){
    const {inviteCode}=req.body
    const userid=req.user._id;
    const currentUser=await User.findById(userid);
    const group=await Group.findOne({inviteCode});
    if(!group){
        return res.status(400).json({message:"Group Not Found"});
    }
    if(!group.members.includes(userid)){
    group.members.push(userid); }
    currentUser.groups.push(group._id);
    await group.save();
    const channel = streamClient.channel("messaging", group._id.toString());
    await channel.addMembers([userid.toString()]);
    return res.status(200).json({message:"member added to group"})
}
module.exports={createGroup,joinGroup};