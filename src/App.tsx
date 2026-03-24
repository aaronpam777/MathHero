/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './firebase';
import Layout from './components/Layout';
import StudentDashboard from './components/StudentDashboard';
import TutorChat from './components/TutorChat';
import ExamInterface from './components/ExamInterface';
import ArcadeMode from './components/ArcadeMode';
import TeacherDashboard from './components/TeacherDashboard';
import ParentDashboard from './components/ParentDashboard';
import AdminDashboard from './components/AdminDashboard';
import PredictiveEngine from './components/PredictiveEngine';
import HomeSelection from './components/HomeSelection';
import Leaderboard from './components/Leaderboard';
import Badges from './components/Badges';
import QuestionSolver from './components/QuestionSolver';
import CBTExams from './components/CBTExams';
import Settings from './components/Settings';
import Login from './components/Login';
import { Question } from './types';

// Mock Questions for Demo
const mockQuestions: Question[] = [
  {
    id: '1',
    topic: 'Algebra',
    difficulty: 'medium',
    content: 'Solve for x: 2x + 5 = 13',
    options: ['x = 4', 'x = 6', 'x = 9', 'x = 3'],
    correctIndex: 0,
    explanation: 'Subtract 5 from both sides: 2x = 8. Divide by 2: x = 4.',
    source: 'WAEC 2023'
  },
  {
    id: '2',
    topic: 'Geometry',
    difficulty: 'easy',
    content: 'What is the sum of angles in a triangle?',
    options: ['90°', '180°', '270°', '360°'],
    correctIndex: 1,
    explanation: 'The sum of interior angles in any triangle is always 180 degrees.',
    source: 'NECO 2022'
  },
  {
    id: '3',
    topic: 'Trigonometry',
    difficulty: 'hard',
    content: 'In a right-angled triangle, if sin θ = 3/5, what is cos θ?',
    options: ['4/5', '3/4', '5/3', '1/2'],
    correctIndex: 0,
    explanation: 'Using Pythagoras theorem (3² + x² = 5²), we find the adjacent side is 4. So cos θ = 4/5.',
    source: 'AI-Predicted'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isExamActive, setIsExamActive] = useState(false);
  const [role, setRole] = useState('student');
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const handleExamComplete = (answers: number[]) => {
    console.log('Exam completed with answers:', answers);
    setIsExamActive(false);
    setActiveTab('dashboard');
  };

  if (!isAuthReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  if (isExamActive) {
    return (
      <div className="min-h-screen bg-neutral-50 p-8">
        <ExamInterface 
          questions={mockQuestions} 
          duration={30} 
          onComplete={handleExamComplete} 
        />
      </div>
    );
  }

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      role={role}
      setRole={setRole}
    >
      {activeTab === 'home' && <HomeSelection onSelect={setActiveTab} role={role} />}
      {activeTab === 'dashboard' && (
        role === 'student' ? <StudentDashboard /> : 
        role === 'teacher' ? <TeacherDashboard onNavigate={setActiveTab} /> : 
        role === 'parent' ? <ParentDashboard /> :
        <AdminDashboard />
      )}
      {activeTab === 'tutor' && <TutorChat />}
      {activeTab === 'solver' && <QuestionSolver />}
      {activeTab === 'leaderboard' && <Leaderboard />}
      {activeTab === 'badges' && <Badges />}
      {activeTab === 'exams' && (
        <CBTExams onStartExam={() => setIsExamActive(true)} />
      )}
      {activeTab === 'arcade' && <ArcadeMode />}
      {activeTab === 'settings' && <Settings />}
      {activeTab === 'students' && <TeacherDashboard onNavigate={setActiveTab} />}
      {activeTab === 'reports' && <ParentDashboard />}
      {activeTab === 'questions' && <PredictiveEngine />}
    </Layout>
  );
}
