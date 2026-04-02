'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Quiz, Question, QuizResult } from '@/lib/types';
import { saveResult, generateId } from '@/lib/storage';
import EmailCapture from './EmailCapture';

interface QuizPlayerProps {
  quiz: Quiz;
  embedMode?: boolean;
}

export default function QuizPlayer({ quiz, embedMode = false }: QuizPlayerProps) {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showEmailCapture, setShowEmailCapture] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion: Question = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  const handleAnswerSelect = (answerIndex: number) => {
    if (showFeedback) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    setShowFeedback(true);
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      // Quiz completed
      const finalAnswers = [...answers, selectedAnswer!];
      const finalScore = finalAnswers.reduce((acc, answer, index) => {
        return answer === quiz.questions[index].correctAnswer ? acc + 1 : acc;
      }, 0);
      
      setScore(finalScore);
      setShowEmailCapture(true);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    }
  };

  const handleEmailSubmit = (name: string, email: string) => {
    const finalScore = answers.reduce((acc, answer, index) => {
      return answer === quiz.questions[index].correctAnswer ? acc + 1 : acc;
    }, selectedAnswer === currentQuestion?.correctAnswer ? 1 : 0);

    const result: QuizResult = {
      id: generateId(),
      quizId: quiz.id,
      score: finalScore,
      totalQuestions: quiz.questions.length,
      percentage: Math.round((finalScore / quiz.questions.length) * 100),
      answers: [...answers, selectedAnswer!],
      completedAt: new Date().toISOString(),
      userName: name,
      userEmail: email,
    };

    saveResult(result);
    
    // Redirect to results page
    const baseUrl = embedMode ? window.parent.location.origin : window.location.origin;
    const resultsUrl = `${baseUrl}/results/${result.id}/`;
    
    if (embedMode) {
      window.parent.location.href = resultsUrl;
    } else {
      router.push(`/results/${result.id}/`);
    }
  };

  const handleSkipEmail = () => {
    const finalScore = answers.reduce((acc, answer, index) => {
      return answer === quiz.questions[index].correctAnswer ? acc + 1 : acc;
    }, selectedAnswer === currentQuestion?.correctAnswer ? 1 : 0);

    const result: QuizResult = {
      id: generateId(),
      quizId: quiz.id,
      score: finalScore,
      totalQuestions: quiz.questions.length,
      percentage: Math.round((finalScore / quiz.questions.length) * 100),
      answers: [...answers, selectedAnswer!],
      completedAt: new Date().toISOString(),
    };

    saveResult(result);
    
    const baseUrl = embedMode ? window.parent.location.origin : window.location.origin;
    const resultsUrl = `${baseUrl}/results/${result.id}/`;
    
    if (embedMode) {
      window.parent.location.href = resultsUrl;
    } else {
      router.push(`/results/${result.id}/`);
    }
  };

  if (showEmailCapture) {
    return (
      <EmailCapture
        quizTitle={quiz.title}
        score={score}
        totalQuestions={quiz.questions.length}
        onSubmit={handleEmailSubmit}
        onSkip={handleSkipEmail}
      />
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600">
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </span>
          <span className="text-sm font-medium text-gray-600">
            Score: {score}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-gradient-to-r from-indigo-600 to-violet-600 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === currentQuestion.correctAnswer;
              const showCorrect = showFeedback && isCorrect;
              const showIncorrect = showFeedback && isSelected && !isCorrect;

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showFeedback}
                  className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-200 ${
                    showCorrect
                      ? 'border-green-500 bg-green-50'
                      : showIncorrect
                      ? 'border-red-500 bg-red-50'
                      : isSelected
                      ? 'border-indigo-600 bg-indigo-50'
                      : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold mr-4 ${
                        showCorrect
                          ? 'bg-green-500 text-white'
                          : showIncorrect
                          ? 'bg-red-500 text-white'
                          : isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="text-gray-800">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {showFeedback && (
            <div
              className={`mt-6 p-4 rounded-xl ${
                selectedAnswer === currentQuestion.correctAnswer
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}
            >
              <p
                className={`font-semibold mb-2 ${
                  selectedAnswer === currentQuestion.correctAnswer
                    ? 'text-green-700'
                    : 'text-red-700'
                }`}
              >
                {selectedAnswer === currentQuestion.correctAnswer
                  ? 'Correct!'
                  : 'Incorrect'}
              </p>
              <p className="text-gray-700">{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Action Button */}
          <div className="mt-8">
            {!showFeedback ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className="w-full py-4 px-6 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-violet-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="w-full py-4 px-6 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-violet-700 transition-all duration-200"
              >
                {isLastQuestion ? 'See Results' : 'Next Question'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}