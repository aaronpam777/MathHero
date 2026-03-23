/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Send, 
  User, 
  Sparkles,
  RefreshCw,
  Lightbulb,
  Turtle
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { chatWithTutor } from '../services/aiService';
import { ChatMessage } from '../types';

export default function TutorChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      content: "Hi I am master Tortoise, your wise teacher and your maths guide ask me any question, turn on story telling mode if you like stories",
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [storyMode, setStoryMode] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role as 'user' | 'model',
        parts: [{ text: m.content }]
      }));

      const response = await chatWithTutor(history, input, storyMode);
      
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: response || "I'm sorry, I couldn't process that. Could you try again?",
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col bg-white rounded-3xl border border-blue-100 shadow-xl shadow-blue-500/5 overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-blue-50 bg-linear-to-r from-blue-50/50 to-indigo-50/50 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-linear-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
            <Turtle size={28} />
          </div>
          <div>
            <h2 className="font-black text-slate-900 tracking-tight">Master Tortoise</h2>
            <p className="text-xs text-emerald-600 font-bold flex items-center gap-1">
              <Sparkles size={12} className="animate-pulse" /> Wise Teacher Online
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setStoryMode(!storyMode)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all border shadow-sm",
              storyMode 
                ? "bg-amber-50 border-amber-200 text-amber-700" 
                : "bg-white border-slate-200 text-slate-400 hover:border-blue-200 hover:text-blue-600"
            )}
            title="Toggle Nigerian Storytelling Mode"
          >
            <Sparkles size={14} className={storyMode ? "animate-pulse" : ""} />
            Story Mode {storyMode ? "ON" : "OFF"}
          </button>
          <button 
            onClick={() => setMessages([messages[0]])}
            className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
            title="Clear Chat"
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-linear-to-b from-transparent to-blue-50/20">
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={cn(
              "flex gap-4 max-w-[90%]",
              msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm",
              msg.role === 'user' ? "bg-slate-900 text-white" : "bg-emerald-100 text-emerald-700"
            )}>
              {msg.role === 'user' ? <User size={20} /> : <Turtle size={20} />}
            </div>
            <div className={cn(
              "p-5 rounded-[2rem] text-sm leading-relaxed shadow-sm",
              msg.role === 'user' 
                ? "bg-slate-900 text-white rounded-tr-none" 
                : "bg-white border border-blue-50 text-slate-800 rounded-tl-none"
            )}>
              <div className="markdown-body">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4 max-w-[85%]">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-sm">
              <Turtle size={20} />
            </div>
            <div className="bg-white border border-blue-50 p-5 rounded-[2rem] rounded-tl-none flex items-center gap-2 shadow-sm">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 border-t border-blue-50 bg-white">
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2 no-scrollbar">
          {['Explain Pythagoras Theorem', 'Help with Algebra', 'Give me a hint'].map((hint) => (
            <button
              key={hint}
              onClick={() => setInput(hint)}
              className="text-xs font-bold text-slate-600 bg-slate-50 border border-slate-100 px-4 py-2 rounded-full hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all flex items-center gap-2 whitespace-nowrap"
            >
              <Lightbulb size={14} className="text-amber-500" /> {hint}
            </button>
          ))}
        </div>
        <div className="relative group">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask a math question..."
            className="w-full bg-slate-50 border border-slate-200 rounded-[1.5rem] px-6 py-4 pr-14 text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent outline-none resize-none min-h-[60px] max-h-[150px] transition-all"
            rows={1}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-3 bottom-3 p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
