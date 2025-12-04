import { Schema, model } from 'mongoose';

const taskSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    }, 
    description: {
        type: String,
    },
    status: {
        type: String,
        enum: ['pending', 'completed'],
        default: 'pending'
    },
    priority: {
        type: Number,
        min: 1,
        max: 5
    },
    dueDate: {
        type: Date,
        default: Date.now
    }
})

const Task = model('Task', taskSchema);
export default Task;