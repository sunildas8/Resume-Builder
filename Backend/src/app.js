const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

// require all the routers here
const authrouter = require('./routes/auth.routes');
const interviewRouter = require('./routes/interview.routes');

// using all the routers here
app.use('/api/auth', authrouter);
app.use('/api/interview', interviewRouter);

module.exports = app;