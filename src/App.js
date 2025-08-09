import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import './App.css';
import { useState } from 'react';

function App() {

  const [tasks, setTasks] = useState([])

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

  return (
    <div>
      <TaskInput onAdd={addTask}/>
      <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}

export default App;
