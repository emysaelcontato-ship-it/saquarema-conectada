/**
 * ============================================
 * DASHBOARD - Layout Principal Responsivo
 * ============================================
 * 
 * Container principal com navegação adaptativa:
 * - Desktop: Sidebar lateral
 * - Mobile: Bottom navigation
 */

import React, { useState } from 'react';
import { Home, Bus, Heart, AlertTriangle, User as UserIcon, ChevronRight, Waves, LogOut, Calendar, Bell, X, CloudSun, Store, Users } from 'lucide-react';
import { AppTab, User, UserRole } from '../types';
import TabHome from './TabHome';
import TabTransport from './TabTransport';
import TabHealth from './TabHealth';
import TabPanic from './TabPanic';
import TabEvents from './TabEvents';
import TabWeather from './TabWeather';
import TabCommerce from './TabCommerce';
import TabCommunity from './TabCommunity';
import CityPanel from './CityPanel';

interface DashboardProps {
  role: UserRole;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ role, onLogout }) => {
  const isResident = role === 'resident';
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [showNotices, setShowNotices] = useState(false);
  const notices = [
    'Tarifa Solidária: cadastro na Central do Cidadão, Av. Saquarema 5.481, Bacaxá.',
    'PU 24h: atendimento todos os dias — PU Saquarema (Centro), PU Jaconé e PU Sampaio Corrêa.',
    'SOS: números de emergência no app — SAMU 192, Bombeiros 193, PM 190, Defesa Civil 199, Guarda 153.',
  ];
  
  // Dados do usuário logado (mock realista adaptado ao role)
  const user: User = {
    name: 'Emizael',
    cpf: isResident ? '123.456.789-00' : undefined,
    balance: isResident ? 1250.00 : undefined,
    role: role
  };

  // Configuração das abas de navegação dinâmica
  const navItems = [
    { id: AppTab.HOME, icon: Home, label: isResident ? 'Início' : 'Explorar', color: 'ocean' },
    { id: AppTab.TRANSPORT, icon: Bus, label: 'Transporte', color: 'orange' },
    ...(isResident 
      ? [{ id: AppTab.HEALTH, icon: Heart, label: 'Saúde', color: 'rose' }]
      : [{ id: AppTab.EVENTS, icon: Calendar, label: 'Eventos', color: 'purple' }]
    ),
    { id: AppTab.WEATHER, icon: CloudSun, label: 'Clima', color: 'sky' },
    { id: AppTab.COMMERCE, icon: Store, label: 'Comércio', color: 'emerald' },
    { id: AppTab.COMMUNITY, icon: Users, label: 'Comunidade', color: 'violet' },
    { id: AppTab.PANIC, icon: AlertTriangle, label: 'SOS', color: 'red' },
  ];

  const renderTab = () => {
    switch(activeTab) {
      case AppTab.HOME: return <TabHome user={user} onNavigate={setActiveTab} />;
      case AppTab.TRANSPORT: return <TabTransport />;
      case AppTab.HEALTH: return isResident ? <TabHealth /> : <TabHome user={user} onNavigate={setActiveTab} />;
      case AppTab.EVENTS: return !isResident ? <TabEvents /> : <TabHome user={user} onNavigate={setActiveTab} />;
      case AppTab.WEATHER: return <TabWeather />;
      case AppTab.COMMERCE: return <TabCommerce />;
      case AppTab.COMMUNITY: return <TabCommunity />;
      case AppTab.CITYPANEL: return <CityPanel />;
      case AppTab.PANIC: return <TabPanic />;
      default: return <TabHome user={user} onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      
      {/* ===== SIDEBAR (Desktop) ===== */}
      <aside className="sidebar">
        {/* Logo */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-ocean-500 to-ocean-700 flex items-center justify-center shadow-lg">
              <Waves className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-800">Saquarema</h1>
              <p className="text-xs text-slate-500">Conectada</p>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="p-4 mx-4 mt-4 rounded-2xl bg-gradient-to-br from-ocean-50 to-slate-50 border border-ocean-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-ocean-400 to-ocean-600 flex items-center justify-center text-white">
              <UserIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-slate-800 text-sm">{user.name}</p>
              <p className="text-xs text-slate-500">{isResident ? 'Morador' : 'Turista'}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const isPanic = item.id === AppTab.PANIC;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`sidebar-item w-full ${isActive ? 'active' : ''} ${isPanic && isActive ? '!bg-red-50 !text-red-600' : ''}`}
              >
                <item.icon className={`w-5 h-5 ${isPanic ? 'text-red-500' : ''}`} />
                <span>{item.label}</span>
                {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100">
          <button onClick={onLogout} className="sidebar-item w-full text-slate-400 hover:text-red-500 hover:bg-red-50">
            <LogOut className="w-5 h-5" />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <div className="main-content">
        
        {/* Header (Mobile) */}
        <header className="md:hidden sticky top-0 px-5 pt-safe bg-white/90 backdrop-blur-xl border-b border-slate-100 z-20">
          <div className="pt-10 pb-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-ocean-400 to-ocean-600 flex items-center justify-center text-white shadow-md">
                <UserIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Bem-vindo,</p>
                <h1 className="text-base font-bold text-slate-800 leading-tight flex items-center gap-1">
                  {user.name}
                  <span className="text-xs font-normal text-slate-400 ml-1">
                    ({isResident ? 'Morador' : 'Turista'})
                  </span>
                </h1>
              </div>
            </div>
            <button onClick={() => setShowNotices(true)} aria-label="Avisos da prefeitura" className="p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200">
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Header (Desktop) */}
        <header className="hidden md:flex sticky top-0 px-8 py-4 bg-white/80 backdrop-blur-xl border-b border-slate-100 z-20 items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              {navItems.find(n => n.id === activeTab)?.label || 'Início'}
            </h1>
            <p className="text-sm text-slate-500">Olá, {user.name}! Bem-vindo de volta.</p>
          </div>
          <button onClick={() => setShowNotices(true)} aria-label="Avisos da prefeitura" className="p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200">
            <Bell className="w-5 h-5" />
          </button>
        </header>

        {/* ===== CONTEÚDO PRINCIPAL ===== */}
        <main className="px-5 py-6 md:px-8 md:py-8 pb-28 md:pb-8">
          <div className="max-w-5xl mx-auto animate-fade-in">
            {renderTab()}
          </div>
        </main>
      </div>

      {/* ===== 3.5 AVISOS DA PREFEITURA ===== */}
      {showNotices && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end md:items-center justify-center p-4" onClick={() => setShowNotices(false)}>
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-bold text-slate-800 text-lg">Avisos da prefeitura</h3>
              <button onClick={() => setShowNotices(false)} aria-label="Fechar avisos" className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-3 mt-4">
              {notices.map((n) => (
                <p key={n} className="text-sm text-slate-700 bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3">{n}</p>
              ))}
            </div>
            <button onClick={() => setShowNotices(false)} className="mt-4 w-full bg-ocean-500 text-white text-sm font-bold px-4 py-3 rounded-xl hover:opacity-90 active:scale-95 transition-all">Fechar</button>
          </div>
        </div>
      )}

      {/* ===== NAVEGAÇÃO INFERIOR (Mobile) ===== */}
      <nav className="bottom-nav glass-card border-t border-slate-200/50 px-4 py-2 pb-safe">
        <div className="flex justify-around items-center max-w-md mx-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const isPanic = item.id === AppTab.PANIC;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-all duration-300 btn-touch
                  ${isActive 
                    ? `${isPanic ? 'bg-red-50 text-red-600' : 'bg-ocean-50 text-ocean-600'} scale-105` 
                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                  }`}
              >
                <item.icon 
                  className={`w-6 h-6 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} 
                />
                <span className={`text-[10px] font-semibold uppercase tracking-wide transition-opacity duration-300
                  ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Dashboard;