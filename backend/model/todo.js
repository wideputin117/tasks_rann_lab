import mongoose from "mongoose"

const todoSchema = new mongoose.Schema({
    task_name:{type:String, required:true},
    status:{
        type:String,
        enum:["Pending","Cancelled","Completed"],
        default:"Pending" 
    },
    user_name:{type:String}
},{
    timestamps:true
})

const Todo = mongoose.model("Todo",todoSchema)
export default Todo