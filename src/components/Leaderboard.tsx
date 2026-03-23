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
    <div className="space-y-8">
      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end pt-8">
        {/* 2nd Place */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-neutral-200 shadow-sm text-center order-2 md:order-1">
          <div className="w-16 h-16 bg-neutral-100 rounded-2xl flex items-center justify-center text-neutral-400 mx-auto mb-4 relative">
            <Medal size={32} />
            <span className="absolute -top-2 -right-2 bg-neutral-400 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold">2</span>
          </div>
          <h3 className="font-bold text-neutral-900">{leaderboardData[1].name}</h3>
          <p className="text-xs text-neutral-500 mb-4">{leaderboardData[1].school}</p>
          <div className="text-2xl font-black text-neutral-900">{leaderboardData[1].points.toLocaleString()}</div>
          <p className="text-[10px] font-bold uppercase text-neutral-400 tracking-widest">Points</p>
        </div>

        {/* 1st Place */}
        <div className="bg-emerald-600 p-10 rounded-[3rem] shadow-2xl shadow-emerald-200 text-center order-1 md:order-2 transform md:-translate-y-8 scale-110">
          <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center text-white mx-auto mb-6 relative backdrop-blur-md">
            <Trophy size={40} />
            <span className="absolute -top-3 -right-3 bg-amber-400 text-white w-8 h-8 rounded-full text-sm flex items-center justify-center font-bold border-4 border-emerald-600">1</span>
          </div>
          <h3 className="font-bold text-white text-lg">{leaderboardData[0].name}</h3>
          <p className="text-xs text-emerald-100 mb-6">{leaderboardData[0].school}</p>
          <div className="text-4xl font-black text-white mb-2">{leaderboardData[0].points.toLocaleString()}</div>
          <p className="text-[10px] font-bold uppercase text-emerald-200 tracking-widest">Mastery Points</p>
          <div className="mt-6 flex items-center justify-center gap-1 text-amber-400">
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
          </div>
        </div>

        {/* 3rd Place */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-neutral-200 shadow-sm text-center order-3">
          <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mx-auto mb-4 relative">
            <Medal size={32} />
            <span className="absolute -top-2 -right-2 bg-amber-600 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold">3</span>
          </div>
          <h3 className="font-bold text-neutral-900">{leaderboardData[2].name}</h3>
          <p className="text-xs text-neutral-500 mb-4">{leaderboardData[2].school}</p>
          <div className="text-2xl font-black text-neutral-900">{leaderboardData[2].points.toLocaleString()}</div>
          <p className="text-[10px] font-bold uppercase text-neutral-400 tracking-widest">Points</p>
        </div>
      </div>

      {/* List */}
      <div className="bg-white rounded-[2.5rem] border border-neutral-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-neutral-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2">
            <TrendingUp className="text-emerald-600" /> National Rankings
          </h2>
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Updated 5m ago</span>
        </div>
        <div className="divide-y divide-neutral-50">
          {leaderboardData.slice(3).map((student) => (
            <div key={student.rank} className="p-6 flex items-center justify-between hover:bg-neutral-50 transition-colors">
              <div className="flex items-center gap-6">
                <span className="w-8 text-neutral-400 font-bold text-lg">#{student.rank}</span>
                <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center text-neutral-600 font-bold">
                  {student.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-neutral-900">{student.name}</h4>
                  <p className="text-xs text-neutral-500">{student.school}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-black text-neutral-900">{student.points.toLocaleString()}</div>
                <p className="text-[10px] font-bold uppercase text-neutral-400 tracking-widest">Points</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
