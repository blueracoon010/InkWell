import express from "express";

const app=express()

app.get("/api/logs",(req,res)=>{
    res.status(200).send("you got 6 notifications");
});

app.post("/api/logs",(req,res)=>{
    res.status(201).json({message:"logged successfully!"});
});

app.put("/api/logs/:id",(req,res)=>{
    res.status(200).json({message:"log updated successfully!"});
});

app.put("/api/logs/:id",(req,res)=>{
    res.status(200).json({message:"log deleted successfully!"});
});



app.listen(5001, ()=>{
    console.log("server started on port")
});