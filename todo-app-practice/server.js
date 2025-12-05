import express  from "express";
import joi from "joi";
import cors from "cors";
import mongoose from "mongoose";
import { 
    createTask, 
    getAllTask, 
    getTaskById, 
    getTaskByStatus, 
    updateTask, 
    markAsCompleted, 
    deleteTask, 
    getTaskSummary } from './controllers/TaskController.js';

const dbURI = 'mongodb+srv://vm6618345_db_user:11223344aaqq@practice.h5lj6bi.mongodb.net/TaskDB';
const app = express();
const PORT = process.env.PORT || 3000;

async function connectToDB(dbURI) {
    try {
        await mongoose.connect(dbURI);
        console.log('Успішно підключено до MongoDB');
    } catch (err) {
        console.log(`Помилка підключення: ${err}`);
    }
}
await connectToDB(dbURI);
await getTaskSummary();

const taskSchema = joi.object({
    title: joi.string().min(3).max(100).required()
});

app.use(cors());
app.use(express.json());

app.get("/api/tasks", async (req, res) => {
    const tasksData = await getAllTask();
    res.json(tasksData);
});

app.get("/api/task/:id", async (req, res) => {
    const id = req.params.id;
    const task = await getTaskById(id);
    res.json(task);
})

app.post("/api/tasks", async (req, res) => {
    const { title } = req.body;
    const { error } = taskSchema.validate({ title });

    if (error) {
        return res.status(400).json({ 
            error: error.details[0].message 
        });
    }

    await createTask({ title });
    res.status(201).json('201 Created');
});

app.put("/api/tasks/:id", async (req, res) => {
    const id = req.params.id;
    const task = await getTaskById(id);
    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }

    if (task.status === 'completed') {
         await updateTask(id, { status: 'pending' });
    } else {
        await markAsCompleted(id);
    }
    res.status(200).json(task);
});

app.delete("/api/tasks/:id", async (req, res) => {
    const taskId = req.params.id;
    const task = await getTaskById(taskId);
    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }
    await deleteTask(taskId);
    res.status(204);
})

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});