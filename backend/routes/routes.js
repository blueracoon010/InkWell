import express from "express"

const router= express.Router();

router.get("/", (req,res) =>{
    res.status(200).send("You successfully fetched the logs")

});

router.post("/",(req,res)=>{
    res.status(201).json({message:"Log created successfully"});
});

router.put("/:id",(req,res)=>{
    res.status(200).json({message:"Log updated successfully"});
});

router.delete("/:id",(req,res)=>{
    res.status(200).json({message:"Log deleted successfully"});
});

export default router;
