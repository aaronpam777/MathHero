/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Trophy, Medal, Star, TrendingUp } from 'lucide-react';

const leaderboardData = [
  { rank: 1, name: 'Chidi Okafor', school: 'Loyola Jesuit College', points: 12450, avatar: 'CO' },
  { rank: 2, name: 'Amina Bello', school: 'Queen\'s College', points: 11820, avatar: 'AB' },
  { rank: 3, name: 'Oluwaseun Adeyemi', school: 'King\'s College', points: 11200, avatar: 'OA' },
  { rank: 4, name: 'Ibrahim Musa', school: 'Government College Ibadan', points: 10950, avatar: 'IM' },
  { rank: 5, name: 'Ngozi Eze', school: 'Vivian Fowler Memorial', points: 10400, avatar: 'NE' },
  { rank: 6, name: 'Tunde Bakare', school: 'Atlantic Hall', points: 9800, avatar: 'TB' },
  { rank: 7, name: 'Fatima Yusuf', school: 'British International School', points: 9550, avatar: 'FY' },
  { rank: 8, name: 'Emeka Obi', school: 'Grange School', points: 9200, avatar: 'EO' },
];

export default function Leaderboard() {
  return (
    <div className="space-y-12">
      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-end pt-12">
        {/* 2nd Place */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm text-center order-2 md:order-1 hover:shadow-xl transition-all hover:-translate-y-1">
          <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-400 mx-auto mb-6 relative shadow-inner">
            <Medal size={40} />
            <span className="absolute -top-3 -right-3 bg-slate-400 text-white w-8 h-8 rounded-full text-sm flex items-center justify-center font-black border-4 border-white">2</span>
          </div>
          <h3 className="font-black text-slate-900 text-lg tracking-tight">{leaderboardData[1].name}</h3>
          <p className="text-xs font-bold text-slate-500 mb-6 uppercase tracking-widest">{leaderboardData[1].school}</p>
          <div className="text-3xl font-black text-slate-900 tracking-tighter">{leaderboardData[1].points.toLocaleString()}</div>
          <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mt-1">Points</p>
        </div>

        {/* 1st Place */}
        <div className="bg-linear-to-br from-blue-600 via-indigo-600 to-purple-700 p-12 rounded-[3.5rem] shadow-2xl shadow-blue-500/20 text-center order-1 md:order-2 transform md:-translate-y-12 scale-110 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full -mr-32 -mt-32" />
          <div className="relative z-10">
            <div className="w-24 h-24 bg-white/20 rounded-[2rem] flex items-center justify-center text-white mx-auto mb-8 relative backdrop-blur-md shadow-xl border border-white/20 group-hover:scale-110 transition-transform">
              <Trophy size={48} className="drop-shadow-lg" />
              <span className="absolute -top-4 -right-4 bg-amber-400 text-white w-10 h-10 rounded-full text-lg flex items-center justify-center font-black border-4 border-blue-600 shadow-lg">1</span>
            </div>
            <h3 className="font-black text-white text-2xl tracking-tight mb-2">{leaderboardData[0].name}</h3>
            <p className="text-xs font-bold text-blue-100 mb-8 uppercase tracking-[0.15em] opacity-80">{leaderboardData[0].school}</p>
            <div className="text-5xl font-black text-white mb-2 tracking-tighter drop-shadow-md">{leaderboardData[0].points.toLocaleString()}</div>
            <p className="text-[10px] font-black uppercase text-blue-200 tracking-[0.3em] opacity-90">Mastery Points</p>
            <div className="mt-8 flex items-center justify-center gap-1.5 text-amber-400">
              <Star size={20} fill="currentColor" className="drop-shadow-sm" />
              <Star size={20} fill="currentColor" className="drop-shadow-sm" />
              <Star size={20} fill="currentColor" className="drop-shadow-sm" />
              <Star size={20} fill="currentColor" className="drop-shadow-sm" />
              <Star size={20} fill="currentColor" className="drop-shadow-sm" />
            </div>
          </div>
        </div>

        {/* 3rd Place */}
        <div className="bg-white p-10 rounded-[3rem] border border-amber-100 shadow-sm text-center order-3 hover:shadow-xl transition-all hover:-translate-y-1">
          <div className="w-20 h-20 bg-amber-50 rounded-3xl flex items-center justify-center text-amber-600 mx-auto mb-6 relative shadow-inner">
            <Medal size={40} />
            <span className="absolute -top-3 -right-3 bg-amber-600 text-white w-8 h-8 rounded-full text-sm flex items-center justify-center font-black border-4 border-white">3</span>
          </div>
          <h3 className="font-black text-slate-900 text-lg tracking-tight">{leaderboardData[2].name}</h3>
          <p className="text-xs font-bold text-slate-500 mb-6 uppercase tracking-widest">{leaderboardData[2].school}</p>
          <div className="text-3xl font-black text-slate-900 tracking-tighter">{leaderboardData[2].points.toLocaleString()}</div>
          <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mt-1">Points</p>
        </div>
      </div>

      {/* List */}
      <div className="bg-white rounded-[3rem] border border-blue-50 shadow-sm overflow-hidden hover:shadow-xl transition-all">
        <div className="p-10 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3 tracking-tight">
            <TrendingUp className="text-blue-600" /> National Rankings
          </h2>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Updated 5m ago</span>
        </div>
        <div className="divide-y divide-slate-50">
          {leaderboardData.slice(3).map((student) => (
            <div key={student.rank} className="p-8 flex items-center justify-between hover:bg-blue-50/30 transition-all group">
              <div className="flex items-center gap-8">
                <span className="w-10 text-slate-300 font-black text-2xl group-hover:text-blue-200 transition-colors">#{student.rank}</span>
                <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 font-black text-lg shadow-inner group-hover:bg-white group-hover:shadow-md transition-all">
                  {student.avatar}
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-lg tracking-tight">{student.name}</h4>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{student.school}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-black text-slate-900 tracking-tighter">{student.points.toLocaleString()}</div>
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Points</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
