import mongoose from"mongoose";

const logSchema =new mongoose.Schema({
    title:{
        type:String,
        require:true
    },
    content:{
        type:String,
        require:true,
    },   
},
{timestamps:true }
);

const Log = mongoose.model("Log",logSchema);

export default Log;
