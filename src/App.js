import TaskInput from './components/TaskInput';
import './App.css';
import { useState } from 'react';

function App() {

  const [tasks, setTasks] = useState('')

  const addTask=(text)=>{
    const taskData = {
      id: Date.now(),
      description: text,
      completed: false
    };

    setTasks([taskData, ...tasks]);

  };


  return (
    <div>
      <TaskInput onAdd={addTask}/>
    </div>
  );
}

export default App;
