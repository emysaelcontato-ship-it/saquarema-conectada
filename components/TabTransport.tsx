/**
 * ============================================
 * TAB TRANSPORT - Rastreamento de Ônibus
 * ============================================
 * 
 * Exibe linhas de ônibus de Saquarema
 * com horários de exemplo (demonstração,
 * sem dados em tempo real).
 */

import React, { useState, useRef } from 'react';
import { Bus, MapPin, SignalHigh, WifiOff, Clock, Ticket, ArrowDown } from 'lucide-react';
import { BusLine } from '../types';

const TabTransport: React.FC = () => {
  const [offlineMode, setOfflineMode] = useState(false);
  const linesRef = useRef<HTMLDivElement>(null);
  const scrollToLines = () => linesRef.current?.scrollIntoView({ behavior: 'smooth' });

  // Dados das linhas de ônibus reais de Saquarema
  const buses: BusLine[] = [
    { 
      id: '1', 
      route: 'Bacaxá ↔ Praia de Itaúna', 
      status: 'ontime', 
      nextArrival: '5 min', 
      location: 'Av. Saquarema, próx. Terminal' 
    },
    { 
      id: '2', 
      route: 'Centro ↔ Jaconé', 
      status: 'delayed', 
      nextArrival: '18 min', 
      location: 'Rodoviária Municipal' 
    },
    { 
      id: '3', 
      route: 'Vilatur ↔ Centro', 
      status: 'ontime', 
      nextArrival: '2 min', 
      location: 'Próx. Ponte da Barra' 
    },
    { 
      id: '4', 
      route: 'Sampaio Corrêa ↔ Palmital', 
      status: 'stopped', 
      nextArrival: '--', 
      location: 'Garagem - Sem operação' 
    },
    { 
      id: '5', 
      route: 'Bacaxá ↔ Praia Seca', 
      status: 'ontime', 
      nextArrival: '12 min', 
      location: 'RJ-102, Km 8' 
    },
  ];

  // Mapeamento de status para cores e textos
  const statusConfig = {
    ontime: { 
      bg: 'bg-emerald-50', 
      text: 'text-emerald-700', 
      border: 'border-emerald-500',
      label: 'No horário',
      dot: 'bg-emerald-500'
    },
    delayed: { 
      bg: 'bg-amber-50', 
      text: 'text-amber-700', 
      border: 'border-amber-500',
      label: 'Atrasado',
      dot: 'bg-amber-500'
    },
    stopped: { 
      bg: 'bg-red-50', 
      text: 'text-red-700', 
      border: 'border-red-500',
      label: 'Parado',
      dot: 'bg-red-500'
    },
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* ===== TARIFA SOLIDÁRIA — DEMONSTRAÇÃO (3.1) ===== */}
      <div className="relative overflow-hidden rounded-3xl gradient-ocean text-white shadow-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-white/20"><Ticket className="w-6 h-6" /></div>
            <div>
              <h3 className="font-bold text-lg">Tarifa Solidária</h3>
              <p className="text-xs text-ocean-200">Demonstração — dados de exemplo</p>
            </div>
          </div>
          <span className="text-[10px] uppercase tracking-wider bg-white/20 rounded-full px-3 py-1">Demonstração</span>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="bg-white/10 rounded-2xl p-3"><p className="text-ocean-200 text-xs">Você paga</p><p className="font-extrabold text-xl">R$ 2,00</p></div>
          <div className="bg-white/10 rounded-2xl p-3"><p className="text-ocean-200 text-xs">Tarifa cheia</p><p className="font-extrabold text-xl">R$ 6,88</p></div>
          <div className="bg-white/10 rounded-2xl p-3"><p className="text-ocean-200 text-xs">Subsídio</p><p className="font-extrabold text-xl">cerca de 70%</p></div>
          <div className="bg-white/10 rounded-2xl p-3"><p className="text-ocean-200 text-xs">Viagens em 5 anos</p><p className="font-extrabold text-xl">cerca de 11 milhões</p></div>
        </div>
        <p className="text-xs text-ocean-100 mt-4">3 milhões de viagens só em 2025 • 41.048 cartões • Operadora Rio Lagos, bilhetagem Riocard Mais.</p>
        <p className="text-xs text-ocean-100 mt-1">Cadastro: Central do Cidadão, Av. Saquarema 5.481, Bacaxá.</p>
        <button onClick={scrollToLines} className="mt-4 inline-flex items-center gap-2 bg-white text-ocean-700 font-bold text-sm px-4 py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all">
          <ArrowDown className="w-4 h-4" /> Ver as linhas disponíveis
        </button>
      </div>

      {/* ===== TOGGLE MODO OFFLINE ===== */}
      <div className="glass-card p-4 lg:p-5 rounded-2xl lg:rounded-3xl shadow-glass flex justify-between items-center hover-lift">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl transition-all ${
            offlineMode 
              ? 'bg-slate-100 text-slate-400' 
              : 'bg-emerald-100 text-emerald-600'
          }`}>
            {offlineMode ? <WifiOff className="w-5 h-5" /> : <SignalHigh className="w-5 h-5" />}
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">
              {offlineMode ? 'Modo Offline' : 'Demonstração'}
            </p>
            <p className="text-xs text-slate-500">
              {offlineMode ? 'Horários de exemplo salvos' : 'Horários de exemplo'}
            </p>
          </div>
        </div>
        
        {/* Toggle Switch */}
        <button 
          onClick={() => setOfflineMode(!offlineMode)}
          className={`relative w-14 h-7 rounded-full p-1 transition-all duration-300 ${
            offlineMode ? 'bg-ocean-500' : 'bg-slate-200'
          }`}
        >
          <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
            offlineMode ? 'translate-x-7' : 'translate-x-0'
          }`} />
        </button>
      </div>

      {/* ===== LISTA DE LINHAS ===== */}
      <div ref={linesRef} className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm lg:text-base font-bold text-slate-500 uppercase tracking-wider">
            Linhas Disponíveis
          </h3>
          <span className="text-xs lg:text-sm text-slate-400">{buses.length} rotas</span>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        
        {buses.map((bus, index) => {
          const config = statusConfig[bus.status];
          
          return (
            <div 
              key={bus.id} 
              className="glass-card rounded-2xl lg:rounded-3xl shadow-glass overflow-hidden animate-fade-in-up hover-lift"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Barra de status lateral */}
              <div className={`h-full w-1.5 absolute left-0 top-0 ${config.dot}`}></div>
              
              <div className="p-4 pl-5">
                <div className="flex justify-between items-start gap-3">
                  {/* Info da linha */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="p-1.5 rounded-lg bg-ocean-100 text-ocean-600">
                        <Bus className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-slate-800 text-base truncate">
                        {bus.route}
                      </h4>
                    </div>
                    
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-2">
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{bus.location}</span>
                    </div>
                  </div>
                  
                  {/* Status e tempo */}
                  <div className="text-right flex-shrink-0">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold ${config.bg} ${config.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`}></span>
                      {config.label}
                    </div>
                    <p className="text-2xl font-extrabold text-slate-800 mt-1.5">
                      {bus.nextArrival}
                    </p>
                  </div>
                </div>
                
                {/* Indicador de demonstração */}
                {!offlineMode && bus.status !== 'stopped' && (
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                      Demonstração — horários de exemplo
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
        </div>
      </div>

      {/* ===== AVISO OFFLINE ===== */}
      {offlineMode && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl lg:rounded-3xl p-4 lg:p-5 flex items-start gap-3 animate-fade-in hover-lift">
          <div className="p-2 rounded-lg bg-amber-100 text-amber-600">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-amber-800">Horários de exemplo — sem dados em tempo real</p>
            <p className="text-xs text-amber-600 mt-1">
              Nesta demonstração, os horários são fixos e não vêm de GPS.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TabTransport;