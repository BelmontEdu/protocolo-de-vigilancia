/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart3, Brain, FileText, Play, History, AlertCircle, ChevronRight, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Screen, ScreenProps } from '../types';

const QUESTIONS = [
  {
    id: 1,
    text: "¿Cómo te sientes respecto a tu nivel de energía hoy?",
    options: [
      { text: "Muy enérgico y positivo", score: 10 },
      { text: "Calmado y estable", score: 8 },
      { text: "Un poco cansado", score: 5 },
      { text: "Agotado o irritable", score: 2 }
    ]
  },
  {
    id: 2,
    text: "Si un adolescente desafía tu autoridad de manera verbal, ¿cuál es tu primera reacción interna?",
    options: [
      { text: "Mantengo la calma y busco el diálogo", score: 10 },
      { text: "Me siento molesto pero lo controlo", score: 7 },
      { text: "Siento la necesidad de imponer mi autoridad con fuerza", score: 4 },
      { text: "Pierdo la paciencia rápidamente", score: 1 }
    ]
  },
  {
    id: 3,
    text: "¿Qué tan tolerante te sientes hoy ante ruidos fuertes o situaciones caóticas?",
    options: [
      { text: "Totalmente tolerante", score: 10 },
      { text: "Tolerancia normal", score: 7 },
      { text: "Me distrae o molesta un poco", score: 4 },
      { text: "Me genera mucha ansiedad o enojo", score: 1 }
    ]
  },
  {
    id: 4,
    text: "Ante una situación de frustración repetitiva (ej. explicar algo varias veces), ¿cómo reaccionas?",
    options: [
      { text: "Busco nuevas formas de explicar sin molestarme", score: 10 },
      { text: "Respiro profundo y continúo", score: 8 },
      { text: "Empiezo a mostrar signos de impaciencia", score: 4 },
      { text: "Me rindo o reacciono de forma cortante", score: 1 }
    ]
  },
  {
    id: 5,
    text: "¿Consideras que hoy tienes la claridad mental para mediar en un conflicto entre terceros?",
    options: [
      { text: "Absolutamente, me siento muy capaz", score: 10 },
      { text: "Sí, puedo hacerlo", score: 7 },
      { text: "Preferiría evitarlo hoy", score: 3 },
      { text: "No, me siento demasiado abrumado", score: 0 }
    ]
  }
];

export const PsychometricEvaluation: React.FC<ScreenProps> = ({ onNavigate }) => {
  const [testStarted, setTestStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);
    
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const totalScore = answers.reduce((a, b) => a + b, 0);
  const maxScore = QUESTIONS.length * 10;
  const percentage = (totalScore / maxScore) * 100;

  const getStatus = () => {
    if (percentage >= 80) return { label: 'APTO', color: 'text-green-600', bg: 'bg-green-50', icon: <CheckCircle2 className="w-12 h-12 text-green-600" />, desc: 'Te encuentras en un estado óptimo para manejar situaciones de alta presión y trato con adolescentes.' };
    if (percentage >= 50) return { label: 'APTO CON RESERVAS', color: 'text-yellow-600', bg: 'bg-yellow-50', icon: <AlertCircle className="w-12 h-12 text-yellow-600" />, desc: 'Tu nivel de tolerancia es aceptable, pero se recomienda tomar descansos frecuentes y evitar confrontaciones directas.' };
    return { label: 'NO APTO HOY', color: 'text-red-600', bg: 'bg-red-50', icon: <XCircle className="w-12 h-12 text-red-600" />, desc: 'Tus niveles de estrés o frustración son elevados. Se recomienda realizar actividades administrativas o de bajo impacto hoy.' };
  };

  const status = getStatus();

  const resetTest = () => {
    setTestStarted(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  };

  return (
    <div className="p-6 space-y-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-[#0f172a]">Evaluación Psicométrica</h2>
          <p className="text-sm text-[#64748b]">Módulo de diagnóstico de perfiles</p>
        </div>
        {!testStarted && (
          <button className="text-xs font-bold text-[#3b82f6] flex items-center gap-1 hover:underline">
            <History className="w-4 h-4" /> VER HISTORIAL
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!testStarted ? (
          <motion.div 
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-[#0f172a] text-white p-8 rounded-2xl shadow-xl relative overflow-hidden"
          >
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-2 text-[#3b82f6]">
                <Brain className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Diagnóstico Diario</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Test de Aptitud Emocional</h3>
                <p className="text-sm text-slate-400 max-w-md">
                  Esta evaluación determina tu capacidad actual para manejar el estrés, la frustración y el trato con adolescentes en el ambiente escolar.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-300">
                <div className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-lg">
                  <Clock className="w-4 h-4 text-[#3b82f6]" /> 3 MINUTOS
                </div>
                <div className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-lg">
                  <BarChart3 className="w-4 h-4 text-[#3b82f6]" /> 5 PREGUNTAS
                </div>
              </div>
              <button 
                onClick={() => setTestStarted(true)}
                className="bg-[#3b82f6] text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 w-full sm:w-auto justify-center hover:bg-[#2563eb] transition-all shadow-lg active:scale-95"
              >
                <Play className="w-4 h-4 fill-current" />
                COMENZAR DIAGNÓSTICO
              </button>
            </div>
            <Brain className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5" />
          </motion.div>
        ) : showResult ? (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-8 rounded-2xl border-2 ${status.bg} border-current/10 space-y-6 text-center`}
          >
            <div className="flex justify-center">{status.icon}</div>
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#64748b] uppercase tracking-widest">Resultado del Diagnóstico</p>
              <h3 className={`text-4xl font-black ${status.color}`}>{status.label}</h3>
              <p className="text-sm text-[#64748b] max-w-sm mx-auto leading-relaxed">
                {status.desc}
              </p>
            </div>
            <div className="pt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <button 
                onClick={resetTest}
                className="px-8 py-3 bg-white border border-[#e2e8f0] rounded-xl font-bold text-sm text-[#0f172a] hover:bg-slate-50 transition-colors"
              >
                REPETIR PRUEBA
              </button>
              <button 
                onClick={() => onNavigate(Screen.INICIO_PANEL_CONTROL, 'push')}
                className="px-8 py-3 bg-[#0f172a] text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors"
              >
                IR AL PANEL DE CONTROL
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="question"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white p-8 rounded-2xl border border-[#e2e8f0] shadow-sm space-y-8"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-[#3b82f6] uppercase tracking-[0.2em]">Pregunta {currentQuestion + 1} de {QUESTIONS.length}</span>
                <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#3b82f6] transition-all duration-500" 
                    style={{ width: `${((currentQuestion + 1) / QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] leading-tight">
                {QUESTIONS[currentQuestion].text}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {QUESTIONS[currentQuestion].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(opt.score)}
                  className="w-full text-left p-4 rounded-xl border border-[#e2e8f0] hover:border-[#3b82f6] hover:bg-[#eff6ff] transition-all group flex items-center justify-between"
                >
                  <span className="text-sm font-medium text-[#334155] group-hover:text-[#0f172a]">{opt.text}</span>
                  <ChevronRight className="w-4 h-4 text-[#cbd5e1] group-hover:text-[#3b82f6]" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!testStarted && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-[#e2e8f0] shadow-sm space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-widest text-[#0f172a]">Estadísticas Globales</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-2xl font-bold text-[#0f172a]">128</p>
                <p className="text-[10px] font-bold text-[#64748b] uppercase">Realizadas</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#3b82f6]">94%</p>
                <p className="text-[10px] font-bold text-[#64748b] uppercase">Aptitud Promedio</p>
              </div>
            </div>
          </div>
          <div className="bg-red-50 p-6 rounded-xl border border-red-100 flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
            <p className="text-xs text-red-700 leading-relaxed">
              Recuerda que este diagnóstico es una herramienta de apoyo. Si te sientes abrumado, no dudes en contactar al equipo de soporte psicológico institucional.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
