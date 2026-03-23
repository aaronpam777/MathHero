/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Calendar, 
  BookOpen, 
  Clock, 
  ChevronRight, 
  Trophy,
  Search,
  Filter
} from 'lucide-react';

interface CBTExamsProps {
  onStartExam: (exam: any) => void;
}

export default function CBTExams({ onStartExam }: CBTExamsProps) {
  const [view, setView] = useState<'year' | 'topic'>('year');
  const [searchQuery, setSearchQuery] = useState('');

  const examsByYear = [
    { id: 'waec-2023', title: 'WAEC 2023 Mathematics', year: 2023, questions: 50, time: '120 mins', difficulty: 'Hard', type: 'Full Exam' },
    { id: 'neco-2023', title: 'NECO 2023 Mathematics', year: 2023, questions: 60, time: '150 mins', difficulty: 'Hard', type: 'Full Exam' },
    { id: 'waec-2022', title: 'WAEC 2022 Mathematics', year: 2022, questions: 50, time: '120 mins', difficulty: 'Medium', type: 'Full Exam' },
    { id: 'jamb-2023', title: 'JAMB 2023 Mathematics', year: 2023, questions: 40, time: '60 mins', difficulty: 'Hard', type: 'Full Exam' },
    { id: 'waec-2021', title: 'WAEC 2021 Mathematics', year: 2021, questions: 50, time: '120 mins', difficulty: 'Medium', type: 'Full Exam' },
  ];

  const examsByTopic = [
    { id: 'algebra-mastery', title: 'Algebra Mastery Test', topic: 'Algebra', questions: 20, time: '45 mins', difficulty: 'Medium', type: 'Topic Based' },
    { id: 'geometry-basics', title: 'Geometry Fundamentals', topic: 'Geometry', questions: 15, time: '30 mins', difficulty: 'Easy', type: 'Topic Based' },
    { id: 'trig-advanced', title: 'Trigonometry Challenge', topic: 'Trigonometry', questions: 25, time: '60 mins', difficulty: 'Hard', type: 'Topic Based' },
    { id: 'stats-prob', title: 'Statistics & Probability', topic: 'Statistics', questions: 20, time: '40 mins', difficulty: 'Medium', type: 'Topic Based' },
    { id: 'calculus-intro', title: 'Introduction to Calculus', topic: 'Calculus', questions: 15, time: '45 mins', difficulty: 'Hard', type: 'Topic Based' },
  ];

  const filteredExams = (view === 'year' ? examsByYear : examsByTopic).filter(exam => 
    exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (exam as any).topic?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="bg-white p-10 rounded-[3rem] border border-blue-50 shadow-sm relative overflow-hidden group">
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">CBT Exam Center</h2>
              <p className="text-slate-500 text-lg font-medium">Practice with real past questions and topic-specific tests.</p>
            </div>
            
            <div className="flex bg-slate-100 p-2 rounded-2xl shadow-inner">
              <button 
                onClick={() => setView('year')}
                className={`flex items-center gap-2 px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs transition-all ${view === 'year' ? 'bg-white text-blue-600 shadow-xl' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <Calendar size={18} />
                By Year
              </button>
              <button 
                onClick={() => setView('topic')}
                className={`flex items-center gap-2 px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs transition-all ${view === 'topic' ? 'bg-white text-indigo-600 shadow-xl' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <BookOpen size={18} />
                By Topic
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-10 relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={24} />
            <input 
              type="text"
              placeholder={view === 'year' ? "Search by year or exam body (e.g. WAEC 2023)..." : "Search by topic (e.g. Algebra)..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-[2rem] py-5 pl-14 pr-6 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-lg font-medium placeholder:text-slate-400"
            />
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 blur-3xl rounded-full -mr-48 -mt-48 transition-transform group-hover:scale-110" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 blur-3xl rounded-full -ml-32 -mb-32" />
      </div>

      {/* Exams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredExams.map((exam) => (
          <div 
            key={exam.id} 
            className={cn(
              "bg-white border rounded-[3rem] p-10 transition-all group hover:shadow-2xl hover:-translate-y-2 flex flex-col relative overflow-hidden",
              view === 'year' ? "hover:border-blue-500 border-blue-50" : "hover:border-indigo-500 border-indigo-50"
            )}
          >
            <div className="flex items-center justify-between mb-8">
              <div className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${
                exam.difficulty === 'Hard' ? 'bg-rose-50 text-rose-600' : 
                exam.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600' : 
                'bg-emerald-50 text-emerald-600'
              }`}>
                {exam.difficulty}
              </div>
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm",
                view === 'year' ? "bg-blue-50 text-blue-600" : "bg-indigo-50 text-indigo-600"
              )}>
                {view === 'year' ? <Calendar size={24} /> : <BookOpen size={24} />}
              </div>
            </div>

            <h3 className="text-2xl font-black text-slate-900 mb-6 leading-tight tracking-tight group-hover:text-blue-600 transition-colors">
              {exam.title}
            </h3>

            <div className="space-y-4 mb-10 flex-grow">
              <div className="flex items-center gap-4 text-sm font-bold text-slate-500">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                  <Trophy size={20} />
                </div>
                <span>{exam.questions} Questions</span>
              </div>
              <div className="flex items-center gap-4 text-sm font-bold text-slate-500">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
                  <Clock size={20} />
                </div>
                <span>{exam.time}</span>
              </div>
            </div>

            <button 
              onClick={() => onStartExam(exam)}
              className={cn(
                "w-full py-5 text-white rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all shadow-xl",
                view === 'year' ? "bg-blue-600 hover:bg-blue-500 shadow-blue-500/20" : "bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20"
              )}
            >
              Start Exam
              <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        ))}
      </div>

      {filteredExams.length === 0 && (
        <div className="text-center py-24 bg-white rounded-[3rem] border border-blue-50 shadow-sm">
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-300">
            <Search size={48} />
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">No exams found</h3>
          <p className="text-slate-500 text-lg font-medium">Try adjusting your search or switching categories.</p>
        </div>
      )}
    </div>
  );
}

// Helper for Tailwind classes
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
