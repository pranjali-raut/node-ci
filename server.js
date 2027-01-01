const express = require("express")
const app=express()

app.get("/",(req,res)=>{
    res.send("CICD successfully")
})

app.get("/",(req,res)=>{
    res.send("Restaurant api")
})

app.listen(3000,'0.0.0.0',()=>{
    console.log("server started")
})