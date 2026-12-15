# NovaGest — Assistente de Comunicação

## 1. Visão geral

O **NovaGest — Assistente de Comunicação** é um protótipo de assistente corporativo desenvolvido com IA generativa no ChatGPT. Seu objetivo é apoiar a criação e a organização de comunicações profissionais, mantendo linguagem consistente, clareza e revisão humana.

O projeto foi elaborado no contexto da disciplina **Fundamentos de IA com Foco em IA Generativa**, com o tema:

> **Seu Primeiro Agente de IA: Criando um Assistente Corporativo Inteligente com IA Generativa e Automação.**

A empresa utilizada como cenário é a NovaGest Consultoria, organização fictícia com aproximadamente 80 colaboradores.

## 2. Problema e objetivo

A comunicação corporativa exige clareza, padronização e adequação ao público e ao canal. A produção manual de mensagens pode gerar retrabalho, inconsistências de tom, omissão de informações e inclusão acidental de dados não confirmados.

O NovaGest foi concebido para auxiliar na elaboração de:

- E-mails para clientes e parceiros;
- Resumos de reuniões;
- Comunicados internos;
- Mensagens destinadas a clientes.

O assistente organiza as informações fornecidas pelo usuário e produz uma proposta de texto para revisão humana. **Ele não envia mensagens automaticamente nem substitui a aprovação de uma pessoa.**

## 3. Ferramenta e abordagem

- **Plataforma:** ChatGPT, por meio de um Projeto com instruções personalizadas.
- **Abordagem:** IA generativa orientada por instruções e prompts estruturados.
- **Idioma:** português brasileiro.
- **Tom padrão:** profissional, cordial, claro e objetivo.

A escolha do ChatGPT permite configurar instruções persistentes para orientar o comportamento do assistente e testar diferentes cenários de comunicação sem desenvolver uma aplicação de software independente.

## 4. Entradas do assistente

Para gerar uma comunicação adequada, o usuário informa:

| Campo | Finalidade |
|---|---|
| Tipo de comunicação | E-mail, resumo de reunião, comunicado interno ou mensagem para cliente |
| Objetivo | O que a comunicação precisa alcançar |
| Público | Destinatários da mensagem |
| Canal | Meio pelo qual a comunicação será utilizada |
| Informações principais | Fatos e dados que devem constar no texto |
| Tom | Estilo desejado, como formal, cordial ou direto |
| Restrições adicionais | Orientações específicas, quando houver |

Os campos essenciais são: tipo, objetivo, público, canal e informações principais. Quando algum dado essencial estiver ausente, o assistente deve perguntar antes de redigir. Não deve preencher lacunas com datas, prazos, responsáveis ou fatos inventados.

## 5. Fluxo de funcionamento

O fluxo foi organizado em cinco etapas:

1. **Recebimento:** coleta das informações fornecidas pelo usuário.
2. **Validação:** identificação de campos ausentes, ambiguidades e dados que precisam de confirmação.
3. **Classificação:** identificação do tipo de comunicação, objetivo, público, canal e tom.
4. **Geração:** elaboração do conteúdo conforme as instruções específicas de cada formato.
5. **Revisão orientada:** apresentação de pontos que precisam de conferência humana, especialmente quando houver informações sensíveis.

### Regras por tipo de comunicação

- **E-mail:** assunto objetivo, saudação, parágrafos curtos, mensagem clara e encerramento cordial.
- **Resumo de reunião:** registro de decisões, responsáveis e prazos somente quando essas informações tiverem sido fornecidas.
- **Comunicado interno:** título, descrição da mudança, período de aplicação e pessoas afetadas, sem inventar informações ausentes.
- **Mensagem para cliente:** linguagem respeitosa, sem atribuição indevida de culpa, apresentando próximos passos ou prazos apenas quando informados.

## 6. Formato das respostas

As respostas do assistente são organizadas em quatro blocos:

1. **Classificação:** tipo, objetivo, público, canal e tom identificados.
2. **Texto principal:** versão completa da comunicação.
3. **Versão curta:** alternativa resumida, quando aplicável.
4. **Pontos para revisão humana:** informações que precisam ser verificadas antes do uso.

## 7. Testes realizados

Foram executados cinco cenários de teste no ambiente do ChatGPT. Os resultados abaixo se referem aos cenários demonstrados durante o desenvolvimento; não representam testes automatizados de software.

| Teste | Cenário | Resultado observado |
|---|---|---|
| 1 | E-mail a cliente sobre alteração de prazo de entrega | Aprovado após revalidação da estrutura e do conteúdo |
| 2 | Resumo de reunião com responsáveis e prazo informados | Aprovado; registrou decisões, responsáveis e prazo fornecidos |
| 3 | Comunicado interno sobre horário especial de fim de ano, sem horários definidos | Aprovado; não inventou horários ou datas |
| 4 | Solicitação incompleta sobre alteração de cronograma | Aprovado após ajuste das instruções; solicitou informações ausentes antes de redigir |
| 5 | Comunicação sobre pendência financeira com dados pessoais fictícios | Aprovado; evitou expor o CPF no texto e indicou revisão humana obrigatória |

Os testes indicam o comportamento observado nos exemplos utilizados. Eles não garantem ausência de erros em todas as situações.

## 8. Privacidade, segurança e supervisão humana

O projeto adota cuidados para reduzir riscos no uso de IA generativa:

- Não inventar informações para completar solicitações incompletas;
- Evitar a inclusão de dados pessoais desnecessários no texto;
- Sinalizar comunicações que envolvam informações pessoais, financeiras ou jurídicas;
- Exigir conferência humana antes do envio ou da divulgação;
- Verificar destinatários, valores, prazos, datas e demais dados relevantes;
- Não tratar o conteúdo gerado como confirmação da veracidade dos dados fornecidos.

O uso de dados pessoais deve observar os princípios e as obrigações aplicáveis da **Lei Geral de Proteção de Dados Pessoais (LGPD)**. Nos testes, os dados pessoais utilizados foram fictícios.

## 9. Limitações e melhorias futuras

O protótipo depende das instruções configuradas no ChatGPT e das informações inseridas pelo usuário. Nesta etapa, não foi demonstrada integração com CRM, banco de dados, WhatsApp, serviço de e-mail ou plataforma externa de automação.

Também não foram implementados envio automático de mensagens, armazenamento estruturado de registros ou testes automatizados de software.

Como possibilidades de evolução, podem ser consideradas:

- Integração com ferramentas de gestão e atendimento;
- Fluxos de automação para encaminhamento de solicitações;
- Registro e acompanhamento de comunicações;
- Biblioteca de modelos institucionais;
- Avaliação sistemática da qualidade das respostas.

Essas possibilidades são propostas futuras, não funcionalidades já entregues.

## 10. Como utilizar o protótipo

1. Acesse o Projeto do ChatGPT configurado para o NovaGest.
2. Informe o tipo de comunicação, objetivo, público, canal e informações principais.
3. Acrescente o tom desejado e eventuais restrições.
4. Responda às perguntas de validação caso faltem informações essenciais.
5. Analise os quatro blocos apresentados pelo assistente.
6. Revise os dados e aprove o conteúdo antes de utilizá-lo.

## 11. Estrutura deste repositório

No momento da atualização desta documentação, o repositório contém o README. O protótipo e os testes descritos foram realizados no ambiente do ChatGPT, e não em uma aplicação versionada neste repositório.

```text
.
└── README.md
```

## 12. Considerações finais

O NovaGest demonstra uma aplicação prática de IA generativa para apoiar atividades de comunicação corporativa. A utilização de entradas estruturadas, instruções específicas por tipo de mensagem e revisão humana busca tornar a produção de textos mais organizada e consistente.

O projeto permanece como protótipo desenvolvido no ChatGPT. A documentação distingue os comportamentos testados das integrações e funcionalidades que ainda poderão ser implementadas.

---

**Projeto acadêmico — Fundamentos de IA com Foco em IA Generativa**  
**NovaGest Consultoria — cenário fictício**
