const express=require("express")
const app =express();
app.use(express.json())
app.get("/alldata/",(req,res)=>{
})
app.get("/sdata/:id",(req,res)=>{
    
})
app.listen(3002,()=>{
    console.log("Server is running at http://localhost:3002")
})