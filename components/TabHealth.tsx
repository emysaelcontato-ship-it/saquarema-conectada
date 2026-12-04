/**
 * ============================================
 * TAB HEALTH - Saúde e Telemedicina
 * ============================================
 * 
 * Informações de saúde pública de Saquarema,
 * agendamento de consultas e telemedicina
 * para reduzir filas nas PUs 24h.
 */

import React, { useState } from 'react';
import { Clock, Activity, Building2, X, CalendarDays } from 'lucide-react';

const TabHealth: React.FC = () => {
  // Unidades de urgência 24h (PU) de Saquarema — dados de demonstração
  const healthUnits = [
    {
      name: 'PU 24h Saquarema',
      location: 'Centro',
      queue: 'Baixa',
      waitTime: '~15 min',
      queuePosition: 12,
      status: 'low' as const,
    },
    {
      name: 'PU 24h Jaconé',
      location: 'Jaconé',
      queue: 'Moderada',
      waitTime: '~35 min',
      queuePosition: 8,
      status: 'medium' as const,
    },
    {
      name: 'PU 24h Sampaio Corrêa',
      location: 'Sampaio Corrêa',
      queue: 'Baixa',
      waitTime: '~20 min',
      queuePosition: 5,
      status: 'low' as const,
    },
  ];

  // Campanhas ativas
  const campaigns = [
    {
      title: 'Vacinação Gripe',
      description: 'Disponível em todos os postos de saúde.',
      color: 'bg-pink-50 border-pink-100',
      iconBg: 'bg-pink-200 text-pink-700',
    },
    {
      title: 'Dengue - Mutirão',
      description: 'Agentes visitando bairros toda semana.',
      color: 'bg-orange-50 border-orange-100',
      iconBg: 'bg-orange-200 text-orange-700',
    },
  ];

  const [triageUnit, setTriageUnit] = useState<number | null>(null);
  const [triageStep, setTriageStep] = useState(0);
  const [symptom, setSymptom] = useState('');
  const [duration, setDuration] = useState('');
  const [preferredUnit, setPreferredUnit] = useState('');
  const openTriage = (idx: number) => { setTriageUnit(idx); setTriageStep(0); setSymptom(''); setDuration(''); setPreferredUnit(''); };
  const closeTriage = () => { setTriageUnit(null); setTriageStep(0); };
  const isUrgent = symptom === 'Falta de ar ou dor no peito';

  const queueConfig = {
    low: { bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-500', ring: 'ring-emerald-100' },
    medium: { bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500', ring: 'ring-amber-100' },
    high: { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500', ring: 'ring-red-100' },
  };

  // ===== AGENDAMENTO DE DEMONSTRAÇÃO (3 passos) =====
  // Nenhuma consulta real é marcada. Dias de exemplo, sem data real.
  const [showBooking, setShowBooking] = useState(false);
  const [bookStep, setBookStep] = useState(0);
  const [bookUnit, setBookUnit] = useState('');
  const [bookDay, setBookDay] = useState('');
  const exampleDays = ['Segunda-feira (exemplo)', 'Terça-feira (exemplo)', 'Quarta-feira (exemplo)'];
  const openBooking = () => { setShowBooking(true); setBookStep(0); setBookUnit(''); setBookDay(''); };
  const closeBooking = () => { setShowBooking(false); setBookStep(0); };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* ===== STATUS DAS UNIDADES ===== */}
      <div className="space-y-4">
        <h3 className="text-sm lg:text-base font-bold text-slate-500 uppercase tracking-wider px-1">
          Unidades de Saúde
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {healthUnits.map((unit, index) => {
          const config = queueConfig[unit.status];
          
          return (
            <div 
              key={index}
              className="glass-card p-5 rounded-2xl shadow-glass animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Building2 className="w-4 h-4 text-ocean-500 flex-shrink-0" />
                    <h4 className="font-bold text-slate-800 text-sm truncate">{unit.name}</h4>
                  </div>
                  <p className="text-xs text-slate-500 ml-6">{unit.location}</p>
                  
                  <div className="flex items-center gap-2 mt-3">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold ${config.bg} ${config.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`}></span>
                      Fila {unit.queue}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="w-3.5 h-3.5" />
                      {unit.waitTime}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-3">Demonstração — fila de exemplo</p>
                  <p className="text-sm font-bold text-slate-800">Você é o nº {unit.queuePosition}</p>
                  <button onClick={() => openTriage(index)} className="mt-3 w-full bg-ocean-500 text-white text-sm font-bold px-4 py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all">
                    Entrar na fila de exemplo
                  </button>
                </div>
                
                {/* Indicador visual circular */}
                <div className={`h-14 w-14 rounded-full ${config.bg} ring-4 ${config.ring} flex items-center justify-center flex-shrink-0`}>
                  <Activity className={`w-6 h-6 ${config.text}`} />
                </div>
              </div>
            </div>
          );
        })}
        </div>
      </div>

      {/* ===== TRIAGEM DE DEMONSTRAÇÃO ===== */}
      {triageUnit !== null && (
        <div className="glass-card p-5 rounded-2xl shadow-glass">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-800">Triagem — {healthUnits[triageUnit].name}</h3>
              <p className="text-xs text-slate-500 mt-1">Demonstração — orientação de exemplo, não é diagnóstico.</p>
            </div>
            <button onClick={closeTriage} className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200"><X className="w-4 h-4" /></button>
          </div>
          {triageStep === 0 && (
            <div className="mt-4">
              <p className="text-sm font-semibold text-slate-800">1. O que você está sentindo?</p>
              <div className="grid gap-2 mt-3">
                {['Febre ou dor', 'Falta de ar ou dor no peito', 'Outro sintoma'].map((opt) => (
                  <button key={opt} onClick={() => { setSymptom(opt); setTriageStep(1); }} className="text-left bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-ocean-50 hover:border-ocean-200">{opt}</button>
                ))}
              </div>
            </div>
          )}
          {triageStep === 1 && (
            <div className="mt-4">
              <p className="text-sm font-semibold text-slate-800">2. Há quanto tempo?</p>
              <div className="grid gap-2 mt-3">
                {['Começou agora', 'Há algumas horas', 'Há mais de um dia'].map((opt) => (
                  <button key={opt} onClick={() => { setDuration(opt); setTriageStep(2); }} className="text-left bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-ocean-50 hover:border-ocean-200">{opt}</button>
                ))}
              </div>
            </div>
          )}
          {triageStep === 2 && (
            <div className="mt-4">
              <p className="text-sm font-semibold text-slate-800">3. Qual unidade você prefere?</p>
              <div className="grid gap-2 mt-3">
                {healthUnits.map((u) => (
                  <button key={u.name} onClick={() => { setPreferredUnit(u.name); setTriageStep(3); }} className="text-left bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-ocean-50 hover:border-ocean-200">{u.name} — {u.location}</button>
                ))}
              </div>
            </div>
          )}
          {triageStep === 3 && (
            <div className="mt-4 bg-ocean-50 border border-ocean-100 rounded-2xl p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-ocean-600">Demonstração — orientação de exemplo, não é diagnóstico</p>
              <p className="text-sm font-bold text-slate-800 mt-2">
                {isUrgent ? 'Procure a PU agora — se for emergência, ligue 192 (SAMU) ou 153 (Guarda).' : 'Aguarde na fila de exemplo — sua posição é de exemplo. Se piorar, procure a PU.'}
              </p>
              <p className="text-xs text-slate-600 mt-2">Sintoma: {symptom} • Há quanto tempo: {duration} • Unidade: {preferredUnit || healthUnits[triageUnit].name}</p>
              <button onClick={closeTriage} className="mt-3 bg-ocean-500 text-white text-sm font-bold px-4 py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all">Concluir</button>
            </div>
          )}
        </div>
      )}

      {/* ===== AGENDAR CONSULTA DE EXEMPLO ===== */}
      <div className="glass-card p-5 rounded-2xl shadow-glass">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-ocean-600" />
              <h3 className="font-bold text-slate-800">Agendar consulta de exemplo</h3>
            </div>
            <p className="text-xs text-slate-500 mt-1">Demonstração — nenhuma consulta real é marcada. Sem telemedicina real.</p>
          </div>
          <span className="text-[10px] uppercase tracking-wider bg-slate-100 text-slate-500 rounded-full px-3 py-1 font-bold">Demonstração</span>
        </div>
        {!showBooking && (
          <button onClick={openBooking} className="mt-4 w-full bg-ocean-500 text-white text-sm font-bold px-4 py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all">
            Agendar consulta de exemplo
          </button>
        )}
        {showBooking && (
          <div className="mt-4">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-semibold text-slate-800">
                {bookStep === 0 && 'Passo 1 de 3 — Escolha a unidade'}
                {bookStep === 1 && 'Passo 2 de 3 — Escolha o dia de exemplo'}
                {bookStep === 2 && 'Passo 3 de 3 — Confirmar'}
              </p>
              <button onClick={closeBooking} aria-label="Fechar agendamento" className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200"><X className="w-4 h-4" /></button>
            </div>
            {bookStep === 0 && (
              <div className="grid gap-2 mt-3">
                {healthUnits.map((u) => (
                  <button key={u.name} onClick={() => { setBookUnit(u.name); setBookStep(1); }} className="text-left bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-ocean-50 hover:border-ocean-200">{u.name} — {u.location}</button>
                ))}
              </div>
            )}
            {bookStep === 1 && (
              <div className="grid gap-2 mt-3">
                {exampleDays.map((d) => (
                  <button key={d} onClick={() => { setBookDay(d); setBookStep(2); }} className="text-left bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-ocean-50 hover:border-ocean-200">{d}</button>
                ))}
                <button onClick={() => setBookStep(0)} className="text-left text-xs font-bold text-ocean-600 px-2 py-1">← Voltar para a unidade</button>
              </div>
            )}
            {bookStep === 2 && (
              <div className="mt-3 bg-ocean-50 border border-ocean-100 rounded-2xl p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-ocean-600">Demonstração</p>
                <p className="text-sm font-bold text-slate-800 mt-2">Agendamento de demonstração — nenhuma consulta real foi marcada.</p>
                <p className="text-xs text-slate-600 mt-2">Unidade: {bookUnit} • Dia: {bookDay} • Sem data real, sem vaga real, sem telemedicina.</p>
                <button onClick={closeBooking} className="mt-3 bg-ocean-500 text-white text-sm font-bold px-4 py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all">Concluir</button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ===== CAMPANHAS ATIVAS ===== */}
      <div>
        <h3 className="text-sm lg:text-base font-bold text-slate-500 uppercase tracking-wider px-1 mb-3">
          Campanhas Ativas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4">
          {campaigns.map((campaign, index) => (
            <div 
              key={index}
              className={`flex items-start gap-3 p-4 rounded-2xl border ${campaign.color} animate-fade-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`p-2.5 rounded-xl ${campaign.iconBg}`}>
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{campaign.title}</p>
                <p className="text-xs text-slate-600 mt-0.5">{campaign.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TabHealth;