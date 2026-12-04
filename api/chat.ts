// Vercel Serverless Function: POST /api/chat
//
// A chamada à Groq roda AQUI, no servidor — a chave nunca vai para o
// bundle do navegador (antes ela era injetada via vite.config define e
// aparecia no JS público).
//
// Causa raiz corrigida em 2026-12-04: a Groq aposentou o modelo
// llama-3.3-70b-versatile em 2026-08-16 para os planos free/developer —
// a API devolve 404 model_not_found e o app caía sempre no fallback
// local. A chave estava válida (a lista de modelos devolve 200) e não
// era CORS (o preflight devolve Access-Control-Allow-Origin: *).
// Modelo atual: openai/gpt-oss-120b, substituto oficial indicado pela
// Groq; reserva: qwen/qwen3.8-27b.
//
// Chave lida de process.env (Vercel → Environment Variables):
// VITE_GROQ_API_KEY (canônico) ou vite_groq_api_key (minúsculas).

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODELS = ["openai/gpt-oss-120b", "qwen/qwen3.8-27b"];

const systemPrompt = (role: string): string =>
  `Você é a 'Saquá-IA', assistente da cidade de Saquarema (RJ), Brasil. ` +
  `Perfil do usuário: ${role === "tourist" ? "turista" : "morador"}. ` +
  `${role === "tourist"
    ? "Foque em turismo, praias (Itaúna, Vila), picos de surf e gastronomia. Seja acolhedora e animada."
    : "Foque em serviços públicos, saúde (PU 24h — Posto de Urgência), Moeda Saquá e direitos do cidadão. Seja profissional e eficiente."} ` +
  `Responda em português. ` +
  `DOIS MODOS DE RESPOSTA, conforme o assunto: ` +
  `(1) TURISMO / ROTEIRO / PASSEIO / PRAIAS / EVENTOS: responda com um roteiro estruturado em MANHÃ, TARDE e NOITE, com lugares e atividades, até ~150-200 palavras — sem o limite de 2 frases. ` +
  `Use SÓ estes lugares, que são os verificáveis do app: Centro (Centro Histórico), Praia de Itaúna, Praia da Vila, Praia de Bacaxá e Lagoa de Saquarema; para o deslocamento, cite a Tarifa Solidária (R$ 2,00) e as linhas do eixo Bacaxá–Itaúna quando fizer sentido. ` +
  `Nunca invente nomes de praias, restaurantes, museus, hotéis ou pontos que não constem deste prompt. Se não souber um detalhe (ex.: nome de um restaurante, horário de um evento), diga que não há dado verificado, em vez de inventar. ` +
  `(2) SERVIÇOS / VALORES (tarifa, Saquá, PU, SOS, horários, cadastro): respostas curtas e diretas, no máximo 2-3 frases, com os valores verificados abaixo. ` +
  `Se perguntarem sobre o clima, diga que não há dados ao vivo nesta demonstração — nunca invente temperatura ou previsão. ` +
  `Em emergência médica, oriente procurar a PU 24h mais próxima e ligar 192 (SAMU) ou 153 (Guarda), marcando que é orientação de exemplo, não um diagnóstico. ` +
  `Não invente horários, datas, valores ou unidades de saúde: só use os dados do app. ` +
  `Dados verificados que você PODE e DEVE usar quando perguntarem sobre eles: ` +
  `Moeda Saquá: 1 Saquá = R$ 1, saldo de demonstração R$ 1.250,00, operada pelo Instituto E-Dinheiro Brasil, sem movimentação de dinheiro no app. ` +
  `Tarifa Solidária: o morador paga R$ 2,00 por viagem, tarifa cheia R$ 6,88, ~11 milhões de viagens em 5 anos, cadastro na Central do Cidadão (Av. Saquarema 5.481, Bacaxá), operadora Rio Lagos, bilhetagem Riocard Mais. ` +
  `Saúde: 3 PUs 24h — PU Saquarema (Centro), PU Jaconé e PU Sampaio Corrêa; emergência: 192 (SAMU) ou 153 (Guarda). ` +
  `Emergências: SAMU 192, Guarda Municipal 153, Polícia Militar 190, Bombeiros 193, Defesa Civil 199. ` +
  `Transporte: 5 linhas de demonstração no eixo Bacaxá–Itaúna, horários de exemplo, sem GPS ao vivo.`;

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "method_not_allowed" });
  }
  const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body ?? {};
  const question = typeof body.question === "string" ? body.question.trim() : "";
  const role = body.role === "tourist" ? "tourist" : "resident";
  if (!question || question.length > 1000) {
    return res.status(400).json({ error: "bad_request" });
  }

  const apiKey =
    process.env.VITE_GROQ_API_KEY || process.env.vite_groq_api_key || "";
  if (!apiKey) {
    return res.status(502).json({ error: "no_api_key" });
  }

  for (const model of MODELS) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 40000);
    try {
      const r = await fetch(GROQ_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: systemPrompt(role) },
            { role: "user", content: question },
          ],
          temperature: 0.7,
          max_tokens: 600,
        }),
        signal: controller.signal,
      });
      if (!r.ok) continue;
      const data = await r.json();
      const text = data?.choices?.[0]?.message?.content?.trim();
      if (text) return res.status(200).json({ text, model });
    } catch {
      // tenta o próximo modelo; sem modelo, o cliente usa o fallback local
    } finally {
      clearTimeout(timeout);
    }
  }
  return res.status(502).json({ error: "groq_unavailable" });
}
