const pdfParse = require("pdf-parse")
const generateInterviewQuestions = require("../services/ai.services")
const interviewReportModel = require("../model/interviewReport.model")

/**
 * @desc Controller to generate interview questions and report based on resume, self-description, and job description
 */

async function generateInterviewReportController(req, res) {

    const resumeContent = await ( new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const { selfDescription, jobDescription } = req.body
    
    const interViewReportByAi = await generateInterviewQuestions({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    })

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interViewReportByAi
    })

    res.status(201).json({
        message: "Interview report generated successfully",
        interviewReport
    })
}

/**
 * @desc Controller to get the interview report by interview ID
 */
async function getInterviewReportByIdController(req, res) {
    const { interviewId } = req.params
    
    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id })
    
    if (!interviewReport) {
        return res.status(201).json({
            message: "Interview report not found"
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully",
        interviewReport
    })
}

/**
 * @desc Controller to get all interview reports for the authenticated user
 */

async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully",
        interviewReports
    })
}

module.exports = { generateInterviewReportController, getInterviewReportByIdController, getAllInterviewReportsController }