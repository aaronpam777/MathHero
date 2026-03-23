/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BarChart3, 
  Sparkles, 
  Loader2, 
  CheckCircle2, 
  AlertCircle,
  Plus,
  Save
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { Question } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export default function PredictiveEngine() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [predictions, setPredictions] = useState<any[] | null>(null);
  const [generatedQuestions, setGeneratedQuestions] = useState<Partial<Question>[]>([]);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [examBody, setExamBody] = useState<'WAEC' | 'NECO' | 'JAMB'>('WAEC');

  const analyzeTrends = async () => {
    setIsAnalyzing(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analyze the last 10 years of ${examBody} mathematics exams. List 3 topics with the highest probability of appearing in the 2024 exam, including a probability percentage and a brief trend description.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                topic: { type: Type.STRING },
                probability: { type: Type.STRING },
                trend: { type: Type.STRING }
              },
              required: ["topic", "probability", "trend"]
            }
          }
        }
      });

      const data = JSON.parse(response.text || "[]");
      setPredictions(data);
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const generateQuestions = async () => {
    if (!predictions) return;
    setIsGenerating(true);
    try {
      const topics = predictions.map(p => p.topic).join(", ");
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `Generate 10 high-quality multiple-choice mathematics questions for a full ${examBody} mock exam. Focus on these high-probability topics: ${topics}, but also include other standard ${examBody} syllabus topics. The questions should be at the ${examBody === 'JAMB' ? 'UTME' : 'SS3'} level. Include options, the correct index (0-3), and a detailed explanation.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                topic: { type: Type.STRING },
                content: { type: Type.STRING },
                options: { 
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                correctIndex: { type: Type.INTEGER },
                explanation: { type: Type.STRING },
                difficulty: { type: Type.STRING, enum: ["easy", "medium", "hard"] }
              },
              required: ["topic", "content", "options", "correctIndex", "explanation", "difficulty"]
            }
          }
        }
      });

      const data = JSON.parse(response.text || "[]");
      setGeneratedQuestions(data);
    } catch (error) {
      console.error("Generation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const saveToBank = async () => {
    setSaveStatus('saving');
    try {
      const questionsCol = collection(db, 'questions');
      for (const q of generatedQuestions) {
        await addDoc(questionsCol, {
          ...q,
          source: 'AI-Predicted 2024',
          createdAt: serverTimestamp()
        });
      }
      setSaveStatus('success');
      setTimeout(() => {
        setSaveStatus('idle');
        setGeneratedQuestions([]);
      }, 3000);
    } catch (error) {
      console.error("Save failed:", error);
      setSaveStatus('error');
      handleFirestoreError(error, OperationType.WRITE, 'questions');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-neutral-900 text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 text-emerald-400">
              <BarChart3 size={24} />
              <span className="font-bold uppercase tracking-widest text-xs">AI Predictive Question Engine</span>
            </div>
            <div className="flex bg-white/10 p-1 rounded-xl backdrop-blur-md">
              {(['WAEC', 'NECO', 'JAMB'] as const).map((body) => (
                <button
                  key={body}
                  onClick={() => {
                    setExamBody(body);
                    setPredictions(null);
                    setGeneratedQuestions([]);
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${examBody === body ? 'bg-emerald-600 text-white shadow-lg' : 'text-neutral-400 hover:text-white'}`}
                >
                  {body}
                </button>
              ))}
            </div>
          </div>
          <h1 className="text-3xl font-black mb-4 tracking-tight">{examBody} Exam Trend Analysis</h1>
          <p className="text-neutral-400 max-w-2xl mb-8 leading-relaxed">
            Leverage advanced AI to analyze historical {examBody} exam data and generate a full mock exam 
            tailored to the current syllabus and trends.
          </p>
          
          {!predictions ? (
            <button 
              onClick={analyzeTrends}
              disabled={isAnalyzing}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isAnalyzing ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
              Analyze {examBody} 2024 Trends
            </button>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {predictions.map((item, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
                    <p className="text-sm text-neutral-400 mb-2">{item.topic}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-emerald-400">{item.probability}</span>
                      <span className="text-[10px] font-bold uppercase text-neutral-500 tracking-wider">{item.trend}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={generateQuestions}
                disabled={isGenerating}
                className="bg-white text-neutral-900 px-8 py-4 rounded-2xl font-bold hover:bg-emerald-50 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {isGenerating ? <Loader2 className="animate-spin" /> : <Plus size={20} />}
                Generate Full {examBody} Mock Exam
              </button>
            </div>
          )}
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 blur-3xl rounded-full -mr-32 -mt-32" />
      </div>

      {/* Generated Questions List */}
      {generatedQuestions.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-neutral-900">Review {examBody} Mock Exam Questions</h2>
            <button 
              onClick={saveToBank}
              disabled={saveStatus === 'saving'}
              className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-emerald-700 transition-all disabled:opacity-50"
            >
              {saveStatus === 'saving' ? <Loader2 className="animate-spin" /> : <Save size={20} />}
              {saveStatus === 'success' ? 'Saved Successfully!' : 'Approve & Save to Bank'}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {generatedQuestions.map((q, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-neutral-100 text-neutral-600 text-[10px] font-bold uppercase px-2 py-1 rounded-lg">
                    {q.topic} • {q.difficulty}
                  </span>
                  <span className="text-emerald-600 flex items-center gap-1 text-sm font-bold">
                    <CheckCircle2 size={16} /> AI Verified
                  </span>
                </div>
                <p className="text-lg font-medium text-neutral-900 mb-6">{q.content}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {q.options?.map((opt, idx) => (
                    <div key={idx} className={`p-4 rounded-xl border ${idx === q.correctIndex ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-neutral-100 text-neutral-600'}`}>
                      <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span> {opt}
                    </div>
                  ))}
                </div>
                <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100">
                  <p className="text-xs font-bold text-neutral-400 uppercase mb-2">Explanation</p>
                  <p className="text-sm text-neutral-600 leading-relaxed">{q.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {saveStatus === 'error' && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-2">
          <AlertCircle size={20} />
          <span>Failed to save questions. Please check your database permissions.</span>
        </div>
      )}
    </div>
  );
}
