/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, UserPlus, Search, Filter, MoreVertical, ShieldCheck } from 'lucide-react';
import { ScreenProps } from '../types';

export const MemberRegistry: React.FC<ScreenProps> = ({ onNavigate }) => {
  const [isAdding, setIsAdding] = React.useState(false);
  const [members, setMembers] = React.useState([
    { name: 'Dr. Alejandro Ruiz', role: 'Coordinador General', id: 'ID-8821', status: 'Activo' },
    { name: 'Ing. Martha Sosa', role: 'Seguridad Informática', id: 'ID-4412', status: 'Activo' },
    { name: 'Lic. Roberto Gómez', role: 'Logística Operativa', id: 'ID-9903', status: 'En Revisión' },
  ]);
  const [newName, setNewName] = React.useState('');
  const [newRole, setNewRole] = React.useState('');

  const handleSave = () => {
    if (newName && newRole) {
      setMembers([
        { name: newName, role: newRole, id: `ID-${Math.floor(Math.random() * 9000) + 1000}`, status: 'Activo' },
        ...members
      ]);
      setNewName('');
      setNewRole('');
      setIsAdding(false);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#0f172a]">Registro de Integrantes</h2>
          <p className="text-sm text-[#64748b]">Gestión de personal del comité</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-[#3b82f6] text-white p-2 rounded-lg hover:bg-[#2563eb] transition-colors"
        >
          <UserPlus className="w-5 h-5" />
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
              <h3 className="font-bold text-[#0f172a]">Nuevo Integrante</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Nombre completo" 
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="p-2 border border-[#e2e8f0] rounded-lg text-sm outline-none focus:border-[#3b82f6]" 
                />
                <input 
                  type="text" 
                  placeholder="Cargo / Rol" 
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="p-2 border border-[#e2e8f0] rounded-lg text-sm outline-none focus:border-[#3b82f6]" 
                />
              </div>
              <div className="flex justify-end gap-2">
                <button onClick={() => setIsAdding(false)} className="px-4 py-2 text-sm font-bold text-[#64748b]">Cancelar</button>
                <button onClick={handleSave} className="px-4 py-2 text-sm font-bold bg-[#3b82f6] text-white rounded-lg">Guardar</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search & Filter */}
      <div className="flex gap-2">
        <div className="flex-1 bg-white border border-[#e2e8f0] rounded-lg flex items-center px-3 gap-2">
          <Search className="w-4 h-4 text-[#64748b]" />
          <input 
            type="text" 
            placeholder="Buscar por nombre o ID..." 
            className="w-full py-2 text-sm outline-none text-[#334155]"
          />
        </div>
        <button className="bg-white border border-[#e2e8f0] p-2 rounded-lg text-[#64748b] hover:border-[#3b82f6] transition-colors">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      {/* Member List */}
      <div className="space-y-4">
        {members.map((member, i) => (
          <div key={i} className="bg-white p-4 rounded-xl border border-[#e2e8f0] shadow-sm flex items-center gap-4 hover:border-[#3b82f6] transition-all">
            <div className="w-12 h-12 rounded-full bg-[#eff6ff] flex items-center justify-center text-[#3b82f6] font-bold uppercase">
              {member.name.split(' ').filter(n => n.length > 0).slice(0, 2).map(n => n[0]).join('')}
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-[#0f172a]">{member.name}</h4>
              <p className="text-xs text-[#64748b]">{member.role} • {member.id}</p>
            </div>
            <div className="text-right">
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${member.status === 'Activo' ? 'bg-[#dcfce7] text-[#166534]' : 'bg-yellow-100 text-yellow-700'}`}>
                {member.status}
              </span>
              <button className="block ml-auto mt-2 text-[#cbd5e1] hover:text-[#3b82f6]">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="bg-[#eff6ff] p-6 rounded-2xl border border-[#dbeafe] flex items-center gap-4">
        <div className="bg-[#3b82f6] p-3 rounded-xl text-white shadow-md">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm font-bold text-[#1e40af]">Certificación Vigente</p>
          <p className="text-xs text-[#1e40af]/70">95% del personal cuenta con credenciales actualizadas.</p>
        </div>
      </div>
    </div>
  );
};
