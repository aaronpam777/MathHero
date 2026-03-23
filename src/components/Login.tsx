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
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white p-12 rounded-[2.5rem] border border-neutral-200 shadow-2xl text-center">
        <div className="w-20 h-20 bg-emerald-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-8 shadow-lg shadow-emerald-200">
          <GraduationCap size={40} />
        </div>
        <h1 className="text-3xl font-black text-neutral-900 mb-4 tracking-tight">MathHero.ai</h1>
        <p className="text-neutral-500 mb-12 leading-relaxed">
          The ultimate AI-powered math learning platform for Nigerian secondary school students.
        </p>
        
        <button 
          onClick={handleLogin}
          className="w-full bg-neutral-900 text-white py-5 rounded-2xl font-bold hover:bg-neutral-800 transition-all flex items-center justify-center gap-3 group shadow-xl"
        >
          <div className="bg-white p-1 rounded-full group-hover:scale-110 transition-transform">
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
          </div>
          Sign in with Google
        </button>

        <p className="mt-12 text-xs text-neutral-400 uppercase tracking-widest font-bold">
          Empowering Nigerian Students
        </p>
      </div>
    </div>
  );
}
