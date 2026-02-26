import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, CheckCircle2, Calculator, Ruler, LineChart, Variable } from 'lucide-react';
import Markdown from 'react-markdown';
import { MathProblem, MathStep } from '../types';

interface Props {
  problem: MathProblem;
  onReset: () => void;
}

export default function SolverView({ problem, onReset }: Props) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const currentStep = problem.steps[currentStepIndex];
  const isLastStep = currentStepIndex === problem.steps.length - 1;

  const nextStep = () => {
    if (currentStepIndex < problem.steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const prevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const getVisualIcon = (type: string) => {
    switch (type) {
      case 'algebra': return <Variable className="text-blue-500" />;
      case 'geometry': return <Ruler className="text-orange-500" />;
      case 'graph': return <LineChart className="text-emerald-500" />;
      case 'calculation': return <Calculator className="text-purple-500" />;
      default: return <Calculator className="text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-4 pb-24">
      <header className="flex justify-between items-center mb-6">
        <button onClick={onReset} className="text-slate-500 font-medium">취소</button>
        <div className="flex gap-1">
          {problem.steps.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1.5 w-6 rounded-full transition-colors ${idx <= currentStepIndex ? 'bg-emerald-500' : 'bg-slate-200'}`}
            />
          ))}
        </div>
        <div className="w-10" />
      </header>

      <main className="flex-1 flex flex-col">
        <motion.div 
          key={currentStepIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white rounded-3xl shadow-xl p-6 border border-slate-100 flex-1 flex flex-col"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
              {getVisualIcon(currentStep.visualType)}
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Step {currentStep.stepNumber}</span>
              <h2 className="text-xl font-bold text-slate-800">{currentStep.title}</h2>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 mb-6 flex items-center justify-center min-h-[160px] relative overflow-hidden">
            {/* Animated Background Graphics */}
            <div className="absolute inset-0 opacity-5">
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                 className="absolute -top-10 -right-10 w-40 h-40 border-4 border-emerald-500 rounded-full"
               />
               <motion.div 
                 animate={{ y: [0, 20, 0] }}
                 transition={{ duration: 5, repeat: Infinity }}
                 className="absolute bottom-10 left-10 w-20 h-20 bg-blue-500 rounded-lg rotate-12"
               />
            </div>

            <motion.div
              key={`formula-${currentStepIndex}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-2xl font-mono font-bold text-slate-700 z-10 text-center"
            >
              {currentStep.formula}
            </motion.div>
          </div>

          <div className="prose prose-slate flex-1">
            <div className="text-slate-600 leading-relaxed markdown-body">
              <Markdown>{currentStep.explanation}</Markdown>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-md border-t border-slate-100 flex gap-4">
        {currentStepIndex > 0 && (
          <button 
            onClick={prevStep}
            className="flex-1 py-4 px-6 rounded-2xl bg-slate-100 text-slate-600 font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <ChevronLeft size={20} />
            이전
          </button>
        )}
        
        {!isLastStep ? (
          <button 
            onClick={nextStep}
            className="flex-[2] py-4 px-6 rounded-2xl bg-emerald-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-200 active:scale-95 transition-transform"
          >
            다음 단계
            <ChevronRight size={20} />
          </button>
        ) : (
          <button 
            onClick={onReset}
            className="flex-[2] py-4 px-6 rounded-2xl bg-slate-800 text-white font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
          >
            <CheckCircle2 size={20} />
            완료
          </button>
        )}
      </footer>
    </div>
  );
}
