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
      "intro": "Criei o JamHub para escolher uma música e chegar à cifra quando pego o violão. Conforme o app cresceu, passei a organizar o trabalho no Codex por função, com gestão de sprints, design, crítica, implementação e QA. A IA escreveu a maior parte do código. Eu defini o produto, escolhi as soluções de interface, orientei as mudanças, revisei e testei.",
      "role": "Concepção do produto, prioridades de sprint, decisões de interface mobile, orientação da implementação com IA, revisão, testes e autorização das publicações.",
      "status": "Aplicativo em produção · React, TypeScript e Vite",
      "stack": [
        "React",
        "TypeScript",
        "Vite",
        "CSS",
        "OAuth PKCE",
        "Cloudflare Pages"
      ],
      "liveUrl": "https://jamhub-web.pages.dev/",
      "productImages": [
        {
          "src": "/cases/jamhub/home.webp",
          "width": 1440,
          "height": 900,
          "title": "Escolha da música",
          "alt": "Início do JamHub com opções para tocar, aprender ou revisar e um temporizador de ensaio",
          "text": "Com o repertório de demonstração, dá para pedir uma sugestão e definir o tempo de ensaio."
        },
        {
          "src": "/cases/jamhub/detail.webp",
          "width": 1440,
          "height": 900,
          "title": "Biblioteca",
          "alt": "Biblioteca do JamHub com busca, filtros e links para cifras",
          "text": "A biblioteca reúne 39 músicas de exemplo em três grupos. Cada faixa tem um atalho para a cifra."
        }
      ],
      "aiProcess": [
        {
          "title": "Organizei o trabalho por função",
          "text": "Criei conversas no Codex para explorar ideias, criticar o produto, discutir design, implementar e testar. Usei a gestão de sprints para reunir os pareceres, definir critérios de aceite e encaminhar tarefas ao desenvolvimento."
        },
        {
          "title": "Comparei alternativas no celular",
          "text": "Pedi três opções para cada parte do Início. Escolhi uma linha de música com contexto, um painel que mostra primeiro a cifra e uma barra móvel com duas ações claras: abrir a ficha ou ir direto à favorita."
        },
        {
          "title": "Transformei atrito em critério de aceite",
          "text": "Pedi à revisão crítica que testasse como uma pessoa leiga com pressa para tocar. O parecer reproduziu três ações até a busca externa. Levei o achado para a sprint, com caminho definido para favorita, catálogo e busca, além de foco e toque em telas estreitas."
        },
        {
          "title": "Validei antes de publicar",
          "text": "Separei a implementação da rodada de QA. Usei os resultados do navegador e da suíte automatizada para revisar a entrega e autorizei as publicações. Acrescentei uma função de revisão do diff para mudanças com risco de regressão ou perda de dados."
        }
      ],
      "stages": [
        {
          "title": "Começar pela rotina de tocar",
          "text": "CSV, repertório local e links de cifras deram forma ao primeiro fluxo. A integração com Spotify passou a oferecer uso temporário ou salvamento explícito de título e artista."
        },
        {
          "title": "Transformar prática em histórico",
          "text": "A tela Sua evolução passou a mostrar prática por dia, sequências e resumos. O backup v2 ganhou o histórico, e a importação continuou aceitando arquivos v1."
        },
        {
          "title": "Planejar como recuperar o repertório",
          "text": "Uma revisão crítica simulou a biblioteca corrompida e encontrou a recuperação bloqueada. O fluxo publicado guarda e confere uma cópia do original antes de restaurar um backup compatível."
        },
        {
          "title": "Medir o filtro com 5.000 músicas",
          "text": "Na versão de demonstração que preparei para o workshop da B3, o navegador gastava tempo renderizando milhares de linhas. Com páginas de 100 linhas e memoização do resultado filtrado, o P95 no desktop caiu de 712,8 para 36,8 ms, abaixo da meta de 200 ms. O QA também conferiu se a seleção de 150 músicas se mantinha entre páginas."
        }
      ],
      "result": "O JamHub reúne escolha de música, acesso à cifra, prática e backup em um aplicativo publicado. As revisões passaram a orientar entregas específicas, com critérios para validar navegação no celular e preservação de dados.",
      "outcomes": [
        {
          "title": "Até dois toques até a cifra ou a busca",
          "text": "Nos cenários com toque emulado, Tocar agora passou a levar à cifra salva, ao catálogo ou à busca preenchida em até dois toques. A seleção do resultado externo fica a cargo de quem toca."
        },
        {
          "title": "Histórico que viaja com o backup",
          "text": "O backup v2 inclui o histórico de prática. Arquivos v1 continuam restauráveis, e a recuperação de dados corrompidos preserva uma cópia do conteúdo original antes da gravação."
        }
      ],
      "limits": "A revisão do case conferiu o build público b040524. Os testes de navegador usam repertório de exemplo e toque emulado. O aceite do fluxo mais recente no Android físico, no PWA instalado, com TalkBack e com uma conta Spotify real continua pendente.",
      "links": [
        {
          "label": "Abrir o JamHub",
          "href": "https://jamhub-web.pages.dev/"
        },
        {
          "label": "Ver o código do projeto",
          "href": "https://github.com/NicolasSuzuki/jamhub-web"
        },
        {
          "label": "Ler a conversa inicial de planejamento",
          "href": "https://chatgpt.com/share/6b0e398d-f6f4-83e8-999f-73d2948b7284"
        },
        {
          "label": "Ver a melhoria do fluxo de cifras",
          "href": "https://github.com/NicolasSuzuki/jamhub-web/commit/493521c06a3975a886072a91629bc1256d8cc673"
        },
        {
          "label": "Ver o histórico de prática e backup v2",
          "href": "https://github.com/NicolasSuzuki/jamhub-web/commit/dad1d6d11907f6083cdf90ab9ac6708530469e6c"
        },
        {
          "label": "Ver a recuperação da biblioteca",
          "href": "https://github.com/NicolasSuzuki/jamhub-web/commit/b04052445238cd9b686d48510c66a12e9be4eacf"
        },
        {
          "label": "Consultar o roteiro de testes",
          "href": "https://github.com/NicolasSuzuki/jamhub-web/blob/b04052445238cd9b686d48510c66a12e9be4eacf/docs/testing.md"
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
      "intro": "I built JamHub to pick a song and get to the chord chart when I pick up my guitar. As the app grew, I organized the Codex work by role, with sprint planning, design, critique, implementation and QA. AI wrote most of the code. I defined the product, chose interface approaches, guided changes, reviewed and tested.",
      "role": "Product concept, sprint priorities, mobile interface decisions, guidance for AI-assisted implementation, review, testing and release approval.",
      "status": "Live application · React, TypeScript and Vite",
      "stack": [
        "React",
        "TypeScript",
        "Vite",
        "CSS",
        "OAuth PKCE",
        "Cloudflare Pages"
      ],
      "liveUrl": "https://jamhub-web.pages.dev/",
      "productImages": [
        {
          "src": "/cases/jamhub/home.webp",
          "width": 1440,
          "height": 900,
          "title": "Choosing a song",
          "alt": "JamHub home screen with play, learn and review options and a practice timer",
          "text": "With the demo repertoire, you can get a song suggestion and set a practice timer."
        },
        {
          "src": "/cases/jamhub/detail.webp",
          "width": 1440,
          "height": 900,
          "title": "Library",
          "alt": "JamHub library with search, filters and chord chart links",
          "text": "The library organizes 39 sample songs into three groups. Each track links to its chord chart."
        }
      ],
      "aiProcess": [
        {
          "title": "I organized the work by role",
          "text": "I set up separate Codex chats to explore ideas, critique the product, discuss design, implement and test. I used sprint planning to bring those perspectives together, define acceptance criteria and brief development."
        },
        {
          "title": "I compared mobile alternatives",
          "text": "I asked for three options for each part of the home screen. I chose a track row with context, a panel that puts the chart first and a mobile bar with two clear actions for opening the track details or the saved chart."
        },
        {
          "title": "I turned friction into acceptance criteria",
          "text": "I asked the reviewer to test as a first-time player in a hurry. The review reproduced three actions to reach external search. I brought the finding into the sprint, with separate paths for favorites, catalog links and search, plus focus and touch checks on narrow screens."
        },
        {
          "title": "I checked the work before release",
          "text": "I kept implementation and QA in separate chats. I used browser results and the automated suite to review the delivery and approved releases. I added a diff review role for changes with a risk of regressions or data loss."
        }
      ],
      "stages": [
        {
          "title": "Start with the playing routine",
          "text": "CSV, a local repertoire and chord-chart links formed the first flow. Spotify integration later added temporary use and an explicit option to save titles and artists."
        },
        {
          "title": "Keep a practice history",
          "text": "The progress screen added daily practice, streaks and summaries. Backup v2 includes the history, and the importer still accepts v1 files."
        },
        {
          "title": "Plan for library recovery",
          "text": "A critical review simulated a corrupt library and found that recovery was blocked. The released flow saves and checks a copy of the original data before restoring a compatible backup."
        },
        {
          "title": "Measure filtering with 5,000 songs",
          "text": "In the demo I prepared for a B3 workshop, the browser spent most of its time rendering thousands of rows. With 100 rows per page and memoized filter results, desktop P95 fell from 712.8 to 36.8 ms, below the 200 ms target. QA also checked that 150 songs stayed selected across pages."
        }
      ],
      "result": "JamHub brings song selection, chord charts, practice and backups into a published application. The reviews informed specific releases, with criteria for mobile navigation and data preservation.",
      "outcomes": [
        {
          "title": "Up to two taps to a chart or search",
          "text": "In emulated touch scenarios, Play now reached the saved chart, catalog link or prefilled search in up to two taps. The player selects any external search result."
        },
        {
          "title": "Practice history travels with backups",
          "text": "Backup v2 includes practice history. V1 files are still restorable, and recovery preserves a copy of corrupt original data before writing the replacement."
        }
      ],
      "limits": "The case review verified public build b040524. Browser checks use sample repertoire and emulated touch. Acceptance of the latest flow on a physical Android device, in the installed PWA, with TalkBack and with a real Spotify account is pending.",
      "links": [
        {
          "label": "Open JamHub",
          "href": "https://jamhub-web.pages.dev/"
        },
        {
          "label": "View the project source",
          "href": "https://github.com/NicolasSuzuki/jamhub-web"
        },
        {
          "label": "Read the initial planning conversation in Portuguese",
          "href": "https://chatgpt.com/share/6b0e398d-f6f4-83e8-999f-73d2948b7284"
        },
        {
          "label": "View the improved chord-chart flow",
          "href": "https://github.com/NicolasSuzuki/jamhub-web/commit/493521c06a3975a886072a91629bc1256d8cc673"
        },
        {
          "label": "View practice history and backup v2",
          "href": "https://github.com/NicolasSuzuki/jamhub-web/commit/dad1d6d11907f6083cdf90ab9ac6708530469e6c"
        },
        {
          "label": "View library recovery",
          "href": "https://github.com/NicolasSuzuki/jamhub-web/commit/b04052445238cd9b686d48510c66a12e9be4eacf"
        },
        {
          "label": "Read the test plan",
          "href": "https://github.com/NicolasSuzuki/jamhub-web/blob/b04052445238cd9b686d48510c66a12e9be4eacf/docs/testing.md"
        }
      ]
    }
  }
};
