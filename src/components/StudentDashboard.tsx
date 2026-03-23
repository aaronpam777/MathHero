/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  TrendingUp, 
  Award, 
  Clock, 
  Target,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const performanceData = [
  { name: 'Week 1', score: 65 },
  { name: 'Week 2', score: 72 },
  { name: 'Week 3', score: 68 },
  { name: 'Week 4', score: 85 },
  { name: 'Week 5', score: 82 },
  { name: 'Week 6', score: 90 },
];

const topicMastery = [
  { topic: 'Algebra', mastery: 85 },
  { topic: 'Geometry', mastery: 65 },
  { topic: 'Trigonometry', mastery: 45 },
  { topic: 'Statistics', mastery: 92 },
  { topic: 'Calculus', mastery: 30 },
];

export default function StudentDashboard() {
  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Overall Mastery', value: '74%', icon: Target, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Points Earned', value: '1,250', icon: Award, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Study Time', value: '12.5h', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Current Rank', value: '#12', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-xl", stat.bg)}>
                <stat.icon size={24} className={stat.color} />
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full flex items-center gap-1">
                +12% <ArrowUpRight size={12} />
              </span>
            </div>
            <p className="text-sm font-medium text-neutral-500">{stat.label}</p>
            <p className="text-2xl font-bold text-neutral-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-neutral-900">Performance Trend</h2>
            <select className="text-sm border-neutral-200 rounded-lg focus:ring-emerald-500 focus:border-emerald-500">
              <option>Last 6 Weeks</option>
              <option>Last 3 Months</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#737373' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#737373' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#059669" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#059669', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Topic Mastery */}
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
          <h2 className="text-lg font-bold text-neutral-900 mb-6">Topic Mastery</h2>
          <div className="space-y-6">
            {topicMastery.map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-neutral-700">{item.topic}</span>
                  <span className="text-neutral-500">{item.mastery}%</span>
                </div>
                <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      item.mastery > 75 ? "bg-emerald-500" : item.mastery > 40 ? "bg-amber-500" : "bg-red-500"
                    )}
                    style={{ width: `${item.mastery}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition-colors flex items-center justify-center gap-2">
            View Detailed Reports <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-neutral-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-xl font-bold mb-2">AI Mastery Recommendation</h2>
          <p className="text-neutral-400 max-w-2xl mb-6">
            Based on your recent CBT results, you're struggling with <span className="text-amber-400 font-medium">Trigonometry</span>. 
            We recommend taking a focused practice session on "Sine and Cosine Rules".
          </p>
          <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2">
            Start Practice Session <ArrowUpRight size={18} />
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/20 blur-3xl rounded-full -mr-32 -mt-32" />
      </div>
    </div>
  );
}

// Helper for Tailwind classes
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
