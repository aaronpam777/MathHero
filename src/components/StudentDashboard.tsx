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
import { useTheme } from '../lib/ThemeContext';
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
  const { themeColor } = useTheme();

  const themeColors = {
    blue: { text: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100', chart: '#2563eb' },
    emerald: { text: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100', chart: '#10b981' },
    rose: { text: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100', chart: '#f43f5e' },
    amber: { text: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100', chart: '#f59e0b' },
    indigo: { text: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100', chart: '#6366f1' },
    purple: { text: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100', chart: '#a855f7' },
  };

  const currentTheme = themeColors[themeColor as keyof typeof themeColors] || themeColors.blue;

  return (
    <div className="space-y-10">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Overall Mastery', value: '74%', icon: Target, color: currentTheme.text, bg: currentTheme.bg, border: currentTheme.border, shadow: `shadow-${themeColor}-500/5` },
          { label: 'Points Earned', value: '1,250', icon: Award, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100', shadow: 'shadow-indigo-500/5' },
          { label: 'Study Time', value: '12.5h', icon: Clock, color: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-100', shadow: 'shadow-violet-500/5' },
          { label: 'Current Rank', value: '#12', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100', shadow: 'shadow-purple-500/5' },
        ].map((stat, i) => (
          <div key={i} className={cn("bg-white p-8 rounded-[2.5rem] border shadow-sm transition-all hover:shadow-xl hover:-translate-y-1", stat.border, stat.shadow)}>
            <div className="flex items-center justify-between mb-6">
              <div className={cn("p-4 rounded-2xl shadow-sm", stat.bg)}>
                <stat.icon size={28} className={stat.color} />
              </div>
              <span className="text-xs font-black text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full flex items-center gap-1 uppercase tracking-wider">
                +12% <ArrowUpRight size={14} />
              </span>
            </div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
            <p className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Performance Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] border border-blue-50 shadow-sm hover:shadow-xl transition-all">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Performance Trend</h2>
            <select className="text-sm font-bold border-blue-100 rounded-xl focus:ring-blue-500 focus:border-blue-500 bg-blue-50/50 px-4 py-2">
              <option>Last 6 Weeks</option>
              <option>Last 3 Months</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={currentTheme.chart} stopOpacity={0.2}/>
                    <stop offset="95%" stopColor={currentTheme.chart} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b', fontWeight: 600 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b', fontWeight: 600 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', padding: '12px 16px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke={currentTheme.chart} 
                  strokeWidth={5} 
                  dot={{ r: 6, fill: currentTheme.chart, strokeWidth: 4, stroke: '#fff' }}
                  activeDot={{ r: 10, strokeWidth: 0, fill: currentTheme.chart }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Topic Mastery */}
        <div className="bg-white p-8 rounded-[3rem] border border-blue-50 shadow-sm hover:shadow-xl transition-all">
          <h2 className="text-2xl font-black text-slate-900 mb-8 tracking-tight">Topic Mastery</h2>
          <div className="space-y-8">
            {topicMastery.map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-3">
                  <span className="font-bold text-slate-700 tracking-tight">{item.topic}</span>
                  <span className="font-black text-blue-600">{item.mastery}%</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className={cn(
                      "h-full rounded-full transition-all duration-700 ease-out shadow-sm",
                      item.mastery > 75 ? "bg-linear-to-r from-blue-500 to-indigo-600" : 
                      item.mastery > 40 ? "bg-linear-to-r from-amber-400 to-orange-500" : 
                      "bg-linear-to-r from-rose-500 to-red-600"
                    )}
                    style={{ width: `${item.mastery}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-4 text-sm font-black text-blue-600 bg-blue-50 rounded-2xl hover:bg-blue-100 transition-all flex items-center justify-center gap-2 uppercase tracking-widest">
            View Detailed Reports <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-linear-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-500/20 rounded-lg backdrop-blur-sm">
              <Target size={24} className="text-blue-400" />
            </div>
            <h2 className="text-2xl font-black tracking-tight">AI Mastery Recommendation</h2>
          </div>
          <p className="text-slate-300 text-lg max-w-2xl mb-8 leading-relaxed">
            Based on your recent CBT results, you're struggling with <span className="text-blue-400 font-bold">Trigonometry</span>. 
            We recommend taking a focused practice session on "Sine and Cosine Rules".
          </p>
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all flex items-center gap-2 shadow-xl shadow-blue-900/20">
            Start Practice Session <ArrowUpRight size={20} />
          </button>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-3xl rounded-full -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/10 blur-3xl rounded-full -ml-32 -mb-32" />
      </div>
    </div>
  );
}

// Helper for Tailwind classes
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
