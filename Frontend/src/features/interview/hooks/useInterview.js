import { getInterviewReportById, getAllInterviewReports, generateInterviewReport } from "../services/interview.api.js"
import { useCallback, useContext } from "react"
import { InterviewContext } from "../interview.contex.jsx"

export const useInterview = () => {
    const context = useContext(InterviewContext)

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context

    const generateReport = async ({ resumeFile, selfDescription, jobDescription }) => {
        setLoading(true)
        let response = null
        try {
            response = await generateInterviewReport({ resumeFile, selfDescription, jobDescription })
            setReport(response.interviewReport)
        } catch (error) {
            return { error: error.response?.data?.message || "An error occurred while generating the interview report." }
        } finally {
            setLoading(false)
        }

        return response.interviewReport
    }

    const getReportById = async (interviewId) => {
        setLoading(true)
        let response = null
        try {
            response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
        } catch (error) {
            return { error: error.response?.data?.message || "An error occurred while fetching the interview report." }
        } finally {
            setLoading(false)
        }

        return response.interviewReport
    }

    const getReports = useCallback(async () => {
        let response = null
        try {
            response = await getAllInterviewReports()
            setReports(Array.isArray(response.interviewReports) ? response.interviewReports : [])
        } catch (error) {
            return { error: error.response?.data?.message || "An error occurred while fetching the interview reports." }
        }
        
        return response.interviewReports
    }, [setReports])

    return { loading, report, reports, generateReport, getReportById, getReports }
}
