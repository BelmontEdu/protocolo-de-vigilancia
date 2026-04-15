/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Plus, Filter, Clock, MapPin, Shield } from 'lucide-react';
import { ScreenProps } from '../types';

export const ActivityLog: React.FC<ScreenProps> = ({ onNavigate }) => {
  const [isAdding, setIsAdding] = React.useState(false);
  const [activities, setActivities] = React.useState([
    { time: '14:20', title: 'Ronda de Vigilancia Perimetral', location: 'Sector Norte', type: 'Rutina', user: 'Oficial Torres' },
    { time: '12:45', title: 'Inspección de Puntos de Acceso', location: 'Puerta Principal', type: 'Seguridad', user: 'Ing. Sosa' },
    { time: '09:15', title: 'Apertura de Protocolo Diario', location: 'Centro de Mando', type: 'Administrativo', user: 'Dr. Ruiz' },
    { time: '08:00', title: 'Cambio de Turno Operativo', location: 'General', type: 'Personal', user: 'Sistema' },
  ]);
  const [newTitle, setNewTitle] = React.useState('');
  const [newLocation, setNewLocation] = React.useState('');
  const [newType, setNewType] = React.useState('Rutina');

  const handleSave = () => {
    if (newTitle && newLocation) {
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      setActivities([
        { time: timeStr, title: newTitle, location: newLocation, type: newType, user: 'Usuario Actual' },
        ...activities
      ]);
      setNewTitle('');
      setNewLocation('');
      setIsAdding(false);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#0f172a]">Registro de Actividades</h2>
          <p className="text-sm text-[#64748b]">Bitácora operativa diaria</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-[#3b82f6] text-white p-2 rounded-lg shadow-lg hover:bg-[#2563eb] transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white p-6 rounded-xl border border-[#3b82f6] shadow-md space-y-4">
              <h3 className="font-bold text-[#0f172a]">Nueva Actividad</h3>
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Título de la actividad" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2 border border-[#e2e8f0] rounded-lg text-sm outline-none focus:border-[#3b82f6]" 
                />
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="Ubicación" 
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="p-2 border border-[#e2e8f0] rounded-lg text-sm outline-none focus:border-[#3b82f6]" 
                  />
                  <select 
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="p-2 border border-[#e2e8f0] rounded-lg text-sm outline-none focus:border-[#3b82f6] bg-white"
                  >
                    <option>Rutina</option>
                    <option>Seguridad</option>
                    <option>Administrativo</option>
                    <option>Emergencia</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button onClick={() => setIsAdding(false)} className="px-4 py-2 text-sm font-bold text-[#64748b]">Cancelar</button>
                <button onClick={handleSave} className="px-4 py-2 text-sm font-bold bg-[#3b82f6] text-white rounded-lg">Registrar</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Date Selector */}
      <div className="bg-white p-4 rounded-xl border border-[#e2e8f0] shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-[#3b82f6]" />
          <div>
            <p className="text-xs font-bold text-[#64748b] uppercase tracking-widest">Fecha Actual</p>
            <p className="text-sm font-bold text-[#0f172a]">{new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
        </div>
        <button className="text-xs font-bold text-[#3b82f6] flex items-center gap-1 hover:underline">
          CAMBIAR <Filter className="w-3 h-3" />
        </button>
      </div>

      {/* Timeline */}
      <div className="space-y-8 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-[#e2e8f0]">
        {activities.map((activity, i) => (
          <div key={i} className="relative pl-12">
            <div className="absolute left-0 top-1 w-10 h-10 bg-white border-2 border-[#e2e8f0] rounded-full flex items-center justify-center z-10">
              <Clock className="w-4 h-4 text-[#3b82f6]" />
            </div>
            <div className="bg-white p-4 rounded-xl border border-[#e2e8f0] shadow-sm space-y-2 hover:border-[#3b82f6] transition-colors">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-[#0f172a] text-sm">{activity.title}</h4>
                <span className="text-[10px] font-bold text-[#64748b]">{activity.time}</span>
              </div>
              <div className="flex items-center gap-4 text-[10px] text-[#64748b] font-medium">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {activity.location}
                </span>
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3" /> {activity.type}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-50 flex justify-between items-center">
                <span className="text-[9px] text-[#64748b]">Registrado por: <span className="font-bold text-[#334155]">{activity.user}</span></span>
                <button className="text-[9px] font-bold text-[#3b82f6] hover:underline">DETALLES</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
