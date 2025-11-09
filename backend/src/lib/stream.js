const {StreamChat}=require("stream-chat");
const dotenv=require("dotenv");
dotenv.config();

const apiKey=process.env.STREAM_API_KEY;
const apiSecret=process.env.STREAM_API_SECRET;

const streamClient=StreamChat.getInstance(apiKey,apiSecret)

const upsertStreamUser=async (userdata)=>{
    try{
        await streamClient.upsertUsers([userdata]);
        return userdata;
    }
    catch(error){
        console.log("Error upserting stream user",error);
    }
}

const generateStreamToken=(userId)=>{
    try {
        const userIdStr=userId.toString();
        return streamClient.createToken(userIdStr);
    } catch (error) {
        console.error("Error generating stream token:",error);
    }
}
module.exports={upsertStreamUser,streamClient,generateStreamToken};