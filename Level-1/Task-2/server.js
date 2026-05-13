const express = require('express');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const tasks = [];

app.get('/', (req, res) => res.render('index', { tasks, error: null }));

app.post('/submit', (req, res) => {
    const { taskName, deadline } = req.body;
    if (!taskName || taskName.length < 3) return res.render('index', { tasks, error: 'Name must be 3+ chars' });
    tasks.push({ taskName, deadline });
    res.redirect('/');
});

app.listen(port, () => console.log('Task 2 running on 3000'));