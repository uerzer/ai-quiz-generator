import { NextRequest, NextResponse } from 'next/server';
import { generateQuiz } from '@/lib/openai';
import { generateId } from '@/lib/storage';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { topic, content, type = 'knowledge', questionCount = 5 } = body;

    if (!topic) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      );
    }

    const quizData = await generateQuiz({
      topic,
      content,
      type,
      questionCount,
    });

    // Add IDs to questions
    interface QuestionData {
      question: string;
      options: string[];
      correctAnswer: number;
      explanation: string;
    }
    const questionsWithIds = quizData.questions.map((q: QuestionData, index: number) => ({
      ...q,
      id: `q${index + 1}`,
    }));

    const quiz = {
      id: generateId(),
      title: quizData.title,
      description: quizData.description,
      category: 'general',
      type,
      questions: questionsWithIds,
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({ quiz });
  } catch (error: Error | unknown) {
    console.error('Error in /api/generate:', error);
    const message = error instanceof Error ? error.message : 'Failed to generate quiz';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}