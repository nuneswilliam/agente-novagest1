const form = document.getElementById("communication-form");
const validation = document.getElementById("validation");
const result = document.getElementById("result");
const submitButton = form.querySelector('button[type="submit"]');
let currentText = "";
let currentPrompt = "";
const $ = (id) => document.getElementById(id);
const clean = (value) => value.trim();

function readData() {
  return {
    type: clean($("type").value),
    objective: clean($("objective").value),
    audience: clean($("audience").value),
    channel: clean($("channel").value),
    facts: clean($("facts").value),
    tone: clean($("tone").value),
    constraints: clean($("constraints").value)
  };
}
function setText(id, value) { $(id).textContent = value; }

function buildPrompt(data) {
  return [
    "Você é o NovaGest, assistente corporativo de comunicação. Responda em português brasileiro.",
    "Produza uma proposta profissional, cordial, clara e objetiva. Não invente datas, valores, responsáveis, decisões ou fatos.",
    "Se faltar informação essencial, faça perguntas em vez de redigir. Evite dados pessoais desnecessários.",
    "Apresente quatro blocos: classificação, texto principal, versão curta e pontos para revisão humana.",
    "",
    "Tipo: " + data.type,
    "Objetivo: " + data.objective,
    "Público: " + data.audience,
    "Canal: " + data.channel,
    "Tom: " + data.tone,
    "Informações principais: " + data.facts,
    "Restrições adicionais: " + (data.constraints || "Não informado")
  ].join("\n");
}

function extractSection(text, title, nextTitle) {
  const start = text.toLowerCase().indexOf(title.toLowerCase());
  if (start < 0) return "";
  const contentStart = start + title.length;
  const end = nextTitle ? text.toLowerCase().indexOf(nextTitle.toLowerCase(), contentStart) : -1;
  return text.slice(contentStart, end < 0 ? undefined : end).trim().replace(/^[:\s—-]+/, "");
}

function renderOutput(output, data) {
  const headings = [
    "1. CLASSIFICAÇÃO",
    "2. TEXTO PRINCIPAL",
    "3. VERSÃO CURTA",
    "4. PONTOS PARA REVISÃO HUMANA"
  ];
  const sections = headings.map((heading, index) =>
    extractSection(output, heading, headings[index + 1])
  );

  setText("classification", sections[0] || ("Tipo: " + data.type + "\nObjetivo: " + data.objective + "\nPúblico: " + data.audience + "\nCanal: " + data.channel + "\nTom: " + data.tone));
  setText("main-text", sections[1] || output);
  setText("short-text", sections[2] || "A versão curta não foi separada pelo modelo. Consulte o texto principal.");
  const review = sections[3] || "Revise os dados, destinatários, datas, prazos e informações sensíveis antes de utilizar a mensagem.";
  const sensitive = /cpf|cnpj|senha|cart[aã]o|conta banc[aá]ria|diagn[oó]stico|laudo|sal[aá]rio/i.test(data.facts);
  setText("review-notes", (sensitive ? "ATENÇÃO: há possível dado pessoal ou sensível. A revisão humana é obrigatória.\n\n" : "") + review);
  setText("prompt-preview", currentPrompt);
  currentText = sections[1] || output;
  result.hidden = false;
  result.scrollIntoView({behavior:"smooth", block:"start"});
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = readData();
  const fields = [
    ["tipo de comunicação", "type"], ["objetivo", "objective"],
    ["público", "audience"], ["canal", "channel"],
    ["informações principais", "facts"]
  ];
  const missing = fields.filter(([label, id]) => !clean($(id).value));
  if (missing.length) {
    result.hidden = true;
    validation.textContent = "Para continuar, informe: " + missing.map((item) => item[0]).join(", ") + ".";
    validation.classList.add("show");
    $(missing[0][1]).focus();
    return;
  }

  validation.classList.remove("show");
  currentPrompt = buildPrompt(data);
  submitButton.disabled = true;
  submitButton.textContent = "Gerando com IA...";
  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(data)
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(payload.error || "Não foi possível gerar a comunicação.");
    }
    if (!payload.output) throw new Error("A resposta da IA veio vazia.");
    renderOutput(payload.output, data);
  } catch (error) {
    validation.textContent = error.message || "Falha ao conectar com o serviço de IA.";
    validation.classList.add("show");
    result.hidden = true;
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Gerar comunicação com IA <span>→</span>';
  }
});

async function copyValue(value, button, label) {
  try {
    await navigator.clipboard.writeText(value);
    const old = button.textContent;
    button.textContent = label;
    window.setTimeout(() => { button.textContent = old; }, 1800);
  } catch (error) {
    const area = document.createElement("textarea");
    area.value = value;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    button.textContent = label;
  }
}
$("copy-text").addEventListener("click", () => copyValue(currentText, $("copy-text"), "Copiado"));
$("copy-prompt").addEventListener("click", () => copyValue(currentPrompt, $("copy-prompt"), "Prompt copiado"));
