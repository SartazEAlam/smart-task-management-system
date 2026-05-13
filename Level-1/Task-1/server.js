const express = require('express');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index', { message: null });
});

app.post('/submit', (req, res) => {
    const { taskName, priority } = req.body;
    res.render('index', { message: `Task "${taskName}" added!` });
});

app.listen(port, () => console.log('Task 1 running on 3000'));