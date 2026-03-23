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
  Timer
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
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-12 text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl font-black mb-4 tracking-tight">Arcade Mode</h1>
          <p className="text-amber-100 text-lg mb-8 leading-relaxed">
            Challenge yourself with fast-paced math games. Earn points, climb the leaderboard, and become a Math Legend!
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => setGameState('playing')}
              className="bg-white text-orange-600 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-amber-50 transition-all transform hover:scale-105"
            >
              <Play fill="currentColor" size={20} /> Play Now
            </button>
            <button className="bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-2xl font-bold hover:bg-white/30 transition-all">
              View Challenges
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-3xl rounded-full -mr-32 -mt-32" />
        <div className="absolute bottom-0 right-12 text-9xl opacity-20 select-none">🎮</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Challenges */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-neutral-900 flex items-center gap-2">
            <Zap className="text-amber-500" /> Daily Challenges
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'Speed Algebra', reward: '500 XP', time: '2m', color: 'bg-blue-500' },
              { title: 'Geometry Dash', reward: '300 XP', time: '1m', color: 'bg-purple-500' },
              { title: 'Trig Master', reward: '800 XP', time: '5m', color: 'bg-emerald-500' },
              { title: 'Mental Math', reward: '200 XP', time: '30s', color: 'bg-rose-500' },
            ].map((challenge, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-neutral-200 hover:border-amber-500 transition-all cursor-pointer group">
                <div className={cn("w-12 h-12 rounded-xl mb-4 flex items-center justify-center text-white", challenge.color)}>
                  <Star size={24} />
                </div>
                <h3 className="font-bold text-neutral-900 mb-1">{challenge.title}</h3>
                <div className="flex items-center justify-between text-sm text-neutral-500">
                  <span>{challenge.reward}</span>
                  <span className="flex items-center gap-1"><Timer size={14} /> {challenge.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm">
          <h2 className="text-xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
            <Trophy className="text-amber-500" /> Leaderboard
          </h2>
          <div className="space-y-4">
            {leaderboard.map((user, i) => (
              <div key={i} className={cn(
                "flex items-center gap-4 p-3 rounded-xl transition-colors",
                i === 0 ? "bg-amber-50" : "hover:bg-neutral-50"
              )}>
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm",
                  i === 0 ? "bg-amber-500 text-white" : "bg-neutral-100 text-neutral-500"
                )}>
                  {user.rank}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-neutral-900">{user.name}</p>
                  <p className="text-xs text-neutral-500">{user.points} Points</p>
                </div>
                {i === 0 && <Star className="text-amber-500" size={16} />}
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 text-sm font-medium text-neutral-600 bg-neutral-100 rounded-xl hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2">
            <Users size={16} /> View All Players
          </button>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
