# Origem das evidências dos cases

## Skills Lab

Os três recortes publicados foram selecionados dos arquivos fornecidos pelo Nicolas e incluídos após sua autorização para implementar a evolução visual do case.

| Arquivo | Origem | Uso |
| --- | --- | --- |
| `public/cases/skills-lab/as-is.png` | [Frame 5:3 do arquivo inicial](https://www.figma.com/design/ETxeJ5InqQAXxoVXFCCrLV?node-id=5-3) | Mapeamento em baixa fidelidade do frontend recebido |
| `public/cases/skills-lab/journey.png` | [Frame 10:2 da versão posterior](https://www.figma.com/design/wHIxu3tb3m60tluuLrCozb?node-id=10-2) | Proposta de jornada do usuário naquele estágio |
| `public/cases/skills-lab/onboarding.png` | [Frame 47:4 da versão posterior](https://www.figma.com/design/wHIxu3tb3m60tluuLrCozb?node-id=47-4) | Detalhamento do primeiro acesso |

São exportações reais do Figma, sem gerar ou reconstruir telas. A página explica que o feedback externo, obrigatório no mapa histórico, tornou-se opcional em uma etapa posterior. Os wireframes não comprovam implementação. O resumo das verificações funcionais usa os relatórios de QA fornecidos e consultados localmente; esses relatórios, dados de contas e endereços internos não integram o repositório.

## Awaken

Foi consultado o histórico “Criar especificação UI/UX fitness”, em especial os pedidos do Nicolas para comparar documento, sprints e implementação, separar pendências e atribuir frontend e infraestrutura. A narrativa também foi cruzada com documentação local de arquitetura, Design System, estratégia offline e checklist de beta. Ela distingue decisões, verificações locais e integração pendente. Não publica o histórico bruto, tarefas privadas ou documentação interna.

O diagrama de separação entre domínio e apresentação é uma representação técnica original do portfólio, não uma tela da aplicação. A colaboração com o irmão e a divisão de responsabilidades permanecem explícitas.

## Portfólio com IA

O case descreve decisões registradas nesta conversa e aponta para os commits públicos `69cbe96` e `3033eeb`. Eles permitem comparar o redesign editorial e a recuperação da identidade anterior. Não são atribuídas métricas de produtividade ou resultados comerciais ao uso de IA.

## Fontes

Os arquivos locais DM Sans e Manrope foram obtidos do Google Fonts. As licenças SIL Open Font License estão junto dos arquivos em `public/fonts/`. As fontes foram preservadas para manter a identidade visual e eliminar a dependência de CSS e fontes em servidores externos durante a navegação.

## Revisão de engenharia - 25/11/2026

- Skills Lab: conferidos DevelopmentPlanPage.tsx, contrato da API, DTOs, controller, serviço, repositório e testes do PDI. Executados 7 testes unitários, todos aprovados. Os dois cenários Playwright de rascunho foram revisados, sem execução nesta revisão; usam API simulada e não comprovam isolamento em banco real.
- Awaken: conferidos provider, normalização, modos de apresentação, dicionários e testes de preferências. Executados 16 testes em 4 arquivos, todos aprovados. A auditoria de 23/11/2026 registra integração local real e bloqueios antes do beta, sem ter sido repetida nesta revisão.
- O código atual de rascunhos do Awaken usa IndexedDB e outbox com sincronização na reconexão, divergindo da documentação offline anterior. O case acompanha o comportamento observado e não apresenta os bloqueios de dados locais, recuperação e teclado como corrigidos.
- Formulário assistido: relato e implementação confirmados diretamente por Nicolas em 25/11/2026. O cliente não é identificado nem associado à plataforma educacional anterior. A composição com título do evento e frase predefinida foi sugerida como caminho inicial; backend, personalização e métricas são propostas posteriores. Código corporativo e medições não foram auditados.
- A demonstração do formulário foi criada no próprio portfólio com dados fictícios; não copia telas ou código do cliente e não executa IA.
- As descrições públicas resumem decisões e verificações. Código privado, relatórios brutos, contas e endereços internos não são publicados.

## Capturas reais e evolução editorial - 25/11/2026

| Arquivo publicado | Origem local | Contexto |
| --- | --- | --- |
| `public/cases/skills-lab/application-pdi.png` | `artifacts/skills-lab-screenshots-2026-10-08/desktop/56-pdi.png` do Skills Lab | Captura real de 08/10/2026 com conteúdo de teste e plano concluído; anterior à evolução de rascunhos descrita no case |
| `public/cases/awaken/application-checkin.png` | `.dev-runtime/audit-checkin.png` do Awaken | Captura real da auditoria local de 23/11/2026, conta sintética Auditoria |

As duas imagens foram inspecionadas e copiadas sem reconstrução ou geração por IA. O usuário autorizou o uso de capturas dos projetos para estas melhorias. As legendas preservam o idioma original da interface e traduzem o contexto na versão inglesa.

A história técnica do PDI foi cruzada com as versões `66783fc` e `6ce0757` do frontend do Skills Lab. A versão anterior mantinha título e ação no estado da página até confirmar o item. A evolução acrescenta contrato de rascunho, retomada, salvamento após 650 ms e coordenação com confirmação e descarte. O serviço e seus testes também foram revisados. Os identificadores servem como registro da fonte privada consultada; código e histórico bruto não são publicados.

Os resultados públicos descrevem comportamentos e escopo implementados. Não foram acrescentadas estimativas de produtividade, crescimento, satisfação ou redução de erros. A narrativa visível prioriza a participação de Nicolas; detalhes de testes e da revisão ficam em seções expansíveis.

## JamHub - 01/12/2026

Case adicionado a pedido de Nicolas como exemplo de uso de IA no desenvolvimento de produto. Fontes: conversa compartilhada "Escolher músicas para tocar" (https://chatgpt.com/share/6b0e398d-f6f4-83e8-999f-73d2948b7284), repositório público NicolasSuzuki/jamhub-web e aplicativo https://jamhub-web.pages.dev/. A versão publicada exibiu b1add89, correspondente ao HEAD consultado.

A conversa documenta planejamento, propostas visuais e pedidos de Nicolas para ampliar o roadmap e levar essas referências ao Codex. Propostas e indicadores do assistente foram cruzados com README, AGENTS.md, arquitetura, documentação das sprints e implementação. O texto mantém a participação de Nicolas na condução do produto e distingue planejamento, desenvolvimento assistido e regras determinísticas das sugestões musicais.

Conferidos CSV e biblioteca local, backup, piloto Spotify, PKCE, retorno, paginação, comparação em memória e cancelamento ao desconectar. Executados os 46 testes existentes, todos aprovados. Os testes de API usam respostas simuladas. A consulta real e o retorno geral no Android são evidências documentadas do projeto, sem repetição com conta real nesta revisão.

A importação permanente Spotify permanece em avaliação; histórico completo e descoberta por artistas semelhantes são roadmap. A busca automática de cifras é experimento local. Não foram publicadas playlists, backups, credenciais ou relatórios pessoais. As metas de tempo, relevância e custo do chat não foram convertidas em métricas de resultado.

### Divisão de atuação confirmada por Nicolas

Nicolas confirmou diretamente nesta conversa: a IA escreveu a maior parte do código do JamHub; ele definiu o produto, orientou ajustes, revisou e testou. O case e o destaque na página inicial passaram a declarar essa divisão explicitamente. A experiência citada em React, TypeScript, frontend e integrações já consta do histórico profissional. A redação relaciona essa experiência à definição de critérios, orientação, revisão e avaliação do aplicativo, sem atribuir escrita manual de código não confirmada ou percentuais de produtividade.

### Revisão do JamHub após a auditoria

O caso foi reconciliado com o projeto no Codex, o commit público 3a38a76 e a árvore local. O fluxo público oferece uso temporário ou salvamento explícito de título e artista. A revisão local refina a entrada de repertório e foi exercitada com respostas simuladas. A mesclagem de backups e o comportamento de conflitos foram conferidos no código e na suíte local de 49 testes. Os wireframes do Skills Lab ficam acessíveis pelas cópias públicas no próprio portfólio, e os links do Figma seguem registrados como fonte documental.

### JamHub como experiência de projeto · 03/12/2026

A revisão consultou os nove chats do projeto no Codex. O histórico registra a solicitação de papéis dedicados, o encaminhamento pelo chat de gestão de sprints, a escolha 1B/2A/3A no chat de design, o cenário de três ações na revisão crítica e a regressão funcional no QA. O chat de revisão técnica foi configurado para mudanças de maior risco. Essa configuração documenta a intenção, enquanto a evidência de execução desta rodada vem de desenvolvimento e QA.

Os commits 493521c, dad1d6d e b040524 comprovam as entregas de navegação para cifras, histórico com backup v2 e recuperação da biblioteca. O build público conferido contém b040524. A suíte atual do projeto passou com 62 testes. Os resultados de toque citados no case são de Chrome emulado e medem até o acionamento do link ou da busca. O aceite final no aparelho permanece pendente.
