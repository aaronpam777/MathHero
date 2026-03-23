/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Users, 
  BookOpen, 
  AlertTriangle, 
  BarChart3,
  ChevronRight,
  Search
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

const classPerformance = [
  { topic: 'Algebra', avg: 78 },
  { topic: 'Geometry', avg: 62 },
  { topic: 'Trigonometry', avg: 45 },
  { topic: 'Statistics', avg: 88 },
  { topic: 'Calculus', avg: 35 },
];

const students = [
  { name: 'Aaron Pam', mastery: 74, status: 'Improving', lastActive: '2h ago' },
  { name: 'Chidi Okafor', mastery: 92, status: 'Master', lastActive: '15m ago' },
  { name: 'Fatima Musa', mastery: 85, status: 'Master', lastActive: '1h ago' },
  { name: 'Olu Balogun', mastery: 42, status: 'Struggling', lastActive: '1d ago' },
];

export default function TeacherDashboard({ onNavigate }: { onNavigate?: (tab: string) => void }) {
  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm text-neutral-500">Total Students</p>
              <p className="text-2xl font-bold text-neutral-900">42</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <BarChart3 size={24} />
            </div>
            <div>
              <p className="text-sm text-neutral-500">Class Average</p>
              <p className="text-2xl font-bold text-neutral-900">68%</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-red-50 text-red-600 rounded-xl">
              <AlertTriangle size={24} />
            </div>
            <div>
              <p className="text-sm text-neutral-500">At Risk</p>
              <p className="text-2xl font-bold text-neutral-900">5</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Class Mastery Chart */}
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
          <h2 className="text-lg font-bold text-neutral-900 mb-6">Class Topic Mastery</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classPerformance}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="topic" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none' }} />
                <Bar dataKey="avg" radius={[4, 4, 0, 0]}>
                  {classPerformance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.avg > 70 ? '#10b981' : entry.avg > 50 ? '#f59e0b' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Student List */}
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-neutral-900">Student Tracking</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
              <input 
                type="text" 
                placeholder="Search students..." 
                className="pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>
          <div className="space-y-4">
            {students.map((student, i) => (
              <div key={i} className="flex items-center justify-between p-4 border border-neutral-50 rounded-xl hover:bg-neutral-50 transition-colors group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-neutral-200" />
                  <div>
                    <p className="font-bold text-neutral-900">{student.name}</p>
                    <p className="text-xs text-neutral-500">Last active: {student.lastActive}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm font-bold text-neutral-900">{student.mastery}%</p>
                    <p className={cn(
                      "text-[10px] font-bold uppercase tracking-wider",
                      student.status === 'Master' ? "text-emerald-600" : student.status === 'Struggling' ? "text-red-600" : "text-blue-600"
                    )}>
                      {student.status}
                    </p>
                  </div>
                  <ChevronRight className="text-neutral-300 group-hover:text-neutral-600 transition-colors" size={20} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Predictive Engine */}
      <div className="bg-neutral-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4 text-emerald-400">
            <BarChart3 size={24} />
            <span className="font-bold uppercase tracking-widest text-xs">AI Predictive Engine</span>
          </div>
          <h2 className="text-2xl font-bold mb-4">Exam Trend Analysis</h2>
          <p className="text-neutral-400 max-w-2xl mb-8">
            Our AI has analyzed the last 10 years of WAEC and NECO mathematics questions. 
            Based on current class performance, we've predicted the most likely topics for the upcoming 2024 exams.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { topic: 'Circle Geometry', probability: '92%', trend: 'High Frequency' },
              { topic: 'Simultaneous Equations', probability: '85%', trend: 'Consistent' },
              { topic: 'Probability', probability: '78%', trend: 'Increasing' },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                <p className="text-sm text-neutral-400 mb-1">{item.topic}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-emerald-400">{item.probability}</span>
                  <span className="text-[10px] font-bold uppercase text-neutral-500">{item.trend}</span>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => onNavigate?.('questions')}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold transition-all flex items-center gap-2"
          >
            Generate Predicted Question Paper <ChevronRight size={20} />
          </button>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 blur-3xl rounded-full -mr-32 -mt-32" />
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
