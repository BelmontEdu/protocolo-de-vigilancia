/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertCircle, 
  User, 
  BookOpen, 
  Globe, 
  MessageSquare, 
  Send, 
  ChevronDown, 
  CheckCircle2,
  FileWarning,
  History,
  Search
} from 'lucide-react';
import { ScreenProps } from '../types';

type IncidentType = 'Conductual' | 'Académica' | 'Cultural';
type Severity = 'Baja' | 'Media' | 'Alta' | 'Crítica';

interface Incident {
  id: string;
  student: string;
  type: IncidentType;
  severity: Severity;
  description: string;
  date: string;
  status: 'Pendiente' | 'En Revisión' | 'Resuelto';
}

export const IncidentReport: React.FC<ScreenProps> = ({ onNavigate }) => {
  const [isReporting, setIsReporting] = useState(false);
  const [incidents, setIncidents] = useState<Incident[]>([
    { 
      id: 'INC-001', 
      student: 'Juan Pérez', 
      type: 'Conductual', 
      severity: 'Media', 
      description: 'Interrupción constante durante la clase de matemáticas.', 
      date: '15 Abr, 08:30',
      status: 'Pendiente'
    },
    { 
      id: 'INC-002', 
      student: 'María García', 
      type: 'Académica', 
      severity: 'Baja', 
      description: 'Bajo rendimiento en el último examen parcial.', 
      date: '14 Abr, 11:20',
      status: 'En Revisión'
    },
    { 
      id: 'INC-003', 
      student: 'Carlos López', 
      type: 'Cultural', 
      severity: 'Alta', 
      description: 'Falta de respeto a símbolos institucionales durante el acto cívico.', 
      date: '12 Abr, 09:15',
      status: 'Resuelto'
    },
  ]);

  const [formData, setFormData] = useState({
    student: '',
    type: 'Conductual' as IncidentType,
    severity: 'Baja' as Severity,
    description: ''
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.student || !formData.description) return;

    const newIncident: Incident = {
      id: `INC-00${incidents.length + 1}`,
      student: formData.student,
      type: formData.type,
      severity: formData.severity,
      description: formData.description,
      date: 'Hoy, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Pendiente'
    };

    setIncidents([newIncident, ...incidents]);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setIsReporting(false);
      setFormData({ student: '', type: 'Conductual', severity: 'Baja', description: '' });
    }, 2000);
  };

  const getSeverityColor = (severity: Severity) => {
    switch (severity) {
      case 'Baja': return 'bg-blue-100 text-blue-700';
      case 'Media': return 'bg-yellow-100 text-yellow-700';
      case 'Alta': return 'bg-orange-100 text-orange-700';
      case 'Crítica': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getTypeIcon = (type: IncidentType) => {
    switch (type) {
      case 'Conductual': return <MessageSquare className="w-4 h-4" />;
      case 'Académica': return <BookOpen className="w-4 h-4" />;
      case 'Cultural': return <Globe className="w-4 h-4" />;
    }
  };

  return (
    <div className="p-6 space-y-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-[#0f172a]">Reporte de Incidencias</h2>
          <p className="text-sm text-[#64748b]">Gestión de eventos conductuales, académicos y culturales</p>
        </div>
        {!isReporting && (
          <button 
            onClick={() => setIsReporting(true)}
            className="bg-[#3b82f6] text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-[#2563eb] transition-all shadow-md"
          >
            <FileWarning className="w-4 h-4" /> NUEVO REPORTE
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {isReporting ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white p-8 rounded-2xl border border-[#e2e8f0] shadow-sm space-y-6"
          >
            <div className="flex justify-between items-center border-b border-[#e2e8f0] pb-4">
              <h3 className="text-lg font-bold text-[#0f172a]">Detalles de la Incidencia</h3>
              <button 
                onClick={() => setIsReporting(false)}
                className="text-sm font-bold text-[#64748b] hover:text-[#0f172a]"
              >
                Cancelar
              </button>
            </div>

            {showSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 space-y-4 text-green-600"
              >
                <CheckCircle2 className="w-16 h-16" />
                <p className="text-xl font-bold">Reporte Enviado con Éxito</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#64748b] uppercase tracking-widest">Estudiante / Integrante</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
                      <input 
                        type="text" 
                        required
                        placeholder="Nombre completo"
                        value={formData.student}
                        onChange={(e) => setFormData({...formData, student: e.target.value})}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-[#e2e8f0] rounded-xl text-sm outline-none focus:border-[#3b82f6] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#64748b] uppercase tracking-widest">Tipo de Incidencia</label>
                    <div className="relative">
                      <select 
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value as IncidentType})}
                        className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-[#e2e8f0] rounded-xl text-sm outline-none focus:border-[#3b82f6] focus:bg-white transition-all appearance-none"
                      >
                        <option value="Conductual">Conductual</option>
                        <option value="Académica">Académica</option>
                        <option value="Cultural">Cultural</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8] pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#64748b] uppercase tracking-widest">Severidad</label>
                    <div className="flex gap-2">
                      {(['Baja', 'Media', 'Alta', 'Crítica'] as Severity[]).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setFormData({...formData, severity: s})}
                          className={`flex-1 py-2 text-[10px] font-bold rounded-lg border transition-all ${
                            formData.severity === s 
                              ? 'bg-[#0f172a] text-white border-[#0f172a]' 
                              : 'bg-white text-[#64748b] border-[#e2e8f0] hover:border-[#3b82f6]'
                          }`}
                        >
                          {s.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#64748b] uppercase tracking-widest">Descripción Detallada</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Describe los hechos, contexto y acciones tomadas..."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-[#e2e8f0] rounded-xl text-sm outline-none focus:border-[#3b82f6] focus:bg-white transition-all resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#0f172a] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-lg active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" /> ENVIAR REPORTE AL COMITÉ
                </button>
              </form>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
              <input 
                type="text" 
                placeholder="Buscar por estudiante o tipo..."
                className="w-full pl-12 pr-4 py-3 bg-white border border-[#e2e8f0] rounded-xl text-sm outline-none focus:border-[#3b82f6] shadow-sm"
              />
            </div>

            {/* Incident List */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-[#64748b] uppercase tracking-widest flex items-center gap-2">
                <History className="w-4 h-4" /> Historial Reciente
              </h3>
              
              {incidents.map((incident) => (
                <div 
                  key={incident.id}
                  className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm hover:border-[#3b82f6] transition-all group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${getSeverityColor(incident.severity)}`}>
                        <AlertCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#0f172a]">{incident.student}</h4>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">
                          <span className="flex items-center gap-1">{getTypeIcon(incident.type)} {incident.type}</span>
                          <span>•</span>
                          <span>{incident.date}</span>
                        </div>
                      </div>
                    </div>
                    <span className={`text-[9px] font-bold px-2 py-1 rounded-full ${
                      incident.status === 'Resuelto' ? 'bg-green-100 text-green-700' : 
                      incident.status === 'En Revisión' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {incident.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all">
                    {incident.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-[#64748b]">ID: {incident.id}</span>
                    <button className="text-[10px] font-bold text-[#3b82f6] hover:underline">VER EXPEDIENTE COMPLETO</button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Footer */}
      {!isReporting && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#eff6ff] p-4 rounded-xl border border-[#dbeafe] text-center">
            <p className="text-2xl font-bold text-[#1e40af]">{incidents.length}</p>
            <p className="text-[10px] font-bold text-[#1e40af]/70 uppercase">Total Mes</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#e2e8f0] text-center">
            <p className="text-2xl font-bold text-[#0f172a]">
              {incidents.filter(i => i.status === 'Resuelto').length}
            </p>
            <p className="text-[10px] font-bold text-[#64748b] uppercase">Resueltos</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#e2e8f0] text-center">
            <p className="text-2xl font-bold text-[#3b82f6]">
              {incidents.filter(i => i.status === 'Pendiente').length}
            </p>
            <p className="text-[10px] font-bold text-[#64748b] uppercase">Pendientes</p>
          </div>
        </div>
      )}
    </div>
  );
};
