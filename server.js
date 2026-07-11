const express=require("express")
const app=express();
app.use(express.json())
const cors=require("cors")
const connectDB=require("./config/db")
app.use(cors({
    origin:"http://localhost:5173",
    methods:["GET","POST","DELETE","PUT"]
}))
const post1routes=require("./routes/posts1")
const post2routes=require("./routes/posts2")
app.use("/post1",post1routes)
app.use("/post2",post2routes)
connectDB();
app.listen(3003,()=>{
    console.log("Server is running at http://localhost:3003")
})