import React, { useState } from 'react';
import { Volume2, ChevronLeft, ChevronRight, RefreshCw, Shuffle, Bookmark, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

const MOCK_FLASHCARD_SERIES = [
  { id: 1, word: 'Ubiquitous', phonetic: '/juːˈbɪkwɪtəs/', meaning: 'Present, appearing, or found everywhere simultaneously.', illustration: 'Everywhere operational context', example: 'High-speed cloud processing networks have become ubiquitous.' },
  { id: 2, word: 'Ephemeral', phonetic: '/ɪˈfemərəl/', meaning: 'Lasting for a very finite, short period of absolute time.', illustration: 'Temporary transient state', example: 'Data structures mapped inside the edge cash pool are ephemeral.' },
  { id: 3, word: 'Capricious', phonetic: '/kəˈprɪʃəs/', meaning: 'Given to sudden and unaccountable changes of mood or behavior.', illustration: 'Volatile fluctuation mapping', example: 'Algorithmic ranking parameters can feel capricious to untested code.' }
];

export default function Flashcards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [bookmarkedList, setBookmarkedList] = useState([]);

  const toggleBookmarkNode = (id, event) => {
    event.stopPropagation();
    setBookmarkedList(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const executeSpeechSynthesis = (text, event) => {
    event.stopPropagation();
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const activeCard = MOCK_FLASHCARD_SERIES[currentIndex];
  const isBookmarked = bookmarkedList.includes(activeCard.id);

  return (
    <div className="max-w-xl mx-auto px-4 py-12 space-y-8">
      {/* Configuration Header Metadata */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Layers className="w-4 h-4" /> Loop Stack: {currentIndex + 1} / {MOCK_FLASHCARD_SERIES.length}
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
            <Shuffle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3D Perspective Card Container Setup */}
      <div 
        className="w-full aspect-[1.5/1] cursor-pointer"
        style={{ perspective: '1200px' }}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <motion.div 
          className="w-full h-full relative transition-all duration-500"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
        >
          {/* Card Vector Profile FRONT */}
          <div 
            className="absolute inset-0 w-full h-full p-8 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl shadow-xl flex flex-col justify-between backface-hidden"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="flex justify-between items-start">
              <button 
                onClick={(e) => executeSpeechSynthesis(activeCard.word, e)}
                className="p-3 bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-900/40 rounded-2xl text-[#6C63FF] transition-colors"
              >
                <Volume2 className="w-5 h-5" />
              </button>
              <button 
                onClick={(e) => toggleBookmarkNode(activeCard.id, e)}
                className={`p-2.5 rounded-xl transition-colors ${isBookmarked ? 'text-amber-500' : 'text-slate-400'}`}
              >
                <Bookmark className="w-5 h-5 fill-current" />
              </button>
            </div>
            
            <div className="text-center space-y-2">
              <h2 className="text-4xl font-extrabold tracking-tight text-slate-800 dark:text-white">
                {activeCard.word}
              </h2>
              <p className="text-sm font-mono text-slate-400">{activeCard.phonetic}</p>
            </div>

            <div className="text-center text-xs font-medium text-slate-400 flex items-center justify-center gap-1">
              <RefreshCw className="w-3.5 h-3.5" /> Click bounding frame to trigger flip loop
            </div>
          </div>

          {/* Card Vector Profile BACK */}
          <div 
            className="absolute inset-0 w-full h-full p-8 bg-slate-900 dark:bg-slate-950 border border-slate-800 rounded-3xl shadow-xl flex flex-col justify-between"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">Semantic Core Meaning</span>
              <p className="text-lg font-medium text-white leading-relaxed">{activeCard.meaning}</p>
            </div>

            <div className="p-4 bg-slate-800/50 dark:bg-slate-900/50 border border-slate-700/30 rounded-2xl">
              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Context Formulation</span>
              <p className="text-sm text-slate-300 italic">"{activeCard.example}"</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Control Nodes Navigation */}
      <div className="flex items-center justify-between gap-4">
        <button
          disabled={currentIndex === 0}
          onClick={() => { setCurrentIndex(prev => prev - 1); setIsFlipped(false); }}
          className="px-5 py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/40 rounded-xl text-sm font-semibold flex items-center gap-1 disabled:opacity-40 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>
        <button
          disabled={currentIndex === MOCK_FLASHCARD_SERIES.length - 1}
          onClick={() => { setCurrentIndex(prev => prev + 1); setIsFlipped(false); }}
          className="px-5 py-3 bg-slate-900 dark:bg-white dark:text-slate-900 font-semibold rounded-xl text-sm flex items-center gap-1 disabled:opacity-40 transition-colors"
        >
          Next Node <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}