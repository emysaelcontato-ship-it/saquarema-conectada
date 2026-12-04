import { UserRole } from "../types";

// Saquá-IA — Llama via Groq, com resposta local de reserva.
//
// Modelo: llama-3.3-70b-versatile (Meta Llama, servido pela Groq)
// Endpoint OpenAI-compatível: POST https://api.groq.com/openai/v1/chat/completions
// Chave: import.meta.env.VITE_GROQ_API_KEY (gratuita em console.groq.com/keys)
// Sem chave, ou se a chamada falhar (rede, 401, 429, timeout), a resposta
// local abaixo responde — nunca "assistente sendo configurado" / "indisponível".

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "llama-3.3-70b-versatile";
// A chave pode vir como VITE_GROQ_API_KEY (canônico, maiúsculas) ou
// vite_groq_api_key (minúsculas, como foi criada na Vercel): o define em
// vite.config.ts injeta a chave resolvida em import.meta.env.VITE_GROQ_API_KEY
// e em process.env.GROQ_API_KEY; o segundo caminho abaixo é a reserva caso o
// define não se aplique. Sem chave, o fallback local responde.
const apiKey =
  (typeof import.meta !== "undefined" && (import.meta as any).env?.VITE_GROQ_API_KEY) ||
  (typeof process !== "undefined" && (process as any).env?.GROQ_API_KEY) ||
  "";

const systemPrompt = (role: UserRole): string =>
  `Você é a 'Saquá-IA', assistente da cidade de Saquarema (RJ), Brasil. ` +
  `Perfil do usuário: ${role === "tourist" ? "turista" : "morador"}. ` +
  `${role === "tourist"
    ? "Foque em turismo, praias (Itaúna, Vila), picos de surf e gastronomia. Seja acolhedora e animada."
    : "Foque em serviços públicos, saúde (PU 24h — Posto de Urgência), Moeda Saquá e direitos do cidadão. Seja profissional e eficiente."} ` +
  `Responda em português, de forma concisa (no máximo 2 frases). ` +
  `Se perguntarem sobre o clima, diga que não há dados ao vivo nesta demonstração — nunca invente temperatura ou previsão. ` +
  `Não invente horários, datas, valores ou unidades de saúde: só use os dados do app.`;

// ---------- Resposta local de reserva (sem IA externa, sem chave) ----------
// Só fatos já verificados no projeto. Nada aqui inventa dado, data ou valor.

const norm = (s: string): string =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

const has = (q: string, ...words: string[]): boolean =>
  words.some((w) => q.includes(norm(w)));

function localAnswer(question: string, role: UserRole): string {
  const q = norm(question);

  // Emergência médica — sempre primeiro.
  if (
    has(q, "dor no peito", "falta de ar", "dificuldade para respirar", "desmaio", "desmaiou", "sangramento", "sangrando", "convulsao", "overdose", "envenenamento", "acidente grave", "atropelamento")
  ) {
    return "Procure a PU 24h mais próxima agora — se for emergência, ligue 192 (SAMU) ou 153 (Guarda). Esta é uma orientação de exemplo, não um diagnóstico.";
  }

  // SOS / segurança / números de emergência.
  if (has(q, "sos", "emergencia", "emergência", "socorro", "policia", "polícia", "bombeiro", "defesa civil", "guarda", "assalto", "roubo", "violencia", "violência", "perigo")) {
    return "Em emergência ligue: SAMU 192, Guarda Municipal 153, Polícia Militar 190, Bombeiros 193, Defesa Civil 199. O botão SOS do app é uma simulação nesta demonstração — nenhuma equipe é acionada por ele.";
  }

  // Saúde — PU 24h.
  if (has(q, "saude", "saúde", "pu ", "upa", "posto de urgencia", "posto de urgência", "urgencia", "urgência", "hospital", "medico", "médico", "consulta", "fila", "triagem", "vacina", "vacinação", "exame", "doente", "dor", "febre", "telemedicina")) {
    return "Saquarema tem 3 PUs 24h: PU Saquarema (Centro), PU Jaconé e PU Sampaio Corrêa. Na aba Saúde você vê a fila de exemplo de cada uma. Em emergência, ligue 192 (SAMU) ou 153 (Guarda).";
  }

  // Moeda Saquá.
  if (has(q, "saqua", "saquá", "moeda", "saldo", "carteira", "beneficio", "benefício", "renda basica", "renda básica", "e-dinheiro", "edinheiro")) {
    return "1 Saquá = R$ 1. Seu saldo de demonstração é R$ 1.250,00, operado pelo Instituto E-Dinheiro Brasil. O app não movimenta dinheiro — só mostra o saldo e onde usar.";
  }

  // Tarifa Solidária / transporte.
  if (has(q, "tarifa", "onibus", "ônibus", "bus", "transporte", "passagem", "riocard", "rio lagos", "riolagos", "linha", "horario", "horário", "bacaxa", "bacaxá", "itauna", "itaúna", "jacon", "vilatur", "palmital", "sampaio", "praia seca")) {
    return "Tarifa Solidária: o morador paga R$ 2,00 por viagem (tarifa cheia R$ 6,88), com ~11 milhões de viagens em 5 anos. O cadastro é na Central do Cidadão, Av. Saquarema 5.481, Bacaxá. Na aba Transporte estão as 5 linhas de demonstração do eixo Bacaxá–Itaúna, com horários de exemplo — sem GPS ao vivo.";
  }

  // Turismo / eventos.
  if (has(q, "turismo", "turista", "praia", "surf", "surfe", "itauna", "itaúna", "vila", "lagoa", "roteiro", "evento", "festa", "show", "restaurante", "comer", "onde ir", "passeio")) {
    return "Saquarema é a Capital Nacional do Surfe — as praias de Itaúna e da Vila são os picos mais conhecidos. Os eventos da cidade estão na aba Eventos, com datas em breve.";
  }

  // Clima — nunca inventar.
  if (has(q, "clima", "tempo", "temperatura", "chuva", "sol", "vento", "previsao", "previsão", "mar", "onda", "ondas")) {
    return "Não tenho dados de clima ao vivo nesta demonstração — não vou inventar temperatura ou previsão. Para o mar e o surf, veja a aba Eventos e as informações da cidade.";
  }

  // Saudação.
  if (has(q, "ola", "olá", "oi", "bom dia", "boa tarde", "boa noite", "tudo bem", "quem e voce", "quem é você", "o que voce faz", "o que você faz")) {
    return role === "tourist"
      ? "Olá! Sou a Saquá-IA, sua guia em Saquarema. Pergunte sobre praias, surf, eventos ou transporte."
      : "Olá! Sou a Saquá-IA, assistente do cidadão de Saquarema. Pergunte sobre Moeda Saquá, Tarifa Solidária, PU 24h, SOS ou eventos.";
  }

  // Genérico — sem inventar dado.
  return role === "tourist"
    ? "Posso ajudar com praias, surf, eventos e transporte de Saquarema. Pergunte sobre um desses temas ou explore as abas Transporte e Eventos."
    : "Posso ajudar com Moeda Saquá, Tarifa Solidária, PU 24h, SOS e eventos. Pergunte sobre um desses temas ou explore as abas do app.";
}

async function askGroq(question: string, role: UserRole): Promise<string | null> {
  if (!apiKey) return null;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: "system", content: systemPrompt(role) },
          { role: "user", content: question },
        ],
        temperature: 0.7,
        max_tokens: 300,
      }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    return text ? text : null;
  } catch (e) {
    console.warn("Groq/Llama indisponível, usando resposta local:", e);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export const askCityAssistant = async (question: string, role: UserRole): Promise<string> => {
  const groqAnswer = await askGroq(question, role);
  if (groqAnswer) return groqAnswer;
  return localAnswer(question, role);
};
