/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, Users, BarChart3, Calendar, ClipboardList, ArrowUpRight, AlertTriangle, Activity, FileWarning } from 'lucide-react';
import { Screen, TransitionType } from '../types';

interface ScreenProps {
  onNavigate: (screen: Screen, transition: TransitionType) => void;
}

export const DashboardWeb: React.FC<ScreenProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-[1.75rem] font-bold text-[#0f172a]">Panel de Control</h1>
          <p className="text-[#64748b] text-sm">Protocolo de seguridad activo v2.4.0</p>
        </div>
        <span className="bg-[#dcfce7] text-[#166534] px-3 py-1 rounded-full text-[0.75rem] font-bold uppercase tracking-wider">
          Sistema En Línea
        </span>
      </header>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Evaluación Estratégica */}
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-6 flex flex-col justify-between transition-all hover:shadow-lg hover:border-[#3b82f6] cursor-pointer group" onClick={() => onNavigate(Screen.EVALUACION_PSICOMETRICA_WEB, 'push')}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-[1.125rem] font-bold text-[#0f172a] mb-1">Evaluación Estratégica</h3>
              <p className="text-sm text-[#64748b] leading-relaxed">Evaluación psicométrica detallada del equipo operativo para alineación de protocolos.</p>
            </div>
            <div className="bg-[#eff6ff] text-[#3b82f6] w-12 h-12 rounded-lg flex items-center justify-center text-xl">
              Ψ
            </div>
          </div>
          <div className="flex gap-4 mt-4 pt-4 border-t border-[#e2e8f0]">
            <div className="flex-1">
              <div className="text-[1.25rem] font-bold text-[#0f172a]">12/15</div>
              <div className="text-[0.75rem] text-[#64748b] uppercase tracking-wider">Completados</div>
            </div>
            <div className="flex-1">
              <div className="text-[1.25rem] font-bold text-[#0f172a]">84%</div>
              <div className="text-[0.75rem] text-[#64748b] uppercase tracking-wider">Índice Conf.</div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onNavigate(Screen.EVALUACION_PSICOMETRICA_WEB, 'push');
              }}
              className="bg-[#3b82f6] text-white px-[18px] py-[10px] rounded-md font-semibold text-sm hover:bg-[#2563eb] transition-colors"
            >
              Iniciar Evaluación
            </button>
          </div>
        </div>

        {/* Registro de Integrantes */}
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-6 flex flex-col justify-between transition-all hover:shadow-lg hover:border-[#3b82f6] cursor-pointer group" onClick={() => onNavigate(Screen.REGISTRO_INTEGRANTES_WEB, 'none')}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-[1.125rem] font-bold text-[#0f172a] mb-1">Registro de Integrantes</h3>
              <p className="text-sm text-[#64748b] leading-relaxed">Gestión de perfiles del comité, asignación de roles y permisos de acceso biométrico.</p>
            </div>
            <div className="bg-[#eff6ff] text-[#3b82f6] w-12 h-12 rounded-lg flex items-center justify-center text-xl">
              👤
            </div>
          </div>
          <div className="flex gap-4 mt-4 pt-4 border-t border-[#e2e8f0]">
            <div className="flex-1">
              <div className="text-[1.25rem] font-bold text-[#0f172a]">32</div>
              <div className="text-[0.75rem] text-[#64748b] uppercase tracking-wider">Activos</div>
            </div>
            <div className="flex-1">
              <div className="text-[1.25rem] font-bold text-[#0f172a]">4</div>
              <div className="text-[0.75rem] text-[#64748b] uppercase tracking-wider">Nuevos</div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onNavigate(Screen.REGISTRO_INTEGRANTES_WEB, 'none');
              }}
              className="bg-[#3b82f6] text-white px-[18px] py-[10px] rounded-md font-semibold text-sm hover:bg-[#2563eb] transition-colors"
            >
              Ver Comité
            </button>
          </div>
        </div>

        {/* Bitácora de Actividades */}
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-6 flex flex-col justify-between transition-all hover:shadow-lg hover:border-[#3b82f6] cursor-pointer group" onClick={() => onNavigate(Screen.REGISTRO_ACTIVIDADES_WEB, 'none')}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-[1.125rem] font-bold text-[#0f172a] mb-1">Bitácora de Actividades</h3>
              <p className="text-sm text-[#64748b] leading-relaxed">Seguimiento en tiempo real de incidentes y protocolos ejecutados por el personal.</p>
            </div>
            <div className="bg-[#eff6ff] text-[#3b82f6] w-12 h-12 rounded-lg flex items-center justify-center text-xl">
              📋
            </div>
          </div>
          <div className="flex gap-4 mt-4 pt-4 border-t border-[#e2e8f0]">
            <div className="flex-1">
              <div className="text-[1.25rem] font-bold text-[#0f172a]">156</div>
              <div className="text-[0.75rem] text-[#64748b] uppercase tracking-wider">Eventos</div>
            </div>
            <div className="flex-1">
              <div className="text-[1.25rem] font-bold text-[#0f172a]">0</div>
              <div className="text-[0.75rem] text-[#64748b] uppercase tracking-wider">Críticos</div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onNavigate(Screen.REGISTRO_ACTIVIDADES_WEB, 'none');
              }}
              className="bg-[#3b82f6] text-white px-[18px] py-[10px] rounded-md font-semibold text-sm hover:bg-[#2563eb] transition-colors"
            >
              Acceder Bitácora
            </button>
          </div>
        </div>

        {/* Reporte General */}
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-6 flex flex-col justify-between transition-all hover:shadow-lg hover:border-[#3b82f6] cursor-pointer group" onClick={() => onNavigate(Screen.REPORTE_GENERAL_WEB, 'none')}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-[1.125rem] font-bold text-[#0f172a] mb-1">Reporte General</h3>
              <p className="text-sm text-[#64748b] leading-relaxed">Documentación consolidada y exportación de datos para auditorías de cumplimiento.</p>
            </div>
            <div className="bg-[#eff6ff] text-[#3b82f6] w-12 h-12 rounded-lg flex items-center justify-center text-xl">
              📊
            </div>
          </div>
          <div className="flex gap-4 mt-4 pt-4 border-t border-[#e2e8f0]">
            <div className="flex-1">
              <div className="text-[1.25rem] font-bold text-[#0f172a]">PDF</div>
              <div className="text-[0.75rem] text-[#64748b] uppercase tracking-wider">Formato</div>
            </div>
            <div className="flex-1">
              <div className="text-[1.25rem] font-bold text-[#0f172a]">Hoy</div>
              <div className="text-[0.75rem] text-[#64748b] uppercase tracking-wider">Últ. Gen.</div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onNavigate(Screen.REPORTE_GENERAL_WEB, 'none');
              }}
              className="bg-[#3b82f6] text-white px-[18px] py-[10px] rounded-md font-semibold text-sm hover:bg-[#2563eb] transition-colors"
            >
              Generar Reporte
            </button>
          </div>
        </div>

        {/* Reporte de Incidencias */}
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-6 flex flex-col justify-between transition-all hover:shadow-lg hover:border-[#3b82f6] cursor-pointer group" onClick={() => onNavigate(Screen.REPORTE_INCIDENCIAS_WEB, 'none')}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-[1.125rem] font-bold text-[#0f172a] mb-1">Reporte de Incidencias</h3>
              <p className="text-sm text-[#64748b] leading-relaxed">Registro detallado de eventos conductuales, académicos y culturales de los estudiantes.</p>
            </div>
            <div className="bg-[#eff6ff] text-[#3b82f6] w-12 h-12 rounded-lg flex items-center justify-center text-xl">
              <FileWarning className="w-6 h-6" />
            </div>
          </div>
          <div className="flex gap-4 mt-4 pt-4 border-t border-[#e2e8f0]">
            <div className="flex-1">
              <div className="text-[1.25rem] font-bold text-[#0f172a]">24</div>
              <div className="text-[0.75rem] text-[#64748b] uppercase tracking-wider">Pendientes</div>
            </div>
            <div className="flex-1">
              <div className="text-[1.25rem] font-bold text-[#0f172a]">12</div>
              <div className="text-[0.75rem] text-[#64748b] uppercase tracking-wider">Críticas</div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onNavigate(Screen.REPORTE_INCIDENCIAS_WEB, 'none');
              }}
              className="bg-[#3b82f6] text-white px-[18px] py-[10px] rounded-md font-semibold text-sm hover:bg-[#2563eb] transition-colors"
            >
              Reportar Incidencia
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, change, icon }: { title: string, value: string, change: string, icon: React.ReactNode }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className="text-gray-400">{icon}</div>
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{change}</span>
    </div>
    <p className="text-3xl font-bold text-[#001B33]">{value}</p>
    <p className="text-xs font-bold text-gray-500 uppercase mt-1">{title}</p>
  </div>
);
