/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  Calculator, 
  Camera, 
  Upload, 
  Loader2, 
  CheckCircle2, 
  X,
  Send,
  Image as ImageIcon,
  ChevronRight
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export default function QuestionSolver() {
  const [input, setInput] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [isSolving, setIsSolving] = useState(false);
  const [solution, setSolution] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setSolution(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const solveQuestion = async () => {
    if (!input && !image) return;
    
    setIsSolving(true);
    setSolution(null);
    setError(null);

    try {
      const model = "gemini-3.1-pro-preview";
      let contents: any;

      if (image) {
        const base64Data = image.split(',')[1];
        contents = {
          parts: [
            { inlineData: { data: base64Data, mimeType: "image/png" } },
            { text: input || "Please solve the math question in this image step-by-step. Provide clear explanations for each step." }
          ]
        };
      } else {
        contents = `Solve this math question step-by-step with clear explanations: ${input}`;
      }

      const response = await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction: "You are Master Tortoise, a wise and expert Nigerian Mathematics teacher. Solve questions step-by-step using methods common in WAEC/NECO exams. Use clear, wise, and encouraging language."
        }
      });

      setSolution(response.text || "Sorry, I couldn't generate a solution.");
    } catch (err) {
      console.error("Solver error:", err);
      setError("Failed to solve the question. Please try again or check your internet connection.");
    } finally {
      setIsSolving(false);
    }
  };

  const clearAll = () => {
    setInput('');
    setImage(null);
    setSolution(null);
    setError(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <div className="bg-linear-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-12 rounded-[3rem] shadow-2xl relative overflow-hidden group">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-500/20 rounded-2xl backdrop-blur-md shadow-xl border border-white/10">
              <Calculator size={28} className="text-blue-400" />
            </div>
            <span className="font-black uppercase tracking-[0.2em] text-[10px] text-blue-400">AI Math Solver</span>
          </div>
          <h1 className="text-4xl font-black mb-4 tracking-tight">Step-by-Step Solver</h1>
          <p className="text-slate-300 text-lg max-w-xl leading-relaxed font-medium">
            Type your math problem or snap a photo of it. Our AI will break it down 
            into easy-to-understand steps.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full -mr-48 -mt-48 transition-transform group-hover:scale-110" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 blur-3xl rounded-full -ml-32 -mb-32" />
      </div>

      {/* Input Section */}
      <div className="bg-white p-10 rounded-[3rem] border border-blue-50 shadow-sm space-y-8 hover:shadow-xl transition-all">
        <div className="space-y-4">
          <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Enter Question</label>
          <textarea 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., Solve for x: 3x^2 - 5x + 2 = 0"
            className="w-full h-40 bg-slate-50 border border-slate-200 rounded-[2rem] p-8 text-slate-900 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all resize-none text-lg font-medium placeholder:text-slate-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-3 px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-sm"
          >
            <Camera size={20} className="text-blue-600" />
            Snap Question
          </button>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-3 px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-sm"
          >
            <Upload size={20} className="text-indigo-600" />
            Upload Image
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            accept="image/*" 
            className="hidden" 
          />
          
          <div className="flex-grow" />
          
          {(input || image) && (
            <button 
              onClick={clearAll}
              className="text-slate-400 hover:text-rose-500 font-black uppercase tracking-widest text-xs transition-colors"
            >
              Clear All
            </button>
          )}
          
          <button 
            onClick={solveQuestion}
            disabled={isSolving || (!input && !image)}
            className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center gap-3 disabled:opacity-50 shadow-xl shadow-blue-500/20"
          >
            {isSolving ? <Loader2 className="animate-spin" /> : <Send size={20} />}
            Solve Now
          </button>
        </div>

        {/* Image Preview */}
        {image && (
          <div className="relative w-full max-w-md rounded-[2.5rem] overflow-hidden border-4 border-slate-100 group shadow-2xl">
            <img src={image} alt="Uploaded problem" className="w-full h-auto" />
            <button 
              onClick={() => setImage(null)}
              className="absolute top-4 right-4 p-3 bg-black/50 text-white rounded-full hover:bg-rose-600 transition-colors backdrop-blur-md"
            >
              <X size={20} />
            </button>
          </div>
        )}
      </div>

      {/* Results Section */}
      {isSolving && (
        <div className="bg-white p-16 rounded-[3rem] border border-blue-50 shadow-sm flex flex-col items-center justify-center text-center space-y-6">
          <div className="w-20 h-20 border-4 border-blue-600 border-t-transparent rounded-full animate-spin shadow-xl shadow-blue-500/10" />
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Analyzing your question...</h3>
          <p className="text-slate-500 text-lg font-medium">Our AI teacher is working out the steps for you.</p>
        </div>
      )}

      {error && (
        <div className="bg-rose-50 text-rose-600 p-8 rounded-[2.5rem] border border-rose-100 flex items-center gap-4 shadow-xl shadow-rose-500/5">
          <div className="bg-rose-600 text-white rounded-full p-2 shadow-lg">
            <X size={24} />
          </div>
          <p className="font-black uppercase tracking-widest text-xs">{error}</p>
        </div>
      )}

      {solution && (
        <div className="bg-white p-12 rounded-[3.5rem] border border-blue-50 shadow-sm space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700 hover:shadow-2xl transition-all">
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-50 pb-8 gap-6">
            <h2 className="text-3xl font-black text-slate-900 flex items-center gap-4 tracking-tight">
              <div className="p-3 bg-blue-50 rounded-2xl text-blue-600 shadow-sm">
                <CheckCircle2 size={32} />
              </div>
              Step-by-Step Solution
            </h2>
            <div className="bg-blue-50 text-blue-700 px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-sm self-start md:self-auto">
              Verified Method
            </div>
          </div>
          
          <div className="prose prose-slate max-w-none markdown-body prose-headings:font-black prose-headings:tracking-tight prose-p:font-medium prose-p:text-slate-600 prose-p:leading-relaxed">
            <ReactMarkdown>{solution}</ReactMarkdown>
          </div>

          <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Was this solution helpful?</p>
            <div className="flex gap-6">
              <button className="text-xs font-black text-blue-600 hover:text-blue-700 uppercase tracking-widest transition-colors">Yes, I understand!</button>
              <button className="text-xs font-black text-slate-400 hover:text-slate-500 uppercase tracking-widest transition-colors">Still confused</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
