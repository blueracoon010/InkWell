import Log from "../models/Log.js"

export async function getAllLogs(req,res) {
    try{
        const logs = await Log.find().sort({createAt:-1});
        res.status(200).json(logs)
    } catch(error){
      console.error("Error in GetAllLogs",error)
      res.status(500).json({message:"Internal server error"})
    }
}

export async function getLogById(req,res) {
    try{
        const log = await Log.findById(req.params.id);
        if(!log) return res.statsu(404).json({message:"Log not found!"});
        res.json(log);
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

export async function updateLog(req,res){
    try {
        const { title,content}=req.body;
        const updatedLog = await Log.findByIdAndUpdate(
            req.params.id,
            { title,content },
            {
             new:true,
            }
        );
        if(!updatedLog )return res.status(404).json({message:"Log not found"})
        res.status(200).json({message:"Log updated successfully "});
    } catch (error) {
        console.error("Error in createLog",error)
       res.status(500).json({message:error.message})
    }
}

export async function deleteLog(req,res){
    try {
        const deletedLog= await Log.findByIdAndDelete(req.params.id)
        if(!deletedLog) return res.status(404).json({messgae:"Log not found"});
        res.json({message:"Log deleted successfully!"})
    } catch (error) {
       console.error("Error in deleteLog",error)
       res.status(500).json({message:error.message})
        
    }
}
