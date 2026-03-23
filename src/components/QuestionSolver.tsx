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
          systemInstruction: "You are an expert Nigerian Mathematics teacher. Solve questions step-by-step using methods common in WAEC/NECO exams. Use clear, encouraging language."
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
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-neutral-900 text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4 text-emerald-400">
            <Calculator size={24} />
            <span className="font-bold uppercase tracking-widest text-xs">AI Math Solver</span>
          </div>
          <h1 className="text-3xl font-black mb-4 tracking-tight">Step-by-Step Solver</h1>
          <p className="text-neutral-400 max-w-xl leading-relaxed">
            Type your math problem or snap a photo of it. Our AI will break it down 
            into easy-to-understand steps.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/10 blur-3xl rounded-full -mr-20 -mt-20" />
      </div>

      {/* Input Section */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-neutral-200 shadow-sm space-y-6">
        <div className="space-y-4">
          <label className="text-sm font-bold text-neutral-400 uppercase tracking-widest">Enter Question</label>
          <textarea 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., Solve for x: 3x^2 - 5x + 2 = 0"
            className="w-full h-32 bg-neutral-50 border border-neutral-200 rounded-2xl p-6 text-neutral-900 outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-6 py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-xl font-bold transition-all"
          >
            <Camera size={20} />
            Snap Question
          </button>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-6 py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-xl font-bold transition-all"
          >
            <Upload size={20} />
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
              className="text-neutral-400 hover:text-red-500 font-bold text-sm transition-colors"
            >
              Clear All
            </button>
          )}
          
          <button 
            onClick={solveQuestion}
            disabled={isSolving || (!input && !image)}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isSolving ? <Loader2 className="animate-spin" /> : <Send size={20} />}
            Solve Now
          </button>
        </div>

        {/* Image Preview */}
        {image && (
          <div className="relative w-full max-w-md rounded-2xl overflow-hidden border border-neutral-200 group">
            <img src={image} alt="Uploaded problem" className="w-full h-auto" />
            <button 
              onClick={() => setImage(null)}
              className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Results Section */}
      {isSolving && (
        <div className="bg-white p-12 rounded-[2.5rem] border border-neutral-200 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
          <h3 className="text-xl font-bold text-neutral-900">Analyzing your question...</h3>
          <p className="text-neutral-500">Our AI teacher is working out the steps for you.</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 flex items-center gap-3">
          <X className="bg-red-600 text-white rounded-full p-1" size={24} />
          <p className="font-medium">{error}</p>
        </div>
      )}

      {solution && (
        <div className="bg-white p-10 rounded-[2.5rem] border border-neutral-200 shadow-sm space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-6">
            <h2 className="text-2xl font-black text-neutral-900 flex items-center gap-3">
              <CheckCircle2 className="text-emerald-600" size={32} />
              Step-by-Step Solution
            </h2>
            <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
              Verified Method
            </div>
          </div>
          
          <div className="prose prose-neutral max-w-none markdown-body">
            <ReactMarkdown>{solution}</ReactMarkdown>
          </div>

          <div className="bg-neutral-50 p-6 rounded-2xl border border-neutral-100 flex items-center justify-between">
            <p className="text-sm text-neutral-500 font-medium">Was this solution helpful?</p>
            <div className="flex gap-4">
              <button className="text-sm font-bold text-emerald-600 hover:underline">Yes, I understand!</button>
              <button className="text-sm font-bold text-neutral-400 hover:underline">Still confused</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
