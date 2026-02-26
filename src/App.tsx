import React, { useState, useEffect } from 'react';
import { Camera, BrainCircuit, Sparkles, ChevronRight, History, Settings, HelpCircle, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CameraView from './components/CameraView';
import SolverView from './components/SolverView';
import CropView from './components/CropView';
import GradeSelectView from './components/GradeSelectView';
import { analyzeMathProblem } from './services/gemini';
import { AppState, MathProblem, GradeLevel } from './types';

export default function App() {
  const [state, setState] = useState<AppState>('home');
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>(() => {
    const saved = localStorage.getItem('mathlens_grade');
    return (saved as GradeLevel) || 'middle';
  });
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [problem, setProblem] = useState<MathProblem | null>(null);
  const [loadingMessage, setLoadingMessage] = useState('문제를 분석하고 있습니다...');

  useEffect(() => {
    localStorage.setItem('mathlens_grade', gradeLevel);
  }, [gradeLevel]);

  const handleCapture = (base64: string) => {
    setCapturedImage(base64);
    setState('cropping');
  };

  const handleCrop = async (croppedBase64: string) => {
    setState('analyzing');
    setLoadingMessage('문제를 분석하고 있습니다...');
    try {
      const result = await analyzeMathProblem(croppedBase64, gradeLevel);
      setProblem(result);
      setState('solving');
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("문제를 분석하는 데 실패했습니다. 다시 시도해 주세요.");
      setState('home');
    }
  };

  const renderHome = () => (
    <div className="min-h-screen bg-slate-50 p-6 flex flex-col">
      <header className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
            <BrainCircuit className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">MathLens AI</h1>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setState('settings')}
            className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <Settings size={24} />
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        <section className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-4xl font-black text-slate-800 leading-tight mb-4">
              지후야 모르는 문제 <br />
              <span className="text-emerald-500">사진으로 찍어봐</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed font-medium">
              아빠같은 AI가 문제를 <br />
              쉽게 설명해줄거야 <Heart className="inline text-rose-400 fill-rose-400" size={18} />
            </p>
          </motion.div>
        </section>

        <div className="grid grid-cols-2 gap-4 mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
          >
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
              <Sparkles className="text-blue-500" size={24} />
            </div>
            <h3 className="font-bold text-slate-800 mb-1">빠른 분석</h3>
            <p className="text-xs text-slate-400">실시간 AI 처리</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
          >
            <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center mb-4">
              <ChevronRight className="text-orange-500" size={24} />
            </div>
            <h3 className="font-bold text-slate-800 mb-1">단계별 풀이</h3>
            <p className="text-xs text-slate-400">이해될 때까지</p>
          </motion.div>
        </div>

        <button 
          onClick={() => setState('camera')}
          className="mt-auto w-full py-6 bg-slate-900 text-white rounded-3xl font-black text-xl flex items-center justify-center gap-3 shadow-2xl shadow-slate-200 active:scale-95 transition-transform"
        >
          <Camera size={28} />
          문제 촬영하기
        </button>
      </main>

      <footer className="mt-12 flex justify-center gap-8 text-slate-400">
        <button className="flex items-center gap-1 text-sm font-medium">
          <HelpCircle size={16} />
          도움말
        </button>
      </footer>
    </div>
  );

  const renderAnalyzing = () => (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center">
      <div className="relative w-32 h-32 mb-8">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-4 border-slate-100 rounded-full"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-2 border-4 border-emerald-500 border-t-transparent rounded-full"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <BrainCircuit className="text-emerald-500" size={40} />
        </div>
      </div>
      <h2 className="text-2xl font-black text-slate-800 mb-2">{loadingMessage}</h2>
      <p className="text-slate-400">잠시만 기다려 주세요. AI가 풀이 과정을 생성 중입니다.</p>
    </div>
  );

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl relative overflow-hidden font-sans">
      <AnimatePresence mode="wait">
        {state === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {renderHome()}
          </motion.div>
        )}
        {state === 'settings' && (
          <motion.div key="settings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <GradeSelectView 
              currentGrade={gradeLevel}
              onSelect={(grade) => {
                setGradeLevel(grade);
                setState('home');
              }}
              onClose={() => setState('home')}
            />
          </motion.div>
        )}
        {state === 'camera' && (
          <motion.div key="camera" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <CameraView 
              onCapture={handleCapture}
              onClose={() => setState('home')}
            />
          </motion.div>
        )}
        {state === 'cropping' && capturedImage && (
          <motion.div key="cropping" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <CropView 
              image={capturedImage}
              onCrop={handleCrop}
              onCancel={() => setState('camera')}
            />
          </motion.div>
        )}
        {state === 'analyzing' && (
          <motion.div key="analyzing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {renderAnalyzing()}
          </motion.div>
        )}
        {state === 'solving' && problem && (
          <motion.div key="solving" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <SolverView 
              problem={problem}
              onReset={() => setState('home')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
