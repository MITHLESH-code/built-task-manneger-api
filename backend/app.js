import express from 'express';
import taskRoute from './routes/task.js';
const app=express();
const PORT=process.env.PORT || 5000;

app.use('/tasks', taskRoute);

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});