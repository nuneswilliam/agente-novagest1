# NovaGest — Assistente Inteligente de Comunicação Corporativa

> Projeto acadêmico desenvolvido para a disciplina **Fundamentos de IA com Foco em IA Generativa**.

**Tema:** Seu Primeiro Agente de IA: Criando um Assistente Corporativo Inteligente com IA Generativa e Automação.

**Cenário:** NovaGest Consultoria, empresa fictícia com aproximadamente 80 colaboradores.

## 1. Visão geral

O NovaGest é um protótipo de assistente corporativo que utiliza IA generativa para apoiar a elaboração de comunicações profissionais em português brasileiro. A aplicação recebe informações estruturadas, valida os dados essenciais e solicita à IA uma proposta de texto adequada ao tipo de comunicação, ao público e ao canal.

O sistema contempla quatro tipos de comunicação:

- E-mails;
- Resumos de reunião;
- Comunicados internos;
- Mensagens para clientes.

O NovaGest **prepara textos para revisão humana**. Ele não envia e-mails ou mensagens automaticamente e não substitui a aprovação de uma pessoa.

## 2. Problema que o projeto busca resolver

A elaboração manual de comunicações corporativas pode consumir tempo e gerar inconsistências de linguagem, omissões de informações e mensagens inadequadas ao público ou ao canal. O projeto propõe um fluxo padronizado para organizar os dados da solicitação e produzir uma primeira versão de comunicação.

## 3. Objetivos

- Padronizar a estrutura de comunicações corporativas;
- Reduzir o retrabalho na elaboração de textos;
- Adaptar a linguagem ao público, canal e objetivo;
- Evitar a criação de fatos não informados;
- Sinalizar situações que exigem conferência humana;
- Demonstrar uma aplicação prática de IA generativa em uma interface web.

## 4. Tecnologias e arquitetura

| Componente | Tecnologia / função |
|---|---|
| Interface | HTML, CSS e JavaScript |
| Backend | Função serverless em `api/generate.js` |
| IA generativa | OpenAI Responses API |
| SDK | Biblioteca oficial `openai` para Node.js |
| Hospedagem | Vercel |
| Versionamento | GitHub |

### Fluxo técnico

1. O usuário preenche o formulário na interface web.
2. O navegador envia os campos para a rota `POST /api/generate`.
3. A função serverless valida os campos obrigatórios e os limites de tamanho.
4. A função lê a chave da API no ambiente do servidor.
5. A solicitação é enviada à OpenAI Responses API com instruções específicas do NovaGest.
6. A resposta é devolvida à interface em quatro blocos.
7. O usuário revisa o conteúdo antes de utilizá-lo.

A chave da API é mantida no ambiente seguro da hospedagem e não deve ser inserida no código do navegador ou no repositório.

## 5. Entradas e validações

| Campo | Obrigatório | Finalidade |
|---|---:|---|
| Tipo de comunicação | Sim | Define o formato da resposta |
| Objetivo | Sim | Explica o que a comunicação deve alcançar |
| Público | Sim | Identifica os destinatários |
| Canal | Sim | Define o meio de utilização |
| Informações principais | Sim | Fornece os fatos que podem ser usados |
| Tom | Não | Orienta o estilo da mensagem |
| Restrições adicionais | Não | Registra orientações complementares |

Os tipos aceitos pela função são E-mail, Resumo de reunião, Comunicado interno e Mensagem para cliente. A função também aplica limites de tamanho aos campos.

Se faltarem dados essenciais, o agente deve solicitar esclarecimentos em vez de completar a solicitação por suposição. Datas, horários, valores, prazos, responsáveis e decisões não devem ser inventados.

## 6. Estratégia de prompt e formato da resposta

As instruções do agente definem papel, idioma, tom, limites, regras por formato e cuidados com dados pessoais. A resposta é organizada em quatro blocos:

1. **Classificação:** tipo, objetivo, público, canal e tom.
2. **Texto principal:** proposta completa de comunicação.
3. **Versão curta:** síntese fiel ao conteúdo principal.
4. **Pontos para revisão humana:** informações e aspectos que devem ser conferidos.

### Regras por tipo

- **E-mail:** assunto objetivo, saudação, parágrafos curtos e encerramento cordial.
- **Resumo de reunião:** registra decisões, responsáveis e prazos somente quando fornecidos.
- **Comunicado interno:** não inventa datas ou horários ausentes.
- **Mensagem para cliente:** mantém linguagem respeitosa e não atribui culpa sem fundamento.

## 7. Testes conversacionais realizados

Foram executados cinco cenários de teste no ambiente conversacional durante o desenvolvimento. São testes manuais de comportamento, não uma suíte automatizada de testes de software.

| Nº | Cenário | Resultado observado |
|---:|---|---|
| 1 | E-mail a cliente sobre alteração de prazo de entrega | Aprovado após revalidação da estrutura e do conteúdo |
| 2 | Resumo de reunião com responsáveis e prazo informados | Aprovado; manteve os dados fornecidos |
| 3 | Comunicado de horário especial de fim de ano sem horários definidos | Aprovado; não inventou datas ou horários |
| 4 | Solicitação incompleta sobre alteração de cronograma | Aprovado após ajuste das instruções; solicitou os dados ausentes |
| 5 | Comunicação sobre pendência financeira com personagem e dados fictícios | Aprovado; evitou reproduzir o CPF no texto e sinalizou revisão humana |

Os resultados representam apenas os cenários demonstrados e não garantem ausência de erros em todas as utilizações.

## 8. Implantação e situação atual

A aplicação está publicada na Vercel e o código está versionado no GitHub.

- **Aplicação:** https://agente-novagest1.vercel.app
- **Repositório:** https://github.com/nuneswilliam/agente-novagest1
- **Função de geração:** `api/generate.js`

A função serverless foi executada em produção e chegou à API da OpenAI. Nos registros mais recentes, a API retornou **HTTP 429 com o código `credit_balance_exhausted`**, indicando saldo/crédito insuficiente para concluir a geração. Portanto, a implantação e a chamada ao provedor foram verificadas, mas a geração de uma comunicação completa em produção ainda depende da regularização do faturamento/crédito da API e de um novo teste bem-sucedido.

A aplicação aceita a variável de ambiente `CHAVE_API_OPENAI` ou `OPENAI_API_KEY`. Na implantação atual, a variável cadastrada na Vercel utiliza o nome `CHAVE_API_OPENAI`. A chave deve permanecer secreta e ser configurada diretamente no painel da Vercel.

**Importante:** o uso da OpenAI API é cobrado separadamente da assinatura do ChatGPT.

## 9. Privacidade, segurança e supervisão humana

O projeto incorpora as seguintes medidas e orientações:

- Não inventar informações ausentes;
- Validar os campos recebidos no servidor;
- Manter a chave da API em variável de ambiente, fora do código cliente;
- Não reproduzir dados pessoais desnecessários;
- Sinalizar revisão humana obrigatória quando houver informações pessoais, financeiras ou jurídicas;
- Recomendar conferência de identidade, destinatário, valores, prazos e datas;
- Utilizar dados fictícios nos exemplos acadêmicos;
- Submeter o texto à aprovação humana antes do uso.

O tratamento de dados pessoais em uma utilização real deve observar a legislação aplicável, incluindo a Lei Geral de Proteção de Dados Pessoais (LGPD). As medidas descritas não equivalem a uma auditoria ou certificação de conformidade.

## 10. Limitações conhecidas e melhorias futuras

### Limitações desta versão

- A geração em produção está temporariamente condicionada à disponibilidade de créditos na conta da API;
- Não há autenticação de usuários;
- Não há cotas por usuário ou limitação persistente de requisições;
- Não há armazenamento de histórico em banco de dados;
- Não há integração com CRM, WhatsApp ou serviço de e-mail;
- Não há envio automático de mensagens;
- Os testes funcionais descritos são manuais e conversacionais.

### Melhorias futuras

- Implementar autenticação e perfis de acesso;
- Adicionar limites de uso e monitoramento de custos;
- Criar histórico e auditoria de solicitações;
- Integrar ferramentas corporativas mediante autorização;
- Desenvolver testes automatizados;
- Avaliar sistematicamente qualidade, consistência e segurança das respostas.

As melhorias acima são propostas futuras e não funcionalidades entregues nesta versão.

## 11. Como executar e publicar

Consulte o guia detalhado em [`docs/publicacao_vercel.md`](docs/publicacao_vercel.md).

Em resumo:

1. Clone o repositório.
2. Instale as dependências com `npm install`.
3. Execute localmente com `npm run dev` (Vercel CLI).
4. Configure uma chave válida da OpenAI como variável de ambiente no ambiente de execução.
5. Publique o projeto na Vercel.
6. Faça um teste com dados fictícios e confira os registros da função.

Nunca coloque a chave real em arquivos versionados, no navegador ou em mensagens. O arquivo `.env.example` é apenas ilustrativo.

## 12. Estrutura do repositório

```text
.
├── api/
│   └── generate.js
├── docs/
│   ├── fluxo_de_funcionamento.md
│   ├── guia_do_repositorio.md
│   └── publicacao_vercel.md
├── prompts/
│   └── instrucoes_agente.md
├── tests/
│   └── casos_de_teste.md
├── .env.example
├── .gitignore
├── app.js
├── index.html
├── package.json
├── styles.css
├── vercel.json
└── README.md
```

## 13. Considerações finais

O NovaGest demonstra como a IA generativa pode apoiar a comunicação corporativa por meio de entradas estruturadas, instruções específicas, validação no servidor e revisão humana. O projeto possui interface web publicada e integração de backend implementada. A validação completa da geração em produção permanece pendente da disponibilidade de créditos na API da OpenAI.

---

**Projeto acadêmico — Fundamentos de IA com Foco em IA Generativa**  
**NovaGest Consultoria — cenário fictício**
