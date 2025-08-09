import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import './App.css';
import { useState } from 'react';

function App() {

  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState("all");

  const addTask=(text)=>{
    const taskData = {
      id: Date.now(),
      description: text,
      completed: false
    };

    setTasks([taskData, ...tasks]);

  };

  const handleToggle = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const handleDelete = (id) =>{
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);

  }
  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

 return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Task Manager with Filter</h1>
      <TaskInput onAdd={addTask} />

      <div className="flex justify-center gap-2 my-4">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded ${
            filter === "all" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`px-4 py-2 rounded ${
            filter === "completed" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Completed
        </button>
        <button
          onClick={() => setFilter("pending")}
          className={`px-4 py-2 rounded ${
            filter === "pending" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Pending
        </button>
      </div>

      <TaskList tasks={filteredTasks} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}

export default App;
