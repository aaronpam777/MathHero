/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Home,
  LayoutDashboard, 
  BookOpen, 
  Gamepad2, 
  MessageSquare, 
  Calculator,
  Trophy,
  Settings as SettingsIcon, 
  LogOut,
  Menu,
  X,
  GraduationCap,
  Users,
  Award
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useTheme } from '../lib/ThemeContext';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: string;
  setRole: (role: string) => void;
}

export default function Layout({ children, activeTab, setActiveTab, role, setRole }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { themeColor, avatar } = useTheme();

  const themeColors = {
    blue: {
      primary: 'from-blue-500 to-indigo-600',
      bg: 'bg-blue-50/50',
      border: 'border-blue-100',
      text: 'text-blue-900',
      accent: 'text-blue-600',
      shadow: 'shadow-blue-200',
      navActive: 'text-blue-700 bg-blue-50',
    },
    emerald: {
      primary: 'from-emerald-500 to-teal-600',
      bg: 'bg-emerald-50/50',
      border: 'border-emerald-100',
      text: 'text-emerald-900',
      accent: 'text-emerald-600',
      shadow: 'shadow-emerald-200',
      navActive: 'text-emerald-700 bg-emerald-50',
    },
    rose: {
      primary: 'from-rose-500 to-pink-600',
      bg: 'bg-rose-50/50',
      border: 'border-rose-100',
      text: 'text-rose-900',
      accent: 'text-rose-600',
      shadow: 'shadow-rose-200',
      navActive: 'text-rose-700 bg-rose-50',
    },
    amber: {
      primary: 'from-amber-500 to-orange-600',
      bg: 'bg-amber-50/50',
      border: 'border-amber-100',
      text: 'text-amber-900',
      accent: 'text-amber-600',
      shadow: 'shadow-amber-200',
      navActive: 'text-amber-700 bg-amber-50',
    },
    indigo: {
      primary: 'from-indigo-500 to-violet-600',
      bg: 'bg-indigo-50/50',
      border: 'border-indigo-100',
      text: 'text-indigo-900',
      accent: 'text-indigo-600',
      shadow: 'shadow-indigo-200',
      navActive: 'text-indigo-700 bg-indigo-50',
    },
    purple: {
      primary: 'from-purple-500 to-fuchsia-600',
      bg: 'bg-purple-50/50',
      border: 'border-purple-100',
      text: 'text-purple-900',
      accent: 'text-purple-600',
      shadow: 'shadow-purple-200',
      navActive: 'text-purple-700 bg-purple-50',
    },
  };

  const currentTheme = themeColors[themeColor as keyof typeof themeColors] || themeColors.blue;

  const navItems = {
    student: [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'solver', label: 'Question Solver', icon: Calculator },
      { id: 'exams', label: 'CBT Exams', icon: BookOpen },
      { id: 'arcade', label: 'Arcade Mode', icon: Gamepad2 },
      { id: 'tutor', label: 'AI Tutor', icon: MessageSquare },
      { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
      { id: 'badges', label: 'Badges', icon: Award },
    ],
    teacher: [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'dashboard', label: 'Class Analytics', icon: LayoutDashboard },
    ],
    parent: [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'dashboard', label: 'Child Progress', icon: LayoutDashboard },
    ],
    admin: [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'dashboard', label: 'School Analytics', icon: LayoutDashboard },
    ]
  };

  const currentNav = navItems[role as keyof typeof navItems] || navItems.student;

  const navColors: Record<string, string> = {
    home: "text-neutral-900 bg-neutral-100",
    dashboard: currentTheme.navActive,
    solver: "text-cyan-700 bg-cyan-50",
    exams: "text-emerald-700 bg-emerald-50",
    arcade: "text-purple-700 bg-purple-50",
    tutor: "text-amber-700 bg-amber-50",
    leaderboard: "text-rose-700 bg-rose-50",
    badges: "text-amber-700 bg-amber-50",
    students: "text-indigo-700 bg-indigo-50",
    questions: "text-indigo-700 bg-indigo-50",
    reports: "text-emerald-700 bg-emerald-50",
    settings: currentTheme.navActive,
  };

  return (
    <div className={cn("min-h-screen flex", currentTheme.bg)}>
      {/* Mobile Sidebar Toggle */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-white border-r transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
        currentTheme.border,
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-full flex flex-col bg-linear-to-b from-white to-blue-50/30">
          <div className="p-6 flex items-center gap-3">
            <div className={cn("w-10 h-10 bg-linear-to-br rounded-xl flex items-center justify-center text-white shadow-lg", currentTheme.primary, currentTheme.shadow)}>
              <GraduationCap size={24} />
            </div>
            <span className={cn("font-bold text-xl tracking-tight", currentTheme.text)}>MathHero.ai</span>
          </div>

          <div className="px-6 mb-6">
            <select 
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setActiveTab('home');
              }}
              className={cn("w-full bg-white border rounded-xl px-3 py-2 text-xs font-bold uppercase tracking-wider outline-none focus:ring-2 shadow-sm", currentTheme.border, currentTheme.accent, `focus:ring-${themeColor}-500`)}
            >
              <option value="student">Student View</option>
              <option value="teacher">Teacher View</option>
              <option value="parent">Parent View</option>
              <option value="admin">Admin View</option>
            </select>
          </div>

          <nav className="flex-1 px-4 space-y-1">
            {currentNav.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                  activeTab === item.id 
                    ? navColors[item.id] || currentTheme.navActive 
                    : "text-slate-600 hover:bg-blue-50/50 hover:text-blue-600"
                )}
              >
                <item.icon size={20} className={cn(
                  activeTab === item.id ? "scale-110" : "opacity-70"
                )} />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-blue-50">
            <button 
              onClick={() => {
                setActiveTab('settings');
                setIsSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                activeTab === 'settings' 
                  ? currentTheme.navActive 
                  : "text-slate-600 hover:bg-blue-50/50 hover:text-blue-600"
              )}
            >
              <SettingsIcon size={20} />
              Settings
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors mt-1">
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className={cn("h-16 bg-white/80 backdrop-blur-md border-b flex items-center justify-between px-8 sticky top-0 z-30", currentTheme.border)}>
          <h1 className={cn("text-lg font-bold capitalize tracking-tight", currentTheme.text)}>{activeTab}</h1>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900">
                {role === 'student' ? 'Aaron Pam' : role === 'teacher' ? 'Mr. Adebayo' : role === 'parent' ? 'Mrs. Pam' : 'School Admin'}
              </p>
              <p className={cn("text-xs font-medium capitalize", currentTheme.accent)}>{role}</p>
            </div>
            <div className={cn("w-10 h-10 rounded-full border flex items-center justify-center font-bold overflow-hidden bg-linear-to-br", currentTheme.border, currentTheme.accent, `from-${themeColor}-100 to-indigo-100`)}>
              {avatar ? (
                <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                role[0].toUpperCase()
              )}
            </div>
          </div>
        </header>

        <div className={cn("flex-1 overflow-y-auto p-8 bg-linear-to-br from-transparent via-white to-indigo-50/30")}>
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
