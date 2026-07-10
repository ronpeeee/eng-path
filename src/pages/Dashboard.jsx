import React from 'react';
import { useApp } from '../context/AppContext';
// แก้ไขบรรทัด import ใน src/pages/Dashboard.jsx ให้เป็นดังนี้:
import { Award, Flame, Calendar, BookOpen, Star, Rocket, Trophy, ChevronRight, Zap, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { userProfile, setCurrentView } = useApp();

  const dailyMissions = [
    { id: 1, title: 'Perform 3D Flashcard Loop Loop', reward: '50 XP', completed: true },
    { id: 2, title: 'Execute AI Vocalization Simulation', reward: '120 XP', completed: false },
    { id: 3, title: 'Review 5 Lexical Notebook Nodes', reward: '30 XP', completed: false }
  ];

  const competitiveRanks = [
    { rank: 1, name: 'Sophia Sterling', xp: 4890, active: false },
    { rank: 2, name: 'Marcus Vance', xp: 3120, active: false },
    { rank: 3, name: 'Alex Mercer (You)', xp: 2450, active: true },
    { rank: 4, name: 'Elena Rostova', xp: 2110, active: false }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Workspace Greeting Grid Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white mb-8 border border-slate-800 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight">Welcome back, {userProfile.name}</h1>
          <p className="text-slate-400 text-sm max-w-md">Your active CEFR profile node is tracked at level <span className="text-purple-400 font-bold">{userProfile.level}</span>. You are outpacing 84% of concurrent platforms.</p>
        </div>
        <button 
          onClick={() => setCurrentView('roadmap')}
          className="px-5 py-3 bg-[#6C63FF] hover:bg-[#5b52ee] rounded-xl text-xs font-bold tracking-wide flex items-center gap-2 shadow-lg shadow-purple-500/20 transition-all self-stretch md:self-auto justify-center"
        >
          Resume Learning Path <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main Structural Layout Blocks */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Analytics Hub Left & Mid Subgrid */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Custom SVG Data Performance Curve */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-md font-bold text-slate-800 dark:text-slate-100">Study Time Analytics Matrix</h3>
                <p className="text-xs text-slate-400">Weekly operational distribution loop.</p>
              </div>
              <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#6C63FF]" /> Core Study</div>
                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Speech Gen</div>
              </div>
            </div>

            {/* Structured Metric SVG Engine */}
            <div className="w-full h-48 bg-slate-50 dark:bg-slate-950 rounded-2xl relative flex items-end p-4 border border-slate-100 dark:border-slate-900">
              <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6C63FF" stopOpacity="0.2"/>
                    <stop offset="100%" stopColor="#6C63FF" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                <path d="M 0,80 Q 20,40 40,55 T 80,20 T 100,10 L 100,100 L 0,100 Z" fill="url(#chartGlow)" />
                <path d="M 0,80 Q 20,40 40,55 T 80,20 T 100,10" fill="none" stroke="#6C63FF" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {/* Dynamic Coordinate Timestamps */}
              <div className="w-full flex justify-between text-[10px] text-slate-400 font-mono z-10 px-2">
                <span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span>
              </div>
            </div>
          </div>

          {/* Core Daily Missions Dashboard Track */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl shadow-sm space-y-4">
            <h3 className="text-md font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Rocket className="w-5 h-5 text-purple-500" /> Active Daily Missions Tracker
            </h3>
            <div className="grid gap-3">
              {dailyMissions.map((mission) => (
                <div 
                  key={mission.id} 
                  className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${
                    mission.completed 
                      ? 'bg-emerald-50/30 dark:bg-emerald-950/10 border-emerald-500/20 opacity-70' 
                      : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                      mission.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300'
                    }`}>
                      {mission.completed && <CheckCircle2 className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span className={`text-sm font-medium ${mission.completed ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-200'}`}>
                      {mission.title}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-purple-500 bg-purple-50 dark:bg-purple-950/40 px-2.5 py-1 rounded-lg">
                    {mission.reward}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Gamified Sidebar Analytics Panel Right */}
        <div className="space-y-8">
          
          {/* Gamified League Matrix Component */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl shadow-sm space-y-4">
            <h3 className="text-md font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" /> Ruby Competition Tier Leaderboard
            </h3>
            <div className="space-y-2">
              {competitiveRanks.map((user) => (
                <div 
                  key={user.rank} 
                  className={`p-3.5 rounded-2xl flex items-center justify-between border transition-all ${
                    user.active 
                      ? 'border-[#6C63FF] bg-purple-50/50 dark:bg-purple-950/20 font-semibold' 
                      : 'border-transparent bg-slate-50/50 dark:bg-slate-800/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 text-center font-mono text-sm font-bold ${
                      user.rank === 1 ? 'text-amber-500' : user.rank === 2 ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      #{user.rank}
                    </span>
                    <span className="text-sm text-slate-700 dark:text-slate-200">{user.name}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-500 font-mono">{user.xp} XP</span>
                </div>
              ))}
            </div>
          </div>

          {/* Spaced-Repetition System Core Statistics Widget */}
          <div className="p-6 bg-gradient-to-tr from-purple-600 to-[#6C63FF] text-white rounded-3xl shadow-xl relative overflow-hidden">
            <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
              <Zap className="w-40 h-40 stroke-[3]" />
            </div>
            <h4 className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">System Memory Algorithm</h4>
            <h3 className="text-xl font-extrabold mb-4">Retention Integrity Matrix</h3>
            <div className="space-y-3 relative z-10">
              <div>
                <div className="flex justify-between text-xs mb-1 opacity-90">
                  <span>Active Lexical Long-Term Nodes</span>
                  <span className="font-bold">420 / 500 words</span>
                </div>
                <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full" style={{ width: '84%' }} />
                </div>
              </div>
              <p className="text-xs opacity-80 leading-relaxed pt-2">Our algorithmic system loops priority target keywords back into active cycles within 48 hours to ensure zero network retention decay.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}