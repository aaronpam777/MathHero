/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { 
  Camera, 
  Palette, 
  User, 
  Check,
  Upload,
  Trash2,
  LogOut
} from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useTheme } from '../lib/ThemeContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const THEME_COLORS = [
  { id: 'blue', label: 'Classic Blue', color: 'bg-blue-600', ring: 'ring-blue-500' },
  { id: 'emerald', label: 'Vibrant Emerald', color: 'bg-emerald-600', ring: 'ring-emerald-500' },
  { id: 'rose', label: 'Modern Rose', color: 'bg-rose-600', ring: 'ring-rose-500' },
  { id: 'amber', label: 'Warm Amber', color: 'bg-amber-600', ring: 'ring-amber-500' },
  { id: 'indigo', label: 'Deep Indigo', color: 'bg-indigo-600', ring: 'ring-indigo-500' },
  { id: 'purple', label: 'Royal Purple', color: 'bg-purple-600', ring: 'ring-purple-500' },
] as const;

export default function Settings() {
  const { themeColor, setThemeColor, avatar, setAvatar } = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) { // 1MB limit
        alert('Image size should be less than 1MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Settings</h1>
        <p className="text-slate-500 font-medium">Customize your MathHero.ai experience</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Profile Settings */}
        <div className="bg-white p-10 rounded-[3rem] border border-blue-50 shadow-xl shadow-blue-500/5 space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
              <User size={24} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Profile Avatar</h2>
          </div>

          <div className="flex flex-col items-center gap-6">
            <div className="relative group">
              <div className="w-40 h-40 rounded-full bg-slate-100 border-4 border-white shadow-2xl overflow-hidden flex items-center justify-center">
                {avatar ? (
                  <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <User size={64} className="text-slate-300" />
                )}
              </div>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-2 right-2 p-3 bg-blue-600 text-white rounded-full shadow-xl hover:bg-blue-700 transition-all transform hover:scale-110"
              >
                <Camera size={20} />
              </button>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-800 transition-all"
              >
                <Upload size={16} /> Upload Image
              </button>
              {avatar && (
                <button 
                  onClick={() => setAvatar(null)}
                  className="flex items-center gap-2 px-6 py-3 bg-rose-50 text-rose-600 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-rose-100 transition-all"
                >
                  <Trash2 size={16} /> Remove
                </button>
              )}
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              className="hidden" 
            />
            <p className="text-xs text-slate-400 font-medium">JPG, PNG or GIF. Max size 1MB.</p>
          </div>
        </div>

        {/* Theme Settings */}
        <div className="bg-white p-10 rounded-[3rem] border border-blue-50 shadow-xl shadow-blue-500/5 space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600">
              <Palette size={24} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">App Theme</h2>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {THEME_COLORS.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setThemeColor(theme.id as any)}
                className={cn(
                  "flex items-center gap-3 p-4 rounded-2xl border-2 transition-all group",
                  themeColor === theme.id 
                    ? "border-slate-900 bg-slate-50" 
                    : "border-slate-100 hover:border-slate-200"
                )}
              >
                <div className={cn("w-8 h-8 rounded-lg shadow-sm flex items-center justify-center text-white", theme.color)}>
                  {themeColor === theme.id && <Check size={16} strokeWidth={3} />}
                </div>
                <span className={cn(
                  "text-sm font-black tracking-tight",
                  themeColor === theme.id ? "text-slate-900" : "text-slate-500"
                )}>
                  {theme.label}
                </span>
              </button>
            ))}
          </div>

          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
            <p className="text-sm text-slate-600 font-medium leading-relaxed">
              Changing the theme will update the primary colors across the entire application interface.
            </p>
          </div>
        </div>

        {/* Account Settings */}
        <div className="bg-white p-10 rounded-[3rem] border border-red-50 shadow-xl shadow-red-500/5 space-y-8 md:col-span-2">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-red-600">
              <LogOut size={24} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Account</h2>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-red-50/50 rounded-3xl border border-red-100">
            <div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">Sign Out</h3>
              <p className="text-sm text-slate-600 font-medium">Log out of your account on this device.</p>
            </div>
            <button 
              onClick={() => signOut(auth)}
              className="flex items-center gap-2 px-8 py-4 bg-red-600 text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-red-700 transition-all shadow-lg shadow-red-200"
            >
              <LogOut size={20} /> Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
