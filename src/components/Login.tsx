/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  GraduationCap, 
  Sword, 
  Shield, 
  Zap, 
  Sparkles, 
  Trophy, 
  Star,
  Mail,
  Lock,
  ArrowRight,
  Plus,
  Divide,
  Percent
} from 'lucide-react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../firebase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes, we'll just log the attempt
    console.log("Email login attempt:", email);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Immersive "Math Arena" Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2000" 
          alt="Futuristic Classroom Arena" 
          className="w-full h-full object-cover opacity-30 scale-105 animate-pulse duration-[15s]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/70 to-blue-900/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />
      </div>

      {/* Floating Glowing Math Symbols (Power-ups) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { Icon: Plus, color: 'text-blue-400', top: '15%', left: '10%', delay: '0s', size: 40 },
          { Icon: Divide, color: 'text-purple-400', top: '25%', left: '85%', delay: '2s', size: 32 },
          { Icon: Percent, color: 'text-emerald-400', top: '75%', left: '15%', delay: '1s', size: 36 },
          { label: '∑', color: 'text-amber-400', top: '65%', left: '80%', delay: '3s', size: 'text-4xl' },
          { label: 'π', color: 'text-rose-400', top: '45%', left: '5%', delay: '4s', size: 'text-5xl' },
          { label: '√', color: 'text-indigo-400', top: '10%', left: '70%', delay: '5s', size: 'text-4xl' },
        ].map((item, i) => (
          <div 
            key={i}
            className={`absolute animate-float ${item.color} opacity-40 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]`}
            style={{ 
              top: item.top, 
              left: item.left, 
              animationDelay: item.delay,
              animationDuration: '6s'
            }}
          >
            {'Icon' in item ? <item.Icon size={item.size as number} /> : <span className={`${item.size} font-black`}>{item.label}</span>}
          </div>
        ))}
      </div>

      {/* Main Login Container */}
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white/5 backdrop-blur-3xl rounded-[4rem] border border-white/10 shadow-[0_0_100px_rgba(37,99,235,0.15)] overflow-hidden relative z-10">
        
        {/* Left Side: Hero Content */}
        <div className="p-12 lg:p-16 flex flex-col justify-center bg-linear-to-br from-blue-600/10 to-purple-600/10 border-r border-white/5">
          <div className="mb-10">
            <div className="w-20 h-20 bg-linear-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center text-white mb-8 shadow-2xl shadow-blue-500/40">
              <GraduationCap size={40} />
            </div>
            <h1 className="text-5xl font-black text-white mb-6 tracking-tighter leading-tight">
              Unlock Your <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-400">Math Powers</span>
            </h1>
            <p className="text-xl font-bold text-blue-200 mb-4">From WAEC to JAMB, every equation is a challenge… every solution makes you stronger.</p>
            <p className="text-slate-400 text-lg font-medium">Scan. Solve. Conquer. Become a <span className="text-white font-black">MathHero</span>.</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 overflow-hidden">
                  <img src={`https://picsum.photos/seed/hero${i}/100/100`} alt="Hero" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
            <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Join the Arena</p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="p-12 lg:p-16 bg-white/5 flex flex-col justify-center">
          <h2 className="text-2xl font-black text-white mb-8 tracking-tight">Enter the Arena</h2>
          
          <form onSubmit={handleEmailLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email / Phone</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input 
                  type="text" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="hero@mathhero.ai"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                type="submit"
                className="bg-blue-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-500 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-blue-900/20"
              >
                Start Journey <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                type="button"
                className="bg-white/10 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white/20 transition-all"
              >
                Continue Training
              </button>
            </div>
          </form>

          <div className="my-10 flex items-center gap-4">
            <div className="h-px bg-white/10 flex-1" />
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Or Power Up With</span>
            <div className="h-px bg-white/10 flex-1" />
          </div>

          <button 
            onClick={handleGoogleLogin}
            className="w-full bg-white text-slate-900 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-100 transition-all flex items-center justify-center gap-3 shadow-xl"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
            Log in with Google
          </button>

          <p className="mt-10 text-center text-xs text-slate-500 font-medium">
            By entering the arena, you agree to our <br />
            <span className="text-blue-400 cursor-pointer hover:underline">Terms of Service</span> and <span className="text-blue-400 cursor-pointer hover:underline">Privacy Policy</span>
          </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}} />
    </div>
  );
}
