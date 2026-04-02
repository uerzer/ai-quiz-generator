'use client';

import { useState } from 'react';

interface EmailCaptureProps {
  quizTitle: string;
  score: number;
  totalQuestions: number;
  onSubmit: (name: string, email: string) => void;
  onSkip: () => void;
}

export default function EmailCapture({
  score,
  totalQuestions,
  onSubmit,
  onSkip,
}: EmailCaptureProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { name?: string; email?: string } = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(name, email);
  };

  const percentage = Math.round((score / totalQuestions) * 100);

  let tier = 'beginner';
  let message = 'Keep learning!';
  let colorClass = 'from-orange-400 to-red-500';

  if (percentage >= 80) {
    tier = 'expert';
    message = 'Outstanding work!';
    colorClass = 'from-green-400 to-emerald-600';
  } else if (percentage >= 60) {
    tier = 'proficient';
    message = 'Well done!';
    colorClass = 'from-blue-400 to-indigo-600';
  } else if (percentage >= 40) {
    tier = 'intermediate';
    message = 'Good effort!';
    colorClass = 'from-yellow-400 to-orange-500';
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        {/* Score Header */}
        <div className={`bg-gradient-to-r ${colorClass} p-8 text-white text-center`}>
          <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
          <div className="text-5xl font-bold mb-2">
            {score}/{totalQuestions}
          </div>
          <div className="text-2xl font-semibold opacity-90">
            {percentage}%
          </div>
          <div className="mt-4 inline-block px-4 py-1 bg-white/20 rounded-full text-sm font-medium uppercase tracking-wide">
            {tier}
          </div>
          <p className="mt-4 text-lg opacity-90">{message}</p>
        </div>

        {/* Email Form */}
        <div className="p-8">
          <div className="text-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Get Your Full Results
            </h3>
            <p className="text-gray-600">
              Enter your email to see detailed results and get personalized recommendations.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border-2 ${
                  errors.name ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-indigo-500'
                } focus:outline-none transition-colors`}
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border-2 ${
                  errors.email ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-indigo-500'
                } focus:outline-none transition-colors`}
                placeholder="john@example.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-4 px-6 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-violet-700 transition-all duration-200"
            >
              Get My Results
            </button>

            <button
              type="button"
              onClick={onSkip}
              className="w-full py-3 text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors"
            >
              Skip and see results anyway
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}