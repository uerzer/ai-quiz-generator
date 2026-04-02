'use client';

import Link from 'next/link';
import { Quiz } from '@/lib/types';

interface QuizCardProps {
  quiz: Quiz;
}

export default function QuizCard({ quiz }: QuizCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-medium bg-indigo-50 text-indigo-600 rounded-full mb-3">
            {quiz.category}
          </span>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{quiz.title}</h3>
          <p className="text-gray-600 text-sm mb-4">{quiz.description}</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <span className="text-sm text-gray-500">
          {quiz.questions.length} questions
        </span>
        <Link
          href={`/play/${quiz.id}/`}
          className="text-indigo-600 hover:text-indigo-700 font-medium text-sm"
        >
          Start Quiz →
        </Link>
      </div>
    </div>
  );
}