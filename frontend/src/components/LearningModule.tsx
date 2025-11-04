'use client';

import React, { useState } from 'react';

interface BiasExample {
  id: string;
  title: string;
  text: string;
  biasType: string;
  explanation: string;
  correct: boolean;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

interface LearningModuleProps {
  title: string;
  description: string;
  examples: BiasExample[];
}

export function LearningModule({ title, description, examples }: LearningModuleProps) {
  const [currentExample, setCurrentExample] = useState(0);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [completedExamples, setCompletedExamples] = useState<number[]>([]);

  const handleSubmitAnswer = () => {
    const example = examples[currentExample];
    const isCorrect = userAnswer.toLowerCase().includes(example.biasType.toLowerCase());
    
    if (isCorrect && !completedExamples.includes(currentExample)) {
      setScore(score + 1);
      setCompletedExamples([...completedExamples, currentExample]);
    }
    
    setShowFeedback(true);
  };

  const handleNextExample = () => {
    if (currentExample < examples.length - 1) {
      setCurrentExample(currentExample + 1);
      setUserAnswer('');
      setShowFeedback(false);
    }
  };

  const handlePreviousExample = () => {
    if (currentExample > 0) {
      setCurrentExample(currentExample - 1);
      setUserAnswer('');
      setShowFeedback(false);
    }
  };

  const resetModule = () => {
    setCurrentExample(0);
    setUserAnswer('');
    setShowFeedback(false);
    setScore(0);
    setCompletedExamples([]);
  };

  const example = examples[currentExample];
  const progress = ((currentExample + 1) / examples.length) * 100;
  const difficultyColor = {
    beginner: 'text-green-600 bg-green-100',
    intermediate: 'text-yellow-600 bg-yellow-100',
    advanced: 'text-red-600 bg-red-100'
  };

  return (
    <div className="card p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
        <p className="text-gray-600 mb-6">{description}</p>
        
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{currentExample + 1} dari {examples.length}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Score */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-4">
            <div className="text-sm">
              <span className="text-gray-600">Skor: </span>
              <span className="font-semibold text-blue-600">{score}/{examples.length}</span>
            </div>
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColor[example?.difficulty || 'beginner']}`}>
              {example?.difficulty || 'beginner'}
            </div>
          </div>
          <button
            onClick={resetModule}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Reset Modul
          </button>
        </div>
      </div>

      {/* Example Content */}
      {example && (
        <div className="space-y-6">
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{example.title}</h3>
            <div className="prose prose-lg text-gray-700 leading-relaxed">
              {example.text}
            </div>
          </div>

          {/* Question */}
          <div className="space-y-4">
            <h4 className="text-lg font-medium text-gray-900">
              Identifikasi jenis bias kognitif atau teknik framing yang digunakan dalam teks di atas:
            </h4>
            
            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Tuliskan jawaban Anda di sini... (contoh: confirmation bias, framing effect, etc.)"
              className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              disabled={showFeedback}
            />

            {!showFeedback ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={!userAnswer.trim()}
                className="btn-primary btn disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Jawaban
              </button>
            ) : (
              <div className="space-y-4">
                {/* Feedback */}
                <div className={`p-4 rounded-lg ${
                  userAnswer.toLowerCase().includes(example.biasType.toLowerCase())
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-red-50 border border-red-200'
                }`}>
                  <div className="flex items-start space-x-3">
                    <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                      userAnswer.toLowerCase().includes(example.biasType.toLowerCase())
                        ? 'bg-green-100'
                        : 'bg-red-100'
                    }`}>
                      {userAnswer.toLowerCase().includes(example.biasType.toLowerCase()) ? (
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <h5 className={`font-medium ${
                        userAnswer.toLowerCase().includes(example.biasType.toLowerCase())
                          ? 'text-green-800'
                          : 'text-red-800'
                      }`}>
                        {userAnswer.toLowerCase().includes(example.biasType.toLowerCase())
                          ? 'Jawaban Benar!'
                          : 'Belum Tepat'
                        }
                      </h5>
                      <p className={`text-sm mt-1 ${
                        userAnswer.toLowerCase().includes(example.biasType.toLowerCase())
                          ? 'text-green-700'
                          : 'text-red-700'
                      }`}>
                        Bias yang tepat: <strong>{example.biasType}</strong>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Explanation */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h5 className="font-medium text-blue-800 mb-2">Penjelasan:</h5>
                  <p className="text-blue-700 leading-relaxed">{example.explanation}</p>
                </div>

                {/* Navigation */}
                <div className="flex justify-between">
                  <button
                    onClick={handlePreviousExample}
                    disabled={currentExample === 0}
                    className="btn-secondary btn disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ← Sebelumnya
                  </button>
                  
                  {currentExample < examples.length - 1 ? (
                    <button
                      onClick={handleNextExample}
                      className="btn-primary btn"
                    >
                      Selanjutnya →
                    </button>
                  ) : (
                    <div className="text-center">
                      <div className="text-lg font-semibold text-green-600 mb-2">
                        🎉 Selamat! Modul Selesai
                      </div>
                      <p className="text-gray-600">
                        Skor Akhir: {score}/{examples.length} ({Math.round((score/examples.length) * 100)}%)
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Examples Overview */}
      <div className="mt-8 pt-8 border-t border-gray-200">
        <h4 className="text-lg font-medium text-gray-900 mb-4">Daftar Contoh</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {examples.map((ex, index) => (
            <button
              key={ex.id}
              onClick={() => {
                setCurrentExample(index);
                setUserAnswer('');
                setShowFeedback(false);
              }}
              className={`p-3 text-left rounded-lg border transition-colors ${
                index === currentExample
                  ? 'border-blue-500 bg-blue-50'
                  : completedExamples.includes(index)
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Contoh {index + 1}</span>
                {completedExamples.includes(index) && (
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <p className="text-xs text-gray-600 truncate">{ex.title}</p>
              <div className={`mt-2 px-2 py-1 rounded text-xs ${difficultyColor[ex.difficulty]}`}>
                {ex.difficulty}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
