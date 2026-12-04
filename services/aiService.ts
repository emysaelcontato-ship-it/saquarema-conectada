import { UserRole } from "../types";

// Saquá-IA — assistente da cidade de Saquarema (RJ).
//
// Arquitetura (desde 2026-12-04, correção da causa raiz):
// - A chamada de IA roda no SERVIDOR, na função serverless POST /api/chat
//   (api/chat.ts), que lê a chave Groq de process.env e chama a Groq.
//   A chave NUNCA vai para o bundle do navegador.
// - Modelo: openai/gpt-oss-120b (substituto oficial da Groq para o
//   llama-3.3-70b-versatile, aposentado pela Groq em 2026-08-16 com
//   404 model_not_found — foi essa a causa do fallback permanente).
//   Reserva: qwen/qwen3.8-27b. Se a Groq falhar, o fallback local responde.
// - Sem servidor (ex.: vite dev) ou com a Groq fora do ar, a resposta
//   local abaixo responde — nunca "assistente sendo configurado".

const CHAT_URL = "/api/chat";

// ---------- Resposta local de reserva (sem IA externa, sem chave) ----------
// Só fatos já verificados no projeto. Nada aqui inventa dado, data ou valor.
//
// Casamento por PALAVRA INTEIRA (tokens), não por substring: "saquarema"
// não pode casar com "saquá", "itaúna" não pode casar com "itauna" dentro
// de outra palavra etc. Frases de várias palavras usam casamento de frase.

const norm = (s: string): string =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

const tokensOf = (q: string): string[] =>
  norm(q)
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

const hasWord = (tokens: string[], ...words: string[]): boolean =>
  words.some((w) => tokens.includes(norm(w)));

const hasPhrase = (q: string, ...phrases: string[]): boolean =>
  phrases.some((p) => norm(q).includes(norm(p)));

function localAnswer(question: string, role: UserRole): string {
  const q = norm(question);
  const t = tokensOf(question);

  // Emergência médica — sempre primeiro.
  if (
    hasPhrase(
      q,
      "dor no peito",
      "falta de ar",
      "dificuldade para respirar",
      "acidente grave",
    ) ||
    hasWord(t, "desmaio", "desmaiou", "sangramento", "sangrando", "convulsao", "overdose", "envenenamento", "atropelamento")
  ) {
    return "Procure a PU 24h mais próxima agora — se for emergência, ligue 192 (SAMU) ou 153 (Guarda). Esta é uma orientação de exemplo, não um diagnóstico.";
  }

  // SOS / segurança / números de emergência.
  if (
    hasPhrase(q, "defesa civil") ||
    hasWord(t, "sos", "emergencia", "socorro", "policia", "bombeiro", "guarda", "assalto", "roubo", "violencia", "perigo")
  ) {
    return "Em emergência ligue: SAMU 192, Guarda Municipal 153, Polícia Militar 190, Bombeiros 193, Defesa Civil 199. O botão SOS do app é uma simulação nesta demonstração — nenhuma equipe é acionada por ele.";
  }

  // Saúde — PU 24h.
  if (
    hasPhrase(q, "posto de urgencia", "posto de urgência") ||
    hasWord(t, "saude", "pu", "upa", "urgencia", "hospital", "medico", "consulta", "fila", "triagem", "vacina", "vacinação", "exame", "doente", "dor", "febre", "telemedicina")
  ) {
    return "Saquarema tem 3 PUs 24h: PU Saquarema (Centro), PU Jaconé e PU Sampaio Corrêa. Na aba Saúde você vê a fila de exemplo de cada uma. Em emergência, ligue 192 (SAMU) ou 153 (Guarda).";
  }

  // Moeda Saquá — só quando a palavra "saquá"/"saqua" aparece isolada
  // (ou "moeda", "saldo" etc.). "Saquarema" é outra palavra e NÃO casa.
  if (
    hasPhrase(q, "renda basica", "renda básica", "e-dinheiro") ||
    hasWord(t, "saqua", "moeda", "saldo", "carteira", "beneficio", "edinheiro")
  ) {
    return "1 Saquá = R$ 1. Seu saldo de demonstração é R$ 1.250,00, operado pelo Instituto E-Dinheiro Brasil. O app não movimenta dinheiro — só mostra o saldo e onde usar.";
  }

  // Tarifa Solidária / transporte.
  if (
    hasPhrase(q, "rio lagos", "praia seca") ||
    hasWord(t, "tarifa", "onibus", "bus", "transporte", "passagem", "riocard", "riolagos", "linha", "horario", "bacaxa", "jacon", "vilatur", "palmital", "sampaio")
  ) {
    return "Tarifa Solidária: o morador paga R$ 2,00 por viagem (tarifa cheia R$ 6,88), com ~11 milhões de viagens em 5 anos. O cadastro é na Central do Cidadão, Av. Saquarema 5.481, Bacaxá. Na aba Transporte estão as 5 linhas de demonstração do eixo Bacaxá–Itaúna, com horários de exemplo — sem GPS ao vivo.";
  }

  // Turismo / eventos — "roteiro" e "saquarema" caem aqui, não na moeda.
  if (
    hasPhrase(q, "onde ir") ||
    hasWord(t, "turismo", "turista", "praia", "surf", "surfe", "itauna", "vila", "lagoa", "roteiro", "evento", "festa", "show", "restaurante", "comer", "passeio", "saquarema")
  ) {
    return "Saquarema é a Capital Nacional do Surfe — as praias de Itaúna e da Vila são os picos mais conhecidos. Os eventos da cidade estão na aba Eventos, com datas em breve.";
  }

  // Clima — nunca inventar.
  if (
    hasPhrase(q, "previsao", "previsão") ||
    hasWord(t, "clima", "tempo", "temperatura", "chuva", "sol", "vento", "mar", "onda", "ondas")
  ) {
    return "Não tenho dados de clima ao vivo nesta demonstração — não vou inventar temperatura ou previsão. Para o mar e o surf, veja a aba Eventos e as informações da cidade.";
  }

  // Saudação.
  if (
    hasPhrase(q, "bom dia", "boa tarde", "boa noite", "tudo bem", "quem e voce", "quem é você", "o que voce faz", "o que você faz") ||
    hasWord(t, "ola", "oi")
  ) {
    return role === "tourist"
      ? "Olá! Sou a Saquá-IA, sua guia em Saquarema. Pergunte sobre praias, surf, eventos ou transporte."
      : "Olá! Sou a Saquá-IA, assistente do cidadão de Saquarema. Pergunte sobre Moeda Saquá, Tarifa Solidária, PU 24h, SOS ou eventos.";
  }

  // Genérico — sem inventar dado.
  return role === "tourist"
    ? "Posso ajudar com praias, surf, eventos e transporte de Saquarema. Pergunte sobre um desses temas ou explore as abas Transporte e Eventos."
    : "Posso ajudar com Moeda Saquá, Tarifa Solidária, PU 24h, SOS e eventos. Pergunte sobre um desses temas ou explore as abas do app.";
}

async function askServer(question: string, role: UserRole): Promise<string | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch(CHAT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, role }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text = typeof data?.text === "string" ? data.text.trim() : "";
    return text ? text : null;
  } catch (e) {
    console.warn("Saquá-IA (servidor) indisponível, usando resposta local:", e);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export const askCityAssistant = async (question: string, role: UserRole): Promise<string> => {
  const serverAnswer = await askServer(question, role);
  if (serverAnswer) return serverAnswer;
  return localAnswer(question, role);
};
