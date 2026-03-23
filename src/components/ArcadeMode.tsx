/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Trophy, 
  Users, 
  Star,
  Play,
  Timer,
  Sword,
  Shield
} from 'lucide-react';

export default function ArcadeMode() {
  const [gameState, setGameState] = useState<'lobby' | 'playing' | 'finished'>('lobby');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);

  const leaderboard = [
    { name: 'Chidi', points: 4500, rank: 1 },
    { name: 'Fatima', points: 4200, rank: 2 },
    { name: 'Olu', points: 3800, rank: 3 },
    { name: 'Ngozi', points: 3500, rank: 4 },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="bg-linear-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl group">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6 font-black uppercase tracking-[0.2em] text-[10px]">
            <Shield size={14} className="text-blue-300" /> New Mission Live
          </div>
          <h1 className="text-6xl font-black mb-6 tracking-tighter leading-none">The Quest to Save Nigeria</h1>
          <p className="text-blue-100 text-xl mb-10 leading-relaxed font-medium">
            You are the hero Nigeria needs! Embark on an epic adventure to save our nation by mastering mathematics. 
            Engage in legendary challenges, sharpen your mind, and help us defeat and destroy the evil villain Sapa!
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => setGameState('playing')}
              className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center gap-3 hover:bg-blue-50 transition-all transform hover:scale-105 shadow-xl shadow-blue-900/20"
            >
              <Sword fill="currentColor" size={20} /> Start the Quest
            </button>
            <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white/20 transition-all">
              Heroic Challenges
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 blur-3xl rounded-full -mr-64 -mt-64 transition-transform group-hover:scale-110" />
        <div className="absolute bottom-0 right-12 text-[12rem] opacity-10 select-none group-hover:rotate-12 transition-transform duration-700">⚔️</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Active Challenges */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-black text-slate-900 flex items-center gap-3 tracking-tight">
              <Sword className="text-blue-600" /> Heroic Missions
            </h2>
            <button className="text-blue-600 font-black uppercase tracking-widest text-xs hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: 'Speed Algebra', reward: '500 XP', time: '2m', color: 'bg-linear-to-br from-blue-500 to-blue-600', shadow: 'shadow-blue-500/20' },
              { title: 'Geometry Dash', reward: '300 XP', time: '1m', color: 'bg-linear-to-br from-indigo-500 to-indigo-600', shadow: 'shadow-indigo-500/20' },
              { title: 'Trig Master', reward: '800 XP', time: '5m', color: 'bg-linear-to-br from-purple-500 to-purple-600', shadow: 'shadow-purple-500/20' },
              { title: 'Mental Math', reward: '200 XP', time: '30s', color: 'bg-linear-to-br from-rose-500 to-rose-600', shadow: 'shadow-rose-500/20' },
            ].map((challenge, i) => (
              <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-blue-50 hover:border-blue-500 transition-all cursor-pointer group hover:shadow-2xl hover:-translate-y-2">
                <div className={cn("w-14 h-14 rounded-2xl mb-6 flex items-center justify-center text-white shadow-lg", challenge.color, challenge.shadow)}>
                  <Star size={28} className="group-hover:rotate-12 transition-transform" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">{challenge.title}</h3>
                <div className="flex items-center justify-between text-sm font-bold text-slate-500">
                  <span className="text-blue-600">{challenge.reward}</span>
                  <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-full"><Timer size={14} /> {challenge.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-white p-8 rounded-[3rem] border border-blue-50 shadow-sm hover:shadow-xl transition-all">
          <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3 tracking-tight">
            <Trophy className="text-amber-500 fill-amber-500" /> Leaderboard
          </h2>
          <div className="space-y-4">
            {leaderboard.map((user, i) => (
              <div key={i} className={cn(
                "flex items-center gap-4 p-4 rounded-2xl transition-all",
                i === 0 ? "bg-blue-50 shadow-sm scale-105" : "hover:bg-slate-50"
              )}>
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shadow-sm",
                  i === 0 ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"
                )}>
                  {user.rank}
                </div>
                <div className="flex-1">
                  <p className="font-black text-slate-900 tracking-tight">{user.name}</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{user.points} Points</p>
                </div>
                {i === 0 && <Star className="text-amber-500 fill-amber-500" size={20} />}
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-4 text-xs font-black text-slate-600 bg-slate-100 rounded-2xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2 uppercase tracking-widest">
            <Users size={18} /> View All Players
          </button>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
