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
  Settings, 
  LogOut,
  Menu,
  X,
  GraduationCap,
  Users
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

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

  const navItems = {
    student: [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'solver', label: 'Question Solver', icon: Calculator },
      { id: 'exams', label: 'CBT Exams', icon: BookOpen },
      { id: 'arcade', label: 'Arcade Mode', icon: Gamepad2 },
      { id: 'tutor', label: 'AI Tutor', icon: MessageSquare },
      { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    ],
    teacher: [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'dashboard', label: 'Class Analytics', icon: LayoutDashboard },
      { id: 'students', label: 'Student Tracking', icon: Users },
      { id: 'questions', label: 'Question Bank', icon: BookOpen },
    ],
    parent: [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'dashboard', label: 'Child Progress', icon: LayoutDashboard },
      { id: 'reports', label: 'Reports', icon: BookOpen },
    ]
  };

  const currentNav = navItems[role as keyof typeof navItems] || navItems.student;

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      {/* Mobile Sidebar Toggle */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-neutral-200 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
              <GraduationCap size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-neutral-900">MathHero.ai</span>
          </div>

          <div className="px-6 mb-6">
            <select 
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setActiveTab('home');
              }}
              className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2 text-xs font-bold uppercase tracking-wider text-neutral-600 outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="student">Student View</option>
              <option value="teacher">Teacher View</option>
              <option value="parent">Parent View</option>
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
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                  activeTab === item.id 
                    ? "bg-emerald-50 text-emerald-700" 
                    : "text-neutral-600 hover:bg-neutral-100"
                )}
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-neutral-200">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-neutral-600 hover:bg-neutral-100 transition-colors">
              <Settings size={20} />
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
        <header className="h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-8">
          <h1 className="text-lg font-semibold text-neutral-900 capitalize">{activeTab}</h1>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-neutral-900">
                {role === 'student' ? 'Aaron Pam' : role === 'teacher' ? 'Mr. Adebayo' : 'Mrs. Pam'}
              </p>
              <p className="text-xs text-neutral-500 capitalize">{role}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-neutral-200 border border-neutral-300" />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
