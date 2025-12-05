import Task from '../models/Task.js';

export function createTask(data) {
    const task = new Task(data);
    task.save();
    console.log(`Створено: ${task}`);
}

export async function getAllTask() {
    const response = await Task.find().sort({ dueDate: -1 });
    console.log(`Отримано всі завдання: ${response}`);
    return response;
}

export async function getTaskById(id) {
    const response = await Task.findById(id);
    return response;
}

export async function getTaskByStatus(status) {
    const response = await Task.find({ status: status });
    return response;
}

export async function updateTask(id, updateDate) {
    const response = await Task.findByIdAndUpdate(id, updateDate, { new: true });
    console.log(`Оновлено: ${response}`);
}

export async function markAsCompleted(id) {
    const response = await Task.findByIdAndUpdate(id, { status: 'completed' }, { new: true });
    console.log(`Позначено як виконане: ${response}`);
}

export async function deleteTask(id) {
    const response = await Task.findByIdAndDelete(id);
    console.log(`Видалено: ${response}`);
}

export async function getTaskSummary() {
    try {
        const response = await Task.aggregate([
            { $group: {
                _id: "$status",
                total: { $sum: 1 }
            }}
        ]);
        console.log(response);
    } catch (err) {
        console.log(`Помилка отримання зведення: ${err}`);
    }
}