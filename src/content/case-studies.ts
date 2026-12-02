import type { Locale } from "./portfolio";

type Evidence = { src: string; width: number; height: number; alt: string; title: string; text: string; source?: string };
export type Study = { name: string; title: string; kind: string; intro: string; role: string; status: string; stack: string[]; stages: { title: string; text: string }[]; evidence?: Evidence[]; flow?: string[]; productImages?: Evidence[]; outcomes?: { title: string; text: string }[]; result: string; limits: string; liveUrl?: string; aiProcess?: { title: string; text: string }[]; links?: { label: string; href: string }[] };
export const slugs = ["skills-lab", "assisted-form", "awaken", "portfolio-com-ia", "jamhub"] as const;
export type StudySlug = typeof slugs[number];
export const studyPath = (slug: string, locale: Locale) => `${locale === "en" ? "/en" : ""}/cases/${slug}/`;
export const studies: Record<Locale, Record<StudySlug, Study>> = {
  "pt": {
    "skills-lab": {
      "name": "Skills Lab",
      "title": "De um protótipo a uma jornada que guarda o progresso.",
      "kind": "Freelance · Produto e desenvolvimento fullstack",
      "intro": "Recebi um frontend com telas demonstrativas e dados simulados. No freelance, ajudei a definir o MVP com as fundadoras e trabalhei na evolução da jornada para uma aplicação com API, banco e retomada de atividades.",
      "role": "Desenvolvimento full stack, definição do MVP, wireframes e alinhamento com as clientes, com apoio de IA na implementação e revisão.",
      "status": "MVP em desenvolvimento e testes",
      "stack": [
        "React",
        "TypeScript",
        "NestJS",
        "Prisma",
        "PostgreSQL",
        "Figma"
      ],
      "stages": [
        {
          "title": "Entender o que já existia",
          "text": "Mapeei o frontend recebido em wireframes para conversar sobre os fluxos com as fundadoras. A partir dessas conversas, transformei decisões de produto em requisitos e tarefas."
        },
        {
          "title": "Conectar as etapas",
          "text": "Trabalhei na evolução de autenticação, persistência da jornada, integrações e backoffice com React, NestJS, Prisma e PostgreSQL."
        },
        {
          "title": "Revisar o comportamento",
          "text": "Além das telas, revisei o que acontece ao salvar, sair, voltar e concluir uma etapa. O PDI é um exemplo dessa ligação entre interface, API e regras da jornada."
        }
      ],
      "evidence": [
        {
          "src": "/cases/skills-lab/as-is.png",
          "width": 1024,
          "height": 735,
          "title": "Mapeamento do que foi recebido",
          "alt": "Wireframe de baixa fidelidade do hub público existente, com apresentação e catálogo de verticais",
          "text": "Página ComoEsta hoje: representação do frontend recebido para entender a estrutura. É um wireframe de análise, não uma captura da aplicação.",
          "source": "https://www.figma.com/design/ETxeJ5InqQAXxoVXFCCrLV?node-id=5-3"
        },
        {
          "src": "/cases/skills-lab/journey.png",
          "width": 2700,
          "height": 1760,
          "title": "Da lista de telas à jornada",
          "alt": "Mapa da jornada proposta em seis etapas: descoberta, compra, acesso, primeiro acesso, aprendizado e conclusão",
          "text": "A versão posterior explicita os papéis e a próxima ação do aluno. O feedback externo aparece como requisito nesta versão do wireframe; depois tornou-se opcional, conforme o relatório de QA. O mapa representa uma etapa do processo.",
          "source": "https://www.figma.com/design/wHIxu3tb3m60tluuLrCozb?node-id=10-2"
        },
        {
          "src": "/cases/skills-lab/onboarding.png",
          "width": 760,
          "height": 560,
          "title": "Uma conversa transformada em fluxo",
          "alt": "Wireframe Me conheça com pergunta sobre desafios de comunicação, alternativas e opções de continuar ou salvar para depois",
          "text": "O primeiro acesso detalha perguntas, escolhas e retomada. Esse nível de definição ajuda a discutir comportamento com as clientes antes da implementação.",
          "source": "https://www.figma.com/design/wHIxu3tb3m60tluuLrCozb?node-id=47-4"
        }
      ],
      "result": "A jornada evoluiu de telas demonstrativas para fluxos com persistência e verificações funcionais. No PDI, o aluno passou a poder retomar uma edição parcial em vez de depender apenas do foco já confirmado.",
      "limits": "O MVP continua em desenvolvimento. Pagamentos e e-mails reais, operação definitiva de mídia e parte da validação pedagógica ainda estavam pendentes no recorte apresentado.",
      "productImages": [
        {
          "src": "/cases/skills-lab/application-pdi.png",
          "width": 1440,
          "height": 1000,
          "title": "O PDI na aplicação",
          "alt": "Tela real do Skills Lab mostrando um plano de desenvolvimento concluído com uma ação de exemplo",
          "text": "Captura de 08/10/2026, em ambiente de teste, com conteúdo de exemplo. Mostra o plano concluído nessa etapa do projeto; a evolução posterior dos rascunhos está descrita abaixo."
        }
      ],
      "outcomes": [
        {
          "title": "Continuar depois",
          "text": "O rascunho é recuperado ao abrir o PDI, incluindo o item que estava sendo editado."
        },
        {
          "title": "Concluir no momento certo",
          "text": "A API verifica os pré-requisitos e impede finalizar o plano com edição pendente."
        },
        {
          "title": "Uma referência comum",
          "text": "Wireframes e requisitos ajudaram a discutir escopo e comportamento com as fundadoras."
        }
      ]
    },
    "assisted-form": {
      "name": "Formulário assistido",
      "title": "Preencher como sugestão. Deixar a decisão com o usuário.",
      "kind": "Experiência corporativa · Recorte anonimizado",
      "intro": "O cliente pediu que um evento preenchesse o formulário inteiro. Propus manter os valores editáveis e avisar que eram sugestões. Implementei esse comportamento.",
      "role": "Proposta e implementação do preenchimento editável, com aviso para o usuário.",
      "status": "Implementado em projeto de cliente",
      "stack": [
        "Frontend",
        "Formulários",
        "Preenchimento assistido",
        "Visão de produto"
      ],
      "stages": [
        {
          "title": "Rever o pedido",
          "text": "Sugeri oferecer o preenchimento como um começo útil, sem impedir que o usuário adaptasse o conteúdo."
        },
        {
          "title": "Dar contexto ao prompt",
          "text": "Propus combinar o título do evento com uma frase predefinida e começar essa composição no frontend."
        },
        {
          "title": "Planejar a evolução",
          "text": "Para ampliar a personalização e avaliar alternativas com métricas, propus uma evolução no backend. Essa parte ficou como próximo passo."
        }
      ],
      "result": "O formulário ganhou um preenchimento inicial que o usuário pode revisar. Minha contribuição foi propor esse comportamento e implementá-lo, preservando espaço para a decisão de quem usa.",
      "limits": "Preservo a identidade, as telas e o código do cliente. O exemplo interativo deste portfólio usa texto fictício e não executa IA. Não há métricas de impacto para este recorte.",
      "outcomes": [
        {
          "title": "Um começo editável",
          "text": "Os valores iniciais ajudam a iniciar o preenchimento e continuam disponíveis para revisão."
        },
        {
          "title": "Uma indicação clara",
          "text": "O aviso explica que o conteúdo é uma sugestão."
        }
      ]
    },
    "awaken": {
      "name": "Awaken",
      "title": "Universos diferentes. A mesma experiência de treino.",
      "kind": "Projeto pessoal · Em colaboração com meu irmão",
      "intro": "Desenvolvo o frontend e cuido da infraestrutura do Awaken com meu irmão, responsável pelo backend. O aplicativo combina treinos, progressão e diferentes identidades visuais.",
      "role": "Frontend, infraestrutura, contratos de integração e decisões sobre experiência e temas.",
      "status": "Integração local validada · Preparação para beta",
      "stack": [
        "Next.js",
        "TypeScript",
        "Design System",
        "PWA",
        "API contracts"
      ],
      "stages": [
        {
          "title": "Construir com contratos",
          "text": "Usei contratos e mocks para avançar nas interfaces enquanto o backend evoluía. Depois, a auditoria local percorreu o fluxo principal com API e PostgreSQL reais."
        },
        {
          "title": "Separar o que muda do que permanece",
          "text": "Organizei a aparência em tokens semânticos e o vocabulário em dicionários tipados. Assim, os componentes podem adaptar a apresentação sem concentrar regras de treino."
        },
        {
          "title": "Usar falhas para definir o próximo passo",
          "text": "A auditoria também encontrou ajustes de recuperação de falhas, dados locais e teclado. Esses cenários passaram a fazer parte dos critérios antes de liberar o beta."
        }
      ],
      "result": "O frontend tem quatro universos visuais, com preferências e linguagem separadas. A integração principal já foi exercitada localmente; agora o trabalho é corrigir os cenários que bloqueiam o beta e validar nos aparelhos reais.",
      "limits": "O aplicativo ainda não está pronto para o beta. Recuperação de falhas, isolamento de dados locais e teclado têm ajustes; aparelhos reais e infraestrutura publicada continuam pendentes.",
      "productImages": [
        {
          "src": "/cases/awaken/application-checkin.png",
          "width": 1082,
          "height": 2202,
          "title": "Registro de atividade no celular",
          "alt": "Tela real do Awaken em conta sintética de auditoria, com opções de check-in rápido, exercícios e plano",
          "text": "Captura da auditoria local de 23/11/2026 com conta e dados fictícios. A tela oferece caminhos diferentes para registrar um treino."
        }
      ],
      "outcomes": [
        {
          "title": "Quatro identidades",
          "text": "Fitness, Caçador, Spotlight e Vigília compartilham componentes e contratos."
        },
        {
          "title": "Preferência independente",
          "text": "Tema visual e linguagem são tratados separadamente, com compatibilidade para valores antigos."
        },
        {
          "title": "Um fluxo integrado",
          "text": "Cadastro, plano, treino e publicação foram verificados com API e PostgreSQL em ambiente local."
        }
      ]
    },
    "portfolio-com-ia": {
      "name": "Este portfólio",
      "title": "Como revisei uma entrega feita com IA.",
      "kind": "Código público · Processo de desenvolvimento",
      "intro": "Usei IA para construir este portfólio, mas também precisei avaliar o resultado e corrigir a direção. O histórico público permite acompanhar essa mudança.",
      "role": "Definição do objetivo, referências, conteúdo e revisão visual e técnica.",
      "status": "Publicado · Código público",
      "stack": [
        "Next.js",
        "TypeScript",
        "Português / English",
        "Static export"
      ],
      "stages": [
        {
          "title": "Dar contexto",
          "text": "Forneci meu histórico, referências e os limites do que poderia apresentar sobre cada projeto."
        },
        {
          "title": "Rever a proposta",
          "text": "Depois de avaliar um redesign editorial, preferi recuperar a identidade anterior. Mantive as melhorias de recrutamento que faziam sentido, como currículo bilíngue e contribuição individual nos cases."
        },
        {
          "title": "Conferir a entrega",
          "text": "Revisei a implementação, os idiomas, a navegação por teclado e os tamanhos de tela. Os commits abaixo registram as duas direções visuais."
        }
      ],
      "result": "O código público mostra como transformei referências e feedback em uma entrega revisada, incluindo uma mudança de direção durante o desenvolvimento.",
      "limits": "A IA participou da implementação. A escolha do que manter e os critérios de aceite continuaram sob minha responsabilidade.",
      "links": [
        {
          "label": "Comparar o redesign editorial",
          "href": "https://github.com/NicolasSuzuki/NicolasSuzuki-portifolio/commit/69cbe9699d9bb663d271abd5e176731984038438"
        },
        {
          "label": "Ver a recuperação da identidade e os ajustes",
          "href": "https://github.com/NicolasSuzuki/NicolasSuzuki-portifolio/commit/3033eebe8082ffc82986b46d8d2cfb1367ac7793"
        }
      ]
    },
    "jamhub": {
      "name": "JamHub",
      "title": "Da playlist à primeira música, com o violão na mão.",
      "kind": "Projeto pessoal · Desenvolvimento com IA",
      "intro": "Quando eu pegava o violão, gastava tempo escolhendo uma música e procurando a cifra de novo. Criei o JamHub para abrir o repertório, escolher o que tocar e acessar a cifra que já uso. O ChatGPT ajudou a planejar o produto. O Codex escreveu a maior parte do código. Eu defini o que precisava funcionar, guiei as mudanças, revisei e testei.",
      "role": "Usei minha experiência com React, TypeScript e integrações para definir o comportamento da biblioteca e da conexão com o Spotify, revisar as mudanças e testar a experiência no Android.",
      "status": "MVP publicado · Biblioteca local e Spotify",
      "stack": [
        "React",
        "TypeScript",
        "Vite",
        "CSS",
        "OAuth PKCE",
        "Cloudflare Pages"
      ],
      "liveUrl": "https://jamhub-web.pages.dev/",
      "aiProcess": [
        {
          "title": "Defini o que precisava funcionar",
          "text": "A primeira entrega precisava importar um CSV, sugerir uma música e abrir a cifra no celular. Coloquei no escopo a reimportação sem duplicatas e a preservação do progresso."
        },
        {
          "title": "Usei o ChatGPT para explorar caminhos",
          "text": "Organizei as sprints, comparei fontes de cifras e refinei a experiência visual no chat. Pedi que essas referências entrassem nas instruções para o Codex."
        },
        {
          "title": "Orientei a implementação com o Codex",
          "text": "O Codex escreveu a maior parte do código e ajudou nos testes. Dei contexto do repositório, delimitei cada entrega e pedi ajustes de interface e comportamento à medida que o app evoluiu."
        },
        {
          "title": "Revisei código e testei no celular",
          "text": "Testei o fluxo no Android. Usei minha experiência em frontend para avaliar a ordem das ações e, na integração, tratei acesso, sessão e gravação como escolhas distintas."
        }
      ],
      "stages": [
        {
          "title": "Comecei pelo CSV",
          "text": "O primeiro fluxo organizava as faixas localmente, sugeria o que tocar e abria a cifra favorita ou a busca na fonte. Isso permitiu testar a rotina antes de conectar uma conta."
        },
        {
          "title": "Levei as playlists para a Biblioteca",
          "text": "O piloto evoluiu de uma prévia para duas opções na mesma jornada. A pessoa pode experimentar as faixas em uma sessão ou salvar título e artista no repertório do dispositivo."
        },
        {
          "title": "Mantive o progresso ao trocar de aparelho",
          "text": "A mesclagem de backups reúne faixas e mantém a prática mais recente e o estágio mais avançado. Quando duas cifras favoritas divergem, o usuário escolhe qual guardar."
        }
      ],
      "result": "Hoje posso abrir o JamHub, usar Tocar agora e chegar à Minha cifra ou a uma fonte externa. As sugestões usam regras e filtros do repertório. A IA entrou na construção do produto.",
      "outcomes": [
        {
          "title": "Da sugestão à cifra",
          "text": "A faixa selecionada reúne a versão favorita, atalhos para duas fontes e o registro da prática."
        },
        {
          "title": "Escolha explícita ao importar",
          "text": "Usar só nesta sessão mantém a playlist temporária. Salvar no repertório leva título e artista para a biblioteca local e para o próximo backup."
        },
        {
          "title": "Continuidade entre aparelhos",
          "text": "Ao mesclar um backup, o repertório existente continua disponível e conflitos entre favoritas ficam visíveis para revisão."
        }
      ],
      "limits": "A versão pública conferida corresponde ao commit 3a38a76. A revisão local do primeiro acesso, da remoção de músicas de exemplo e da escolha de nome para a importação foi exercitada com dados de teste. Falta repetir o fluxo mais recente com conta Spotify real no Android e no PWA instalado. O histórico completo e as recomendações por artistas semelhantes seguem no roadmap.",
      "links": [
        {
          "label": "Abrir o JamHub",
          "href": "https://jamhub-web.pages.dev/"
        },
        {
          "label": "Ver código e documentação",
          "href": "https://github.com/NicolasSuzuki/jamhub-web"
        },
        {
          "label": "Ler a conversa de planejamento com o ChatGPT",
          "href": "https://chatgpt.com/share/6b0e398d-f6f4-83e8-999f-73d2948b7284"
        },
        {
          "label": "Ver a revisão de UX e as verificações",
          "href": "https://github.com/NicolasSuzuki/jamhub-web/blob/main/docs/ux-review.md"
        },
        {
          "label": "Ver a versão pública conferida",
          "href": "https://github.com/NicolasSuzuki/jamhub-web/commit/3a38a76fd12c9b3aa63783ecca8262e28b718135"
        }
      ]
    }
  },
  "en": {
    "skills-lab": {
      "name": "Skills Lab",
      "title": "From a prototype to a journey that saves progress.",
      "kind": "Freelance · Product and full-stack development",
      "intro": "I inherited a frontend with demonstration screens and simulated data. As a freelancer, I helped define the MVP with the founders and worked on evolving the journey into an application with an API, database and resumable activities.",
      "role": "Full-stack development, MVP definition, wireframes and client alignment, using AI during implementation and review.",
      "status": "MVP in development and testing",
      "stack": [
        "React",
        "TypeScript",
        "NestJS",
        "Prisma",
        "PostgreSQL",
        "Figma"
      ],
      "stages": [
        {
          "title": "Understand the starting point",
          "text": "I mapped the inherited frontend through wireframes to discuss workflows with the founders. I turned those product decisions into requirements and tasks."
        },
        {
          "title": "Connect the stages",
          "text": "I worked on authentication, journey persistence, integrations and the backoffice using React, NestJS, Prisma and PostgreSQL."
        },
        {
          "title": "Review behavior",
          "text": "Alongside the screens, I reviewed what happens when someone saves, leaves, returns and completes a stage. The development plan connects interface, API and journey rules."
        }
      ],
      "evidence": [
        {
          "src": "/cases/skills-lab/as-is.png",
          "width": 1024,
          "height": 735,
          "title": "Mapping the inherited experience",
          "alt": "Low-fidelity wireframe of the existing public hub with an introduction and learning verticals",
          "text": "The ComoEsta hoje page maps the inherited frontend. This is an analysis wireframe, not an application screenshot.",
          "source": "https://www.figma.com/design/ETxeJ5InqQAXxoVXFCCrLV?node-id=5-3"
        },
        {
          "src": "/cases/skills-lab/journey.png",
          "width": 2700,
          "height": 1760,
          "title": "From screens to a journey",
          "alt": "Proposed journey map: discovery, purchase, access, onboarding, learning and completion",
          "text": "The later version makes user roles and next actions explicit. External feedback is a requirement in this wireframe; it later became optional according to QA records. The map represents a stage of the process. Original wireframe text is in Portuguese.",
          "source": "https://www.figma.com/design/wHIxu3tb3m60tluuLrCozb?node-id=10-2"
        },
        {
          "src": "/cases/skills-lab/onboarding.png",
          "width": 760,
          "height": 560,
          "title": "Turning a conversation into a workflow",
          "alt": "Me conheça onboarding wireframe with a communication-challenge question, choices, continue and save-for-later actions",
          "text": "Onboarding details questions, choices and resumption. This makes behavior discussable with the clients before implementation. Original wireframe text is in Portuguese.",
          "source": "https://www.figma.com/design/wHIxu3tb3m60tluuLrCozb?node-id=47-4"
        }
      ],
      "result": "The journey evolved from demonstration screens into persisted workflows with functional checks. In the development plan, learners can resume a partial edit rather than relying only on a confirmed item.",
      "limits": "The MVP remains in development. Live payments and email, production media operations and part of the pedagogical validation were still outstanding in this selection.",
      "productImages": [
        {
          "src": "/cases/skills-lab/application-pdi.png",
          "width": 1440,
          "height": 1000,
          "title": "The development plan in the application",
          "alt": "Real Skills Lab screen showing a completed development plan with an example action",
          "text": "Captured on 8 October 2026 in a test environment with example content. It shows the completed plan at that stage; the subsequent draft evolution is described below. The original interface is in Portuguese."
        }
      ],
      "outcomes": [
        {
          "title": "Continue later",
          "text": "Opening the plan restores its draft, including the item being edited."
        },
        {
          "title": "Finalize at the right time",
          "text": "The API checks prerequisites and prevents finalization while an edit remains unfinished."
        },
        {
          "title": "A shared reference",
          "text": "Wireframes and requirements supported scope and behavior discussions with the founders."
        }
      ]
    },
    "assisted-form": {
      "name": "Assisted form",
      "title": "Suggest the initial values. Leave the decision to the user.",
      "kind": "Corporate experience · Anonymized selection",
      "intro": "The client requested a form populated entirely from an event. I proposed keeping the values editable and explaining that they were suggestions. I implemented that behavior.",
      "role": "Proposed and implemented editable initial values with a user notice.",
      "status": "Implemented on a client project",
      "stack": [
        "Frontend",
        "Forms",
        "Assisted input",
        "Product thinking"
      ],
      "stages": [
        {
          "title": "Reconsider the request",
          "text": "I suggested offering the initial values as a useful starting point while letting users adapt the content."
        },
        {
          "title": "Give the prompt context",
          "text": "I proposed combining the event title with a predefined phrase and starting this composition in the frontend."
        },
        {
          "title": "Plan the evolution",
          "text": "For broader personalization and comparison through metrics, I proposed a backend evolution. That remained a next step."
        }
      ],
      "result": "The form gained initial values that users can review. My contribution was to propose and implement that behavior while preserving the user's decision.",
      "limits": "I keep the client's identity, screens and code private. The portfolio's interactive example uses fictional text and does not execute AI. No impact metrics are available for this selection.",
      "outcomes": [
        {
          "title": "An editable start",
          "text": "Initial values help users begin and remain available for review."
        },
        {
          "title": "A clear notice",
          "text": "The notice explains that the content is a suggestion."
        }
      ]
    },
    "awaken": {
      "name": "Awaken",
      "title": "Different universes. The same workout experience.",
      "kind": "Personal project · Built with my brother",
      "intro": "I develop Awaken's frontend and handle infrastructure with my brother, who owns the backend. The application brings together workouts, progression and distinct visual identities.",
      "role": "Frontend, infrastructure, integration contracts, experience and theme decisions.",
      "status": "Local integration validated · Preparing for beta",
      "stack": [
        "Next.js",
        "TypeScript",
        "Design System",
        "PWA",
        "API contracts"
      ],
      "stages": [
        {
          "title": "Build against contracts",
          "text": "I used contracts and mocks to advance the interfaces while the backend evolved. A later local audit exercised the main flow with a real API and PostgreSQL."
        },
        {
          "title": "Separate change from continuity",
          "text": "I organized appearance into semantic tokens and vocabulary into typed dictionaries. Components can adapt presentation without owning workout rules."
        },
        {
          "title": "Use failures to define the next step",
          "text": "The audit also identified failure-recovery, local-data and keyboard issues. Those scenarios became criteria to address before beta."
        }
      ],
      "result": "The frontend supports four visual universes with separate preferences and language. The main integration has been exercised locally; the next step is to fix beta blockers and validate on real devices.",
      "limits": "The application is not yet beta-ready. Failure recovery, local-data isolation and keyboard behavior need work; real devices and deployed infrastructure remain outstanding.",
      "productImages": [
        {
          "src": "/cases/awaken/application-checkin.png",
          "width": 1082,
          "height": 2202,
          "title": "Recording activity on mobile",
          "alt": "Real Awaken screen with a synthetic audit account showing quick check-in, exercise and plan options",
          "text": "Captured during the 23 November 2026 local audit using fictional account data. The screen offers different ways to record a workout. The original interface is in Portuguese."
        }
      ],
      "outcomes": [
        {
          "title": "Four identities",
          "text": "Fitness, Hunter, Spotlight and Vigil share components and contracts."
        },
        {
          "title": "Independent preferences",
          "text": "Visual theme and language are handled separately, with compatibility for legacy values."
        },
        {
          "title": "An integrated flow",
          "text": "Registration, plans, workouts and publishing were checked against an API and PostgreSQL locally."
        }
      ]
    },
    "portfolio-com-ia": {
      "name": "This portfolio",
      "title": "How I reviewed an AI-assisted delivery.",
      "kind": "Public code · Development process",
      "intro": "I used AI to build this portfolio, and also needed to evaluate the result and change direction. The public history records that evolution.",
      "role": "Defined the goal, references and content, and reviewed the visual and technical delivery.",
      "status": "Published · Public code",
      "stack": [
        "Next.js",
        "TypeScript",
        "Português / English",
        "Static export"
      ],
      "stages": [
        {
          "title": "Provide context",
          "text": "I shared my background, references and the boundaries of what I could present about each project."
        },
        {
          "title": "Review the proposal",
          "text": "After evaluating an editorial redesign, I preferred restoring the earlier identity. I retained useful recruitment improvements such as bilingual résumés and individual contributions in the cases."
        },
        {
          "title": "Check the delivery",
          "text": "I reviewed the implementation, languages, keyboard navigation and screen sizes. The commits below preserve both visual directions."
        }
      ],
      "result": "The public code shows how I turned references and feedback into a reviewed delivery, including a change of direction during development.",
      "limits": "AI contributed to implementation. What to keep and the acceptance criteria remained my responsibility.",
      "links": [
        {
          "label": "Inspect the editorial redesign",
          "href": "https://github.com/NicolasSuzuki/NicolasSuzuki-portifolio/commit/69cbe9699d9bb663d271abd5e176731984038438"
        },
        {
          "label": "Inspect the identity restoration and improvements",
          "href": "https://github.com/NicolasSuzuki/NicolasSuzuki-portifolio/commit/3033eebe8082ffc82986b46d8d2cfb1367ac7793"
        }
      ]
    },
    "jamhub": {
      "name": "JamHub",
      "title": "From a playlist to the first song on guitar.",
      "kind": "Personal project · AI-assisted development",
      "intro": "When I picked up my guitar, I spent time deciding what to play and looking up the chord chart again. I built JamHub to open my repertoire, pick a song and get to the chart I already use. ChatGPT helped plan the product. Codex wrote most of the code. I set the requirements, guided changes, reviewed the implementation and tested it.",
      "role": "I applied my React, TypeScript and integration experience to define how the library and Spotify connection should work, review changes and test the experience on Android.",
      "status": "Published MVP · Local library and Spotify",
      "stack": [
        "React",
        "TypeScript",
        "Vite",
        "CSS",
        "OAuth PKCE",
        "Cloudflare Pages"
      ],
      "liveUrl": "https://jamhub-web.pages.dev/",
      "aiProcess": [
        {
          "title": "I defined what needed to work",
          "text": "The first release had to import a CSV, suggest a song and open the chord chart on mobile. I scoped reimport without duplicates and preservation of practice progress."
        },
        {
          "title": "I used ChatGPT to explore options",
          "text": "I organized the sprints, compared chord-chart sources and refined the visual direction in chat. I asked for those references to be included in the instructions for Codex."
        },
        {
          "title": "I guided implementation with Codex",
          "text": "Codex wrote most of the code and helped with tests. I supplied repository context, set the scope for each release and requested changes to the interface and behavior as the app evolved."
        },
        {
          "title": "I reviewed changes and tested on mobile",
          "text": "I tested the flow on Android. My frontend experience informed the order of actions, and my integration experience helped me treat access, session data and saving as distinct decisions."
        }
      ],
      "stages": [
        {
          "title": "Start with CSV",
          "text": "The first flow organized tracks locally, suggested a song and opened a saved chord chart or a search on the source site. This let me try the routine before connecting an account."
        },
        {
          "title": "Bring playlists into the library",
          "text": "The pilot grew from a preview into two choices in the same flow. Players can try tracks in a session or save titles and artists to the device's library."
        },
        {
          "title": "Keep progress across devices",
          "text": "Backup merging combines tracks and keeps the most recent practice date and highest proficiency level. When two saved chart links conflict, the player chooses which one to keep."
        }
      ],
      "result": "I can open JamHub, choose Play now and get to my saved chord chart or an external source. Song suggestions follow repertoire rules and filters. AI supported the development process.",
      "outcomes": [
        {
          "title": "From a suggestion to the chord chart",
          "text": "The selected song brings together the saved chart, shortcuts to two sources and a practice action."
        },
        {
          "title": "A deliberate import choice",
          "text": "Use for this session keeps the playlist temporary. Save to repertoire adds titles and artists to the local library and the next backup."
        },
        {
          "title": "Continuity across devices",
          "text": "Merging a backup keeps the current repertoire available and surfaces conflicting chart links for review."
        }
      ],
      "limits": "The public version reviewed was commit 3a38a76. Local changes to onboarding, removal of demo songs and naming imported lists were checked with test data. The latest flow still needs a real Spotify account check on Android and in the installed PWA. Full practice history and similar-artist discovery remain on the roadmap.",
      "links": [
        {
          "label": "Open JamHub",
          "href": "https://jamhub-web.pages.dev/"
        },
        {
          "label": "View source and documentation",
          "href": "https://github.com/NicolasSuzuki/jamhub-web"
        },
        {
          "label": "Read the ChatGPT planning conversation in Portuguese",
          "href": "https://chatgpt.com/share/6b0e398d-f6f4-83e8-999f-73d2948b7284"
        },
        {
          "label": "View UX review and verification notes",
          "href": "https://github.com/NicolasSuzuki/jamhub-web/blob/main/docs/ux-review.md"
        },
        {
          "label": "View the public version reviewed",
          "href": "https://github.com/NicolasSuzuki/jamhub-web/commit/3a38a76fd12c9b3aa63783ecca8262e28b718135"
        }
      ]
    }
  }
};
