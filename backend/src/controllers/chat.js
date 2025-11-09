const {generateStreamToken}=require("../lib/stream");
async function getStreamToken(req,res){
    try {
        const token=generateStreamToken(req.user._id)
        res.status(200).json({token})
    } catch (error) {
        console.log("Error in getstreamToken Controller")
        res.status(500).json({message:"Internal server error"});
    }
}
module.exports={getStreamToken};