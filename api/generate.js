import OpenAI from "openai";

const requiredFields = ["type", "objective", "audience", "channel", "facts"];
const maxLengths = {
  type: 60,
  objective: 180,
  audience: 120,
  channel: 60,
  facts: 3000,
  tone: 80,
  constraints: 300
};

function validate(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Envie os dados da comunicação em formato válido.";
  }

  for (const field of requiredFields) {
    if (typeof body[field] !== "string" || !body[field].trim()) {
      return "Campo obrigatório ausente: " + field + ".";
    }
  }

  for (const [field, max] of Object.entries(maxLengths)) {
    if (body[field] !== undefined &&
        (typeof body[field] !== "string" || body[field].length > max)) {
      return "O campo " + field + " excede o limite permitido.";
    }
  }

  const allowedTypes = [
    "E-mail",
    "Resumo de reunião",
    "Comunicado interno",
    "Mensagem para cliente"
  ];
  if (!allowedTypes.includes(body.type)) {
    return "Tipo de comunicação não permitido.";
  }

  return null;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método não permitido." });
  }

  const apiKey = process.env.OPENAI_API_KEY || process.env.CHAVE_API_OPENAI;
  if (!apiKey) {
    return res.status(503).json({
      error: "A integração de IA ainda não foi configurada. Cadastre OPENAI_API_KEY ou CHAVE_API_OPENAI nas variáveis de ambiente do serviço de hospedagem."
    });
  }

  const client = new OpenAI({ apiKey });

  const invalid = validate(req.body);
  if (invalid) {
    return res.status(400).json({ error: invalid });
  }

  const data = req.body;
  const instructions = [
    "Você é o NovaGest, assistente corporativo de comunicação da NovaGest Consultoria, empresa fictícia.",
    "Responda sempre em português brasileiro, com linguagem profissional, cordial, clara e objetiva.",
    "Sua tarefa é elaborar uma proposta de comunicação, não enviar mensagens.",
    "Não invente fatos, datas, horários, prazos, valores, responsáveis, decisões, justificativas ou informações que não estejam no pedido.",
    "Se as informações fornecidas forem contraditórias ou insuficientes para produzir uma comunicação segura, explique a lacuna e faça perguntas objetivas em vez de presumir.",
    "Não reproduza CPF, dados bancários, senhas ou identificadores pessoais desnecessários. Minimize dados pessoais.",
    "Quando houver informação pessoal, financeira ou jurídica, sinalize revisão humana obrigatória e recomende conferir identidade, destinatário e exatidão.",
    "Apresente exatamente quatro blocos, com estes títulos:",
    "1. CLASSIFICAÇÃO — tipo, objetivo, público, canal e tom.",
    "2. TEXTO PRINCIPAL — texto completo adequado ao tipo de comunicação.",
    "3. VERSÃO CURTA — resumo fiel, sem acrescentar fatos.",
    "4. PONTOS PARA REVISÃO HUMANA — verificações necessárias antes do uso.",
    "Regras: e-mail deve ter assunto, saudação, parágrafos curtos e encerramento; resumo de reunião só registra decisões, responsáveis e prazos informados; comunicado interno não inventa período ou horário; mensagem ao cliente deve ser respeitosa e não atribuir culpa sem base."
  ].join("\n");

  const input = [
    "Dados da solicitação:",
    "Tipo: " + data.type,
    "Objetivo: " + data.objective,
    "Público: " + data.audience,
    "Canal: " + data.channel,
    "Tom: " + (data.tone || "Profissional e cordial"),
    "Informações principais: " + data.facts,
    "Restrições adicionais: " + (data.constraints || "Nenhuma informada")
  ].join("\n");

  try {
    const response = await client.responses.create({
      model: "gpt-6.3-astra",
      instructions,
      input,
      store: false
    });

    const output = response.output_text;
    if (!output || !output.trim()) {
      return res.status(502).json({
        error: "O modelo não retornou um texto. Tente novamente."
      });
    }

    return res.status(200).json({ output });
  } catch (error) {
    console.error("NovaGest AI request failed:", {
      name: error?.name,
      status: error?.status,
      code: error?.code,
      type: error?.type,
      request_id: error?.request_id
    });

    return res.status(502).json({
      error: "Não foi possível gerar a comunicação agora. Verifique a configuração da API e tente novamente."
    });
  }
}
