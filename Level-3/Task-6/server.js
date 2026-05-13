require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('DB Connected'));

app.post('/api/auth/register', (req, res) => res.json({msg: 'Registered'})); // Mocked for brevity here, fully implemented in final
app.listen(process.env.PORT || 3000, () => console.log('Task 6 running'));