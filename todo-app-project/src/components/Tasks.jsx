//import { useState } from "react";
import axios from "axios";
import './Task.css';

export function Tasks({ tasks }) {
    //const [taskStatus, setTaskStatus] = useState(false);
    const taskStatus = true

    async function completionTask(taskId) {
        await axios.put(`http://localhost:3000/api/tasks/${taskId}`)
    }

    async function deleteTask(taskId) {
        await axios.delete(`http://localhost:3000/api/tasks/${taskId}`);
    }

    function deleteButton(taskId) {
        deleteTask(taskId);
    }

    function completionTaskButton(taskId) {
        completionTask(taskId)
    }

    // function rebilityTaskStatus(taskId) {
    //     const task = taskStatus.find(task => taskId === task.taskId)

    //     setTaskStatus(task.taskStatus = !task.taskStatus);
    // }

    return (
        <div className="all-tasks-container">
            {tasks.map(task => {
                return (
                    <div key={task._id} className="task-container" >
                        <p className="text-task">{task.title}</p>
                        <div className="complate-task" style={{ opacity: task.status === 'completed' ? 1 : 0 }}></div>
                        {taskStatus && (
                            <div className="button-container-task">
                                <button onClick={() => deleteButton(task._id)} className="delete-button" >
                                    Delete
                                </button>
                                <button className="renaim-button" onClick={() => completionTaskButton(task._id)} >
                                    {task.status === 'completed' ? 'Not done' : 'Done'}
                                </button>
                            </div>
                        )}
                    </div>
                )
            })}
        </div>
    )
}