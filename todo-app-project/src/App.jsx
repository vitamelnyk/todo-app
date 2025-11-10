import { useState, useEffect } from 'react';
import axios from 'axios';
import { Tasks } from './components/Tasks';
import { InputTask } from './components/InputTask';
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  useEffect(() => {
    async function fetchTasks() {
      const response = await axios.get('http://localhost:3000/api/tasks')
      setTasks(response.data)
    }
    fetchTasks()
  }, [tasks])

  return (
    <div className="app-container">
      <Tasks tasks={tasks} />
      <InputTask />
    </div>
  )
}

export default App
