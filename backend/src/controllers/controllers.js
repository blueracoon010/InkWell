import Log from "../models/Log.js"

export async function getAllLogs(req,res) {
    try{
        const logs = await Log.find()
        res.status(200).json(logs)
    } catch(error){
      console.error("Error in GetAllLogs",error)
      res.status(500).json({message:"Internal server error"})
    }
}

export async function createLog(req,res){
    try {
        const {title,content}=req.body;
        const newLog = new Log({title,content});
        await newLog.save();
        res.status(201).json({message:"Log created successfully"})
    } catch (error) {
      console.error("Error in createLog",error)
      res.status(500).json({message:error.message})      
    }
}

export function updateLog(req,res){
    res.status(200).json({message:"Log updated successfully"});
}

export function deleteLog(req,res){
    res.status(200).json({message:"Log deleted successfully"});
}
