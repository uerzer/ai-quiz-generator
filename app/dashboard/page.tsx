'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Quiz, QuizStats } from '@/lib/types';
import { getQuizzes, getQuizStats } from '@/lib/storage';
import EmbedCode from '@/components/EmbedCode';

export default function Dashboard() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [stats, setStats] = useState<Record<string, QuizStats>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const loadedQuizzes = getQuizzes();
      setQuizzes(loadedQuizzes);
      
      // Load stats for each quiz
      const statsMap: Record<string, QuizStats> = {};
      loadedQuizzes.forEach((quiz) => {
        statsMap[quiz.id] = getQuizStats(quiz.id);
      });
      setStats(statsMap);
      
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-gray-900">
              AI Quiz Generator
            </Link>
            <Link
              href="/"
              className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Create Quiz
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your quizzes and track performance</p>
        </div>

        {quizzes.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <div className="text-6xl mb-4">🎯</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">No Quizzes Yet</h2>
            <p className="text-gray-600 mb-6">Create your first quiz to get started</p>
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Create Quiz
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {quizzes.map((quiz) => {
              const quizStats = stats[quiz.id] || { views: 0, completions: 0, leads: 0 };
              
              return (
                <div
                  key={quiz.id}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      {/* Quiz Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 text-xs font-medium bg-indigo-50 text-indigo-600 rounded">
                            {quiz.category}
                          </span>
                          <span className="text-sm text-gray-500">
                            {quiz.questions.length} questions
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">{quiz.title}</h3>
                        <p className="text-gray-600 text-sm">{quiz.description}</p>
                      </div>

                      {/* Stats */}
                      <div className="flex gap-6 text-center">
                        <div>
                          <div className="text-2xl font-bold text-gray-900">{quizStats.views}</div>
                          <div className="text-xs text-gray-500 uppercase tracking-wide">Views</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gray-900">{quizStats.completions}</div>
                          <div className="text-xs text-gray-500 uppercase tracking-wide">Completions</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gray-900">{quizStats.leads}</div>
                          <div className="text-xs text-gray-500 uppercase tracking-wide">Leads</div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 pt-6 border-t border-gray-100">
                      <div className="flex flex-wrap gap-3">
                        <Link
                          href={`/play/${quiz.id}/`}
                          className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                          Play
                        </Link>
                        <Link
                          href={`/results/${quiz.id}/`}
                          className="px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                          Results
                        </Link>
                        <button
                          onClick={() => {
                            const url = `${typeof window !== 'undefined' ? window.location.origin : ''}/play/${quiz.id}/`;
                            navigator.clipboard.writeText(url);
                          }}
                          className="px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                          Copy Link
                        </button>
                      </div>
                    </div>

                    {/* Embed Code */}
                    <div className="mt-4">
                      <EmbedCode quizId={quiz.id} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Footer */}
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