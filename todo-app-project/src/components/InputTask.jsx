import { useState } from 'react';
import axios from 'axios';
import './InputTask.css';

export function InputTask() {
    const [inputText, setInputText] = useState('');

    async function addTask() {
        await axios.post('http://localhost:3000/api/tasks', { 
            title: inputText 
        });
    }

    function addToTask() {
        addTask();
        setInputText('');
    }

    function inputTextTask(event) {
        setInputText(event.target.value);
    }

    return (
        <div className="input-task-container">
            <input className="input-task-text" type="text" placeholder="New Task" 
                value={inputText} onChange={(event) => inputTextTask(event)} />
            <button onClick={addToTask} className="add-to-task-button" >Add Task</button>
        </div>
    )
}