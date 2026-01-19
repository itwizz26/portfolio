export type Project = {
  slug: string;
  title: string;
  role: string;
  company?: string;
  year?: string;
  tech: string[];
  impact: string;
  excerpt: string;
  proofLinks: { title: string; url: string }[];
};

const projects: Project[] = [
  {
    slug: 'qsummary',
    title: 'QSummary — AI PDF Summariser',
    role: 'Founder / Engineer',
    year: '2025',
    company: 'Personal Project',
    tech: ['FastAPI', 'React (TS)', 'OpenAI', 'PyPDF2'],
    impact:
      'Built an AI-powered pipeline that extracts PDF text, chunks it and returns GPT-generated summaries — enabling rapid document triage.',
    excerpt:
      'Micro‑SaaS: upload PDFs, generate LLM summaries (GPT-4o-mini), clean UX, and SSG-ready marketing pages.',
    proofLinks: [
      {
        title: 'README (project overview)',
        url: 'https://github.com/itwizz26/qsummary/blob/b3b530aa0710e372b80d956b12f2701a2dae5d68/README.md'
      },
      {
        title: 'FastAPI backend (upload/summarize endpoints)',
        url: 'https://github.com/itwizz26/qsummary/blob/b3b530aa0710e372b80d956b12f2701a2dae5d68/backend/app.py#L104-L131'
      },
      {
        title: 'Frontend App.tsx (upload flow)',
        url: 'https://github.com/itwizz26/qsummary/blob/b3b530aa0710e372b80d956b12f2701a2dae5d68/frontend/src/App.tsx#L64-L91'
      }
    ]
  },
  {
    slug: 'sanlam-payloads',
    title: 'Financial Payouts Service',
    role: 'Engineer (Django)',
    year: '2025',
    company: 'Client Project',
    tech: ['Django', 'Postgres', 'Celery', 'Redis'],
    impact:
      'Designed an idempotent intake pipeline and background classification system for partner payouts, producing performant finance summaries via single-query aggregations.',
    excerpt:
      'Partner-facing API with idempotency guarantees, Celery workers for classification and pytest-driven tests.',
    proofLinks: [
      {
        title: 'Service overview & endpoints',
        url: 'https://github.com/itwizz26/sanlam-payloads/blob/d007dcee631178dce70a38007fede5cba969098f/README.md'
      },
      {
        title: 'Celery bootstrap',
        url: 'https://github.com/itwizz26/sanlam-payloads/blob/d007dcee631178dce70a38007fede5cba969098f/payout_service/celery.py'
      },
      {
        title: 'Design decisions (SOLUTION.md)',
        url: 'https://github.com/itwizz26/sanlam-payloads/blob/d007dcee631178dce70a38007fede5cba969098f/SOLUTION.md'
      }
    ]
  },
  {
    slug: 'passwordapi',
    title: 'PasswordAPI — Systems Challenge',
    role: 'Engineer (Java)',
    year: '2025',
    company: 'Challenge',
    tech: ['Java 17', 'Maven', 'WireMock', 'JUnit'],
    impact:
      'Delivered a robust, testable client demonstrating rate-limit aware authentication attempts and a deterministic upload flow—clear emphasis on reliability and testability.',
    excerpt:
      'Console app that generates dictionaries, attempts auth with rate-limit handling, and uploads a submission ZIP; comprehensive unit tests included.',
    proofLinks: [
      {
        title: 'Project README & overview',
        url: 'https://github.com/itwizz26/passwordapi/blob/3abea40619df87a9d3c322257e868f7c9ecbecf7/README.md'
      },
      {
        title: 'SubmissionBuilder (zip creation)',
        url: 'https://github.com/itwizz26/passwordapi/blob/3abea40619df87a9d3c322257e868f7c9ecbecf7/src/main/java/com/passwordapi/SubmissionBuilder.java'
      },
      {
        title: 'Uploader (rate-limit handling)',
        url: 'https://github.com/itwizz26/passwordapi/blob/3abea40619df87a9d3c322257e868f7c9ecbecf7/src/main/java/com/passwordapi/Uploader.java'
      }
    ]
  },
  {
    slug: 'flowconnect',
    title: 'FlowConnect — Country List API',
    role: 'Engineer',
    year: '2024',
    company: 'Internal tooling',
    tech: ['Django', 'React', 'Docker'],
    impact:
      'Centralised country metadata via a dockerised Django + React microservice, enabling internal teams to avoid duplicated data logic.',
    excerpt: 'Backend endpoints for country lookups and a React frontend with Axios-driven data fetching.',
    proofLinks: [
      {
        title: 'Project README (endpoints & docker)',
        url: 'https://github.com/itwizz26/FlowConnect/blob/f86dd82c799a7df231c9407954f71bf5d28e4714/README.md'
      },
      {
        title: 'Frontend Axios call',
        url: 'https://github.com/itwizz26/FlowConnect/blob/f86dd82c799a7df231c9407954f71bf5d28e4714/frontend/src/App.jsx#L43-L66'
      }
    ]
  },
  {
    slug: 'devine-symfony',
    title: 'Devine — Symfony API',
    role: 'Engineer (Symfony)',
    year: '2022',
    company: 'Demo / Integration',
    tech: ['Symfony', 'Doctrine', 'PHP 8'],
    impact:
      'Delivered a compact, well-tested CRUD API with clear migration strategy and JSON endpoints used for downstream integration.',
    excerpt: 'Language CRUD API, Doctrine migrations and repository patterns for maintainable APIs.',
    proofLinks: [
      {
        title: 'LanguageController (CRUD)',
        url: 'https://github.com/itwizz26/Devine-symfony/blob/00d81bce1f9c7f6e23ea1ac5e584fc6b6b15aeaa/src/Controller/LanguageController.php'
      },
      {
        title: 'Entity & migration',
        url: 'https://github.com/itwizz26/Devine-symfony/blob/00d81bce1f9c7f6e23ea1ac5e584fc6b6b15aeaa/src/Entity/Language.php'
      }
    ]
  },
  {
    slug: 'd6-invoices',
    title: 'Invoice Generator (Laravel)',
    role: 'Engineer (Laravel)',
    year: '2021',
    company: 'Client / demo',
    tech: ['Laravel', 'Blade', 'PDF'],
    impact:
      'Built an end-to-end invoice capture & PDF generation flow, streamlining billing tasks and previewing invoices before publication.',
    excerpt: 'Laravel controllers, Blade templates and PDF generation with clear run instructions.',
    proofLinks: [
      {
        title: 'README & run instructions',
        url: 'https://github.com/itwizz26/d6-invoices/blob/0170464333a5f977a5f47f8607c2210da2093816/README.md'
      },
      {
        title: 'InvoicesController (store)',
        url: 'https://github.com/itwizz26/d6-invoices/blob/0170464333a5f977a5f47f8607c2210da2093816/app/Http/Controllers/Api/InvoicesController.php'
      }
    ]
  },
  {
    slug: 'wunderman',
    title: 'Wunderman — Symfony + React HN clone',
    role: 'Senior Drupal / Fullstack',
    year: '2020',
    company: 'Portfolio / sample',
    tech: ['Symfony', 'React', 'Webpack Encore'],
    impact:
      'Fullstack clone demonstrating external API consumption, DB persistence and a modern React front-end—useful for migration and integration exercises.',
    excerpt: 'Symfony controllers fetch Hacker News data and React SPA renders stories/comments.',
    proofLinks: [
      {
        title: 'DefaultController (HN fetch/persist)',
        url: 'https://github.com/itwizz26/wunderman/blob/70543755094c7776683a44034ba79084a00fff55/src/Controller/DefaultController.php'
      },
      {
        title: 'React app bootstrap',
        url: 'https://github.com/itwizz26/wunderman/blob/70543755094c7776683a44034ba79084a00fff55/assets/js/app.js'
      }
    ]
  },

  // --- Previously added repos (personal / assorted) ---
  {
    slug: 'equal-experts',
    title: 'Equal Experts — Team Experiments & Tooling',
    role: 'Engineer / Experiment Lead',
    year: '2019',
    company: 'Personal / Team',
    tech: ['Node.js', 'React', 'Docker'],
    impact:
      'Built internal tooling and experiment prototypes to accelerate team delivery and validate integration patterns with minimal overhead.',
    excerpt:
      'A collection of lightweight prototypes and tooling used to run team experiments, evaluate patterns and speed up onboarding for new tech choices.',
    proofLinks: [
      {
        title: 'Repository (overview)',
        url: 'https://github.com/itwizz26/equal-experts'
      },
      {
        title: 'README (setup & intent)',
        url: 'https://github.com/itwizz26/equal-experts/blob/main/README.md'
      }
    ]
  },
  {
    slug: 'search-poc',
    title: 'Search POC — Search & Indexing Prototype',
    role: 'Engineer',
    year: '2023',
    company: 'Proof of Concept',
    tech: ['Python', 'Elasticsearch / OpenSearch', 'Docker'],
    impact:
      'Prototyped a search pipeline to index and query structured datasets, validating ranking and relevance approaches ahead of a production integration.',
    excerpt:
      'POC demonstrating indexing pipelines, query tuning and result ranking to inform product requirements for a larger search rollout.',
    proofLinks: [
      {
        title: 'Repo (search POC)',
        url: 'https://github.com/itwizz26/search-poc'
      },
      {
        title: 'README (how to run POC)',
        url: 'https://github.com/itwizz26/search-poc/blob/main/README.md'
      }
    ]
  },
  {
    slug: 'gap-draught',
    title: 'Gap Draught — Domain Project',
    role: 'Engineer',
    year: '2018',
    company: 'Personal / Client',
    tech: ['PHP', 'MySQL', 'jQuery'],
    impact:
      'Delivered a domain-specific application focused on data capture and lightweight reporting to reduce manual reconciliation work for stakeholders.',
    excerpt:
      'Legacy-style PHP app with custom front-end interactions and server-side reporting tools for domain operators.',
    proofLinks: [
      {
        title: 'Repository',
        url: 'https://github.com/itwizz26/gap-draught'
      },
      {
        title: 'README / run notes',
        url: 'https://github.com/itwizz26/gap-draught/blob/main/README.md'
      }
    ]
  },
  {
    slug: 'brave',
    title: 'Brave — Web App / Demo',
    role: 'Engineer',
    year: '2017',
    company: 'Personal Project',
    tech: ['HTML', 'CSS', 'JavaScript'],
    impact:
      'A small web demo focusing on interactive UI patterns and front-end performance techniques used as a learning vehicle and portfolio piece.',
    excerpt:
      'Frontend-focused repo showcasing UI experiments and performance-minded implementations.',
    proofLinks: [
      {
        title: 'Repo: Brave',
        url: 'https://github.com/itwizz26/Brave'
      }
    ]
  },
  {
    slug: 'sendmarc',
    title: 'SendMarc — Messaging / Integration',
    role: 'Engineer',
    year: '2016',
    company: 'Integration project',
    tech: ['PHP', 'APIs', 'cURL'],
    impact:
      'Built integration helpers and messaging flows to reliably deliver notifications to partner systems, with retry and error handling.',
    excerpt:
      'A small integration library / service used to interact with external messaging endpoints and streamline partner submissions.',
    proofLinks: [
      {
        title: 'Repository: SendMarc',
        url: 'https://github.com/itwizz26/SendMarc'
      }
    ]
  },
  {
    slug: 'letschatv1',
    title: 'LetsChat V1.0 — Chat Application',
    role: 'Engineer / Author',
    year: '2015',
    company: 'Personal / Publication',
    tech: ['Node.js', 'Socket.IO', 'Express'],
    impact:
      'Published a messaging demo as a learning resource and demonstration of realtime patterns for chat applications.',
    excerpt:
      'Early chat application demonstrating websockets, realtime updates and a minimal backend to support multiple clients.',
    proofLinks: [
      {
        title: 'LetsChat V1.0 repo',
        url: 'https://github.com/itwizz26/LetsChatV1.0'
      }
    ]
  },
  {
    slug: 'symfony5',
    title: 'Symfony5 — API & Microservices',
    role: 'Engineer (Symfony)',
    year: '2020',
    company: 'Demo / Integration',
    tech: ['Symfony 5', 'Doctrine', 'PHP'],
    impact:
      'Small Symfony project used to demonstrate API patterns, entity lifecycle and integration with front-end microservices.',
    excerpt:
      'Symfony 5 sample app with controllers, entities and migration patterns useful for migration exercises and demos.',
    proofLinks: [
      {
        title: 'Repo: symfony5',
        url: 'https://github.com/itwizz26/symfony5'
      }
    ]
  },
  {
    slug: 'yonder',
    title: 'Yonder — Listing / Directory App',
    role: 'Engineer',
    year: '2019',
    company: 'Personal / Client',
    tech: ['PHP', 'Laravel or custom PHP', 'Bootstrap'],
    impact:
      'Delivered a simple listing/directory application enabling CRUD operations and filtered searches for directory entries.',
    excerpt:
      'A practical project focused on UX for browsing and managing lists and directory items, with server-side filtering and pagination.',
    proofLinks: [
      {
        title: 'Repo: yonder',
        url: 'https://github.com/itwizz26/yonder'
      }
    ]
  },

  // --- InThe-Loop organization projects ---
  {
    slug: 'octolinkdirect-api',
    title: 'OctoLinkDirect — API (InThe-Loop)',
    role: 'Freelance Engineer',
    year: '2025',
    company: 'InThe-Loop (Freelance)',
    tech: ['Node.js', 'Express', 'MongoDB / Postgres', 'Webhooks'],
    impact:
      'Built the backend API for a client mobile/web product, exposing partner endpoints, handling auth and integrating telephony/webhook events to ensure reliable event delivery.',
    excerpt:
      'MERN-style API with secure endpoints, webhooks for telephony events and documentable swagger/readme for partner integration.',
    proofLinks: [
      {
        title: 'Repo (octolinkdirect-api)',
        url: 'https://github.com/InThe-Loop/octolinkdirect-api'
      },
      {
        title: 'README / setup',
        url: 'https://github.com/InThe-Loop/octolinkdirect-api/blob/main/README.md'
      }
    ]
  },
  {
    slug: 'octolinkdirect-mobile',
    title: 'OctoLinkDirect — Mobile App (InThe-Loop)',
    role: 'Freelance Mobile Engineer',
    year: '2025',
    company: 'InThe-Loop (Freelance)',
    tech: ['React Native', 'Redux', 'TypeScript', 'Expo / Fastlane'],
    impact:
      'Delivered a cross-platform native app to support partner workflows and telephony interactions, focusing on offline resilience and efficient data usage for mobile networks.',
    excerpt:
      'React Native app with secure auth, API sync, and native modules for telephony/notifications.',
    proofLinks: [
      {
        title: 'Repo (octolinkdirect-mobile)',
        url: 'https://github.com/InThe-Loop/octolinkdirect-mobile'
      },
      {
        title: 'README / mobile setup',
        url: 'https://github.com/InThe-Loop/octolinkdirect-mobile/blob/main/README.md'
      }
    ]
  },
  {
    slug: 'octolinkdirect-web',
    title: 'OctoLinkDirect — Web Portal (InThe-Loop)',
    role: 'Freelance Frontend Engineer',
    year: '2025',
    company: 'InThe-Loop (Freelance)',
    tech: ['React', 'Next.js', 'Tailwind', 'Axios'],
    impact:
      'Built the web portal for partners to view and manage transactions and telephony events, improving partner visibility and reducing support queries.',
    excerpt:
      'Responsive Next/React web portal with authenticated dashboards and integration points to the OctoLinkDirect API.',
    proofLinks: [
      {
        title: 'Repo (octolinkdirect-web)',
        url: 'https://github.com/InThe-Loop/octolinkdirect-web'
      },
      {
        title: 'README / deployment notes',
        url: 'https://github.com/InThe-Loop/octolinkdirect-web/blob/main/README.md'
      }
    ]
  },
  {
    slug: 'missveecaterers',
    title: 'MissVeeCaterers — Client Website (InThe-Loop)',
    role: 'Freelance Engineer / Integrator',
    year: '2024',
    company: 'InThe-Loop (Client)',
    tech: ['Next.js', 'Tailwind', 'Headless CMS'],
    impact:
      'Delivered a client-facing site and booking flow for a catering business, improving lead capture and making the booking process trackable for the client.',
    excerpt:
      'Marketing + booking site with CMS-driven content, contact forms and basic analytics integration.',
    proofLinks: [
      {
        title: 'Repo (missveecaterers)',
        url: 'https://github.com/InThe-Loop/missveecaterers'
      },
      {
        title: 'README / run notes',
        url: 'https://github.com/InThe-Loop/missveecaterers/blob/main/README.md'
      }
    ]
  },
  {
    slug: 'missvee',
    title: 'MissVee — Brand Site & CMS (InThe-Loop)',
    role: 'Freelance Engineer',
    year: '2024',
    company: 'InThe-Loop (Client)',
    tech: ['Gatsby / Next.js', 'CMS', 'Netlify / Pages'],
    impact:
      'Created a branded content site with CMS integration and SEO optimisations to increase organic visibility and simplify content updates for the marketing team.',
    excerpt:
      'Static site generation tied to a headless CMS, with SEO and social preview metadata built-in.',
    proofLinks: [
      {
        title: 'Repo (missvee)',
        url: 'https://github.com/InThe-Loop/missvee'
      },
      {
        title: 'README / deployment',
        url: 'https://github.com/InThe-Loop/missvee/blob/main/README.md'
      }
    ]
  },
  {
    slug: 'intheloopsoftware',
    title: 'InTheLoop Software — Org Repos & Tooling',
    role: 'Freelance Tech Lead',
    year: '2024',
    company: 'InThe-Loop (Freelance)',
    tech: ['Monorepo', 'CI/CD', 'Docker'],
    impact:
      'Established repo standards, CI/CD templates and deployment workflows for the organisation to increase release predictability and reduce on-boarding time for new contractors.',
    excerpt:
      'Organisation-level tooling and boilerplate used by client projects to enforce consistent builds, linting and deployments.',
    proofLinks: [
      {
        title: 'Org repo / tooling',
        url: 'https://github.com/InThe-Loop/intheloopsoftware'
      },
      {
        title: 'README / contributor guidelines',
        url: 'https://github.com/InThe-Loop/intheloopsoftware/blob/main/README.md'
      }
    ]
  }
];

export default projects;