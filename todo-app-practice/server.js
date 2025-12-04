import express  from "express";
import joi from "joi";
import cors from "cors";
import mongoose from "mongoose";
import { createTask, getAllTask, getTaskById, getTaskByStatus, updateTask, markAsCompleted, deleteTask } from './controllers/TaskController.js';

const dbURI = 'mongodb+srv://vm6618345_db_user:11223344aaqq@practice.h5lj6bi.mongodb.net/TaskDB';
mongoose.connect(dbURI).then(() => {
    console.log('Успішно підключено до MongoDB')
}).catch((err) => {
    console.log(`Помилка підключення: ${err}`);
});
//createTask({ title: 'First Task', description: 'This is the first task', status: 'completed' });
const tasksData = await getAllTask();
await getTaskById('6930494464728de97e0f6595');
await getTaskByStatus('completed');
//await updateTask('6930494464728de97e0f6595', { status: 'completed' });



const app = express();
const PORT = process.env.PORT || 3000;

const taskSchema = joi.object({
    title: joi.string().min(3).max(100).required()
});

app.use(cors());
app.use(express.json());

let tasks = [
    { id: 1, title: "Task One", completed: false},
    { id: 2, title: "Task Two", completed: true},
];

let nextId = 3;

app.get("/api/tasks", (req, res) => {
    res.json(tasksData);
});

app.get("/api/task/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(task => {
        return task.id === id;
    })
    res.json(task);
})

app.post("/api/tasks", (req, res) => {
    const { title } = req.body;
    const { error } = taskSchema.validate({ title });

    if (error) {
        return res.status(400).json({ 
            error: error.details[0].message 
        });
    }

    const newTask = { id: nextId++, title, completed: false };
    tasks.push(newTask);
    res.status(201).json('201 Created');
});

app.put("/api/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(task => {
        return task.id === id;
    })
    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }
    task.completed = !task.completed;
    res.status(200).json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
    const taskId = parseInt(req.params.id);
    const index = tasks.findIndex(task => {
        return task.id === taskId;
    })
    if (index === -1) {
        return res.status(404).json({ error: "Task not found" });
    }
    tasks.splice(index, 1);
    res.status(204);
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});