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
  Calculator,
  Settings as SettingsIcon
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
      hover: 'hover:border-blue-500 hover:bg-blue-50/30'
    },
    {
      id: 'exams',
      title: 'CBT Exams',
      description: 'Take timed mock exams following WAEC/NECO standards.',
      icon: <BookOpen size={32} />,
      color: 'bg-emerald-50 text-emerald-600',
      hover: 'hover:border-emerald-500 hover:bg-emerald-50/30'
    },
    {
      id: 'arcade',
      title: 'Arcade Mode',
      description: 'Learn math through fun, interactive games and challenges.',
      icon: <Gamepad2 size={32} />,
      color: 'bg-purple-50 text-purple-600',
      hover: 'hover:border-purple-500 hover:bg-purple-50/30'
    },
    {
      id: 'tutor',
      title: 'AI Math Tutor',
      description: 'Get 24/7 help with any math problem from our AI tutor.',
      icon: <MessageSquare size={32} />,
      color: 'bg-amber-50 text-amber-600',
      hover: 'hover:border-amber-500 hover:bg-amber-50/30'
    },
    {
      id: 'leaderboard',
      title: 'Leaderboard',
      description: 'See how you rank against other students across Nigeria.',
      icon: <Trophy size={32} />,
      color: 'bg-rose-50 text-rose-600',
      hover: 'hover:border-rose-500 hover:bg-rose-50/30'
    },
    {
      id: 'solver',
      title: 'Question Solver',
      description: 'Type or snap a photo of any math problem for a step-by-step solution.',
      icon: <Calculator size={32} />,
      color: 'bg-cyan-50 text-cyan-600',
      hover: 'hover:border-cyan-500 hover:bg-cyan-50/30'
    },
    {
      id: 'questions',
      title: 'Mock Questions',
      description: 'AI-predicted questions based on your class and topic.',
      icon: <Sparkles size={32} />,
      color: 'bg-indigo-50 text-indigo-600',
      hover: 'hover:border-indigo-500 hover:bg-indigo-50/30'
    },
    {
      id: 'settings',
      title: 'Settings',
      description: 'Customize your profile and app interface.',
      icon: <SettingsIcon size={32} />,
      color: 'bg-slate-50 text-slate-600',
      hover: 'hover:border-slate-500 hover:bg-slate-50/30'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="mb-16 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/10 blur-3xl rounded-full -z-10" />
        <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">
          Welcome to <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">MathHero.ai</span>
        </h1>
        <p className="text-slate-500 text-xl font-medium">What would you like to focus on today?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {modules.map((module) => (
          <button
            key={module.id}
            onClick={() => onSelect(module.id)}
            className={`group bg-white p-8 rounded-[3rem] border border-blue-50 shadow-sm transition-all text-left flex flex-col items-start ${module.hover} hover:shadow-2xl hover:-translate-y-2`}
          >
            <div className={`w-16 h-16 ${module.color} rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110 shadow-sm`}>
              {module.icon}
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">{module.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-10 flex-grow font-medium">
              {module.description}
            </p>
            <div className="flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest">
              Explore Module <ChevronRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </div>
          </button>
        ))}
      </div>

      {role === 'teacher' && (
        <div className="mt-20 p-10 bg-linear-to-br from-slate-900 to-blue-950 rounded-[3rem] text-white flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full -mr-32 -mt-32" />
          <div className="relative z-10">
            <h3 className="text-3xl font-black mb-3 tracking-tight">Teacher Control Center</h3>
            <p className="text-slate-400 text-lg">Manage your students, view class reports, and set custom assignments.</p>
          </div>
          <button 
            onClick={() => onSelect('students')}
            className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all whitespace-nowrap shadow-xl hover:shadow-blue-500/20 relative z-10"
          >
            Go to Class Management
          </button>
        </div>
      )}
    </div>
  );
}
