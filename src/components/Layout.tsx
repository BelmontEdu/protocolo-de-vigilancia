/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Menu, 
  Users, 
  BarChart3, 
  Calendar, 
  ClipboardList, 
  LogOut, 
  LayoutDashboard,
  ChevronRight,
  FileWarning
} from 'lucide-react';
import { Screen, TransitionType } from '../types';
import { THEME } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: Screen;
  onNavigate: (screen: Screen, transition: TransitionType) => void;
}

export const MobileLayout: React.FC<LayoutProps> = ({ children, currentScreen, onNavigate }) => {
  const isInitial = currentScreen === Screen.INICIO_SENTINEL;
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc] font-sans text-[#334155]">
      {/* Header */}
      <header className="bg-white border-b border-[#e2e8f0] px-4 py-4 flex items-center justify-between sticky top-0 z-50">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate(Screen.INICIO_SENTINEL, 'push_back')}
        >
          <div className="bg-[#0f172a] p-1.5 rounded">
            <Shield className="text-[#3b82f6] w-5 h-5" />
          </div>
          <h1 className="font-extrabold text-lg tracking-tight uppercase text-[#0f172a]">
            Sentinel <span className="text-[#3b82f6]">Protocol</span>
          </h1>
        </div>
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-1 text-[#64748b]"
        >
          <Menu className="w-6 h-6" />
        </button>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white border-b border-[#e2e8f0] p-4 shadow-xl z-50"
            >
              <div className="space-y-4">
                <p className="text-xs font-bold text-[#64748b] uppercase tracking-widest">Configuración</p>
                <div className="grid grid-cols-1 gap-2">
                  <button onClick={() => setIsMenuOpen(false)} className="text-left py-2 text-sm font-medium text-[#0f172a]">Perfil de Usuario</button>
                  <button onClick={() => setIsMenuOpen(false)} className="text-left py-2 text-sm font-medium text-[#0f172a]">Ajustes de Sistema</button>
                  <button 
                    onClick={() => {
                      setIsMenuOpen(false);
                      onNavigate(Screen.INICIO_SENTINEL, 'push_back');
                    }} 
                    className="text-left py-2 text-sm font-medium text-red-500"
                  >
                    Cerrar Sesión
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Content */}
      <main className="flex-1 pb-20">
        {children}
      </main>

      {/* Bottom Nav (only for screens 2-5) */}
      {!isInitial && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#e2e8f0] flex justify-around py-3 px-4 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <NavItem 
            icon={<Users className="w-5 h-5" />} 
            label="Integrantes" 
            active={currentScreen === Screen.REGISTRO_INTEGRANTES}
            onClick={() => onNavigate(Screen.REGISTRO_INTEGRANTES, 'none')}
          />
          <NavItem 
            icon={<BarChart3 className="w-5 h-5" />} 
            label="Evaluación" 
            active={currentScreen === Screen.EVALUACION_PSICOMETRICA}
            onClick={() => onNavigate(Screen.EVALUACION_PSICOMETRICA, 'none')}
          />
          <NavItem 
            icon={<Calendar className="w-5 h-5" />} 
            label="Actividades" 
            active={currentScreen === Screen.REGISTRO_ACTIVIDADES}
            onClick={() => onNavigate(Screen.REGISTRO_ACTIVIDADES, 'none')}
          />
          <NavItem 
            icon={<ClipboardList className="w-5 h-5" />} 
            label="Reportes" 
            active={currentScreen === Screen.REPORTE_GENERAL}
            onClick={() => onNavigate(Screen.REPORTE_GENERAL, 'none')}
          />
          <NavItem 
            icon={<FileWarning className="w-5 h-5" />} 
            label="Incidencias" 
            active={currentScreen === Screen.REPORTE_INCIDENCIAS}
            onClick={() => onNavigate(Screen.REPORTE_INCIDENCIAS, 'none')}
          />
        </nav>
      )}
    </div>
  );
};

export const WebLayout: React.FC<LayoutProps> = ({ children, currentScreen, onNavigate }) => {
  return (
    <div className="flex min-h-screen bg-[#f8fafc] font-sans text-[#334155]">
      {/* Sidebar */}
      <aside className="w-[240px] bg-[#1e293b] text-white flex flex-col sticky top-0 h-screen border-right border-[#e2e8f0]">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-2">
            <h1 className="font-extrabold text-xl tracking-[0.1em] uppercase text-[#3b82f6]">
              SENTINEL
            </h1>
          </div>
        </div>

        <nav className="flex-1 py-4 px-0 space-y-1">
          <WebNavItem 
            icon={<LayoutDashboard className="w-4 h-4" />} 
            label="Inicio" 
            active={currentScreen === Screen.INICIO_PANEL_CONTROL}
            onClick={() => onNavigate(Screen.INICIO_PANEL_CONTROL, 'none')}
          />
          <WebNavItem 
            icon={<Users className="w-4 h-4" />} 
            label="Comité" 
            active={currentScreen === Screen.REGISTRO_INTEGRANTES_WEB}
            onClick={() => onNavigate(Screen.REGISTRO_INTEGRANTES_WEB, 'none')}
          />
          <WebNavItem 
            icon={<Calendar className="w-4 h-4" />} 
            label="Bitácora" 
            active={currentScreen === Screen.REGISTRO_ACTIVIDADES_WEB}
            onClick={() => onNavigate(Screen.REGISTRO_ACTIVIDADES_WEB, 'none')}
          />
          <WebNavItem 
            icon={<ClipboardList className="w-4 h-4" />} 
            label="Documentación" 
            active={currentScreen === Screen.REPORTE_GENERAL_WEB}
            onClick={() => onNavigate(Screen.REPORTE_GENERAL_WEB, 'none')}
          />
          <WebNavItem 
            icon={<FileWarning className="w-4 h-4" />} 
            label="Incidencias" 
            active={currentScreen === Screen.REPORTE_INCIDENCIAS_WEB}
            onClick={() => onNavigate(Screen.REPORTE_INCIDENCIAS_WEB, 'none')}
          />
        </nav>

        <div className="p-6 border-t border-white/10">
          <div 
            onClick={() => onNavigate(Screen.INICIO_SENTINEL, 'push_back')}
            className="flex items-center gap-3 w-full text-[#fca5a5] cursor-pointer font-semibold text-sm hover:opacity-80 transition-opacity"
          >
            <span className="uppercase tracking-widest">logout</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto flex flex-col">
        {children}
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <div 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-colors cursor-pointer ${active ? 'text-[#3b82f6]' : 'text-[#64748b]'}`}
  >
    {icon}
    <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    {active && <motion.div layoutId="activeTab" className="h-0.5 w-full bg-[#3b82f6] mt-0.5" />}
  </div>
);

const WebNavItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-3 w-full py-3 px-6 transition-all cursor-pointer text-sm font-medium ${active ? 'bg-white/5 text-white' : 'text-[#cbd5e1] hover:bg-white/5 hover:text-white'}`}
  >
    <span className="icon">{icon}</span>
    <span>{label}</span>
  </div>
);
