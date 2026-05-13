const express = require('express');
const axios = require('axios');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const app = express();
app.use(helmet());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

app.get('/', (req, res) => {
    res.send('<h2>Task 7 API Server Running 🚀</h2><p>Access the weather endpoint at <a href="/api/weather">/api/weather</a></p>');
});

app.get('/api/weather', async (req, res) => {
    try {
        const response = await axios.get('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true');
        res.json(response.data);
    } catch (error) { res.status(500).json({ error: 'API Error' }); }
});

app.listen(3000, () => console.log('Task 7 on 3000'));