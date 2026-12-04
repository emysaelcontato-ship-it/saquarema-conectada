/**
 * ============================================
 * CITY PANEL - Painel da Cidade (DEMONSTRAÇÃO)
 * ============================================
 *
 * Visão para gestor, acessada a partir da Home.
 * Filas das 3 PUs, ocorrências e contadores são
 * de EXEMPLO: nenhum número aqui é real.
 */

import React from 'react';
import { LayoutDashboard, Building2, Siren, Users, Bus, Coins } from 'lucide-react';
import DemoBadge from './DemoBadge';

const CityPanel: React.FC = () => {
  // Filas de exemplo — números ilustrativos, sem dado ao vivo.
  const queues = [
    { name: 'PU 24h Saquarema', location: 'Centro', waiting: 12, status: 'Fila baixa (exemplo)' },
    { name: 'PU 24h Jaconé', location: 'Jaconé', waiting: 8, status: 'Fila moderada (exemplo)' },
    { name: 'PU 24h Sampaio Corrêa', location: 'Sampaio Corrêa', waiting: 5, status: 'Fila baixa (exemplo)' },
  ];

  // Ocorrências de exemplo — genéricas, sem fato real.
  const occurrences = [
    { id: 'oc1', title: 'Ocorrência de exemplo — trânsito', desc: 'Exemplo genérico: lentidão no eixo Bacaxá–Itaúna. Sem data, hora ou ocorrência real.' },
    { id: 'oc2', title: 'Ocorrência de exemplo — iluminação', desc: 'Exemplo genérico: ponto de iluminação pública apagado. Sem local, data ou ocorrência real.' },
    { id: 'oc3', title: 'Ocorrência de exemplo — limpeza', desc: 'Exemplo genérico: solicitação de limpeza em praça. Sem local, data ou ocorrência real.' },
  ];

  // Contadores de exemplo — números ilustrativos.
  const counters = [
    { icon: Users, label: 'Usuários de exemplo', value: '1.000 (exemplo)' },
    { icon: Bus, label: 'Viagens de exemplo', value: '250 (exemplo)' },
    { icon: Coins, label: 'Saquá em circulação (exemplo)', value: 'R$ 5.000,00 (exemplo)' },
  ];

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <LayoutDashboard className="w-6 h-6 text-ocean-600" />
          <h3 className="text-slate-800 font-bold text-lg lg:text-xl">Painel da Cidade</h3>
        </div>
        <DemoBadge label="Demonstração — visão do gestor" />
      </div>
      <p className="text-sm text-slate-500 -mt-4">
        Visão de demonstração para gestor. Todos os números, filas e ocorrências são de exemplo — nenhum dado ao vivo.
      </p>

      {/* ===== CONTADORES DE EXEMPLO ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-4">
        {counters.map((c) => (
          <div key={c.label} className="glass-card p-5 rounded-2xl shadow-glass">
            <div className="flex items-center gap-2 mb-2">
              <c.icon className="w-5 h-5 text-ocean-600" />
              <p className="text-sm font-bold text-slate-800">{c.label}</p>
            </div>
            <p className="text-2xl font-extrabold text-slate-800">{c.value}</p>
            <p className="text-xs text-slate-500 mt-1">Contador de exemplo</p>
          </div>
        ))}
      </div>

      {/* ===== FILA DAS PUs — EXEMPLO ===== */}
      <div>
        <h3 className="text-sm lg:text-base font-bold text-slate-500 uppercase tracking-wider px-1 mb-3">
          Fila das PUs 24h — exemplo
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-4">
          {queues.map((q) => (
            <div key={q.name} className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <Building2 className="w-4 h-4 text-ocean-500 flex-shrink-0" />
                <h4 className="font-bold text-slate-800 text-sm">{q.name}</h4>
              </div>
              <p className="text-xs text-slate-500 ml-6">{q.location}</p>
              <p className="text-sm font-bold text-slate-800 mt-3">{q.waiting} pessoas aguardando (exemplo)</p>
              <p className="text-xs text-slate-500 mt-1">{q.status}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ===== OCORRÊNCIAS DE EXEMPLO ===== */}
      <div>
        <h3 className="text-sm lg:text-base font-bold text-slate-500 uppercase tracking-wider px-1 mb-3">
          Ocorrências — exemplos
        </h3>
        <div className="space-y-3">
          {occurrences.map((o) => (
            <div key={o.id} className="flex items-start gap-3 p-4 rounded-2xl border bg-amber-50 border-amber-100">
              <div className="p-2.5 rounded-xl bg-amber-200 text-amber-700">
                <Siren className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{o.title}</p>
                <p className="text-xs text-slate-600 mt-0.5">{o.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CityPanel;
