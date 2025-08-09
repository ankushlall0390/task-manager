import { useState } from "react";
function TaskInput({onAdd}){

    const [task, setTask] = useState('');

    const handleAdd = () =>{
        if(task.trim()!=='')
        {
            onAdd(task);
            setTask('');
        }


    }

    return(
        <div className="flex h-48">
            <input type="text" value={task} onChange={(e)=>setTask(e.target.value)} className="justify-center border p-2 rounded-lg outline-none h-12 w-3/4 mt-4 ml-8" placeholder="Add a Task"/>
            <button type="submit" onClick={handleAdd} className="text-white border bg-purple-500 h-10 w-20 rounded-lg mt-5 ml-4">Add</button>

        </div>
    )





}
export default TaskInput;