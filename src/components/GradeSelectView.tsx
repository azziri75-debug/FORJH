import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, BookOpen, School, ChevronRight, X } from 'lucide-react';
import { GradeLevel } from '../types';

interface Props {
  currentGrade: GradeLevel;
  onSelect: (grade: GradeLevel) => void;
  onClose: () => void;
}

export default function GradeSelectView({ currentGrade, onSelect, onClose }: Props) {
  const grades = [
    { 
      id: 'elementary' as GradeLevel, 
      title: '초등학생', 
      desc: '기초 개념과 쉬운 설명', 
      icon: <BookOpen className={currentGrade === 'elementary' ? "text-white" : "text-blue-500"} size={32} />,
      bgColor: currentGrade === 'elementary' ? 'bg-blue-500' : 'bg-blue-50'
    },
    { 
      id: 'middle' as GradeLevel, 
      title: '중학생', 
      desc: '논리적인 풀이와 공식 설명', 
      icon: <School className={currentGrade === 'middle' ? "text-white" : "text-emerald-500"} size={32} />,
      bgColor: currentGrade === 'middle' ? 'bg-emerald-500' : 'bg-emerald-50'
    },
    { 
      id: 'high' as GradeLevel, 
      title: '고등학생', 
      desc: '심화 개념과 정확한 증명', 
      icon: <GraduationCap className={currentGrade === 'high' ? "text-white" : "text-purple-500"} size={32} />,
      bgColor: currentGrade === 'high' ? 'bg-purple-500' : 'bg-purple-50'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 flex flex-col">
      <header className="flex justify-between items-center mb-12">
        <button onClick={onClose} className="p-2 text-slate-400">
          <X size={24} />
        </button>
        <span className="font-bold text-slate-800">학년 설정</span>
        <div className="w-10" />
      </header>

      <main className="flex-1">
        <div className="mb-10">
          <h2 className="text-3xl font-black text-slate-800 leading-tight mb-3">
            학습 수준 <br />
            <span className="text-emerald-500">설정하기</span>
          </h2>
          <p className="text-slate-500">
            지후의 학년에 맞춰 AI가 <br />
            아빠처럼 친절하게 설명해줍니다.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {grades.map((grade) => (
            <motion.button
              key={grade.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(grade.id)}
              className={`p-6 rounded-3xl border shadow-sm flex items-center gap-5 text-left group transition-all ${
                currentGrade === grade.id 
                  ? 'bg-white border-emerald-500 ring-2 ring-emerald-500/20' 
                  : 'bg-white border-slate-100'
              }`}
            >
              <div className={`w-16 h-16 ${grade.bgColor} rounded-2xl flex items-center justify-center shrink-0 transition-colors`}>
                {grade.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-xl text-slate-800 mb-1">{grade.title}</h3>
                <p className="text-sm text-slate-400">{grade.desc}</p>
              </div>
              {currentGrade === grade.id ? (
                <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                   <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              ) : (
                <ChevronRight className="text-slate-300 group-hover:text-emerald-500 transition-colors" size={24} />
              )}
            </motion.button>
          ))}
        </div>
      </main>
    </div>
  );
}
