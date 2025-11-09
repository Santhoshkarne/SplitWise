const mongoose=require("mongoose");

const groupschema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    createdBy:{
        type:mongoose.Schema.ObjectId,
        ref:"User",
        required:true
    },
    members:[{
        type:mongoose.Schema.ObjectId,
        ref:"User"
    }],
    inviteCode:{
        type:String,
        unique:true,
        required:true,
    }
},{timestamps:true});

const Group=mongoose.model("Group",groupschema);

module.exports=Group;