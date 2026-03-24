/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  TrendingUp, 
  Award, 
  Search,
  Filter,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical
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
import { useTheme } from '../lib/ThemeContext';

const classPerformance = [
  { class: 'JSS 1', average: 78, students: 45, trend: 'up' },
  { class: 'JSS 2', average: 72, students: 42, trend: 'down' },
  { class: 'JSS 3', average: 85, students: 38, trend: 'up' },
  { class: 'SSS 1', average: 68, students: 50, trend: 'up' },
  { class: 'SSS 2', average: 74, students: 48, trend: 'up' },
  { class: 'SSS 3', average: 82, students: 35, trend: 'up' },
];

const topStudents = [
  { id: 1, name: 'Tunde Bakare', class: 'SSS 3', score: 98, rank: 1 },
  { id: 2, name: 'Chidi Okoro', class: 'SSS 3', score: 96, rank: 2 },
  { id: 3, name: 'Amina Yusuf', class: 'JSS 3', score: 95, rank: 3 },
  { id: 4, name: 'Blessing Udoh', class: 'SSS 2', score: 94, rank: 4 },
  { id: 5, name: 'Emeka Obi', class: 'SSS 1', score: 92, rank: 5 },
];

export default function AdminDashboard() {
  const { themeColor } = useTheme();
  const [selectedClass, setSelectedClass] = useState('All Classes');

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
      {/* Admin Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Total Students', value: '258', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'School Average', value: '76.5%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Top Performers', value: '42', icon: Award, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Active Sessions', value: '124', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
            <div className="flex items-center justify-between mb-6">
              <div className={`p-4 rounded-2xl ${stat.bg}`}>
                <stat.icon size={28} className={stat.color} />
              </div>
              <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full flex items-center gap-1 uppercase tracking-wider">
                +8% <ArrowUpRight size={14} />
              </span>
            </div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
            <p className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Class Performance Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Performance by Class</h2>
              <p className="text-slate-500 text-sm font-medium">Average score across all subjects</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search class..." 
                  className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none w-40 sm:w-64"
                />
              </div>
              <button className="p-2 bg-slate-50 border border-slate-100 rounded-xl hover:bg-slate-100 transition-colors">
                <Filter size={20} className="text-slate-600" />
              </button>
            </div>
          </div>

          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classPerformance}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="class" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b', fontWeight: 600 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b', fontWeight: 600 }} 
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', padding: '12px 16px' }}
                />
                <Bar dataKey="average" radius={[10, 10, 0, 0]} barSize={40}>
                  {classPerformance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.average > 80 ? currentTheme.chart : '#94a3b8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Students Table */}
        <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Top Students</h2>
            <button className="text-sm font-bold text-blue-600 hover:underline">View All</button>
          </div>

          <div className="space-y-6">
            {topStudents.map((student) => (
              <div key={student.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg ${
                    student.rank === 1 ? 'bg-amber-100 text-amber-600' : 
                    student.rank === 2 ? 'bg-slate-100 text-slate-600' : 
                    student.rank === 3 ? 'bg-orange-100 text-orange-600' : 
                    'bg-blue-50 text-blue-600'
                  }`}>
                    {student.rank}
                  </div>
                  <div>
                    <p className="font-black text-slate-900 tracking-tight">{student.name}</p>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{student.class}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-slate-900">{student.score}%</p>
                  <p className="text-[10px] font-black text-emerald-600 uppercase tracking-tighter">Mastery</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-linear-to-br from-blue-600 to-indigo-700 rounded-3xl text-white relative overflow-hidden group cursor-pointer">
            <div className="relative z-10">
              <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">System Insight</p>
              <p className="text-sm font-bold leading-snug">JSS 3 is showing 15% improvement in Algebra this month.</p>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-2xl rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
          </div>
        </div>
      </div>

      {/* Detailed Class Breakdown */}
      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Class Performance Breakdown</h2>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-500">Sort by:</span>
            <select className="text-sm font-black text-slate-900 bg-transparent outline-none">
              <option>Performance</option>
              <option>Student Count</option>
              <option>Class Name</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Class Name</th>
                <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Student Count</th>
                <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Average Score</th>
                <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Trend</th>
                <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {classPerformance.map((item, i) => (
                <tr key={i} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-8 py-6">
                    <span className="font-black text-slate-900 tracking-tight">{item.class}</span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-slate-400" />
                      <span className="font-bold text-slate-600">{item.students} Students</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full max-w-[100px] overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${item.average > 80 ? 'bg-emerald-500' : item.average > 70 ? 'bg-blue-500' : 'bg-amber-500'}`}
                          style={{ width: `${item.average}%` }}
                        />
                      </div>
                      <span className="font-black text-slate-900">{item.average}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    {item.trend === 'up' ? (
                      <div className="flex items-center gap-1 text-emerald-600 font-bold text-sm">
                        <ArrowUpRight size={16} /> Improving
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-rose-600 font-bold text-sm">
                        <ArrowDownRight size={16} /> Declining
                      </div>
                    )}
                  </td>
                  <td className="px-8 py-6">
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                      <ChevronRight size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
