import React from 'react';
import { useApp } from '../context/AppContext';
import { Lock, Unlock, CheckCircle2, Star, Award, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const CURRICULAR_ROADMAP_NODES = [
  { id: 'A1', title: 'Foundational Syntax Matrix', desc: 'Core subject-verb orientation structures.', status: 'completed' },
  { id: 'A2', title: 'Environmental Interactivity', desc: 'Spatial and temporal descriptions.', status: 'completed' },
  { id: 'B1', title: 'Structural Systematic Synthesis', desc: 'Subordinate clause conditional pathing.', status: 'active' },
  { id: 'B2', title: 'Complex Rhetoric Deployment', desc: 'Abstract theme formulation matrices.', status: 'locked' },
  { id: 'C1', title: 'Advanced Dialectical Precision', desc: 'High-velocity idiomatic fluid interaction.', status: 'locked' },
  { id: 'C2', title: 'Native Semantic Integration', desc: 'Complete cognitive socio-linguistic alignment.', status: 'locked' }
];

export default function Roadmap() {
  const { userProfile } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center space-y-3 mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-[#6C63FF] bg-purple-50 dark:bg-purple-950/40 px-3 py-1 rounded-full">
          Algorithmic Progression Path
        </span>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Your Personal Curricular Roadmap
        </h2>
        <p className="text-slate-500 text-sm max-w-md mx-auto">
          Nodes automatically validate and sequence relative to your real-time processing milestones.
        </p>
      </div>

      {/* Vertical Timeline Structure Matrix */}
      <div className="relative border-l-2 border-dashed border-slate-200 dark:border-slate-800 ml-6 md:ml-32 space-y-12 pb-12">
        {CURRICULAR_ROADMAP_NODES.map((node, index) => {
          const isCompleted = node.status === 'completed';
          const isActive = node.status === 'active';
          const isLocked = node.status === 'locked';

          return (
            <motion.div 
              key={node.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Absoluted Timeline Keyframe Marker */}
              <div className={`absolute left-0 top-1.5 -translate-x-1/2 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all z-10 bg-white dark:bg-slate-950 ${
                isCompleted ? 'border-emerald-500 text-emerald-500 scale-110' :
                isActive ? 'border-[#6C63FF] text-[#6C63FF] ring-4 ring-purple-100 dark:ring-purple-950/40 animate-pulse' :
                'border-slate-300 dark:border-slate-700 text-slate-400'
              }`}>
                {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" /> : 
                 isActive ? <MapPin className="w-3.5 h-3.5 fill-current" /> :
                 <Lock className="w-2.5 h-2.5" />}
              </div>

              {/* Responsive Horizontal Absolute Stamp */}
              <div className="hidden md:block absolute left-[-110px] top-1 text-right w-20">
                <span className={`text-xs font-mono font-bold px-2 py-1 rounded-lg ${
                  isCompleted ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20' :
                  isActive ? 'bg-purple-50 text-[#6C63FF] dark:bg-purple-950/20' :
                  'bg-slate-100 text-slate-400 dark:bg-slate-800'
                }`}>
                  CEFR {node.id}
                </span>
              </div>

              {/* Node Card Core Block */}
              <div className={`p-6 rounded-2xl border transition-all ${
                isActive 
                  ? 'bg-white dark:bg-slate-900 border-[#6C63FF] shadow-lg shadow-purple-500/5' 
                  : 'bg-white/60 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/60 opacity-80 group-hover:opacity-100'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h3 className="text-md font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    {node.title}
                    <span className="md:hidden text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                      {node.id}
                    </span>
                  </h3>
                  {isActive && (
                    <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-2 py-0.5 rounded-full w-max">
                      Active Processing Target
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-normal">{node.desc}</p>
                
                {/* Embedded Completion Metrics Indicator */}
                {isCompleted && (
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-current" /> 100% Validated</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full" />
                    <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5" /> Certificate Generated</span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}