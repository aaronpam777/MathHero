/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Heart, 
  Calendar, 
  TrendingUp, 
  MessageCircle,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export default function ParentDashboard() {
  return (
    <div className="space-y-8">
      {/* Child Overview Card */}
      <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm flex flex-col md:flex-row gap-8 items-center">
        <div className="w-32 h-32 rounded-full bg-neutral-100 border-4 border-emerald-50 flex-shrink-0" />
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
            <h2 className="text-2xl font-bold text-neutral-900">Aaron Pam</h2>
            <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider">
              SS3 Student
            </span>
          </div>
          <p className="text-neutral-500 mb-6">
            Aaron is currently performing <span className="text-emerald-600 font-bold">Above Average</span> in Mathematics. 
            He has completed 12 practice sessions this week.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <div className="bg-neutral-50 px-4 py-2 rounded-xl flex items-center gap-2">
              <TrendingUp size={18} className="text-emerald-600" />
              <span className="text-sm font-medium">85% Mastery</span>
            </div>
            <div className="bg-neutral-50 px-4 py-2 rounded-xl flex items-center gap-2">
              <Calendar size={18} className="text-blue-600" />
              <span className="text-sm font-medium">Daily Streak: 5 Days</span>
            </div>
          </div>
        </div>
        <button className="bg-neutral-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-neutral-800 transition-all flex items-center gap-2">
          <MessageCircle size={20} /> Message Teacher
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
          <h2 className="text-lg font-bold text-neutral-900 mb-6">Recent Exam Results</h2>
          <div className="space-y-4">
            {[
              { title: 'Algebra Mock Exam', score: 82, date: 'Mar 15, 2024', status: 'Excellent' },
              { title: 'Geometry Quiz', score: 65, date: 'Mar 12, 2024', status: 'Good' },
              { title: 'Trigonometry Test', score: 45, date: 'Mar 10, 2024', status: 'Needs Work' },
            ].map((exam, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl">
                <div>
                  <p className="font-bold text-neutral-900">{exam.title}</p>
                  <p className="text-xs text-neutral-500">{exam.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-neutral-900">{exam.score}%</p>
                  <p className={cn(
                    "text-[10px] font-bold uppercase",
                    exam.score > 75 ? "text-emerald-600" : exam.score > 50 ? "text-amber-600" : "text-red-600"
                  )}>
                    {exam.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors flex items-center justify-center gap-2">
            View Full History <ArrowRight size={16} />
          </button>
        </div>

        {/* AI Parent Summary */}
        <div className="bg-emerald-900 text-white p-8 rounded-2xl relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4 text-emerald-400">
              <ShieldCheck size={24} />
              <span className="font-bold uppercase tracking-widest text-xs">AI Parent Report</span>
            </div>
            <h3 className="text-xl font-bold mb-4">Weekly Summary</h3>
            <div className="space-y-4 text-emerald-100/80 text-sm leading-relaxed">
              <p>
                • Aaron is excelling in <span className="text-white font-bold">Algebra</span> and <span className="text-white font-bold">Statistics</span>.
              </p>
              <p>
                • He spent <span className="text-white font-bold">4 hours</span> practicing this week, which is 20% more than last week.
              </p>
              <p>
                • <span className="text-amber-400 font-bold">Action Needed:</span> He is struggling with Trigonometry. Encourage him to use the AI Tutor for "Sine Rules".
              </p>
            </div>
            <button className="mt-8 bg-white text-emerald-900 px-6 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-all">
              Download Full Report
            </button>
          </div>
          <Heart className="absolute bottom-4 right-4 text-emerald-800/50" size={120} />
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
