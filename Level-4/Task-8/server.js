const express = require('express');
const morgan = require('morgan');
const app = express();
app.use(morgan('dev'));

app.get('/', (req, res) => {
    res.send('<h2>Task 8 Caching Demo Running 🚀</h2><p>Test the heavy computation endpoint at <a href="/api/heavy">/api/heavy</a></p><p><strong>How to test:</strong> Click the link above. It will take 1 second to load. If you refresh the page again, it will load instantly, and the timestamp will remain identical, proving the Memory Cache is working!</p>');
});

const cache = {};
const cachingMiddleware = (req, res, next) => {
    if(cache[req.url]) return res.json(cache[req.url]);
    res.sendResponse = res.json;
    res.json = (body) => { cache[req.url] = body; res.sendResponse(body); };
    next();
};

app.get('/api/heavy', cachingMiddleware, (req, res) => {
    setTimeout(() => res.json({ data: 'done', time: Date.now() }), 1000);
});

app.listen(3000, () => console.log('Task 8 on 3000'));