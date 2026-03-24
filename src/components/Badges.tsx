/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Award, 
  Star, 
  Zap, 
  Target, 
  Clock, 
  Flame, 
  Shield, 
  Trophy,
  Lock,
  CheckCircle2
} from 'lucide-react';
import { useTheme } from '../lib/ThemeContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const badges = [
  {
    id: 'early_bird',
    title: 'Early Bird',
    description: 'Complete a math challenge before 8:00 AM.',
    icon: Clock,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    unlocked: true,
    progress: 100,
    date: 'Mar 12, 2024'
  },
  {
    id: 'streak_7',
    title: '7-Day Streak',
    description: 'Study math for 7 consecutive days.',
    icon: Flame,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    unlocked: true,
    progress: 100,
    date: 'Mar 20, 2024'
  },
  {
    id: 'algebra_master',
    title: 'Algebra Master',
    description: 'Score 100% in 5 Algebra mock exams.',
    icon: Target,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    unlocked: true,
    progress: 100,
    date: 'Mar 22, 2024'
  },
  {
    id: 'speed_demon',
    title: 'Speed Demon',
    description: 'Solve 10 questions in under 5 minutes.',
    icon: Zap,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
    unlocked: false,
    progress: 60,
    requirement: '6/10 solved'
  },
  {
    id: 'geometry_pro',
    title: 'Geometry Pro',
    description: 'Master all Geometry topics in your class level.',
    icon: Star,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    unlocked: false,
    progress: 45,
    requirement: '45% mastered'
  },
  {
    id: 'top_10',
    title: 'Top 10 Ranker',
    description: 'Reach the top 10 on the national leaderboard.',
    icon: Trophy,
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    unlocked: false,
    progress: 10,
    requirement: 'Current Rank: 85'
  },
  {
    id: 'exam_warrior',
    title: 'Exam Warrior',
    description: 'Complete 50 full-length CBT mock exams.',
    icon: Shield,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
    unlocked: false,
    progress: 20,
    requirement: '10/50 completed'
  },
  {
    id: 'perfect_score',
    title: 'Perfect Score',
    description: 'Get a perfect score in a national mock exam.',
    icon: Award,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    unlocked: false,
    progress: 0,
    requirement: '0/1 achieved'
  }
];

export default function Badges() {
  const { themeColor } = useTheme();
  
  const unlockedCount = badges.filter(b => b.unlocked).length;
  const totalCount = badges.length;

  return (
    <div className="space-y-12">
      {/* Header Stats */}
      <div className="bg-linear-to-br from-slate-900 to-blue-950 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-3xl rounded-full -ml-32 -mb-32" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-black mb-4 tracking-tight">Achievement Room</h2>
            <p className="text-slate-400 text-lg max-w-md">Collect badges by mastering topics, maintaining streaks, and crushing exams.</p>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="text-center">
              <p className="text-5xl font-black text-white mb-1">{unlockedCount}</p>
              <p className="text-xs font-black text-blue-400 uppercase tracking-widest">Unlocked</p>
            </div>
            <div className="w-px h-16 bg-white/10" />
            <div className="text-center">
              <p className="text-5xl font-black text-slate-500 mb-1">{totalCount}</p>
              <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Total</p>
            </div>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {badges.map((badge) => (
          <div 
            key={badge.id}
            className={cn(
              "group relative bg-white p-8 rounded-[2.5rem] border transition-all duration-500 overflow-hidden",
              badge.unlocked 
                ? "border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2" 
                : "border-slate-100 opacity-75 grayscale-[0.5]"
            )}
          >
            {/* Background Glow */}
            <div className={cn(
              "absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full -mr-16 -mt-16 transition-opacity duration-500",
              badge.unlocked ? "opacity-20" : "opacity-0",
              badge.bg
            )} />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-6">
                <div className={cn(
                  "w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg",
                  badge.bg,
                  badge.color
                )}>
                  {badge.unlocked ? <badge.icon size={32} /> : <Lock size={32} className="text-slate-400" />}
                </div>
                {badge.unlocked && (
                  <div className="bg-emerald-50 text-emerald-600 p-1.5 rounded-full">
                    <CheckCircle2 size={20} />
                  </div>
                )}
              </div>

              <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">{badge.title}</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6">{badge.description}</p>

              {!badge.unlocked && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider">
                    <span className="text-slate-400">Progress</span>
                    <span className="text-slate-600">{badge.requirement}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full transition-all duration-1000", badge.bg.replace('bg-', 'bg-').replace('-50', '-500'))}
                      style={{ width: `${badge.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {badge.unlocked && (
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <span>Unlocked on</span>
                  <span className="text-slate-600">{badge.date}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 text-center space-y-6">
        <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-amber-100">
          <Trophy size={40} />
        </div>
        <h3 className="text-3xl font-black text-slate-900 tracking-tight">Want more badges?</h3>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
          The more you practice, the more you earn. Master new topics and maintain your daily streak to unlock exclusive legendary badges!
        </p>
        <button className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
          Start Practicing Now
        </button>
      </div>
    </div>
  );
}
