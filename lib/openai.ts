import OpenAI from 'openai';

// Initialize OpenAI client lazily to avoid build-time errors
let openaiInstance: OpenAI | null = null;

function getOpenAI(): OpenAI {
  if (!openaiInstance) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY environment variable is required');
    }
    openaiInstance = new OpenAI({ apiKey });
  }
  return openaiInstance;
}

export interface GenerateQuizParams {
  topic: string;
  content?: string;
  type: 'personality' | 'trivia' | 'knowledge' | 'lead';
  questionCount?: number;
}

export async function generateQuiz({ topic, content, type, questionCount = 5 }: GenerateQuizParams) {
  const openai = getOpenAI();
  
  const systemPrompt = `You are an expert quiz creator. Generate engaging, educational quizzes with clear questions and multiple choice answers.

Create a ${type} quiz about "${topic}".
${content ? `Additional context: ${content}` : ''}

Generate ${questionCount} questions. Each question should have:
- A clear, concise question
- 4 multiple choice options
- The correct answer index (0-3)
- A brief explanation of why the answer is correct

Return ONLY a valid JSON object in this exact format:
{
  "title": "Quiz title",
  "description": "Brief description of the quiz",
  "questions": [
    {
      "id": "q1",
      "question": "Question text?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Why this is correct"
    }
  ]
}`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a JSON-only response generator.' },
        { role: 'user', content: systemPrompt }
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) {
      throw new Error('No response from OpenAI');
    }

    // Extract JSON from the response
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid JSON response from OpenAI');
    }

    const quizData = JSON.parse(jsonMatch[0]);
    return quizData;
  } catch (error) {
    console.error('Error generating quiz:', error);
    throw error;
  }
}

export default getOpenAI;