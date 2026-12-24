const express = require('express');
const authMiddleware = require('../middlewares/auth.middleware');
const interviewController = require('../controller/interview.controller');
const upload = require("../middlewares/file.middleware")

const interviewRouter = express.Router();

/** 
 * @route POST /api/interview/
 * @desc Generate interview questions and report based on resume, self-description, and job description
 * @access Private
*/

interviewRouter.post("/", authMiddleware.authUser, upload.single("resume"), interviewController.generateInterviewReportController);

/**
 * @route GET /api/interview/report/:interviewId
 * @desc Get the interview report by interview ID
 * @access Private
 */

interviewRouter.get("/report/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportByIdController);

/**
 * @route GET /api/interview/
 * @desc Get all interview reports for the authenticated user
 * @access Private
 */

interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReportsController);

module.exports = interviewRouter;