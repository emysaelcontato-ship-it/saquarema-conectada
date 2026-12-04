/**
 * ============================================
 * TAB WEATHER - Clima e Alertas (DEMONSTRAÇÃO)
 * ============================================
 *
 * Previsão e alertas de EXEMPLO. Não há dado ao
 * vivo nesta demonstração: nenhuma temperatura,
 * data ou hora aqui é real.
 */

import React, { useState } from 'react';
import { CloudSun, CloudRain, Sun, Cloud, Wind, Droplets, AlertTriangle, X } from 'lucide-react';
import DemoBadge from './DemoBadge';

const TabWeather: React.FC = () => {
  // Previsão de exemplo — valores ilustrativos, sem dado ao vivo.
  const forecast = [
    { day: 'Hoje (exemplo)', icon: CloudSun, temp: '28°C (exemplo)', desc: 'Parcialmente nublado', detail: 'Exemplo — sem dado ao vivo' },
    { day: 'Amanhã (exemplo)', icon: CloudRain, temp: '26°C (exemplo)', desc: 'Chuva leve no fim do dia', detail: 'Exemplo — sem dado ao vivo' },
    { day: 'Depois de amanhã (exemplo)', icon: Sun, temp: '30°C (exemplo)', desc: 'Ensolarado', detail: 'Exemplo — sem dado ao vivo' },
  ];

  // Alertas genéricos de exemplo — sem data/hora reais.
  const alerts = [
    {
      id: 'chuva',
      title: 'Alerta de chuva forte (exemplo)',
      desc: 'Exemplo de alerta: em caso de chuva forte, evite áreas alagadas e acompanhe os canais oficiais da Defesa Civil (199).',
      icon: CloudRain,
      color: 'bg-blue-50 border-blue-100',
      iconBg: 'bg-blue-200 text-blue-700',
    },
    {
      id: 'transito',
      title: 'Alerta de trânsito (exemplo)',
      desc: 'Exemplo de alerta: lentidão no eixo Bacaxá–Itaúna em horário de pico. Considere sair mais cedo.',
      icon: AlertTriangle,
      color: 'bg-amber-50 border-amber-100',
      iconBg: 'bg-amber-200 text-amber-700',
    },
  ];

  const [openAlert, setOpenAlert] = useState<string | null>(null);

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-slate-800 font-bold text-lg lg:text-xl">Clima e Alertas</h3>
        <DemoBadge />
      </div>
      <p className="text-sm text-slate-500 -mt-4">
        Dados de exemplo, sem dado ao vivo nesta demonstração. Nenhuma temperatura, data ou hora aqui é real.
      </p>

      {/* ===== PREVISÃO DE EXEMPLO ===== */}
      <div>
        <h3 className="text-sm lg:text-base font-bold text-slate-500 uppercase tracking-wider px-1 mb-3">
          Previsão — exemplo
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-4">
          {forecast.map((f) => (
            <div key={f.day} className="glass-card p-5 rounded-2xl shadow-glass">
              <div className="flex items-center gap-2 mb-2">
                <f.icon className="w-6 h-6 text-ocean-600" />
                <p className="text-sm font-bold text-slate-800">{f.day}</p>
              </div>
              <p className="text-2xl font-extrabold text-slate-800">{f.temp}</p>
              <p className="text-sm text-slate-600 mt-1">{f.desc}</p>
              <p className="text-xs text-slate-500 mt-2">{f.detail}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 mt-3">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3">
            <Wind className="w-5 h-5 text-ocean-600" />
            <div>
              <p className="text-sm font-bold text-slate-800">Vento (exemplo)</p>
              <p className="text-xs text-slate-500">Exemplo — sem dado ao vivo</p>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3">
            <Droplets className="w-5 h-5 text-ocean-600" />
            <div>
              <p className="text-sm font-bold text-slate-800">Umidade (exemplo)</p>
              <p className="text-xs text-slate-500">Exemplo — sem dado ao vivo</p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== ALERTAS DE EXEMPLO ===== */}
      <div>
        <h3 className="text-sm lg:text-base font-bold text-slate-500 uppercase tracking-wider px-1 mb-3">
          Alertas — exemplos
        </h3>
        <div className="space-y-3">
          {alerts.map((a) => (
            <div key={a.id} className={`flex items-start gap-3 p-4 rounded-2xl border ${a.color}`}>
              <div className={`p-2.5 rounded-xl ${a.iconBg}`}>
                <a.icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-800">{a.title}</p>
                <p className="text-xs text-slate-600 mt-0.5">{a.desc}</p>
                <button
                  onClick={() => setOpenAlert(openAlert === a.id ? null : a.id)}
                  className="mt-2 text-xs font-bold text-ocean-600 hover:text-ocean-700"
                >
                  {openAlert === a.id ? 'Fechar detalhe' : 'Ver detalhe de exemplo'}
                </button>
                {openAlert === a.id && (
                  <div className="mt-2 bg-white/70 border border-slate-200 rounded-xl px-3 py-2">
                    <p className="text-xs text-slate-600">
                      Alerta de exemplo para demonstração. Sem data, hora ou ocorrência real.
                      Em situação real, ligue 199 (Defesa Civil) ou 153 (Guarda Municipal).
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== CANAIS OFICIAIS ===== */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4">
        <p className="text-sm font-bold text-slate-800">Em emergência, ligue:</p>
        <p className="text-xs text-slate-600 mt-1">
          Defesa Civil 199 • SAMU 192 • Bombeiros 193 • PM 190 • Guarda Municipal 153
        </p>
      </div>
    </div>
  );
};

export default TabWeather;
