import Task from '../models/Task.js';

export function createTask(data) {
    const task = new Task(data);
    task.save();
}

export async function getAllTask() {
    const response = await Task.find().sort({ dueDate: -1 });
    return response;
    //console.log(`Знайдено: ${response}`);
}

export async function getTaskById(id) {
    const response = await Task.findById(id);
    console.log(`Знайдено за id: ${response}`);
}

export async function getTaskByStatus(status) {
    const response = await Task.find({ status: status });
    console.log(`Знайдено за статусом: ${response}`);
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