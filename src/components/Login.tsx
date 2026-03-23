/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GraduationCap, LogIn } from 'lucide-react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../firebase';

export default function Login() {
  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 blur-3xl rounded-full -ml-48 -mt-48 animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-400/10 blur-3xl rounded-full -mr-48 -mb-48 animate-pulse delay-700" />
      
      <div className="max-w-md w-full bg-white/95 backdrop-blur-xl p-12 rounded-[3rem] border border-white/20 shadow-2xl text-center relative z-10">
        <div className="w-24 h-24 bg-linear-to-br from-blue-500 to-indigo-600 rounded-[2rem] flex items-center justify-center text-white mx-auto mb-8 shadow-2xl shadow-blue-500/30 transform hover:scale-110 transition-transform duration-300">
          <GraduationCap size={48} />
        </div>
        <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">MathHero.ai</h1>
        <p className="text-slate-500 mb-12 leading-relaxed text-lg">
          The ultimate AI-powered math learning platform for Nigerian secondary school students.
        </p>
        
        <button 
          onClick={handleLogin}
          className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold hover:bg-slate-800 hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group shadow-xl"
        >
          <div className="bg-white p-1.5 rounded-full group-hover:scale-110 transition-transform shadow-sm">
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" />
          </div>
          <span className="text-lg">Sign in with Google</span>
        </button>

        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="h-px bg-slate-200 flex-1" />
          <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-black whitespace-nowrap">
            Empowering Nigerian Students
          </p>
          <div className="h-px bg-slate-200 flex-1" />
        </div>
      </div>
    </div>
  );
}
