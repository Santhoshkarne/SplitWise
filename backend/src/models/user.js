const mongoose=require("mongoose");
const bcrypt=require("bcryptjs");

const userSchema=new mongoose.Schema({
    fullName:{
        type:String,
        required:true,
    },
    mobileno:{
        type:String,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
        minlength:6, 
    },
    bio:{
        type:String,
        default:"",
    },
    profileImage:{
        type:String,
        default:"",
    },
    isOnboarded:{
        type:Boolean,
        default:false
    },
    groups:[{
        type:mongoose.Schema.ObjectId,
        ref:"User",
    }]

},{timestamps:true})

userSchema.pre("save",async function(next){
    if(!this.isModified("password")) return next();
  try{
    const salt=await bcrypt.genSalt(10);
    this.password=await bcrypt.hash(this.password,salt);
  }catch(error){
    next(error);
  } 
})

userSchema.methods.matchPassword=async function(enteredPassword){
    return await bcrypt.compare(enteredPassword,this.password);
}


const User=mongoose.model("User",userSchema);



module.exports=User;