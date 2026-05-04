import mongoose from 'mongoose';    
const taskschema=new mongoose.Schema({
    id:{
        type:Number,
        required:true,
        unique:true
    },  
    
    title:{
        type:String,
        required:true
    },
    completed:{
        type:Boolean,
        default:false
    },
});

export default mongoose.model('Task',taskschema);