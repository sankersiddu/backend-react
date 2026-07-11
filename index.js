const express = require("express")
const app=express()
app.post("/post1",(req,res)=>{
    res.json({message:"Post Api requested"})
})
app.get("/get1",(req,res)=>{
    res.json({message:"GET API REQUESTED"})
})
app.put("/put1",(req,res)=>{
    res.json({message:"PUT API REQUESTED"})
})
app.delete("/delete",(req,res)=>{
    res.json({message:"Delete Api Rquested"})
})
app.listen(3000,()=>{
    console.log("Server is running at http://localhost:3000")
})