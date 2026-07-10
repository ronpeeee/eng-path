import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, CheckCircle, Compass, ShieldCheck, Zap, Users, Star, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const { setCurrentView } = useApp();

  const platformStatistics = [
    { metric: '1.2M+', label: 'Global Active Learners' },
    { metric: '180+', label: 'SaaS Structured Lessons' },
    { metric: '98.4%', label: 'CEFR Target Milestones Met' },
    { metric: '4.9/5', label: 'App Store Rating Matrix' }
  ];

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white overflow-hidden transition-colors duration-300">
      {/* Background Micro-Animation Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-400/10 rounded-full filter blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] bg-blue-400/10 rounded-full filter blur-[120px] animate-pulse" style={{ animationDuration: '6s' }} />

      {/* Hero Presentation Canvas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/50 border border-purple-200/50 dark:border-purple-800/30 text-xs font-semibold text-[#6C63FF] dark:text-purple-300"
            >
              <Zap className="w-3.5 h-3.5 fill-current" /> Next-Gen English SaaS Architecture
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.1]"
            >
              Master Fluent Communication with{' '}
              <span className="bg-gradient-to-r from-[#6C63FF] via-[#8B5CF6] to-pink-500 bg-clip-text text-transparent">
                Adaptive AI Pathing
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600 dark:text-slate-400 max-w-xl font-normal leading-relaxed"
            >
              Break away from static curriculum frameworks. Experience a fluid, context-aware interface powered by native speech synthesis, spaced-repetition loops, and automated CEFR diagnostics.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <button 
                onClick={() => setCurrentView('dashboard')}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] text-white font-medium rounded-2xl shadow-xl shadow-purple-500/20 hover:shadow-purple-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                Enter Workspace <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setCurrentView('test')}
                className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 font-medium rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all flex items-center justify-center gap-2"
              >
                Diagnostic CEFR Test
              </button>
            </motion.div>
          </div>

          {/* Interactive Floating Interface Mockup */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 20 }}
              className="w-full max-w-[420px] aspect-[4/5] bg-gradient-to-tr from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/70 p-6 rounded-3xl border border-slate-200/60 dark:border-slate-700/50 shadow-2xl relative"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-xs font-semibold rounded-lg text-slate-500">
                  aura_ai_engine v2.4
                </div>
              </div>

              {/* Graphical Performance Placeholder Card */}
              <div className="space-y-4">
                <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-slate-500">Speaking Velocity Accuracy</span>
                    <span className="text-xs font-bold text-emerald-500">+14.2%</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '84%' }} transition={{ duration: 1 }} className="h-full bg-emerald-500 rounded-full" />
                  </div>
                </div>

                <div className="p-4 bg-purple-50/50 dark:bg-purple-950/20 rounded-2xl border border-purple-100/50 dark:border-purple-900/30">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#6C63FF] rounded-xl text-white">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold">Unlocking Level B2 Milestone</h4>
                      <p className="text-xs text-slate-500">Complete conversational fluency matrix simulation.</p>
                    </div>
                  </div>
                </div>

                {/* Simulated Floating User Active Tag */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                  className="absolute right-[-20px] top-[40%] bg-white dark:bg-slate-900 p-3.5 rounded-2xl shadow-xl border border-slate-200/50 dark:border-slate-700/50 flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-xs">AM</div>
                  <div>
                    <div className="text-xs font-bold">Alex Mercer</div>
                    <div className="text-[10px] text-slate-400">Streak: 14 Days 🔥</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scaled Statistics Matrix Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-24 border-t border-slate-200/60 dark:border-slate-800/60 pt-12">
          {platformStatistics.map((stat, i) => (
            <div key={i} className="flex flex-col space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#6C63FF] dark:text-[#a855f7]">
                {stat.metric}
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}