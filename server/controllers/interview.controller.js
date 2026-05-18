import fs from "fs";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

import { askAi } from "../services/openRouter.service.js";
import User from "../models/user.model.js"
import Interview from "../models/interview.model.js";
import { get } from "http";



export const analyzeResume = async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        const filePath = req.file.path;

        // Read PDF
        const fileBuffer = await fs.promises.readFile(filePath);

        const uint8Array = new Uint8Array(fileBuffer);

        // Load PDF
        const pdf = await pdfjsLib.getDocument({
            data: uint8Array
        }).promise;

        // Extract text
        let resumeText = "";

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {

            const page = await pdf.getPage(pageNum);

            const content = await page.getTextContent();

            const pageText = content.items
                .map(item => item.str || "")
                .join(" ");

            resumeText += pageText + "\n";
        }

        resumeText = resumeText.replace(/\s+/g, " ").trim();

        // AI Prompt
        const messages = [
            {
                role: "system",
                content: `
You are an expert AI Technical Interviewer.

Analyze the candidate resume carefully.

Extract technical skills, experience, projects, and suitable job role.

Generate technical interview questions based on candidate skills.

Return ONLY valid JSON.

Do not use markdown.
Do not use \`\`\`.
Do not write explanations.

Response format:

{
  "role": "string",
  "experience": "string",
  "skills": ["skill1", "skill2"],
  "projects": ["project1", "project2"],
  "technicalQuestions": [
    {
      "question": "string",
      "answer": "string"
    }
  ]
}
`
            },
            {
                role: "user",
                content: resumeText
            }
        ];

        // Ask AI
        const aiResponse = await askAi(messages);

        // Clean AI response
        const cleanResponse = aiResponse
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        // Convert string to JSON
        const parsedResponse = JSON.parse(cleanResponse);

        // Delete uploaded file
        fs.unlinkSync(filePath);

        // Send response
        return res.status(200).json({
            success: true,
            role: parsedResponse.role,
            experience: parsedResponse.experience,
            skills: parsedResponse.skills,
            projects: parsedResponse.projects,
            technicalQuestions: parsedResponse.technicalQuestions,
            resumeText
        });

    } catch (error) {

        console.error("Error in analyzeResume:", error);

        // Delete file if exists
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};


export const generateQuestion = async (req, res) => {

    try {

        let { role, experience, mode, resumeText, projects, skills } = req.body
        role = role?.trim();
        experience = experience?.trim();
        mode = mode?.trim();
        if (!role || !experience || !mode) {
            return res.status(400).json({ message: "Missing required fields" })
        }
        const user = await User.findById(req.userId)
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }
        if (user.credits < 50) {
            return res.status(400).json({ message: "Not enough credits Miminum 50 required" })
        }
        const projectText = Array.isArray(projects) && projects.length ? projects.join(", ") : "None";
        const skillText = Array.isArray(skills) && skills.length ? skills.join(", ") : "None";

        const safeResume = resumeText?.trim() || "None";

        const userPropmt = `
        Role: ${role}
        Experience: ${experience}
        InterviewMode: ${mode}
       Projects: ${projectText}
        Skills: ${skillText}
         Resume: ${safeResume}

        `;
        if (!userPropmt) {
            return res.status(400).json({ message: "Missing required fields Prompt is Empty" })
        }

        const messages = [

            {
                role: "system",
                content: `
You are a real human interviewer conducting a professional interview.

Speak in simple, natural English as if you are directly talking to the candidate.

Generate exactly 5 interview questions.

Strict Rules:
- Each question must contain between 15 and 25 words.
- Each question must be a single complete sentence.
- Do NOT number them.
- Do NOT add explanations.
- Do NOT add extra text before or after.
- One question per line only.
- Keep language simple and conversational.
- Questions must feel practical and realistic.

Difficulty progression:
Question 1 → easy  
Question 2 → easy  
Question 3 → medium  
Question 4 → medium  
Question 5 → hard  

Make questions based on the candidate’s role, experience,interviewMode, projects, skills, and resume details.
`
            }
            ,
            {
                role: "user",
                content: userPropmt
            }
        ];

        // Ask AI
        const aiResponse = await askAi(messages);

        if (!aiResponse || !aiResponse.trim()) {
            return res.status(400).json({ message: "No response from AI" })
        }

        // Clean AI response

        const questionsArray = aiResponse
            .split("\n")
            .map((question) => question.trim())
            .filter((question) => question.length > 0)
            .slice(0, 5);

        if (questionsArray.length === 0) {
            console.log("No questions generated")
            return res.status(400).json({ message: "No questions generated" })
        }
        // Send response

        user.credits -= 50
        await user.save()

        const interview = await Interview.create({
            userId: user._id,
            role,
            experience,
            mode,

            resumeText,
            question: questionsArray.map((q, index) => ({
                question: q,

                difficulty: ["easy", "easy", "medium", "medium", "hard"][index],
                timeLimit: [60, 60, 90, 90, 120][index],

            })),

        })
        res.json({
            interviewId: interview._id,
            creditsLeft: user.credits,
            userName: user.name,
            questions: interview.question

        })










    } catch (error) {

        console.error("Error in generateQuestion:", error);
        return res.status(500).json({ message: "Internal Server Error" })

    }



}


export const submitAnswer = async (req, res) => {
    try {

        const { interviewId, questionIndex, answer, timeTaken } = req.body
        const interview = await Interview.findById(interviewId)
        const question = interview.question[questionIndex]

        if (!answer) {
            question.score = 0;
            question.feedback = "You did not Submit the answer";
            question.answer = "";

            await interview.save()

            return res.json({
                feedback: question.feedback,

            })
        }
        //iif time exceed
        if (timeTaken > question.timeLimit) {
            question.score = 0;
            question.feedback = "Time Exceeded Answer Not Submitted";
            question.answer = "";

            await interview.save()

            return res.json({
                feedback: question.feedback,

            })
        }


        const messages = [
            {
                role: "system",
                content: `
You are a professional human interviewer evaluating a candidate's answer in a real interview.

Evaluate naturally and fairly, like a real person would.

Score the answer in these areas (0 to 10):

1. Confidence – Does the answer sound clear, confident, and well-presented?
2. Communication – Is the language simple, clear, and easy to understand?
3. Correctness – Is the answer accurate, relevant, and complete?

Rules:
- Be realistic and unbiased.
- Do not give random high scores.
- If the answer is weak, score low.
- If the answer is strong and detailed, score high.
- Consider clarity, structure, and relevance.

Calculate:
finalScore = average of confidence, communication, and correctness (rounded to nearest whole number).

Feedback Rules:
- Write natural human feedback.
- 10 to 15 words only.
- Sound like real interview feedback.
- Can suggest improvement if needed.
- Do NOT repeat the question.
- Do NOT explain scoring.
- Keep tone professional and honest.

Return ONLY valid JSON in this format:

{
  "confidence": number,
  "communication": number,
  "correctness": number,
  "finalScore": number,
  "feedback": "short human feedback"
}
`
            }
            ,
            {
                role: "user",
                content: `
Question: ${question.question}
Answer: ${answer}
`
            }
        ];

        const aiResponse = await askAi(messages);
        const parsedResponse = JSON.parse(aiResponse);
        question.answer = answer;
        question.score = parsedResponse.finalScore;
        question.feedback = parsedResponse.feedback;
        question.confidence = parsedResponse.confidence;
        question.communication = parsedResponse.communication;
        question.correctness = parsedResponse.correctness;

        await interview.save()
        return res.status(200).json({
            feedback: parsedResponse.feedback,
            // score: question.score,
            // confidence: question.confidence,
            // communication: question.communication,
            // correctness: question.correctness,
        })




    } catch (error) {

        console.error("Error in submitAnswer:", error);
        return res.status(500).json({ message: "Internal Server Error" })

    }

}

export const finishInterview = async (req, res) => {
    try {
        const { interviewId } = req.body;
        const interview = await Interview.findById(interviewId);
        if (!interview) {
            return res.status(400).json({ message: "Interview not found" });
        }
        const totolQuestions = interview.question.length;
        let totolScore = 0;
        let totolConfidence = 0;
        let totolCommunication = 0;
        let totolCorrectness = 0;

        interview.question.forEach((question) => {
            totolScore += question.score || 0;
            totolConfidence += question.confidence || 0;
            totolCommunication += question.communication || 0;
            totolCorrectness += question.correctness || 0;
        })

        const finalScore = totolQuestions ? totolScore / totolQuestions : 0;

        const avgConfidence = totolQuestions ? totolConfidence / totolQuestions : 0;

        const avgCommunication = totolQuestions ? totolCommunication / totolQuestions : 0;

        const avgCorrectness = totolQuestions ? totolCorrectness / totolQuestions : 0;


        interview.finalScore = finalScore;
        interview.status = "Completed";
        await interview.save();

        return res.status(200).json({
            finalScore: Number(finalScore.toFixed(1)),
            avgConfidence: Number(avgConfidence.toFixed(1)),
            avgCommunication: Number(avgCommunication.toFixed(1)),
            avgCorrectness: Number(avgCorrectness.toFixed(1)),
            questionWiseScore: interview.question.map((question) => ({
                question: question.question,
                score: question.score || 0,
                confidence: question.confidence || 0,
                communication: question.communication || 0,
                correctness: question.correctness || 0,
                feedback: question.feedback || ""
            }))
        })



    } catch (error) {
        console.error("Error in finishInterview:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}


export const getMyInterviews = async (req, res) => {
    try {
        const interviews = await Interview.find({ userId: req.userId })
            .sort({ createdAt: -1 })

            .select("role experience mode finalScore status createdAt");

        return res.status(200).json(interviews);


    } catch (error) {
        console.error("Error in getMyInterviews:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getInterviewReport = async (req, res) => {
    try {
        const interview = await Interview.findById(req.params.id);
        if (!interview) {
            return res.status(404).json({ message: "Interview not found" })
        }
        const totolQuestions = interview.question.length;

        let totolConfidence = 0;
        let totolCommunication = 0;
        let totolCorrectness = 0;

        interview.question.forEach((question) => {

            totolConfidence += question.confidence || 0;
            totolCommunication += question.communication || 0;
            totolCorrectness += question.correctness || 0;
        })



        const avgConfidence = totolQuestions ? totolConfidence / totolQuestions : 0;

        const avgCommunication = totolQuestions ? totolCommunication / totolQuestions : 0;

        const avgCorrectness = totolQuestions ? totolCorrectness / totolQuestions : 0;

        return res.status(200).json({
            finalScore: interview.finalScore,
            avgConfidence: Number(avgConfidence.toFixed(1)),
            avgCommunication: Number(avgCommunication.toFixed(1)),
            avgCorrectness: Number(avgCorrectness.toFixed(1)),
            questionWiseScore: interview.question
          
        });
    } catch (error) {
        console.error("Error in getInterviewReport:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}




