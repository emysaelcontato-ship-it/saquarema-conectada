/**
 * ============================================
 * TAB COMMERCE - Comércio Parceiro (DEMONSTRAÇÃO)
 * ============================================
 *
 * Empresas de EXEMPLO com nomes genéricos. Não
 * são empresas reais: sem CNPJ, endereço real ou
 * pagamento. O selo "Aceita Saquá" é de exemplo.
 */

import React, { useState } from 'react';
import { Store, Activity, Pill, UtensilsCrossed, Coins, X } from 'lucide-react';
import DemoBadge from './DemoBadge';

interface Partner {
  id: string;
  name: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
  detail: string;
}

const partners: Partner[] = [
  {
    id: 'fisio',
    name: 'Fisioterapia Exemplo',
    category: 'Saúde e bem-estar',
    icon: Activity,
    desc: 'Clínica de exemplo — fisioterapia e reabilitação.',
    detail: 'Empresa de exemplo para demonstração. Não é uma empresa real: sem endereço, telefone ou CNPJ reais. O selo "Aceita Saquá" é ilustrativo e não representa pagamento real.',
  },
  {
    id: 'farmacia',
    name: 'Farmácia Exemplo',
    category: 'Farmácia',
    icon: Pill,
    desc: 'Farmácia de exemplo — medicamentos e itens de saúde.',
    detail: 'Empresa de exemplo para demonstração. Não é uma empresa real: sem endereço, telefone ou CNPJ reais. O selo "Aceita Saquá" é ilustrativo e não representa pagamento real.',
  },
  {
    id: 'restaurante',
    name: 'Restaurante Exemplo',
    category: 'Alimentação',
    icon: UtensilsCrossed,
    desc: 'Restaurante de exemplo — comida local e lanches.',
    detail: 'Empresa de exemplo para demonstração. Não é uma empresa real: sem endereço, telefone ou CNPJ reais. O selo "Aceita Saquá" é ilustrativo e não representa pagamento real.',
  },
];

const TabCommerce: React.FC = () => {
  const [selected, setSelected] = useState<Partner | null>(null);

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-slate-800 font-bold text-lg lg:text-xl">Comércio parceiro</h3>
        <DemoBadge />
      </div>
      <p className="text-sm text-slate-500 -mt-4">
        Empresas de exemplo — nomes genéricos, sem empresa real, CNPJ ou endereço real. Sem pagamento e sem agendamento real.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-4">
        {partners.map((p) => (
          <div key={p.id} className="glass-card p-5 rounded-2xl shadow-glass flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2.5 rounded-xl bg-ocean-100 text-ocean-600">
                <p.icon className="w-5 h-5" />
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700 rounded-full px-2.5 py-1">
                <Coins className="w-3 h-3" /> Aceita Saquá
              </span>
            </div>
            <h4 className="font-bold text-slate-800">{p.name}</h4>
            <p className="text-xs text-slate-500">{p.category}</p>
            <p className="text-sm text-slate-600 mt-2 flex-1">{p.desc}</p>
            <button
              onClick={() => setSelected(p)}
              className="mt-4 w-full bg-ocean-500 text-white text-sm font-bold px-4 py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all"
            >
              Ver detalhe de exemplo
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-start gap-3">
        <Store className="w-5 h-5 text-ocean-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-slate-600">
          Quer ver sua empresa aqui? Na versão final, o cadastro de parceiros será feito pela prefeitura.
          Nesta demonstração, nenhum cadastro é real.
        </p>
      </div>

      {/* ===== DETALHE DE EXEMPLO ===== */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end md:items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-800 text-lg">{selected.name}</h3>
                <p className="text-xs text-slate-500">{selected.category}</p>
              </div>
              <button onClick={() => setSelected(null)} aria-label="Fechar detalhe" className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700 rounded-full px-2.5 py-1">
              <Coins className="w-3 h-3" /> Aceita Saquá (exemplo)
            </span>
            <p className="text-sm text-slate-700 mt-3">{selected.detail}</p>
            <p className="text-xs text-slate-500 mt-3">Demonstração — sem pagamento, sem agendamento real e sem contato real.</p>
            <button onClick={() => setSelected(null)} className="mt-4 w-full bg-ocean-500 text-white text-sm font-bold px-4 py-3 rounded-xl hover:opacity-90 active:scale-95 transition-all">
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TabCommerce;
