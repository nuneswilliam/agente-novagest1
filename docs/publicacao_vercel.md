# Publicação e configuração da integração de IA

## 1. Arquitetura

- Interface: HTML, CSS e JavaScript.
- Função serverless: `api/generate.js`.
- Provedor de IA: OpenAI Responses API, por meio do SDK oficial `openai`.
- Hospedagem: Vercel.

A função procura a chave no servidor, nesta ordem: `OPENAI_API_KEY` ou `CHAVE_API_OPENAI`. Na implantação atual, a variável cadastrada na Vercel utiliza o nome `CHAVE_API_OPENAI`.

## 2. Configurar a chave

1. Acesse https://platform.openai.com/api-keys.
2. Crie uma chave secreta para o projeto.
3. Copie a chave no momento da criação e mantenha-a em local seguro.
4. Na Vercel, abra o projeto e entre em **Settings → Environment Variables**.
5. Cadastre a chave diretamente no campo de valor da variável `CHAVE_API_OPENAI` (ou `OPENAI_API_KEY`).
6. Selecione o ambiente desejado, incluindo **Production** para a aplicação publicada.
7. Salve a variável e faça um novo deployment para aplicar alterações.

Nunca compartilhe a chave em conversas, capturas de tela, arquivos públicos ou no GitHub.

**Cobrança:** o uso da OpenAI API é faturado separadamente da assinatura ChatGPT. Confira o faturamento, os créditos e os limites de uso na plataforma OpenAI.

## 3. Publicar na Vercel

1. Acesse https://vercel.com/new.
2. Importe o repositório `nuneswilliam/agente-novagest1`.
3. Mantenha o diretório raiz do projeto.
4. Configure a variável de ambiente antes de testar a geração real.
5. Conclua o deployment e aguarde o status **Ready / Pronto**.

A interface chama a função serverless por meio da rota `POST /api/generate`.

## 4. Testar a integração

1. Abra o domínio de produção.
2. Preencha os campos obrigatórios com dados fictícios.
3. Clique em **Gerar comunicação com IA**.
4. Confira os quatro blocos: classificação, texto principal, versão curta e pontos para revisão humana.
5. Teste também a validação de campos obrigatórios.

## 5. Diagnóstico de erros

- **503:** a função não encontrou a variável de ambiente. Confira o nome e o ambiente configurado e publique novamente.
- **400:** campo obrigatório ausente, tipo não permitido ou limite de tamanho excedido.
- **401:** autenticação rejeitada. Verifique se a chave completa está correta, ativa e associada à conta/projeto esperado.
- **429 / `credit_balance_exhausted`:** a API informou saldo ou crédito insuficiente. Confira faturamento e créditos na plataforma OpenAI.
- **502:** a função não conseguiu concluir a solicitação. Consulte os registros da função na Vercel para identificar o status e o código retornados pelo provedor.
- **405:** a rota aceita somente requisições POST.

Na captura de diagnóstico, nunca exponha o valor da chave.

## 6. Segurança e limitações

- Não coloque a chave em `app.js`, HTML, CSS, arquivos versionados ou variáveis públicas do navegador.
- O arquivo `.env.example` contém apenas um exemplo ilustrativo.
- O `.gitignore` exclui arquivos `.env`.
- A chamada à API utiliza `store: false`.
- Use dados fictícios nos testes e mantenha revisão humana antes de utilizar qualquer comunicação.
- Esta versão não implementa autenticação, cotas por usuário, rate limiting persistente, histórico em banco de dados ou envio automático de mensagens.

## 7. Situação verificada em produção

A aplicação foi publicada na Vercel e a rota `/api/generate` foi executada. Os registros confirmaram que uma solicitação chegou à OpenAI e recebeu HTTP 429 com o código `credit_balance_exhausted`. Isso indica que a chamada foi autenticada, mas não pôde ser concluída por insuficiência de crédito/saldo. A geração completa em produção deve ser testada novamente após a regularização do faturamento da API.
