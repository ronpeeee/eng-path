import React, { useState, useEffect } from 'react';
import { Mic, Square, Volume2, Sparkles, CheckCircle2, RotateCcw, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SpeakingSimulation() {
  const [isRecording, setIsRecording] = useState(false);
  const [processingMetrics, setProcessingMetrics] = useState(false);
  const [evaluationReport, setEvaluationReport] = useState(null);

  const triggerRecordingSequence = () => {
    setIsRecording(true);
    setEvaluationReport(null);
  };

  const terminateRecordingSequence = () => {
    setIsRecording(false);
    setProcessingMetrics(true);
  };

  useEffect(() => {
    if (processingMetrics) {
      const evaluationTimeout = setTimeout(() => {
        setEvaluationReport({
          accuracyScore: 94,
          pronunciationScore: 88,
          fluencyScore: 91,
          transcript: "High speed cloud computing networks have become ubiquitous across enterprise structures.",
          phoneticFeedback: [
            { word: "ubiquitous", status: "correct", score: 96 },
            { word: "enterprise", status: "warning", score: 74 }
          ]
        });
        setProcessingMetrics(false);
      }, 2500);
      return () => clearTimeout(evaluationTimeout);
    }
  }, [processingMetrics]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8">
      {/* Interactive Prompt Unit Card */}
      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-widest text-[#6C63FF]">Vocal Phonation Objective</span>
          <div className="flex items-center gap-1 text-xs text-slate-400"><Sparkles className="w-3.5 h-3.5 text-purple-500" /> AI Diagnostic Evaluator Active</div>
        </div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 leading-relaxed">
          "High-speed cloud computing networks have become ubiquitous across enterprise structures."
        </h3>
        <button 
          onClick={() => {
            if ('speechSynthesis' in window) {
              window.speechSynthesis.speak(new SpeechSynthesisUtterance("High-speed cloud computing networks have become ubiquitous across enterprise structures."));
            }
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6C63FF] hover:underline"
        >
          <Volume2 className="w-4 h-4" /> Monitor Native Audio Execution Reference
        </button>
      </div>

      {/* Recording Control Terminal Layout */}
      <div className="p-8 bg-slate-50 dark:bg-slate-950 rounded-3xl border border-slate-200/40 dark:border-slate-900 flex flex-col items-center justify-center min-h-48 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {isRecording ? (
            <motion.div 
              key="recording_state"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col items-center space-y-6 w-full"
            >
              {/* Dynamic Simulated Audio Waveform Bar Matrix */}
              <div className="flex items-center gap-1 h-12">
                {[1, 2, 3, 4, 5, 6, 7, 8, 7, 6, 5, 4, 3, 2, 1].map((bar, idx) => (
                  <motion.div 
                    key={idx}
                    className="w-1 bg-[#6C63FF] rounded-full"
                    animate={{ height: ['20%', '100%', '20%'] }}
                    transition={{ repeat: Infinity, duration: 0.6 + (idx * 0.05), ease: 'easeInOut' }}
                  />
                ))}
              </div>
              <button 
                onClick={terminateRecordingSequence}
                className="p-4 bg-rose-500 text-white rounded-full shadow-lg shadow-rose-500/20 hover:scale-105 transition-transform"
              >
                <Square className="w-5 h-5 fill-current" />
              </button>
            </motion.div>
          ) : processingMetrics ? (
            <motion.div 
              key="processing_state"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex flex-col items-center space-y-3"
            >
              <div className="w-8 h-8 rounded-full border-2 border-[#6C63FF] border-t-transparent animate-spin" />
              <p className="text-xs font-semibold text-slate-500 font-mono">Parsing linguistic spectrum matrix...</p>
            </motion.div>
          ) : (
            <motion.div 
              key="idle_state"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            >
              <button 
                onClick={triggerRecordingSequence}
                className="p-6 bg-gradient-to-tr from-[#6C63FF] to-[#8B5CF6] text-white rounded-full shadow-xl shadow-purple-500/20 hover:scale-105 transition-transform flex items-center justify-center"
              >
                <Mic className="w-6 h-6" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Performance Score Matrix Output */}
      {evaluationReport && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 p-6 rounded-3xl space-y-6 shadow-xl"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h4 className="text-md font-bold text-slate-800 dark:text-slate-100">AI Linguistic Diagnostics Summary</h4>
            <button onClick={() => setEvaluationReport(null)} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400">
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Core Diagnostic Radial Percentage Row */}
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { score: evaluationReport.accuracyScore, label: 'Acoustic Accuracy', color: 'text-emerald-500' },
              { score: evaluationReport.pronunciationScore, label: 'Phonetic Accuracy', color: 'text-purple-500' },
              { score: evaluationReport.fluencyScore, label: 'Velocity Fluency', color: 'text-blue-500' }
            ].map((metric, idx) => (
              <div key={idx} className="space-y-1.5 p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-900">
                <span className={`text-2xl font-black ${metric.color}`}>{metric.score}%</span>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Lexical Phonation Highlight Grid */}
          <div className="space-y-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Structural Pronunciation Breakdown</span>
            <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-2xl flex flex-wrap gap-2 leading-relaxed">
              {evaluationReport.transcript.split(' ').map((word, i) => {
                const standardizedWordClean = word.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
                const matchingFeedbackNode = evaluationReport.phoneticFeedback.find(f => f.word === standardizedWordClean);
                
                let highlightColorStyle = "text-slate-700 dark:text-slate-300";
                if (matchingFeedbackNode?.status === 'correct') highlightColorStyle = "text-emerald-500 font-bold";
                if (matchingFeedbackNode?.status === 'warning') highlightColorStyle = "text-amber-500 font-bold underline";

                return (
                  <span key={i} className={`text-sm tracking-wide ${highlightColorStyle}`}>
                    {word}
                  </span>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}