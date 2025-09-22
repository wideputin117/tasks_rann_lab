import Todo from "../model/todo"

export const add_todo=async(req,res,next)=>{
    try {
        const {task_name, user_name}= req.body
        if(!task_name,!user_name){
            return res.status(400).json({message:"Invalid data input",success:false})
        }
        let payload ={}
        payload.task_name= task_name
        payload.user_name=user_name
        const added_data = await Todo.create(payload)
        if(!added_data){
            return res.status(500).json({message:"Failed to store in the database",success:false})
        }
        return res.status(201).json({message:"Successfully added to the database",success:true,data:added_data})
    } catch (error) {

        return error
    }
}

export const get_all_todos = async(req,res,next)=>{
    try {
        const { selected_date } = req.query
        let filter ={}
        if(selected_date){
            filter.created_At = selected_date
        }

        const data = await Todo.find(filter)
        if(!data || data.length <=0){
            return res.status(404).json({message:"No Data is found",success:false})
        }
        return res.status(200).json({message:"Data is found successfully",data, success:true})
    } catch (error) {
        console.error("The error is", error)
        return error
    }
}