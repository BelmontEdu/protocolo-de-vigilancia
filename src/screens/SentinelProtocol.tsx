/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, Info, Users, BarChart3, Calendar, ClipboardList, ChevronRight, CheckCircle2, Clock } from 'lucide-react';
import { Screen, TransitionType } from '../types';

interface ScreenProps {
  onNavigate: (screen: Screen, transition: TransitionType) => void;
}

export const SentinelProtocol: React.FC<ScreenProps> = ({ onNavigate }) => {
  return (
    <div className="px-6 py-8 space-y-8 max-w-2xl mx-auto">
      {/* Hero Section */}
      <div className="space-y-4">
        <nav className="flex gap-4 mb-4 text-[10px] font-bold uppercase tracking-widest text-[#64748b] overflow-x-auto whitespace-nowrap pb-2 scrollbar-hide">
          <button onClick={() => onNavigate(Screen.REGISTRO_INTEGRANTES, 'push')} className="hover:text-[#3b82f6] transition-colors">Integrantes</button>
          <button onClick={() => onNavigate(Screen.EVALUACION_PSICOMETRICA, 'push')} className="hover:text-[#3b82f6] transition-colors">Evaluación</button>
          <button onClick={() => onNavigate(Screen.REGISTRO_ACTIVIDADES, 'push')} className="hover:text-[#3b82f6] transition-colors">Actividades</button>
          <button onClick={() => onNavigate(Screen.REPORTE_GENERAL, 'push')} className="hover:text-[#3b82f6] transition-colors">Reportes</button>
        </nav>
        <h2 className="text-4xl font-extrabold leading-tight text-[#0f172a]">
          Protocolo de <br />
          <span className="text-[#3b82f6]">Vigilancia Institutional</span>
        </h2>
        <p className="text-[#64748b] leading-relaxed">
          Bienvenido al sistema central de gestión del Comité de Seguridad. Esta plataforma coordina la integridad institucional mediante el seguimiento riguroso de integrantes, procesos evaluativos y reportes operativos.
        </p>
        <button 
          onClick={() => onNavigate(Screen.EVALUACION_PSICOMETRICA, 'push')}
          className="w-full bg-[#3b82f6] text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-[#2563eb] active:scale-95 transition-all"
        >
          <Shield className="w-5 h-5" />
          INICIAR PROTOCOLO
        </button>
      </div>

      {/* Info Alert */}
      <div className="bg-[#eff6ff] p-4 rounded-xl flex gap-3 border border-[#dbeafe]">
        <div className="bg-[#3b82f6] p-1 h-fit rounded">
          <Info className="text-white w-4 h-4" />
        </div>
        <p className="text-xs text-[#1e40af]">
          <span className="font-bold">Aviso:</span> Los datos se procesan localmente. No se almacena información en servidores externos.
        </p>
      </div>

      {/* Grid Menu */}
      <div className="grid grid-cols-1 gap-6">
        <MenuCard 
          icon={<Users className="w-6 h-6" />}
          title="Registro de Integrantes"
          description="Gestión y alta de personal autorizado para el comité institucional."
          onClick={() => onNavigate(Screen.REGISTRO_INTEGRANTES, 'push')}
        />
        <MenuCard 
          icon={<BarChart3 className="w-6 h-6" />}
          title="Evaluación Psicométrica"
          description="Módulo de diagnóstico y evaluación de perfiles de seguridad."
          onClick={() => onNavigate(Screen.EVALUACION_PSICOMETRICA, 'push')}
        />
        <MenuCard 
          icon={<Calendar className="w-6 h-6" />}
          title="Registro de Actividades"
          description="Bitácora oficial de acciones preventivas y operativas diarias."
          onClick={() => onNavigate(Screen.REGISTRO_ACTIVIDADES, 'push')}
        />
        <MenuCard 
          icon={<ClipboardList className="w-6 h-6" />}
          title="Reporte General"
          description="Generación de informes ejecutivos y estadísticas de seguridad."
          onClick={() => onNavigate(Screen.REPORTE_GENERAL, 'push')}
        />
      </div>

      {/* Recent Activities */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-[#0f172a] border-l-4 border-[#3b82f6] pl-3">
          Últimas Actividades del Comité
        </h3>
        <div className="space-y-3">
          <ActivityItem 
            title="Actualización de Protocolo de Evacuación"
            meta="Personal: Administración | Hace 2 horas"
            status="FINALIZADO"
          />
          <ActivityItem 
            title="Carga de Evaluaciones Psicométricas"
            meta="Lote: B-2024 | Hace 5 horas"
            status="EN PROCESO"
          />
          <ActivityItem 
            title="Registro de Nuevo Integrante"
            meta="Sector: Plantel Norte | Ayer 18:45"
            status="FINALIZADO"
          />
        </div>
      </div>

      {/* Server Status */}
      <div className="bg-[#0f172a] text-white p-8 rounded-2xl space-y-6 shadow-2xl">
        <div className="space-y-2">
          <h4 className="font-bold text-xl">Estado del Servidor</h4>
          <div className="flex items-center gap-2 text-green-400 text-sm font-semibold">
            <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
            CONEXIÓN LOCAL ENCRIPTADA
          </div>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed">
          El sistema opera bajo los estándares de seguridad institucional. Toda la información es procesada efímeramente en el navegador del usuario para garantizar la privacidad total de los datos sensibles.
        </p>
        <div className="pt-4 border-t border-white/10">
          <p className="text-xs text-slate-500 uppercase tracking-widest">Versión del Sistema</p>
          <p className="font-bold text-lg">V4.0.2 INSTITUCIONAL</p>
        </div>
      </div>
    </div>
  );
};

const MenuCard = ({ icon, title, description, onClick }: { icon: React.ReactNode, title: string, description: string, onClick: () => void }) => (
  <div className="bg-white p-6 rounded-xl border border-[#e2e8f0] shadow-sm group hover:border-[#3b82f6] hover:shadow-md transition-all cursor-pointer" onClick={onClick}>
    <div className="flex justify-between items-start mb-4">
      <div className="bg-[#eff6ff] p-3 rounded-lg text-[#3b82f6]">
        {icon}
      </div>
      <div className="opacity-5 text-[#3b82f6]">
        {icon}
      </div>
    </div>
    <h3 className="font-bold text-xl mb-2 text-[#0f172a]">{title}</h3>
    <p className="text-sm text-[#64748b] mb-6 leading-relaxed">{description}</p>
    <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#3b82f6]">
      ACCEDER <ChevronRight className="w-4 h-4" />
    </button>
  </div>
);

const ActivityItem = ({ title, meta, status }: { title: string, meta: string, status: 'FINALIZADO' | 'EN PROCESO' }) => (
  <div className="bg-white p-4 rounded-xl border border-[#e2e8f0] flex items-center gap-4 shadow-sm">
    <div className="bg-slate-50 p-2.5 rounded-full">
      {status === 'FINALIZADO' ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <Clock className="w-5 h-5 text-[#3b82f6]" />}
    </div>
    <div className="flex-1">
      <h4 className="text-sm font-bold text-[#0f172a] leading-tight">{title}</h4>
      <p className="text-[10px] text-[#64748b] mt-1 font-medium">{meta}</p>
    </div>
    <span className={`text-[8px] font-bold px-2 py-1 rounded-full ${status === 'FINALIZADO' ? 'bg-[#dcfce7] text-[#166534]' : 'bg-[#eff6ff] text-[#1e40af]'}`}>
      {status}
    </span>
  </div>
);
