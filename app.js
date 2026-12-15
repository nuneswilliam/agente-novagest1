const form = document.getElementById("communication-form");
const validation = document.getElementById("validation");
const result = document.getElementById("result");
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
function buildDraft(data) {
  if (data.type === "E-mail") {
    return "Assunto: " + data.objective + "\n\nOlá, " + data.audience + ",\n\n" + data.facts + "\n\nPermanecemos à disposição para eventuais esclarecimentos.\n\nAtenciosamente,\nEquipe NovaGest";
  }
  if (data.type === "Resumo de reunião") {
    return "RESUMO DE REUNIÃO\n\nObjetivo: " + data.objective + "\nParticipantes/público: " + data.audience + "\nCanal ou contexto: " + data.channel + "\n\nREGISTROS INFORMADOS\n" + data.facts + "\n\nObservação: decisões, responsáveis e prazos devem ser conferidos com base nas informações originais.";
  }
  if (data.type === "Comunicado interno") {
    return "COMUNICADO INTERNO\n\nPúblico: " + data.audience + "\n\nAssunto: " + data.objective + "\n\n" + data.facts + "\n\nEm caso de dúvidas, procure o responsável pela comunicação.";
  }
  return "Olá, " + data.audience + ".\n\nEntramos em contato para " + data.objective + ".\n\n" + data.facts + "\n\nAgradecemos a atenção e permanecemos à disposição.\n\nAtenciosamente,\nEquipe NovaGest";
}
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
form.addEventListener("submit", (event) => {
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
  currentText = buildDraft(data);
  currentPrompt = buildPrompt(data);
  setText("classification", "Tipo: " + data.type + "\nObjetivo: " + data.objective + "\nPúblico: " + data.audience + "\nCanal: " + data.channel + "\nTom: " + data.tone);
  setText("main-text", currentText);
  setText("short-text", data.objective + ". " + data.facts);
  const notes = [
    "Confirme a exatidão das informações e a adequação ao destinatário.",
    "Verifique datas, prazos, valores e responsáveis antes de utilizar o texto.",
    "Aprove o conteúdo manualmente; esta aplicação não envia mensagens."
  ];
  if (/cpf|cnpj|senha|cart[aã]o|conta banc[aá]ria|diagn[oó]stico|laudo|sal[aá]rio/i.test(data.facts)) {
    notes.unshift("Atenção: o conteúdo pode conter dados pessoais ou sensíveis. Minimize os dados e faça revisão humana obrigatória.");
  }
  if (data.constraints) notes.push("Restrição informada: " + data.constraints);
  setText("review-notes", notes.map((item) => "• " + item).join("\n"));
  setText("prompt-preview", currentPrompt);
  result.hidden = false;
  result.scrollIntoView({behavior:"smooth", block:"start"});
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
