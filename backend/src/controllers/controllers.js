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

export function createLog(req,res){
    res.status(201).json({message:"Log created successfully"});
}

export function updateLog(req,res){
    res.status(200).json({message:"Log updated successfully"});
}

export function deleteLog(req,res){
    res.status(200).json({message:"Log deleted successfully"});
}
