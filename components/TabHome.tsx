/**
 * ============================================
 * TAB HOME - Página Inicial Responsiva
 * ============================================
 * 
 * Layout adaptativo com grid responsivo.
 * Morador: Carteira Digital + Serviços
 * Turista: Hero de Exploração + Roteiros
 */

import React, { useState } from 'react';
import { 
  CreditCard, 
  Bus, 
  Stethoscope, 
  Sparkles,
  Send,
  Sun,
  Search,
  AlertTriangle,
  Wallet,
  Heart,
  Calendar,
  Shield,
  CloudSun,
  Store,
  Users,
  LayoutDashboard,
} from 'lucide-react';
import { askCityAssistant } from '../services/aiService';
import { User, ChatMessage, AppTab } from '../types';

interface TabHomeProps {
  user: User;
  onNavigate?: (tab: AppTab) => void;
}

const TabHome: React.FC<TabHomeProps> = ({ user, onNavigate }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [search, setSearch] = useState('');

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    
    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    const responseText = await askCityAssistant(input, user.role);
    
    setIsThinking(false);
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
  };

  const isResident = user.role === 'resident';

  // Atalhos rápidos — só os que levam a uma aba existente (P0-2).
  // Os demais (IPTU, Ouvidoria, Defesa Civil, Economia, Praias, Onde Comer,
  // Roteiros, Fotos, Previsão) foram removidos: não tinham destino no app.
  const residentQuickAccess = [
    { icon: Bus, label: 'Transporte', color: 'from-orange-400 to-orange-500', tab: AppTab.TRANSPORT },
    { icon: Stethoscope, label: 'Saúde', color: 'from-rose-400 to-rose-500', tab: AppTab.HEALTH },
  ];

  const touristQuickAccess = [
    { icon: Bus, label: 'Transporte', color: 'from-slate-400 to-slate-600', tab: AppTab.TRANSPORT },
  ];

  const quickAccess = isResident ? residentQuickAccess : touristQuickAccess;

  // 3.6 Busca + categorias por secretaria — só serviços existentes.
  const allServices = [
    { label: 'Moeda Saquá', desc: 'Saldo de demonstração R$ 1.250,00', tab: null as AppTab | null, scroll: 'carteira-saqua' },
    { label: 'Tarifa Solidária', desc: 'R$ 2,00 por viagem', tab: AppTab.TRANSPORT, scroll: null },
    { label: 'Transporte', desc: 'Linhas de ônibus — horários de exemplo', tab: AppTab.TRANSPORT, scroll: null },
    { label: 'Saúde — PU 24h', desc: 'PU Saquarema, Jaconé e Sampaio Corrêa', tab: AppTab.HEALTH, scroll: null },
    { label: 'Clima e Alertas', desc: 'Previsão e alertas de exemplo', tab: AppTab.WEATHER, scroll: null },
    { label: 'Comércio parceiro', desc: 'Empresas de exemplo — Aceita Saquá', tab: AppTab.COMMERCE, scroll: null },
    { label: 'Comunidade', desc: 'Avisos de exemplo da cidade', tab: AppTab.COMMUNITY, scroll: null },
    { label: 'Painel da Cidade', desc: 'Visão de demonstração para gestor', tab: AppTab.CITYPANEL, scroll: null },
    { label: 'SOS', desc: 'SAMU 192, Bombeiros 193, PM 190, Defesa Civil 199, Guarda 153', tab: AppTab.PANIC, scroll: null },
    { label: 'Eventos', desc: 'Eventos da cidade', tab: AppTab.EVENTS, scroll: null },
  ];
  const filteredServices = allServices.filter((s) => {
    if (!search.trim()) return false;
    const q = search.toLowerCase();
    return (s.label + ' ' + s.desc).toLowerCase().includes(q);
  });
  const goService = (s: { tab: AppTab | null; scroll: string | null }) => {
    if (s.scroll) document.getElementById(s.scroll)?.scrollIntoView({ behavior: 'smooth' });
    else if (s.tab) onNavigate?.(s.tab);
  };
  const categories = [
    { label: 'Saúde', icon: Stethoscope, tab: AppTab.HEALTH, residentOnly: true },
    { label: 'Clima', icon: CloudSun, tab: AppTab.WEATHER, residentOnly: false },
    { label: 'Comércio', icon: Store, tab: AppTab.COMMERCE, residentOnly: false },
    { label: 'Comunidade', icon: Users, tab: AppTab.COMMUNITY, residentOnly: false },
    { label: 'Transporte', icon: Bus, tab: AppTab.TRANSPORT, residentOnly: false },
    { label: 'Assistência Social (Saquá)', icon: Heart, tab: null as AppTab | null, residentOnly: true, scroll: 'carteira-saqua' },
    { label: 'Turismo e Eventos', icon: Calendar, tab: AppTab.EVENTS, residentOnly: false, touristOnly: true },
    { label: 'Segurança', icon: Shield, tab: AppTab.PANIC, residentOnly: false },
  ];

  // 3.3 Meus serviços — navegação real para abas existentes.
  const myServices = isResident ? [
    { label: 'Saquá', desc: 'Saldo de demonstração R$ 1.250,00', icon: CreditCard, tab: null as AppTab | null, scroll: 'carteira-saqua' },
    { label: 'Tarifa Solidária', desc: 'R$ 2,00 por viagem', icon: Bus, tab: AppTab.TRANSPORT, scroll: null },
    { label: 'PU 24h', desc: 'Urgência todos os dias', icon: Stethoscope, tab: AppTab.HEALTH, scroll: null },
    { label: 'Clima e Alertas', desc: 'Previsão de exemplo', icon: CloudSun, tab: AppTab.WEATHER, scroll: null },
    { label: 'Comércio parceiro', desc: 'Empresas de exemplo', icon: Store, tab: AppTab.COMMERCE, scroll: null },
    { label: 'Comunidade', desc: 'Avisos de exemplo', icon: Users, tab: AppTab.COMMUNITY, scroll: null },
    { label: 'SOS', desc: 'Emergência — simulação', icon: AlertTriangle, tab: AppTab.PANIC, scroll: null },
  ] : [
    { label: 'Transporte', desc: 'Horários de exemplo', icon: Bus, tab: AppTab.TRANSPORT, scroll: null },
    { label: 'Clima e Alertas', desc: 'Previsão de exemplo', icon: CloudSun, tab: AppTab.WEATHER, scroll: null },
    { label: 'Comércio parceiro', desc: 'Empresas de exemplo', icon: Store, tab: AppTab.COMMERCE, scroll: null },
    { label: 'Comunidade', desc: 'Avisos de exemplo', icon: Users, tab: AppTab.COMMUNITY, scroll: null },
    { label: 'Eventos', desc: 'Eventos da cidade', icon: Calendar, tab: AppTab.EVENTS, scroll: null },
  ];
  const pendingActions = isResident ? [
    { label: 'Tarifa Solidária: veja como se cadastrar na Central do Cidadão', tab: AppTab.TRANSPORT },
    { label: 'PU 24h: atendimento todos os dias', tab: AppTab.HEALTH },
    { label: 'SOS: números de emergência no app', tab: AppTab.PANIC },
  ] : [
    { label: 'Transporte: veja as linhas e os horários de exemplo', tab: AppTab.TRANSPORT },
    { label: 'Eventos: veja o que acontece na cidade', tab: AppTab.EVENTS },
  ];

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* ===== 3.6 BUSCA + CATEGORIAS POR SECRETARIA ===== */}
      <div>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar serviços — ex.: tarifa, saúde, SOS" className="w-full bg-white border border-slate-200 rounded-2xl pl-11 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500/30 focus:border-ocean-400 placeholder:text-slate-400" />
        </div>
        {search.trim() !== '' && (
          <div className="mt-3 space-y-2">
            {filteredServices.length === 0 && (<p className="text-sm text-slate-500">Nenhum serviço encontrado — tente outro termo.</p>)}
            {filteredServices.map((s) => (
              <button key={s.label} onClick={() => goService(s)} className="w-full text-left bg-white border border-slate-200 rounded-2xl px-4 py-3 hover:bg-ocean-50">
                <p className="text-sm font-bold text-slate-800">{s.label}</p>
                <p className="text-xs text-slate-500">{s.desc}</p>
              </button>
            ))}
          </div>
        )}
        <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar pb-1">
          {categories.map((c) => {
            const disabled = (c.residentOnly && !isResident) || ((c as any).touristOnly && isResident);
            return (
              <button key={c.label} disabled={disabled} onClick={() => { if ((c as any).scroll) document.getElementById((c as any).scroll)?.scrollIntoView({ behavior: 'smooth' }); else if (c.tab) onNavigate?.(c.tab); }} className={`flex-shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border ${disabled ? 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed' : 'bg-white text-slate-700 border-slate-200 hover:bg-ocean-50 hover:border-ocean-200'}`}>
                <c.icon className="w-4 h-4" /> {c.label} {disabled && <span className="font-normal">(Em breve)</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* ===== 3.3 MEUS SERVIÇOS (estilo Dubai Now) ===== */}
      <div>
        <h3 className="text-slate-800 font-bold text-lg lg:text-xl mb-4">Meus serviços</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          {myServices.map((s) => (
            <button key={s.label} onClick={() => { if (s.scroll) document.getElementById(s.scroll)?.scrollIntoView({ behavior: 'smooth' }); else if (s.tab) onNavigate?.(s.tab); }} className="text-left bg-white border border-slate-200 rounded-2xl p-4 hover:bg-ocean-50 hover:border-ocean-200 transition-all active:scale-95">
              <s.icon className="w-6 h-6 text-ocean-600 mb-2" />
              <p className="text-sm font-bold text-slate-800">{s.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{s.desc}</p>
            </button>
          ))}
        </div>
        <h3 className="text-slate-800 font-bold text-lg lg:text-xl mt-6 mb-3">Ações pendentes</h3>
        <div className="space-y-2">
          {pendingActions.map((a) => (
            <button key={a.label} onClick={() => onNavigate?.(a.tab)} className="w-full text-left bg-white border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-ocean-50">
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* ===== PAINEL DA CIDADE — VISÃO DO GESTOR (DEMONSTRAÇÃO) ===== */}
      {isResident && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-800 font-bold text-lg lg:text-xl">Painel da Cidade</h3>
            <span className="text-[10px] uppercase tracking-wider bg-slate-100 text-slate-500 rounded-full px-3 py-1">Demonstração — gestor</span>
          </div>
          <button onClick={() => onNavigate?.(AppTab.CITYPANEL)} className="w-full text-left bg-white border border-slate-200 rounded-2xl p-4 hover:bg-ocean-50 hover:border-ocean-200 transition-all active:scale-95">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="w-6 h-6 text-ocean-600 flex-shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-800">Abrir Painel da Cidade</p>
                <p className="text-xs text-slate-500 mt-0.5">Filas das PUs, ocorrências e contadores — todos de exemplo, sem dado ao vivo.</p>
              </div>
            </div>
          </button>
        </div>
      )}

      {/* ===== 3.4 CARTEIRA DIGITAL — DEMONSTRAÇÃO ===== */}
      {isResident && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-800 font-bold text-lg lg:text-xl">Carteira digital</h3>
            <span className="text-[10px] uppercase tracking-wider bg-slate-100 text-slate-500 rounded-full px-3 py-1">Demonstração</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2"><Wallet className="w-5 h-5 text-ocean-600" /><p className="text-sm font-bold text-slate-800">Documento</p></div>
              <p className="text-xs text-slate-500">CPF — Demonstração</p>
              <p className="font-mono font-bold text-slate-800 mt-1">123.456.789-00</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2"><CreditCard className="w-5 h-5 text-ocean-600" /><p className="text-sm font-bold text-slate-800">Cartão Saquá</p></div>
              <p className="text-xs text-slate-500">Saldo de demonstração</p>
              <p className="font-extrabold text-slate-800 mt-1">R$ 1.250,00</p>
              <p className="text-xs text-slate-500 mt-1">1 Saquá = R$ 1 • Instituto E-Dinheiro Brasil • Sem movimento de dinheiro no app</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2"><Bus className="w-5 h-5 text-ocean-600" /><p className="text-sm font-bold text-slate-800">Cartão Tarifa Solidária</p></div>
              <p className="text-xs text-slate-500">Demonstração</p>
              <p className="font-extrabold text-slate-800 mt-1">R$ 2,00 por viagem</p>
              <p className="text-xs text-slate-500 mt-1">Cadastro: Central do Cidadão, Av. Saquarema 5.481, Bacaxá</p>
            </div>
          </div>
        </div>
      )}

      {/* ===== GRID RESPONSIVO: HERO + AI ASSISTANT ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* HERO: CONDICIONAL (3 colunas no desktop) */}
        <div className="lg:col-span-3">
          {isResident ? (
            /* ===== CARD MORADOR: CARTEIRA DIGITAL ===== */
            <div id="carteira-saqua" className="relative overflow-hidden rounded-3xl gradient-ocean text-white shadow-xl p-6 lg:p-8 h-full">
              {/* Elementos decorativos */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-32 h-32 bg-sun-400/20 rounded-full blur-2xl"></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6 lg:mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm">
                      <CreditCard className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-base lg:text-lg font-semibold tracking-wide">Moeda Social</span>
                      <span className="block text-sm text-ocean-200 font-medium">SAQUÁ</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-wider text-ocean-200">Sua Carteira</span>
                  </div>
                </div>
                
                <div className="mb-8 lg:mb-10">
                  <p className="text-ocean-200 text-sm">Saldo disponível</p>
                  <h2 className="text-4xl lg:text-5xl font-extrabold mt-2 tracking-tight flex items-baseline gap-2">
                    <span className="text-xl lg:text-2xl font-medium text-ocean-200">R$</span>
                    {user.balance?.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </h2>
                  <p className="text-ocean-200/80 text-xs mt-2">Saldo de demonstração</p>
                </div>
              </div>
            </div>
          ) : (
            /* ===== CARD TURISTA: EXPLORE ===== */
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-400 via-rose-500 to-purple-600 text-white shadow-xl p-6 lg:p-8 h-full">
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-56 h-56 bg-white/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-yellow-400/30 rounded-full blur-2xl"></div>
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <Sun className="w-6 h-6 text-yellow-200 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest text-white/80">Explore Saquarema</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-black leading-tight">
                  Aproveite o <br />melhor do Verão!
                </h2>
                <p className="text-sm lg:text-base text-white/90 mt-3 font-medium max-w-xs">
                  Descubra praias, picos de surf e a melhor gastronomia da região.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ASSISTENTE IA (2 colunas no desktop) */}
        <div className="lg:col-span-2 glass-card rounded-2xl shadow-lg p-5 lg:p-6 flex flex-col">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-md">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Saquá-IA</h3>
              <p className="text-xs text-slate-500">
                 {isResident ? 'Assistente do Cidadão' : 'Guia Local Inteligente'}
              </p>
            </div>
          </div>
          
          {/* Área de mensagens */}
          <div className="flex-1 space-y-3 mb-4 max-h-48 lg:max-h-64 overflow-y-auto no-scrollbar">
            {messages.length === 0 && (
              <div className="text-center py-6">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-purple-100 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-purple-500" />
                </div>
                <p className="text-sm text-slate-500">
                  👋 Olá! Pergunte sobre horários, turismo ou serviços da cidade.
                </p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                  m.role === 'user' 
                    ? 'bg-ocean-500 text-white rounded-br-md' 
                    : 'bg-slate-100 text-slate-800 rounded-bl-md'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isThinking && (
               <div className="flex justify-start">
                 <div className="bg-slate-100 rounded-2xl rounded-bl-md px-4 py-3 flex gap-1">
                   <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                   <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                   <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                 </div>
               </div>
            )}
          </div>

          {/* Input de mensagem */}
          <div className="relative mt-auto">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Como posso ajudar?"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-14 py-3.5 text-sm 
                focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-400 
                transition-all placeholder:text-slate-400"
            />
            <button 
              onClick={handleSendMessage}
              disabled={!input.trim() || isThinking}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-gradient-to-br from-purple-500 to-pink-500 
                text-white rounded-xl hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed 
                transition-all active:scale-95 shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ===== ACESSO RÁPIDO ===== */}
      <div>
        <h3 className="text-slate-800 font-bold text-lg lg:text-xl mb-4">
          {isResident ? 'Serviços do Cidadão' : 'Explorar a Cidade'}
        </h3>
        <div className="grid grid-cols-4 md:grid-cols-6 gap-3 lg:gap-4 stagger-children">
          {quickAccess.map((item, idx) => (
            <button 
              key={idx} 
              onClick={() => item.tab && onNavigate?.(item.tab)}
              className="flex flex-col items-center gap-2 group animate-fade-in-up"
            >
              <div className={`w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-md group-active:scale-95 group-hover:scale-110 transition-transform hover-lift`}>
                <item.icon className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
              </div>
              <span className="text-xs lg:text-sm font-medium text-slate-600 group-hover:text-slate-800 transition-colors text-center">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};

export default TabHome;