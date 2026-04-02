export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  category: string;
  type: QuizType;
  questions: Question[];
  createdAt: string;
}

export type QuizType = 'personality' | 'trivia' | 'knowledge' | 'lead';

export interface QuizResult {
  id: string;
  quizId: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  answers: number[];
  completedAt: string;
  userName?: string;
  userEmail?: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  metaDescription: string;
  suggestedPrompts: string[];
}

export interface Lead {
  id: string;
  quizId: string;
  quizTitle: string;
  name: string;
  email: string;
  score: number;
  createdAt: string;
}

export interface QuizStats {
  views: number;
  completions: number;
  leads: number;
}