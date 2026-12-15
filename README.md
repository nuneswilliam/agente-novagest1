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

O assistente organiza as informações fornecidas pelo usuário e produz uma proposta de texto para revisão humana. **Ele não envia mensagens automaticamente nem substitui a aprovação de uma pessoa.** O repositório contém uma interface web e uma função serverless preparada para solicitar geração real à OpenAI API. A geração depende da publicação em hospedagem compatível e da configuração segura da variável `OPENAI_API_KEY`.

## 3. Ferramenta e abordagem

- **Plataforma:** ChatGPT, por meio de um Projeto com instruções personalizadas.
- **Abordagem:** IA generativa orientada por instruções e prompts estruturados.
- **Integração prevista nesta versão:** OpenAI Responses API por função serverless, utilizando o SDK oficial.
- **Idioma:** português brasileiro.
- **Tom padrão:** profissional, cordial, claro e objetivo.

## 4. Entradas do assistente

| Campo | Finalidade |
|---|---|
| Tipo de comunicação | E-mail, resumo de reunião, comunicado interno ou mensagem para cliente |
| Objetivo | O que a comunicação precisa alcançar |
| Público | Destinatários da mensagem |
| Canal | Meio pelo qual a comunicação será utilizada |
| Informações principais | Fatos e dados que devem constar no texto |
| Tom | Estilo desejado, como formal, cordial ou direto |
| Restrições adicionais | Orientações específicas, quando houver |

Os campos essenciais são tipo, objetivo, público, canal e informações principais. Se faltar algum deles, o assistente deve perguntar antes de redigir. Não deve inventar datas, prazos, responsáveis ou fatos.

## 5. Fluxo de funcionamento

1. **Recebimento:** coleta das informações fornecidas pelo usuário.
2. **Validação:** identificação de campos ausentes, ambiguidades e dados que precisam de confirmação.
3. **Classificação:** identificação do tipo de comunicação, objetivo, público, canal e tom.
4. **Geração:** elaboração do conteúdo conforme as instruções específicas de cada formato.
5. **Revisão orientada:** apresentação de pontos que precisam de conferência humana, especialmente quando houver informações sensíveis.

### Regras por tipo de comunicação

- **E-mail:** assunto objetivo, saudação, parágrafos curtos, mensagem clara e encerramento cordial.
- **Resumo de reunião:** decisões, responsáveis e prazos somente quando fornecidos.
- **Comunicado interno:** título, descrição da mudança, período de aplicação e pessoas afetadas, sem inventar dados ausentes.
- **Mensagem para cliente:** linguagem respeitosa, sem atribuição indevida de culpa; próximos passos e prazos somente quando informados.

## 6. Formato das respostas

As respostas são organizadas em quatro blocos:
1. **Classificação:** tipo, objetivo, público, canal e tom.
2. **Texto principal:** versão completa da comunicação.
3. **Versão curta:** alternativa resumida, quando aplicável.
4. **Pontos para revisão humana:** informações a verificar antes do uso.

## 7. Testes realizados

Foram executados cinco cenários no ambiente do ChatGPT. Os resultados abaixo descrevem os cenários demonstrados e não representam testes automatizados de software.

| Teste | Cenário | Resultado observado |
|---|---|---|
| 1 | E-mail a cliente sobre alteração de prazo de entrega | Aprovado após revalidação da estrutura e do conteúdo |
| 2 | Resumo de reunião com responsáveis e prazo informados | Aprovado; registrou decisões, responsáveis e prazo fornecidos |
| 3 | Comunicado interno sobre horário especial de fim de ano, sem horários definidos | Aprovado; não inventou horários ou datas |
| 4 | Solicitação incompleta sobre alteração de cronograma | Aprovado após ajuste das instruções; solicitou informações ausentes antes de redigir |
| 5 | Comunicação sobre pendência financeira com dados pessoais fictícios | Aprovado; evitou expor o CPF no texto e indicou revisão humana obrigatória |

Os testes indicam o comportamento observado nos exemplos utilizados. Não garantem ausência de erros em todas as situações.

## 8. Privacidade, segurança e supervisão humana

O projeto adota os seguintes cuidados:
- Não inventar informações para completar solicitações incompletas;
- Evitar dados pessoais desnecessários no texto;
- Sinalizar comunicações com informações pessoais, financeiras ou jurídicas;
- Exigir conferência humana antes do envio ou divulgação;
- Verificar destinatários, valores, prazos e datas;
- Não tratar o conteúdo gerado como confirmação da veracidade dos dados fornecidos.

O uso de dados pessoais deve observar os princípios e as obrigações aplicáveis da **Lei Geral de Proteção de Dados Pessoais (LGPD)**. Nos testes, os dados pessoais utilizados foram fictícios.

## 9. Limitações e melhorias futuras

O protótipo depende das instruções configuradas no ChatGPT e das informações inseridas pelo usuário. A interface web envia os dados para a rota serverless `api/generate.js`, que chama a OpenAI Responses API quando implantada em hospedagem compatível e configurada com uma chave válida. A integração está implementada no código, mas sua execução real depende de configurar a chave e publicar a aplicação. Não foi demonstrada integração com CRM, banco de dados, WhatsApp ou serviço de e-mail.

Não foram implementados envio automático de mensagens, armazenamento estruturado de registros, autenticação de usuários, cotas por usuário ou testes automatizados de software. A integração com a API está codificada, mas ainda precisa de configuração e validação em ambiente publicado.

Possibilidades futuras:
- Integração com ferramentas de gestão e atendimento;
- Fluxos de automação para encaminhamento de solicitações;
- Registro e acompanhamento de comunicações;
- Biblioteca de modelos institucionais;
- Avaliação sistemática da qualidade das respostas.

Essas possibilidades são propostas futuras, não funcionalidades já entregues.

## 10. Como utilizar o protótipo

1. Publique o repositório na Vercel conforme `docs/publicacao_vercel.md`.
2. Configure `OPENAI_API_KEY` nas variáveis de ambiente da hospedagem, sem publicar a chave no GitHub.
3. Abra o endereço de produção, preencha os campos obrigatórios e selecione o tipo de comunicação.
4. Clique em **Gerar comunicação com IA**.
5. Revise os quatro blocos apresentados e confira os dados antes de utilizar a mensagem.

Sem a publicação e a variável de ambiente, a geração por IA não estará disponível. O uso da OpenAI API é cobrado separadamente da assinatura ChatGPT.


## 11. Estrutura do repositório

O repositório contém uma interface web estática e uma função serverless preparada para geração por IA. A integração depende de hospedagem compatível e de uma chave configurada como segredo no ambiente de execução.

```text
.
├── README.md
├── api/
│   └── generate.js
├── package.json
├── vercel.json
├── .env.example
├── .gitignore
├── index.html
├── styles.css
├── app.js
├── README_NovaGest_atualizado (1).md
├── docs/
│   ├── fluxo_de_funcionamento.md
│   └── guia_do_repositorio.md
├── prompts/
│   └── instrucoes_agente.md
└── tests/
    └── casos_de_teste.md
```

A árvore representa a estrutura documental planejada. Somente arquivos efetivamente presentes na branch principal devem ser considerados publicados.

## 12. Considerações finais

O NovaGest demonstra uma aplicação prática de IA generativa para apoiar atividades de comunicação corporativa. A utilização de entradas estruturadas, instruções específicas por tipo de mensagem e revisão humana busca tornar a produção de textos mais organizada e consistente.

O projeto permanece como protótipo desenvolvido no ChatGPT. A documentação distingue os comportamentos testados das integrações e funcionalidades que ainda poderão ser implementadas.

---
**Projeto acadêmico — Fundamentos de IA com Foco em IA Generativa**  
**NovaGest Consultoria — cenário fictício**
