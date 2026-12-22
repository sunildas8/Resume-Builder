const pdfParse = require("pdf-parse")
const generateInterviewQuestions = require("../services/ai.services")
const interviewReportModel = require("../model/interviewReport.model")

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

module.exports = { generateInterviewReportController }