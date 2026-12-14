const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();

app.use(express.json());
app.use(cookieParser());

// require all the routers here
const authrouter = require('./routes/auth.routes');

// using all the routers here
app.use('/api/auth', authrouter);

module.exports = app;