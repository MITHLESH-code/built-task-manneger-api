import express from 'express';
import taskmodel from '../models/task.js';

const route=express.Router();

route.get('/',(req,resp)=>{
    resp.send('Hello World');
});

route.get('/tasks',async(req,resp)=>{
    try {
        const tasks=await taskmodel.find();
        resp.json(tasks);
    } catch (error) {
        resp.status(500).json({message: error.message});
    }
});

export default route;