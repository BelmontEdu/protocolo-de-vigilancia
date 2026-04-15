/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ClipboardList, Download, Share2, TrendingUp, Shield, AlertTriangle, FileText } from 'lucide-react';
import { ScreenProps } from '../types';

export const GeneralReport: React.FC<ScreenProps> = ({ onNavigate }) => {
  const [isGenerating, setIsGenerating] = React.useState<string | null>(null);

  const handleExport = (type: string) => {
    setIsGenerating(type);
    setTimeout(() => setIsGenerating(null), 2000);
  };

  return (
    <div className="p-6 space-y-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-[#0f172a]">Reporte General</h2>
          <p className="text-sm text-[#64748b]">Estadísticas y cumplimiento</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => console.log('Compartiendo reporte...')}
            className="bg-white border border-[#e2e8f0] p-2 rounded-lg text-[#64748b] hover:border-[#3b82f6] transition-colors"
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button 
            onClick={() => handleExport('general')}
            disabled={isGenerating !== null}
            className="bg-[#3b82f6] text-white p-2 rounded-lg hover:bg-[#2563eb] transition-colors shadow-md disabled:opacity-50"
          >
            {isGenerating === 'general' ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Download className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="space-y-4">
        <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm flex items-center justify-between hover:border-[#3b82f6] transition-colors">
          <div className="space-y-1">
            <p className="text-xs font-bold text-[#64748b] uppercase tracking-widest">Índice de Seguridad</p>
            <p className="text-4xl font-bold text-[#0f172a]">98.2%</p>
            <p className="text-[10px] text-green-600 font-bold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +1.4% vs mes anterior
            </p>
          </div>
          <div className="w-20 h-20 relative">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-50" />
              <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="226" strokeDashoffset="4" className="text-[#3b82f6]" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Shield className="w-6 h-6 text-[#3b82f6]" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl border border-[#e2e8f0] shadow-sm">
            <p className="text-xs font-bold text-[#64748b] uppercase mb-2 tracking-widest">Incidentes</p>
            <div className="flex items-end gap-2">
              <p className="text-2xl font-bold text-red-500">02</p>
              <AlertTriangle className="w-4 h-4 text-red-500 mb-1" />
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#e2e8f0] shadow-sm">
            <p className="text-xs font-bold text-[#64748b] uppercase mb-2 tracking-widest">Auditorías</p>
            <div className="flex items-end gap-2">
              <p className="text-2xl font-bold text-[#0f172a]">15</p>
              <FileText className="w-4 h-4 text-[#3b82f6] mb-1" />
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Chart Placeholder */}
      <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm space-y-6">
        <h3 className="font-bold text-sm uppercase tracking-widest text-[#0f172a]">Desempeño Mensual</h3>
        <div className="h-40 flex items-end justify-between gap-2 px-2">
          {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
            <div key={i} className="flex-1 space-y-2">
              <div className="bg-slate-50 rounded-t-sm w-full relative group" style={{ height: `${h}%` }}>
                <div className="absolute inset-0 bg-[#3b82f6] opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm" />
              </div>
              <p className="text-[8px] font-bold text-[#64748b] text-center">M{i+1}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Export Options */}
      <div className="space-y-3">
        <h3 className="font-bold text-sm uppercase tracking-widest text-[#0f172a]">Formatos de Exportación</h3>
        <div className="grid grid-cols-1 gap-2">
          <button 
            onClick={() => handleExport('pdf')}
            disabled={isGenerating !== null}
            className="bg-white border border-[#e2e8f0] p-4 rounded-xl flex items-center justify-between group hover:border-[#3b82f6] transition-colors disabled:opacity-50"
          >
            <div className="flex items-center gap-3">
              <div className="bg-red-50 p-2 rounded-lg text-red-500">
                <FileText className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-[#0f172a]">Reporte Ejecutivo PDF</p>
                <p className="text-[10px] text-[#64748b]">Resumen para dirección general</p>
              </div>
            </div>
            {isGenerating === 'pdf' ? <div className="w-4 h-4 border-2 border-[#3b82f6] border-t-transparent rounded-full animate-spin" /> : <Download className="w-4 h-4 text-[#cbd5e1] group-hover:text-[#3b82f6]" />}
          </button>
          <button 
            onClick={() => handleExport('csv')}
            disabled={isGenerating !== null}
            className="bg-white border border-[#e2e8f0] p-4 rounded-xl flex items-center justify-between group hover:border-[#3b82f6] transition-colors disabled:opacity-50"
          >
            <div className="flex items-center gap-3">
              <div className="bg-green-50 p-2 rounded-lg text-green-500">
                <FileText className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-[#0f172a]">Datos Crutos CSV</p>
                <p className="text-[10px] text-[#64748b]">Para análisis externo</p>
              </div>
            </div>
            {isGenerating === 'csv' ? <div className="w-4 h-4 border-2 border-[#3b82f6] border-t-transparent rounded-full animate-spin" /> : <Download className="w-4 h-4 text-[#cbd5e1] group-hover:text-[#3b82f6]" />}
          </button>
        </div>
      </div>
    </div>
  );
};
