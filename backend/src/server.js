const express=require("express");
const app=express();
const dotenv=require("dotenv");
const authRoutes=require("./routes/auth");
const groupRoutes=require("./routes/group");
const token=require("./routes/token");
const connectDB=require("./lib/db");
const cookieParser=require("cookie-parser");
const splitRoutes=require("./routes/split");
const chatRoutes=require("./routes/chat");

dotenv.config();
const PORT=process.env.PORT;

app.get("/",(req,res)=>{
    res.send("HELLO WORLD");
})
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth",authRoutes);
app.use("/api/groups",groupRoutes);
app.use("/api/stream",token);
app.use("/api/splits",splitRoutes);
app.use("/api/chats",chatRoutes);


app.listen(PORT,()=>{
    console.log(`THE SERVER IS RUNNING ON ${PORT}`);
    connectDB();
})