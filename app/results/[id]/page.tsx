'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { QuizResult } from '@/lib/types';
import { getResultById, getQuizById } from '@/lib/storage';
import ShareButtons from '@/components/ShareButtons';

export default function ResultsPage() {
  const params = useParams();
  const id = params?.id as string;
  const [result, setResult] = useState<QuizResult | null>(null);
  const [quizTitle, setQuizTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [shareUrl, setShareUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && id) {
      const foundResult = getResultById(id);
      if (foundResult) {
        setResult(foundResult);
        const quiz = getQuizById(foundResult.quizId);
        if (quiz) {
          setQuizTitle(quiz.title);
        }
        setShareUrl(`${window.location.origin}/results/${id}/`);
      }
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading results...</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Results Not Found</h1>
          <p className="text-gray-600 mb-6">The results you are looking for do not exist.</p>
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Create a New Quiz
          </Link>
        </div>
      </div>
    );
  }

  const percentage = result.percentage;
  
  let tier = 'beginner';
  let message = 'Keep learning!';
  let colorClass = 'from-orange-400 to-red-500';
  let badgeEmoji = '🌱';

  if (percentage >= 80) {
    tier = 'expert';
    message = 'Outstanding work!';
    colorClass = 'from-green-400 to-emerald-600';
    badgeEmoji = '🏆';
  } else if (percentage >= 60) {
    tier = 'proficient';
    message = 'Well done!';
    colorClass = 'from-blue-400 to-indigo-600';
    badgeEmoji = '⭐';
  } else if (percentage >= 40) {
    tier = 'intermediate';
    message = 'Good effort!';
    colorClass = 'from-yellow-400 to-orange-500';
    badgeEmoji = '📈';
  }

  const shareTitle = `I scored ${result.score}/${result.totalQuestions} (${percentage}%) on ${quizTitle}!`;
  const shareDescription = `Test your knowledge with this AI-generated quiz about ${quizTitle}.`;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="text-xl font-bold text-gray-900">
            AI Quiz Generator
          </Link>
        </div>
      </header>

      <main className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-8">
            <div className={`bg-gradient-to-r ${colorClass} p-10 text-white text-center`}>
              <div className="text-6xl mb-4">{badgeEmoji}</div>
              <h1 className="text-3xl font-bold mb-2">Quiz Complete!</h1>
              <div className="text-6xl font-bold mb-2">
                {result.score}/{result.totalQuestions}
              </div>
              <div className="text-3xl font-semibold opacity-90">
                {percentage}%
              </div>
              <div className="mt-4 inline-block px-6 py-2 bg-white/20 rounded-full text-lg font-medium uppercase tracking-wide">
                {tier}
              </div>
              <p className="mt-4 text-xl opacity-90">{message}</p>
            </div>

            <div className="p-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{quizTitle}</h2>
              <p className="text-gray-600 mb-6">
                You answered {result.score} out of {result.totalQuestions} questions correctly.
              </p>

              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Breakdown</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Correct Answers</span>
                    <span className="font-semibold text-green-600">{result.score}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Incorrect Answers</span>
                    <span className="font-semibold text-red-600">{result.totalQuestions - result.score}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Accuracy</span>
                    <span className="font-semibold text-gray-900">{percentage}%</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Share Your Results</h3>
                <ShareButtons
                  url={shareUrl}
                  title={shareTitle}
                  description={shareDescription}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-violet-700 transition-all duration-200"
            >
              Create New Quiz
            </Link>
            <Link
              href={`/play/${result.quizId}/`}
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-indigo-300 hover:bg-gray-50 transition-all duration-200"
            >
              Retake Quiz
            </Link>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-100 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            Powered by AI Quiz Generator
          </p>
        </div>
      </footer>
    </div>
  );
}