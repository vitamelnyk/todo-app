import { useState } from 'react';
import { Notyf } from 'notyf';
import axios from 'axios';
import 'notyf/notyf.min.css';
import './InputTask.css';

const notyf = new Notyf();

export function InputTask() {
    const [inputText, setInputText] = useState('');

    async function addTask() {
        try {
            const response = await axios.post('http://localhost:3000/api/tasks', {
                title: inputText
            });
            if (response.status === 200 || response.status === 201) {
                notyf.success(response.data.message || 'Task created!');
                setInputText('');
            }
        } catch (error) {
            if (error.response) {
                notyf.error(error.response.data.error || 'Error creating task');
            } else {
                notyf.error('Network error');
            }
        }    
    }
    function addToTask() {
        addTask();
    }

    function inputTextTask(event) {
        setInputText(event.target.value);
    }

    function saveInputKey(event) {
        if (event.key === 'Enter') {
            addTask();
        }
    }

    return (
        <div className="input-task-container">
            <input className="input-task-text" type="text" placeholder="New Task"
                value={inputText} onChange={inputTextTask} onKeyDown={saveInputKey} />
            <button onClick={addToTask} className="add-to-task-button" >Add Task</button>
        </div>
    )
}