# Publicação e configuração da integração de IA

## 1. Arquitetura desta versão

A aplicação utiliza:
- Interface estática: HTML, CSS e JavaScript.
- Função serverless: `api/generate.js`.
- Provedor de IA: OpenAI API, por meio do SDK oficial `openai`.
- Hospedagem prevista: Vercel.

A chave da API é lida exclusivamente no servidor pela variável de ambiente `OPENAI_API_KEY`. Ela não deve ser enviada ao navegador nem armazenada no GitHub.

## 2. Criar e configurar a chave

1. Acesse https://platform.openai.com/api-keys.
2. Crie uma chave de API para o projeto.
3. Não envie a chave por conversa, e-mail ou arquivo.
4. No painel da Vercel, abra o projeto e entre em **Settings → Environment Variables**.
5. Crie a variável `OPENAI_API_KEY` e cole o valor diretamente no campo seguro da Vercel.
6. Selecione os ambientes necessários (Production e, se desejar, Preview).
7. Salve a variável e faça um novo deployment para que ela seja aplicada.

**Cobrança:** o uso da OpenAI API é faturado separadamente da assinatura ChatGPT. Confira a configuração de faturamento e os limites de uso antes de ativar a aplicação.

## 3. Publicar na Vercel

1. Acesse https://vercel.com/new.
2. Importe o repositório `nuneswilliam/agente-novagest1`.
3. Mantenha a raiz do projeto como diretório raiz.
4. O projeto usa `package.json` e `vercel.json`; não é necessário comando de build para esta aplicação estática com função serverless.
5. Antes de testar geração real, configure `OPENAI_API_KEY` nas variáveis de ambiente.
6. Conclua o deployment.

Após publicar, a interface ficará disponível no domínio atribuído pela Vercel. A chamada do navegador para `/api/generate` será encaminhada à função serverless.

## 4. Teste de integração

Com a aplicação publicada e a variável configurada:
1. Abra o endereço de produção.
2. Selecione E-mail.
3. Informe objetivo, público, canal e fatos fictícios, sem dados pessoais reais.
4. Clique em **Gerar comunicação com IA**.
5. Confirme se aparecem os quatro blocos: classificação, texto principal, versão curta e pontos para revisão humana.
6. Teste uma solicitação sem campo obrigatório e confirme que a interface bloqueia o envio.

## 5. Diagnóstico

- **503 — integração não configurada:** confirme se `OPENAI_API_KEY` existe nas variáveis de ambiente e refaça o deployment.
- **502 — falha ao gerar:** confira os logs da função na Vercel, a validade da chave, o acesso ao modelo e o faturamento da API.
- **400 — campo inválido:** revise os campos obrigatórios e seus limites.
- **405 — método não permitido:** a rota aceita somente POST.

## 6. Segurança

- Nunca coloque a chave no `app.js`, no HTML, em variáveis `VITE_*` ou em arquivos versionados.
- O arquivo `.env.example` contém apenas um valor ilustrativo.
- O `.gitignore` exclui arquivos `.env`.
- Use dados fictícios durante os testes.
- Não registre o corpo das solicitações nos logs.
- A chamada de geração usa `store: false`.
- A revisão humana continua obrigatória antes de utilizar qualquer comunicação.

## 7. Limitações conhecidas

Esta versão ainda não implementa autenticação de usuários, controle de cotas por usuário, limitação persistente de requisições ou armazenamento de histórico. Antes de disponibilizar publicamente para uma equipe, essas medidas devem ser avaliadas e implementadas.
