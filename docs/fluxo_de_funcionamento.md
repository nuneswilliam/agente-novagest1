# Fluxo de funcionamento — NovaGest

## Visão do processo

```text
Solicitação do usuário
        |
        v
Coleta dos campos estruturados
        |
        v
Validação dos campos essenciais
        |
        +---- Existem lacunas? ---- Sim ----> Perguntar ao usuário
        |                                      |
        |                                      v
        |                               Validar novamente
        |                                      |
        +---------------- Não <----------------+
        |
        v
Classificar tipo, objetivo, público, canal e tom
        |
        v
Gerar texto conforme o formato solicitado
        |
        v
Revisar clareza, consistência e dados sensíveis
        |
        v
Entregar quatro blocos para revisão humana
        |
        v
Aprovação humana antes do uso
```

## Responsabilidades
- **Usuário:** fornece os fatos, responde às perguntas e confere a saída.
- **Assistente:** valida os campos, organiza a solicitação e propõe o texto.
- **Revisor humano:** confirma dados e autoriza o uso ou envio.

## Limites do fluxo atual
O fluxo ocorre dentro do ChatGPT por meio de instruções configuradas no Projeto. Não há integração externa, envio automático, armazenamento em banco de dados ou execução de workflow em plataforma de automação nesta versão.
