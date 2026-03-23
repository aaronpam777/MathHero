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
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-neutral-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black text-neutral-900 mb-2 tracking-tight">CBT Exam Center</h2>
            <p className="text-neutral-500">Practice with real past questions and topic-specific tests.</p>
          </div>
          
          <div className="flex bg-neutral-100 p-1.5 rounded-2xl">
            <button 
              onClick={() => setView('year')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${view === 'year' ? 'bg-white text-emerald-600 shadow-sm' : 'text-neutral-500 hover:text-neutral-700'}`}
            >
              <Calendar size={18} />
              By Year
            </button>
            <button 
              onClick={() => setView('topic')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${view === 'topic' ? 'bg-white text-emerald-600 shadow-sm' : 'text-neutral-500 hover:text-neutral-700'}`}
            >
              <BookOpen size={18} />
              By Topic
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mt-8 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
          <input 
            type="text"
            placeholder={view === 'year' ? "Search by year or exam body (e.g. WAEC 2023)..." : "Search by topic (e.g. Algebra)..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-50 border border-neutral-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
          />
        </div>
      </div>

      {/* Exams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExams.map((exam) => (
          <div 
            key={exam.id} 
            className="bg-white border border-neutral-200 rounded-[2rem] p-8 hover:border-emerald-500 transition-all group hover:shadow-xl hover:-translate-y-1 flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                exam.difficulty === 'Hard' ? 'bg-rose-50 text-rose-600' : 
                exam.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600' : 
                'bg-emerald-50 text-emerald-600'
              }`}>
                {exam.difficulty}
              </div>
              <div className="text-neutral-400">
                {view === 'year' ? <Calendar size={20} /> : <BookOpen size={20} />}
              </div>
            </div>

            <h3 className="text-xl font-bold text-neutral-900 mb-4 leading-tight group-hover:text-emerald-600 transition-colors">
              {exam.title}
            </h3>

            <div className="space-y-3 mb-8 flex-grow">
              <div className="flex items-center gap-3 text-sm text-neutral-500">
                <div className="w-8 h-8 rounded-lg bg-neutral-50 flex items-center justify-center text-neutral-400">
                  <Trophy size={16} />
                </div>
                <span>{exam.questions} Questions</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-neutral-500">
                <div className="w-8 h-8 rounded-lg bg-neutral-50 flex items-center justify-center text-neutral-400">
                  <Clock size={16} />
                </div>
                <span>{exam.time}</span>
              </div>
            </div>

            <button 
              onClick={() => onStartExam(exam)}
              className="w-full py-4 bg-neutral-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 group-hover:bg-emerald-600 transition-all"
            >
              Start Exam
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        ))}
      </div>

      {filteredExams.length === 0 && (
        <div className="text-center py-20 bg-white rounded-[2.5rem] border border-neutral-200">
          <div className="w-20 h-20 bg-neutral-50 rounded-full flex items-center justify-center mx-auto mb-6 text-neutral-300">
            <Search size={40} />
          </div>
          <h3 className="text-xl font-bold text-neutral-900 mb-2">No exams found</h3>
          <p className="text-neutral-500">Try adjusting your search or switching categories.</p>
        </div>
      )}
    </div>
  );
}
