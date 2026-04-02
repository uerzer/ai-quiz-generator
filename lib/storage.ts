import { Quiz, QuizResult, Lead, QuizStats } from './types';

const QUIZZES_KEY = 'ai_quiz_generator_quizzes';
const RESULTS_KEY = 'ai_quiz_generator_results';
const LEADS_KEY = 'ai_quiz_generator_leads';

// Quiz storage
export function saveQuiz(quiz: Quiz): void {
  const quizzes = getQuizzes();
  quizzes.push(quiz);
  localStorage.setItem(QUIZZES_KEY, JSON.stringify(quizzes));
}

export function getQuizzes(): Quiz[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(QUIZZES_KEY);
  return data ? JSON.parse(data) : [];
}

export function getQuizById(id: string): Quiz | null {
  const quizzes = getQuizzes();
  return quizzes.find(q => q.id === id) || null;
}

// Results storage
export function saveResult(result: QuizResult): void {
  const results = getResults();
  results.push(result);
  localStorage.setItem(RESULTS_KEY, JSON.stringify(results));
}

export function getResults(): QuizResult[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(RESULTS_KEY);
  return data ? JSON.parse(data) : [];
}

export function getResultById(id: string): QuizResult | null {
  const results = getResults();
  return results.find(r => r.id === id) || null;
}

// Leads storage
export function saveLead(lead: Lead): void {
  const leads = getLeads();
  leads.push(lead);
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  console.log('Lead captured:', lead);
}

export function getLeads(): Lead[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(LEADS_KEY);
  return data ? JSON.parse(data) : [];
}

export function getLeadsByQuizId(quizId: string): Lead[] {
  const leads = getLeads();
  return leads.filter(l => l.quizId === quizId);
}

// Stats
export function getQuizStats(quizId: string): QuizStats {
  const results = getResults();
  const quizResults = results.filter(r => r.quizId === quizId);
  const leads = getLeadsByQuizId(quizId);
  
  return {
    views: Math.floor(Math.random() * 100) + 10, // Placeholder
    completions: quizResults.length,
    leads: leads.length,
  };
}

// Generate IDs
export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}