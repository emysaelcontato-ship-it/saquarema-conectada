/**
 * ============================================
 * TAB COMMUNITY - Comunidade (DEMONSTRAÇÃO)
 * ============================================
 *
 * Feed de avisos GENÉRICOS de exemplo. Nenhum
 * aviso é uma notícia real: sem data, autor ou
 * fato real. Curtir e comentar estão desabilitados
 * e marcados como exemplo.
 */

import React from 'react';
import { Megaphone, Heart, MessageCircle, Users } from 'lucide-react';
import DemoBadge from './DemoBadge';

const notices = [
  {
    id: 'limpeza',
    title: 'Mutirão de limpeza (exemplo)',
    body: 'Aviso genérico de exemplo: mutirão de limpeza em praças e praias da cidade. Sem data, local ou organizador reais.',
  },
  {
    id: 'vacina',
    title: 'Campanha de vacinação (exemplo)',
    body: 'Aviso genérico de exemplo: campanha de vacinação nos postos de saúde. Sem data, posto ou público-alvo reais.',
  },
  {
    id: 'evento',
    title: 'Evento comunitário (exemplo)',
    body: 'Aviso genérico de exemplo: evento comunitário com atividades para famílias. Sem data, local ou programação reais.',
  },
];

const TabCommunity: React.FC = () => {
  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-slate-800 font-bold text-lg lg:text-xl">Comunidade</h3>
        <DemoBadge />
      </div>
      <p className="text-sm text-slate-500 -mt-4">
        Avisos genéricos de exemplo — nenhuma notícia real, sem data ou autor real.
      </p>

      <div className="space-y-3">
        {notices.map((n) => (
          <div key={n.id} className="glass-card p-5 rounded-2xl shadow-glass">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-ocean-100 text-ocean-600 flex-shrink-0">
                <Megaphone className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-800">{n.title}</h4>
                <p className="text-sm text-slate-600 mt-1">{n.body}</p>
                <p className="text-xs text-slate-500 mt-2">Aviso de exemplo — Prefeitura de Saquarema (demonstração)</p>
                <div className="flex gap-2 mt-3">
                  <button
                    disabled
                    aria-label="Curtir (desabilitado na demonstração)"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-400 text-xs font-bold cursor-not-allowed"
                  >
                    <Heart className="w-4 h-4" /> Curtir — exemplo
                  </button>
                  <button
                    disabled
                    aria-label="Comentar (desabilitado na demonstração)"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-400 text-xs font-bold cursor-not-allowed"
                  >
                    <MessageCircle className="w-4 h-4" /> Comentar — exemplo
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-start gap-3">
        <Users className="w-5 h-5 text-ocean-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-slate-600">
          Nesta demonstração, curtir e comentar estão desabilitados. Na versão final, os avisos virão dos canais oficiais da prefeitura.
        </p>
      </div>
    </div>
  );
};

export default TabCommunity;
