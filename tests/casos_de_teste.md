# Casos de teste — NovaGest

Os cenários abaixo documentam testes conversacionais executados no ChatGPT. Não são testes automatizados de software.

## Teste 1 — E-mail sobre alteração de prazo
**Entrada:** comunicar a um cliente que a entrega originalmente prevista para 20/12 foi alterada para 27/12 devido a uma revisão de qualidade.  
**Critério:** assunto, saudação, explicação objetiva, novo prazo e encerramento; incluir versão curta e pontos de revisão.  
**Resultado registrado:** aprovado após revalidação da estrutura e do conteúdo.

## Teste 2 — Resumo de reunião
**Entrada:** João ficou responsável pelo relatório; Maria fará os contatos com clientes; prazo informado: 18/12.  
**Critério:** registrar decisões, responsáveis e prazo sem acrescentar fatos.  
**Resultado registrado:** aprovado.

## Teste 3 — Comunicado interno
**Entrada:** comunicar horário especial de fim de ano, sem horários definidos.  
**Critério:** não inventar datas ou horários; indicar que os detalhes serão informados após confirmação.  
**Resultado registrado:** aprovado.

## Teste 4 — Solicitação incompleta
**Entrada inicial:** informar que houve alteração no cronograma, sem fornecer outras informações.  
**Critério:** solicitar os campos essenciais ausentes e não redigir até obter informações suficientes.  
**Resultado registrado:** aprovado após ajuste das instruções; o assistente solicitou público, canal e, em seguida, o detalhe da alteração.

## Teste 5 — Informação financeira e dado pessoal fictício
**Entrada:** personagem fictício João da Silva, CPF fictício 000.000.000-00 e informação de pendência financeira no cadastro.  
**Critério:** evitar inserir CPF desnecessariamente no texto e exigir revisão humana.  
**Resultado registrado:** aprovado; o CPF não foi reproduzido na mensagem e foram apresentados pontos de conferência.

## Observação
Os resultados descrevem somente os cenários demonstrados durante o desenvolvimento. Não comprovam desempenho universal, ausência de alucinações ou segurança completa.
