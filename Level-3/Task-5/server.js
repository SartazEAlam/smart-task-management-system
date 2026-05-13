const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

let tasks = [{ id: 1, title: 'Learn API' }];

app.get('/api/tasks', (req, res) => res.json(tasks));
app.post('/api/tasks', (req, res) => {
    const task = { id: Date.now(), title: req.body.title };
    tasks.push(task);
    res.json(task);
});

app.listen(3000, () => console.log('Task 5 on 3000'));