/**
 * ============================================
 * TAB COMMUNITY - Comunidade (DEMONSTRAÇÃO)
 * ============================================
 *
 * Feed de avisos GENÉRICOS de exemplo. Nenhum
 * aviso é uma notícia real: sem data, autor ou
 * fato real. Curtir e comentar estão desabilitados
 * e marcados como exemplo.
 *
 * A seção "Notícias da Região" é diferente: traz
 * manchetes REAIS (título, fonte e data) de
 * Saquarema e da Região dos Lagos, curadoria de
 * 04/12/2026, com link para a matéria original no
 * site da fonte. Não copia o texto das matérias.
 */

import React from 'react';
import { Megaphone, Heart, MessageCircle, Users, Newspaper, ExternalLink } from 'lucide-react';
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

/**
 * Notícias REAIS da Região dos Lagos, curadoria de 04/12/2026.
 * Só título, fonte e data — o texto da matéria fica no site da fonte.
 * Os links apontam para a matéria original (quando a fonte a indica)
 * ou para a página de notícias da fonte. Não inventar URLs de matéria.
 */
const regionalNews = [
  {
    id: 'forum-seguranca',
    title: 'Saquarema sedia o 1º Fórum de Segurança Pública e Tecnologia da Região dos Lagos',
    source: 'Prefeitura de Saquarema',
    date: '04/12/2026',
    url: 'https://www.saquarema.rj.gov.br/noticias/',
  },
  {
    id: 'praias-reconhecimento',
    title: 'Praias de Itaúna e Prainha recebem reconhecimento internacional em avaliação de gestão costeira',
    source: 'Prefeitura de Saquarema',
    date: '03/12/2026',
    url: 'https://www.saquarema.rj.gov.br/noticias/',
  },
  {
    id: 'saquarema-conecta',
    title: 'Primeira edição do Saquarema Conecta reúne empreendedores da Costa do Sol e movimenta mais de 7 mil atendimentos',
    source: 'Prefeitura de Saquarema',
    date: '01/12/2026',
    url: 'https://www.saquarema.rj.gov.br/noticias/',
  },
  {
    id: 'luz-cabo-frio',
    title: 'Falta de luz em Cabo Frio: moradores fecham avenida após chuva',
    source: 'Povo na Rua',
    date: '03/12/2026',
    url: 'https://povonarua.com.br/falta-de-luz-cabo-frio-moradores-fecham-avenida/',
  },
  {
    id: 'conta-agua',
    title: 'Conta de água fica 3,84% mais cara em cinco cidades da Região dos Lagos',
    source: 'NF10',
    date: '01/12/2026',
    url: 'https://nf10.com.br/conta-de-agua-fica-384-mais-cara-em-cinco-cidades-da-regiao-dos-lagos/',
  },
  {
    id: 'orla-cabo-frio',
    title: 'Prefeitura de Cabo Frio realiza Audiência Pública sobre o projeto Orla',
    source: 'Prefeitura de Cabo Frio',
    date: '04/12/2026',
    url: 'https://noticias.cabofrio.rj.gov.br/prefeitura-de-cabo-frio-realiza-audiencia-publica-sobre-o-projeto-orla/',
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

      {/* Notícias reais da Região dos Lagos — curadoria de 04/12/2026 */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-ocean-600" />
          <h4 className="text-slate-800 font-bold text-lg">Notícias da Região — atualizado em 04/12/2026</h4>
        </div>
        <p className="text-sm text-slate-500">
          Títulos e links das fontes originais — toque para ler a matéria completa no site da fonte. Curadoria de 04/12/2026; no produto final, as notícias chegam por feed das fontes.
        </p>
        {regionalNews.map((news) => (
          <a
            key={news.id}
            href={news.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-5 rounded-2xl shadow-glass flex items-start gap-3 hover:shadow-lg transition-shadow"
          >
            <div className="p-2.5 rounded-xl bg-ocean-100 text-ocean-600 flex-shrink-0">
              <Newspaper className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h5 className="font-bold text-slate-800">{news.title}</h5>
              <p className="text-xs text-slate-500 mt-1">
                {news.source} — {news.date}
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-ocean-600 mt-2">
                Ler na fonte <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default TabCommunity;
