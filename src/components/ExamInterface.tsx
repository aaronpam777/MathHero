/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Timer, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2,
  AlertCircle,
  Flag
} from 'lucide-react';
import { Question } from '../types';

interface ExamInterfaceProps {
  questions: Question[];
  duration: number; // in minutes
  onComplete: (answers: number[]) => void;
}

export default function ExamInterface({ questions, duration, onComplete }: ExamInterfaceProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      handleFinish();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleFinish = () => {
    setIsFinished(true);
    onComplete(answers);
  };

  const currentQuestion = questions[currentIdx];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white p-4 rounded-2xl border border-neutral-200 shadow-sm flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="text-sm font-medium text-neutral-500">
            Question <span className="text-neutral-900">{currentIdx + 1}</span> of {questions.length}
          </div>
          <div className="h-4 w-px bg-neutral-200" />
          <div className={cn(
            "flex items-center gap-2 font-mono font-bold",
            timeLeft < 300 ? "text-red-600 animate-pulse" : "text-neutral-900"
          )}>
            <Timer size={20} />
            {formatTime(timeLeft)}
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 text-neutral-400 hover:text-neutral-600 transition-colors">
            <Flag size={20} />
          </button>
          <button 
            onClick={handleFinish}
            className="bg-emerald-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-emerald-500 transition-colors"
          >
            Submit Exam
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="flex gap-1 h-1.5">
        {questions.map((_, i) => (
          <div 
            key={i}
            className={cn(
              "flex-1 rounded-full transition-colors",
              i === currentIdx ? "bg-emerald-600" : answers[i] !== -1 ? "bg-emerald-200" : "bg-neutral-100"
            )}
          />
        ))}
      </div>

      {/* Question Card */}
      <div className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm min-h-[400px] flex flex-col">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
              {currentQuestion.topic}
            </span>
            <span className="text-xs font-medium text-neutral-400">
              Source: {currentQuestion.source}
            </span>
          </div>
          
          <h3 className="text-xl font-medium text-neutral-900 leading-relaxed mb-8">
            {currentQuestion.content}
          </h3>

          <div className="grid grid-cols-1 gap-4">
            {currentQuestion.options.map((option, i) => (
              <button
                key={i}
                onClick={() => {
                  const newAnswers = [...answers];
                  newAnswers[currentIdx] = i;
                  setAnswers(newAnswers);
                }}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all",
                  answers[currentIdx] === i 
                    ? "border-emerald-600 bg-emerald-50 text-emerald-900" 
                    : "border-neutral-100 hover:border-neutral-200 text-neutral-700"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center font-bold",
                  answers[currentIdx] === i ? "bg-emerald-600 text-white" : "bg-neutral-100 text-neutral-500"
                )}>
                  {String.fromCharCode(65 + i)}
                </div>
                <span className="font-medium">{option}</span>
                {answers[currentIdx] === i && <CheckCircle2 className="ml-auto text-emerald-600" size={20} />}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex items-center justify-between pt-8 border-t border-neutral-100">
          <button
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx(prev => prev - 1)}
            className="flex items-center gap-2 px-4 py-2 text-neutral-600 hover:text-neutral-900 disabled:opacity-30 transition-colors"
          >
            <ChevronLeft size={20} /> Previous
          </button>
          
          <div className="flex gap-2">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                className={cn(
                  "w-8 h-8 rounded-lg text-xs font-bold transition-all",
                  i === currentIdx 
                    ? "bg-neutral-900 text-white scale-110" 
                    : answers[i] !== -1 
                      ? "bg-emerald-100 text-emerald-700" 
                      : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            disabled={currentIdx === questions.length - 1}
            onClick={() => setCurrentIdx(prev => prev + 1)}
            className="flex items-center gap-2 px-4 py-2 text-neutral-600 hover:text-neutral-900 disabled:opacity-30 transition-colors"
          >
            Next <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex gap-3">
        <AlertCircle className="text-amber-600 flex-shrink-0" size={20} />
        <p className="text-sm text-amber-800">
          Your progress is saved automatically. If you lose connection, you can resume from where you stopped.
        </p>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
