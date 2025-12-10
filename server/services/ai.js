import Groq from 'groq-sdk';

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

export const generateInterviewQuestions = async (position, description, experience, techStack) => {
    const prompt = `As an experienced interviewer, generate a JSON array containing 5 technical interview questions along with detailed answers based on the following job information. Each object in the array should have the fields "question" and "answer".

Job Information:
- Job Position: ${position}
- Job Description: ${description}
- Years of Experience Required: ${experience}
- Tech Stacks: ${techStack}

The questions should assess skills in ${techStack} development and best practices, problem-solving, and experience handling complex requirements.

Return ONLY a valid JSON array with this exact format, no additional text or markdown:
[
  { "question": "<Question text>", "answer": "<Answer text>" },
  ...
]`;

    const response = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [
            {
                role: 'system',
                content: 'You are an expert technical interviewer. Always respond with valid JSON only, no markdown or extra text.'
            },
            {
                role: 'user',
                content: prompt
            }
        ],
        temperature: 0.7,
        max_tokens: 2000,
    });

    const content = response.choices[0].message.content;

    // Clean and parse the response
    let cleanContent = content.trim();
    cleanContent = cleanContent.replace(/```json\n?/g, '').replace(/```\n?/g, '');

    return JSON.parse(cleanContent);
};

export const evaluateAnswer = async (question, correctAnswer, userAnswer) => {
    const prompt = `Question: "${question}"
User Answer: "${userAnswer}"
Correct Answer: "${correctAnswer}"

Please compare the user's answer to the correct answer, and provide a rating (from 1 to 10) based on answer quality, and offer feedback for improvement.

Return ONLY a valid JSON object with this exact format, no additional text or markdown:
{ "ratings": <number>, "feedback": "<feedback text>" }`;

    const response = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [
            {
                role: 'system',
                content: 'You are an expert technical interviewer evaluating candidate responses. Always respond with valid JSON only, no markdown or extra text.'
            },
            {
                role: 'user',
                content: prompt
            }
        ],
        temperature: 0.7,
        max_tokens: 500,
    });

    const content = response.choices[0].message.content;

    // Clean and parse the response
    let cleanContent = content.trim();
    cleanContent = cleanContent.replace(/```json\n?/g, '').replace(/```\n?/g, '');

    return JSON.parse(cleanContent);
};

export default groq;
