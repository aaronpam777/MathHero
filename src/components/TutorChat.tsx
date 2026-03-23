/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles,
  RefreshCw,
  Lightbulb
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { chatWithTutor } from '../services/aiService';
import { ChatMessage } from '../types';

export default function TutorChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      content: "Hello! I'm MathHero.ai, your personal math tutor. How can I help you today? You can ask me to explain a topic, solve a problem, or give you a hint!",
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
    <div className="h-[calc(100vh-12rem)] flex flex-col bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-neutral-100 bg-neutral-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
            <Bot size={24} />
          </div>
          <div>
            <h2 className="font-bold text-neutral-900">MathHero.ai Tutor</h2>
            <p className="text-xs text-emerald-600 flex items-center gap-1">
              <Sparkles size={12} /> Online & Ready to help
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setStoryMode(!storyMode)}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all border",
              storyMode 
                ? "bg-amber-50 border-amber-200 text-amber-700 shadow-sm" 
                : "bg-white border-neutral-200 text-neutral-400 hover:border-amber-200 hover:text-amber-600"
            )}
            title="Toggle Nigerian Storytelling Mode"
          >
            <Sparkles size={14} className={storyMode ? "animate-pulse" : ""} />
            Story Mode {storyMode ? "ON" : "OFF"}
          </button>
          <button 
            onClick={() => setMessages([messages[0]])}
            className="p-2 text-neutral-400 hover:text-neutral-600 transition-colors"
            title="Clear Chat"
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={cn(
              "flex gap-4 max-w-[85%]",
              msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
              msg.role === 'user' ? "bg-neutral-900 text-white" : "bg-emerald-100 text-emerald-700"
            )}>
              {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
            </div>
            <div className={cn(
              "p-4 rounded-2xl text-sm leading-relaxed",
              msg.role === 'user' 
                ? "bg-neutral-900 text-white rounded-tr-none" 
                : "bg-neutral-100 text-neutral-800 rounded-tl-none"
            )}>
              <div className="markdown-body">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4 max-w-[85%]">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Bot size={18} />
            </div>
            <div className="bg-neutral-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
              <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce [animation-delay:0.2s]" />
              <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-neutral-100 bg-neutral-50">
        <div className="flex gap-2 mb-3">
          {['Explain Pythagoras Theorem', 'Help with Algebra', 'Give me a hint'].map((hint) => (
            <button
              key={hint}
              onClick={() => setInput(hint)}
              className="text-xs font-medium text-neutral-600 bg-white border border-neutral-200 px-3 py-1.5 rounded-full hover:border-emerald-500 hover:text-emerald-600 transition-colors flex items-center gap-1"
            >
              <Lightbulb size={12} /> {hint}
            </button>
          ))}
        </div>
        <div className="relative">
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
            className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 pr-12 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none resize-none min-h-[50px] max-h-[150px]"
            rows={1}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 bottom-2 p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
