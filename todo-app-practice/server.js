import express  from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let tasks = [
    { id: 1, title: "Task One", completed: false},
    { id: 2, title: "Task Two", completed: true},
];

let nextId = 3;

app.get("/api/tasks", (req, res) => {
    res.json(tasks);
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
    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }
    const newTask = { id: nextId++, title, completed: false };
    tasks.push(newTask);
    res.status(201).json(newTask);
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