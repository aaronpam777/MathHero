/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Gamepad2, 
  MessageSquare, 
  Trophy, 
  Sparkles,
  ChevronRight,
  Calculator
} from 'lucide-react';

interface HomeSelectionProps {
  onSelect: (tab: string) => void;
  role: string;
}

export default function HomeSelection({ onSelect, role }: HomeSelectionProps) {
  const modules = [
    {
      id: 'dashboard',
      title: 'My Dashboard',
      description: 'View your progress, mastery levels, and recent activity.',
      icon: <LayoutDashboard size={32} />,
      color: 'bg-blue-50 text-blue-600',
      hover: 'hover:border-blue-500'
    },
    {
      id: 'exams',
      title: 'CBT Exams',
      description: 'Take timed mock exams following WAEC/NECO standards.',
      icon: <BookOpen size={32} />,
      color: 'bg-emerald-50 text-emerald-600',
      hover: 'hover:border-emerald-500'
    },
    {
      id: 'arcade',
      title: 'Arcade Mode',
      description: 'Learn math through fun, interactive games and challenges.',
      icon: <Gamepad2 size={32} />,
      color: 'bg-purple-50 text-purple-600',
      hover: 'hover:border-purple-500'
    },
    {
      id: 'tutor',
      title: 'AI Math Tutor',
      description: 'Get 24/7 help with any math problem from our AI tutor.',
      icon: <MessageSquare size={32} />,
      color: 'bg-amber-50 text-amber-600',
      hover: 'hover:border-amber-500'
    },
    {
      id: 'leaderboard',
      title: 'Leaderboard',
      description: 'See how you rank against other students across Nigeria.',
      icon: <Trophy size={32} />,
      color: 'bg-rose-50 text-rose-600',
      hover: 'hover:border-rose-500'
    },
    {
      id: 'solver',
      title: 'Question Solver',
      description: 'Type or snap a photo of any math problem for a step-by-step solution.',
      icon: <Calculator size={32} />,
      color: 'bg-cyan-50 text-cyan-600',
      hover: 'hover:border-cyan-500'
    },
    {
      id: 'questions',
      title: 'Mock Questions',
      description: 'AI-predicted questions based on your class and topic.',
      icon: <Sparkles size={32} />,
      color: 'bg-indigo-50 text-indigo-600',
      hover: 'hover:border-indigo-500'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-black text-neutral-900 mb-4 tracking-tight">Welcome to MathHero.ai</h1>
        <p className="text-neutral-500 text-lg">What would you like to focus on today?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {modules.map((module) => (
          <button
            key={module.id}
            onClick={() => onSelect(module.id)}
            className={`group bg-white p-8 rounded-[2.5rem] border border-neutral-200 shadow-sm transition-all text-left flex flex-col items-start ${module.hover} hover:shadow-xl hover:-translate-y-1`}
          >
            <div className={`w-16 h-16 ${module.color} rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
              {module.icon}
            </div>
            <h3 className="text-xl font-bold text-neutral-900 mb-2">{module.title}</h3>
            <p className="text-neutral-500 text-sm leading-relaxed mb-8 flex-grow">
              {module.description}
            </p>
            <div className="flex items-center gap-2 text-neutral-900 font-bold text-sm">
              Explore Module <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        ))}
      </div>

      {role === 'teacher' && (
        <div className="mt-16 p-8 bg-neutral-900 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-2">Teacher Control Center</h3>
            <p className="text-neutral-400">Manage your students, view class reports, and set custom assignments.</p>
          </div>
          <button 
            onClick={() => onSelect('students')}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold transition-all whitespace-nowrap"
          >
            Go to Class Management
          </button>
        </div>
      )}
    </div>
  );
}
