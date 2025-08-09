function TaskList({tasks, onToggle, onDelete})
{
    return(
        <div className="space-y-2 px-4">
            {tasks.map((item)=>(
                <li key={item.id}
                className="flex items-center gap-2 bg-gray-200 p-3 rounded shadow">
                <input type="checkbox" checked={item.completed} onChange={()=>onToggle(item.id)} className="h-5 w-5"/>
                <span className={item.completed?"line-through text-gray-500":""}>{item.description}</span>
          
                    <button type="submit" className="bg-blue-300 h-10 w-20 rounded text-white" onClick={()=>onDelete(item.id)}>Delete</button>
                
                
                </li>
            ))}
            
        </div>
    )

}
export default TaskList;