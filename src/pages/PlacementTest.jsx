import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronRight, ShieldAlert, CheckCircle2, Clock, Award, BookOpen, AlertCircle, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ASSESSMENT_MOCK_DATA = [
  {
    id: 1,
    category: 'Grammar Infrastructure',
    question: 'If he ________ harder during his primary developmental cycle, he would have bypassed the A2 framework completely.',
    options: ['studied', 'had studied', 'would study', 'has studied'],
    correct: 1
  },
  {
    id: 2,
    category: 'Idiomatic Nuance',
    question: 'The executive implementation layout works efficiently. Let us "call it a day". What does this context imply?',
    options: ['Schedule an alternative focus window', 'Terminate active execution tasks', 'Initiate structural review protocols', 'Increase baseline workflow throughput'],
    correct: 1
  },
  {
    id: 3,
    category: 'Lexical Precision',
    question: 'The structural modifications performed on the operational database model were highly ________, generating immediate runtime optimization benefits.',
    options: ['redundant', 'salutary', 'ephemeral', 'deleterious'],
    correct: 1
  }
];

export default function PlacementTest() {
  const { setPlacementResults, setUserProfile } = useApp();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(120); // 2-minute examination parameter
  const [isExamCompleted, setIsExamCompleted] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      handleExamTermination();
      return;
    }
    const internalTimer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearTimeout(internalTimer);
  }, [timeLeft]);

  const handleOptionSelection = (optionIndex) => {
    setSelectedAnswers(prev => ({ ...prev, [currentQuestionIndex]: optionIndex }));
  };

  const proceedToNextNode = () => {
    if (currentQuestionIndex < ASSESSMENT_MOCK_DATA.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleExamTermination();
    }
  };

  const handleExamTermination = () => {
    let scoreCalculated = 0;
    ASSESSMENT_MOCK_DATA.forEach((question, index) => {
      if (selectedAnswers[index] === question.correct) {
        scoreCalculated += 1;
      }
    });

    let computedCefr = 'A2';
    if (scoreCalculated === 2) computedCefr = 'B2';
    if (scoreCalculated === 3) computedCefr = 'C1';

    const outputReport = {
      level: computedCefr,
      grammarScore: Math.round((scoreCalculated / ASSESSMENT_MOCK_DATA.length) * 100),
      vocabularyScore: computedCefr === 'C1' ? 92 : computedCefr === 'B2' ? 75 : 45,
      listeningScore: computedCefr === 'C1' ? 88 : computedCefr === 'B2' ? 70 : 50,
      strengths: computedCefr === 'C1' ? ['Advanced Syntax Synthesis', 'Contextual Idiom Decryption'] : ['Basic Sentence Architecture'],
      weaknesses: computedCefr === 'C1' ? ['Phonetic Intonation Scaling'] : ['Subordinate Clause Structuring']
    };

    setPlacementResults(outputReport);
    setUserProfile(prev => ({ ...prev, level: computedCefr }));
    setIsExamCompleted(true);
  };

  const activeQuestion = ASSESSMENT_MOCK_DATA[currentQuestionIndex];
  const progressRatio = ((currentQuestionIndex + 1) / ASSESSMENT_MOCK_DATA.length) * 100;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <AnimatePresence mode="wait">
        {!isExamCompleted ? (
          <motion.div 
            key="exam_block"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 p-8 rounded-3xl shadow-xl"
          >
            {/* Examination Header Metadata */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6C63FF]">
                  {activeQuestion.category}
                </span>
                <h3 className="text-lg font-bold mt-1 text-slate-800 dark:text-slate-200">
                  Question {currentQuestionIndex + 1} of {ASSESSMENT_MOCK_DATA.length}
                </h3>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-rose-50 dark:bg-rose-950/30 rounded-xl text-rose-500 font-mono font-bold text-sm">
                <Clock className="w-4 h-4 animate-pulse" />
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </div>
            </div>

            {/* Dynamic Linear Progress Indicator */}
            <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full mb-8 overflow-hidden">
              <motion.div animate={{ width: `${progressRatio}%` }} className="h-full bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6]" />
            </div>

            {/* Question Text Prompt */}
            <p className="text-xl font-medium text-slate-800 dark:text-slate-100 mb-8 leading-relaxed">
              {activeQuestion.question}
            </p>

            {/* Multiple Choice Execution Matrix */}
            <div className="grid gap-3 mb-8">
              {activeQuestion.options.map((option, idx) => {
                const isSelected = selectedAnswers[currentQuestionIndex] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelection(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between group ${
                      isSelected 
                        ? 'border-[#6C63FF] bg-purple-50/50 dark:bg-purple-950/20 text-[#6C63FF]' 
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="font-medium text-sm">{option}</span>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                      isSelected ? 'border-[#6C63FF] bg-[#6C63FF]' : 'border-slate-300'
                    }`}>
                      {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* View Layer Controls */}
            <div className="flex justify-end">
              <button
                onClick={proceedToNextNode}
                disabled={selectedAnswers[currentQuestionIndex] === undefined}
                className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 text-white font-semibold rounded-xl text-sm flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {currentQuestionIndex === ASSESSMENT_MOCK_DATA.length - 1 ? 'Finish Diagnostic' : 'Next Question'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ) : (
          <DiagnosticResultCard />
        )}
      </AnimatePresence>
    </div>
  );
}

// Inner Component for Diagnostic Summary View
function DiagnosticResultCard() {
  const { placementResults, setCurrentView } = useApp();
  if (!placementResults) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8"
    >
      {/* Target Level Identification Panel */}
      <div className="p-8 rounded-3xl bg-gradient-to-tr from-[#6C63FF] to-[#8B5CF6] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 text-center md:text-left">
          <span className="text-xs font-semibold tracking-wider uppercase opacity-80">CEFR Verification Profile</span>
          <h2 className="text-3xl font-extrabold tracking-tight">Your English Proficiency Level is verified</h2>
          <p className="text-sm opacity-90 max-w-md">Our algorithm has calculated your structural syntax response pathing and compiled a targeted training grid.</p>
        </div>
        <div className="w-28 h-28 shrink-0 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex flex-col items-center justify-center shadow-inner">
          <span className="text-4xl font-black tracking-tighter">{placementResults.level}</span>
          <span className="text-[10px] font-bold tracking-widest uppercase opacity-70 mt-1">Proficiency</span>
        </div>
      </div>

      {/* Numerical Data Matrix Analytics */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { label: 'Grammar Syntax Metrics', value: placementResults.grammarScore, color: 'bg-indigo-500' },
          { label: 'Lexical Capacity Scope', value: placementResults.vocabularyScore, color: 'bg-purple-500' },
          { label: 'Auditory Comprehension Matrix', value: placementResults.listeningScore, color: 'bg-emerald-500' }
        ].map((item, index) => (
          <div key={index} className="p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl space-y-3 shadow-sm">
            <span className="text-xs font-medium text-slate-500">{item.label}</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">{item.value}%</span>
            </div>
            <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className={`h-full ${item.color}`} style={{ width: `${item.value}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Analysis Diagnostics Pillars */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl">
          <h4 className="text-sm font-bold text-emerald-500 flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-4 h-4" /> Syntactic Strengths
          </h4>
          <ul className="space-y-2">
            {placementResults.strengths.map((s, i) => (
              <li key={i} className="text-sm text-slate-600 dark:text-slate-300 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl">
          <h4 className="text-sm font-bold text-rose-500 flex items-center gap-2 mb-4">
            <AlertCircle className="w-4 h-4" /> Structural Development Goals
          </h4>
          <ul className="space-y-2">
            {placementResults.weaknesses.map((w, i) => (
              <li key={i} className="text-sm text-slate-600 dark:text-slate-300 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-500" /> {w}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* AI Automated Personal Recommendation Mapping */}
      <div className="p-6 bg-purple-50/50 dark:bg-purple-950/10 border border-purple-200/40 dark:border-purple-900/30 rounded-2xl">
        <h3 className="text-md font-bold mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#6C63FF]" /> System Generated Curricular Recommendations
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl flex flex-col justify-between group cursor-pointer hover:border-[#6C63FF] transition-all">
            <div>
              <span className="text-[10px] font-bold text-[#6C63FF] uppercase tracking-wider">Level {placementResults.level}</span>
              <h5 className="font-bold text-sm text-slate-800 dark:text-slate-200 mt-0.5">Advanced Complex Idioms & Fluency Structures</h5>
              <p className="text-xs text-slate-400 mt-1">Refine syntax mapping and idiomatic response velocities.</p>
            </div>
            <button className="mt-4 text-xs font-bold text-[#6C63FF] flex items-center gap-1 group-hover:underline">
              Enroll Now <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => setCurrentView('dashboard')}
          className="px-8 py-3.5 bg-slate-900 dark:bg-white dark:text-slate-900 font-bold rounded-xl shadow-md text-sm transition-transform hover:scale-105"
        >
          Initialize Dashboard Hub
        </button>
      </div>
    </motion.div>
  );
}