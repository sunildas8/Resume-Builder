require('dotenv').config();
const app = require('./src/app');
const connectToDB = require('./src/config/database');
const { resume, selfDescription, jobDescription } = require('./src/services/temp');
const generateInterviewQuestions = require('./src/services/ai.services');


connectToDB();
generateInterviewQuestions({ resume, selfDescription, jobDescription });
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
