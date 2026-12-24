const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");


const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY,
})

const interviewReportSchema = z.object({
    matchScore: z.number().min(0).max(100).describe("The match score between the candidate's resume and the job description, indicating how well the candidate's skills and experience align with the job requirements."),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview."),
        intention: z.string().describe("The intention of interviewer behind asking this question."),
        answer: z.string().describe("How to answer this question, What points to cover in the answer, What mistakes to avoid while answering this question."),
    })).describe("Technical answer should be provided in a way that is easy to understand for someone who may not be familiar with the topic. It should include examples, analogies, and step-by-step explanations to help the candidate grasp the concept. The answer should also highlight common pitfalls and mistakes to avoid, as well as best practices and tips for success."),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The behavioral question can be asked in the interview."),
        intention: z.string().describe("The intention of interviewer behind asking this question."),
        answer: z.string().describe("How to answer this question, What points to cover in the answer, What mistakes to avoid while answering this question."),
    })).describe("Behavioral answer should be provided in a way that is easy to understand for someone who may not be familiar with the topic. It should include examples, analogies, and step-by-step explanations to help the candidate grasp the concept. The answer should also highlight common pitfalls and mistakes to avoid, as well as best practices and tips for success."),
     skillGaps: z.array(z.object({
        skill: z.string().describe("The skill that the candidate needs to improve upon."),
        severity: z.enum(["low", "medium", "high"]).describe("The severity of the skill gap, indicating how critical it is for the candidate to improve this skill."),
    })).describe("A list of skill gaps identified from the behavioral questions, along with their severity levels. This information can be used to create a targeted preparation plan for the candidate."),
    preparationPlan: z.array(z.object({
        day: z.number().describe("The day number in the preparation plan."),
        focus: z.string().describe("The main focus or topic for that day."),
        tasks: z.array(z.string().min(1)).min(1).describe("At least one non-empty task or activity that the candidate should complete on that day to prepare for the interview."),
    })).describe("A detailed preparation plan for the candidate, including the days, focus areas, and tasks for each day."),
    title: z.string().describe("The title of the interview report, which can be used to identify or categorize the report."),   
});

const interviewReportJsonSchema = z.toJSONSchema(interviewReportSchema);
delete interviewReportJsonSchema.$schema;

async function generateInterviewQuestions({resume, selfDescription, jobDescription}) {
    const prompt = `
        You are an expert career coach and interviewer. You have been asked to generate a comprehensive interview report for a candidate based on their resume, self-description, and a job description. The report should include the following sections:
        Resume: ${resume}
        Self-Description: ${selfDescription}
        Job Description: ${jobDescription}
        1. Match Score: A score between 0 and 100 indicating how well the candidate's resume matches the job description.
        2. Technical Questions: A list of technical questions that can be asked in the interview, along with the interviewer's intention and a detailed answer.
        3. Behavioral Questions: A list of behavioral questions that can be asked in the interview, along with the interviewer's intention and a detailed answer.
        4. Skill Gaps: A list of skill gaps identified from the behavioral questions, along with their severity levels.
        5. Preparation Plan: A detailed plan for preparing for the interview, including the days, focus areas, and tasks for each day. Every day must include at least one specific, actionable task; never return an empty tasks array.
    `;

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseJsonSchema: interviewReportJsonSchema,
        },
    });
    const interviewReport = interviewReportSchema.parse(JSON.parse(response.text));
    console.log(JSON.stringify(interviewReport, null, 2));
    return interviewReport;
}

module.exports = generateInterviewQuestions 
