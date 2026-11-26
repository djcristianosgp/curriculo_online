const portfolioData = {
  nome: 'Cristiano Grobério',
  cargo: 'Desenvolvedor de Software',
  localizacao: 'São Gabriel da Palha, Espírito Santo, Brasil.',
  contatos: {
    telefone: '(27) 99999-2823',
    email: 'djcristiano.sqp@hotmail.com',
    linkedin: 'https://www.linkedin.com/in/cristiano-groberio',
    github: 'https://github.com/djcristianosgp',
  },
  sobre:
    'Desenvolvedor de Software com mais de 3 anos em desenvolvimento .NET e histórico sólido no setor de software ERP. Atuo com C#, ASP.NET MVC, DevExpress e SQL Server na construção e manutenção de sistemas de gestão empresarial. Tenho vivência em todo o ciclo de produto, do suporte técnico e QA ao desenvolvimento de features, o que me dá uma visão prática de negócios. Também construo projetos em React, TypeScript, C++20, Supabase (arquiteturas SaaS multi-tenant com RLS), pipelines de dados abertos, observabilidade de rede e servidores MCP (Model Context Protocol) integrados a agentes de IA — como NetPulse Map, PreçoBrasil, Margix BI Hub, Games.io e iViajei. Busco posições onde possa atuar com .NET, Inteligência de Negócios ou desenvolvimento Full Stack.',
  conhecimentos: [
    'C#',
    '.NET (Framework, .NET 6+)',
    'ASP.NET MVC',
    'Windows Forms',
    '.NET MAUI',
    'DevExpress',
    'C++20',
    'Node.js / Serverless (Vercel)',
    'APIs REST',
    'Integração com APIs externas',
    'Desenvolvimento de Sistemas Desktop',
    'React',
    'TypeScript',
    'JavaScript',
    'Tailwind CSS',
    'Vite',
    'HTML',
    'CSS',
    'Desenvolvimento Web Full Stack',
    'SQL Server',
    'PostgreSQL',
    'Supabase (RLS & RPCs)',
    'SQLite (WAL / FTS5)',
    'Firebird',
    'Modelagem de Banco de Dados',
    'Git',
    'CI/CD (GitHub Actions)',
    'Docker (básico/intermediário)',
    'Arquitetura de Software (boas práticas)',
    'Vitest',
    'Playwright (E2E)',
    'Automação com Selenium',
    'MCP (Model Context Protocol)',
    'Engenharia de Agentes de IA',
    'Copilot',
    'Claude',
    'Antigravity (ferramentas de IA)',
  ],
  projetos: [
    {
      titulo: 'NetPulse Map (v2.0)',
      descricao:
        'Plataforma multiplataforma de observabilidade e segurança de rede em C++20 com SQLite WAL, engine de qualidade (percentis P50–P99, jitter, packet loss), traceroute com diff de rotas, Multi-WAN, discovery e topologia LAN interativa, segurança RBAC/TLS/CSRF, Modo NOC, Prometheus /metrics, OpenAPI 3.0.3 e 23 suítes de testes. Stack: C++20, SQLite WAL, Canvas 2D, CMake, GitHub Actions.',
      link_github: 'https://github.com/djcristianosgp/netpulse-map',
    },
    {
      titulo: 'PreçoBrasil',
      descricao:
        'Observatório nacional open-source (MIT) de preços com mapa coroplético Brasil → 5.571 municípios (IBGE) e integração com 8 fontes oficiais (ANP, ANVISA/CMED com 10,8k EANs em 100 shards, ANEEL, CONAB, SINAPI, DIEESE, BCB Dólar PTAX e auditor NFC-e). Pipeline diário automatizado via GitHub Actions e >96% de cobertura de testes. Stack: React, TypeScript, Vite, Tailwind CSS, Recharts, Vitest.',
      link_github: 'https://github.com/djcristianosgp/preco-brasil',
    },
    {
      titulo: 'Margix BI Hub',
      descricao:
        'Plataforma corporativa de BI, gestão comercial e financeiro com MCP Server v2.0 (@modelcontextprotocol/sdk, Streamable HTTP + STDIO, Serverless na Vercel, governança em 3 níveis e isolamento multi-tenant), motor de cotações com proposta pública, integração Asaas, impressão A4 e 196 testes automatizados. Stack: React, TypeScript, Tailwind CSS, Supabase (RLS/RPCs), MCP SDK, Vitest.',
      link_demo: 'https://margix.vercel.app/',
    },
    {
      titulo: 'Games.io',
      descricao:
        'Portal monorepo (npm workspaces) com 10 jogos web autorais (incluindo 8-Bit Legends, Forca Diária com banco offline de 5.000 palavras PT-BR, jogos com física determinística 120Hz e IA evolutiva para NPCs), comunicação via postMessage, motor de recomendação e auditoria mobile E2E em Playwright. Stack: React, TypeScript, Vite, Phaser 3, Canvas 2D, Tailwind CSS, Vitest, Playwright.',
      link_github: 'https://github.com/djcristianosgp/games-io',
      link_demo: 'https://games-io-coral.vercel.app/',
    },
    {
      titulo: 'iViajei',
      descricao:
        'App para viagens em grupo com divisão de gastos, agrupamento por casal, acertos diretos por pagador, despesas retroativas, checklist colaborativo, lugares, ranking, landing pages e painel administrativo. Stack: React, TypeScript, Vite, Tailwind CSS, Supabase, RLS, SEO e regras de negócio financeiras.',
      link_demo: 'https://iviajei.vercel.app/',
    },
    {
      titulo: 'Winget Wizard',
      descricao:
        'Ferramenta web para gerar scripts de instalação de pacotes via Windows Package Manager (winget). Stack: React, TypeScript, Vite, Shadcn/UI, Tailwind CSS. Deploy na Vercel com CI via GitHub Actions.',
      link_github: 'https://github.com/djcristianosgp/winget-wizard',
      link_demo: 'https://winget-wizard.vercel.app/',
    },
    {
      titulo: 'QuickSetup',
      descricao:
        'CLI visual para acelerar o onboarding técnico de novos ambientes de desenvolvimento, configurando ferramentas e dependências com um único fluxo. Stack: React, TypeScript.',
      link_demo: 'https://quicksetup.vercel.app/',
    },
    {
      titulo: 'Agro ES Connect',
      descricao:
        'Plataforma de conexão entre produtores rurais e compradores do agronegócio capixaba, com catálogo de produtos e formulário de contato. Stack: React, Tailwind CSS.',
      link_demo: 'https://agro-es-connect.vercel.app/',
    },
    {
      titulo: 'Atual Etiqueta',
      descricao:
        'Solução para geração e gerenciamento de etiquetas com impressão direta via browser. Interface objetiva e sem dependências pesadas. Stack: HTML, CSS, JavaScript.',
      link_demo: 'https://atual-etiqueta.vercel.app/',
    },
    {
      titulo: 'Modal de Help',
      descricao:
        'Componente reutilizável acoplável a qualquer tela, que centraliza documentação em vídeo, áudio e texto, registra histórico de atualizações e oferece canal de feedback ao usuário. Stack: HTML, CSS, JavaScript vanilla.',
      link_github: 'https://github.com/djcristianosgp/modelo_modal_helper',
      link_demo: 'https://modelo-modal-helper.vercel.app/',
    },
  ],
  prototipos: [
    {
      titulo: 'Reservix',
      descricao:
        'SaaS multi-tenant de agendamentos com isolamento estrito via Supabase RLS, gestão de planos e assinaturas com enforcement por triggers SQL, painel Master Admin (MRR), vitrine pública por cidade e 65 testes automatizados. Stack: React, TypeScript, Vite, Tailwind CSS, Supabase (RLS/RPCs), Vitest.',
    },
    {
      titulo: 'Vitrine Sync',
      descricao:
        'Plataforma SaaS multi-tenant com portal isolado para lojistas (/loja), painel administrativo, Supabase com RLS e API Serverless na Vercel. Stack: React, TypeScript, Vite, Tailwind CSS, Supabase, Vercel Serverless.',
    },
    {
      titulo: 'Cliente 360',
      descricao:
        'Protótipo de visão unificada de clientes, consolidando histórico de compras, tickets de suporte e dados cadastrais em um único painel. Conceito inspirado em CRM analítico. Stack: React, Tailwind CSS.',
      link_demo: 'https://cliente360-ruddy.vercel.app/',
    },
    {
      titulo: 'Easy Condominium Hub',
      descricao:
        'Protótipo de portal condominial com gestão de chamados, reservas de espaços, comunicados e controle de acesso. Proposta de produto SaaS para administradoras. Stack: React, Tailwind CSS.',
      link_demo: 'https://easycondominiumhub.vercel.app/',
    },
    {
      titulo: 'Gov Connect',
      descricao:
        'Protótipo de portal de serviços públicos digitais com fluxo de autenticação, solicitações e acompanhamento de processos. Exploração de UX para serviços governamentais. Stack: React, Tailwind CSS.',
      link_demo: 'https://gov-connect-five.vercel.app/',
    },
    {
      titulo: 'Insight Hub',
      descricao:
        'Protótipo de frontend corporativo para dashboards e fluxos ERP, com foco em CRUDs complexos, formulários, módulos financeiros e padrões enterprise. Stack: React, TypeScript, UmiJS, Ant Design, ProTable e i18n pt-BR.',
    },
    {
      titulo: 'NetGrid',
      descricao:
        'PWA para documentação e visualização de infraestrutura de rede com mapa interativo, importação Omada, modo técnico e testes automatizados. Stack: React 18, TypeScript, Vite, shadcn/ui, Tailwind CSS, Zustand, Zod e Recharts.',
      link_demo: 'https://netgrid-teal.vercel.app/auth/login',
    },
    {
      titulo: 'Service Hub Pro',
      descricao:
        'Protótipo de central de serviços B2B com dashboard de demandas, SLA e relatórios de atendimento. Conceito para empresas que gerenciam múltiplos clientes/contratos. Stack: React, Tailwind CSS.',
      link_demo: 'https://service-hub-pro.vercel.app/',
    },
    {
      titulo: 'Vitrine Premiada',
      descricao:
        'Protótipo de plataforma de campanhas com mecânica de pontos e premiação para equipes de vendas. Exploração de gamificação aplicada ao varejo. Stack: React, Tailwind CSS.',
      link_demo: 'https://vitrine-premiada.vercel.app/',
    },
  ],
  formacao: [
    {
      titulo: 'Análise e Desenvolvimento de Sistemas',
      instituicao: 'Univirtus',
      periodo: '2016 - 2018',
      status: 'Concluído',
    },
  ],
  cursos_extras: [
    '.NET MAUI - Crie Apps para Android, iOS, Mac e Windows',
    'Curso de ASP.NET Core MVC - Criando um Site do Zero (NET 6)',
    'Animação de Logo Profissional - iniciante ao avançado',
    'Acelerador de Carreira com Power BI',
    'Edição de Vídeos no DaVinci Resolve 16 para Iniciantes',
    'Xamarin 2016 - Desenvolvimento para Android, iOS e WP',
    'Testes funcionais com Selenium WebDriver: Do básico ao GRID',
  ],
  experiencias_profissionais: [
    {
      cargo: 'Desenvolvedor / QA e Gestão de Protótipos (Atual +)',
      empresa: 'Atual Sistemas',
      periodo: 'nov de 2025 - o momento',
      duracao: 'Atual',
      local: 'São Gabriel da Palha, Espírito Santo, Brasil',
      competencias: 'ERP Web, Testes de Sistema, Gestão, Prototipação',
      descricao:
        'Atuação no desenvolvimento do Atual +, o ERP web da empresa. Responsável por testes do sistema, gestão e criação de protótipos para evolução contínua dos módulos do ERP.',
    },
    {
      cargo: 'Desenvolvedor de software',
      empresa: 'RG System Tecnologia em Software',
      periodo: 'jul de 2022 - set de 2025',
      duracao: '3 anos e 2 meses',
      local: 'São Gabriel da Palha, Espírito Santo, Brasil',
      competencias: 'Inteligência de negócios (BI), Relatórios e análises, C#, DevExpress',
      descricao:
        'Desenvolvimento e manutenção de módulos em C# e ASP.NET MVC para sistema ERP voltado ao segmento de varejo e distribuição. Criação de relatórios analíticos com DevExpress, otimização de queries em SQL Server e PostgreSQL, e automação de testes com Selenium. Participação ativa em todo o ciclo de entrega, desde o levantamento de requisitos junto ao cliente até deploy em produção.',
    },
    {
      cargo: 'Analista de suporte',
      empresa: 'RG System Tecnologia em Software',
      periodo: 'nov de 2020 - jul de 2022',
      duracao: '1 ano e 9 meses',
      local: 'São Gabriel da Palha, Espírito Santo, Brasil',
      descricao:
        'Atendimento técnico a clientes do sistema ERP, diagnóstico e resolução de incidentes em banco de dados (SQL Server, Firebird, PostgreSQL) e suporte a implantações. Documentação de processos e criação de scripts de correção de dados, o que levou à migração para a equipe de desenvolvimento.',
    },
    {
      cargo: 'Supervisor de controle de qualidade',
      empresa: 'Atual Sistemas',
      periodo: 'mar de 2020 - nov de 2020',
      duracao: '9 meses',
      local: 'São Gabriel da Palha, Espírito Santo, Brasil',
      descricao:
        'Coordenação do processo de QA para novas versões do sistema de gestão, definição de casos de teste, liderança de equipe de testadores e reporte de bugs com priorização por criticidade. Responsável pela aprovação do build antes de cada release para clientes.',
    },
    {
      cargo: 'Software Tester',
      empresa: 'Atual Sistemas',
      periodo: 'abr de 2017 - mar de 2020',
      duracao: '3 anos',
      local: 'São Gabriel da Palha, Espírito Santo, Brasil',
      descricao:
        'Execução de testes funcionais, regressivos e exploratórios em sistema ERP de gestão comercial. Automação de fluxos críticos com Selenium WebDriver. Criação e manutenção de suítes de teste, contribuindo para a redução de bugs em produção.',
    },
    {
      cargo: 'Empresário',
      empresa: 'Atual Sistemas Franquia Pancas',
      periodo: 'jun de 2011 - abr de 2017',
      duracao: '5 anos e 11 meses',
      local: 'Pancas, Espírito Santo, Brasil',
      descricao:
        'Gestão completa de franquia de software de gestão empresarial: prospecção, implantação, treinamento e suporte a clientes do setor de varejo. Responsável por toda a operação comercial e técnica da unidade, com carteira ativa de clientes na região de Pancas/ES.',
    },
    {
      cargo: 'Consultor Técnico',
      empresa: 'Atual Sistemas',
      periodo: 'ago de 2009 - mai de 2011',
      duracao: '1 ano e 10 meses',
      local: 'São Gabriel da Palha, Espírito Santo, Brasil',
      descricao:
        'Implantação e configuração do sistema ERP em clientes da região. Treinamento de usuários finais, parametrização de módulos fiscais e financeiros e suporte pós-implantação.',
    },
    {
      cargo: 'Consultor em Informática',
      empresa: 'Objetiva Soluções',
      periodo: 'mar de 2008 - jun de 2009',
      duracao: '1 ano e 4 meses',
      local: 'São Gabriel da Palha, Espirito Santo, Brasil',
      descricao:
        'Consultoria e suporte técnico em hardware, redes e software para pequenas e médias empresas da região. Instalação de sistemas operacionais, configuração de redes e suporte a usuários.',
    },
    {
      cargo: 'Vendedor / Escritório',
      empresa: 'Peg-Pag',
      periodo: 'jan de 2007 - mar de 2008',
      duracao: '1 ano e 3 meses',
      local: 'São Gabriel da Palha, Espírito Santo, Brasil',
      descricao:
        'Atendimento ao cliente, negociação comercial e rotinas administrativas de escritório, incluindo controle de estoque e emissão de notas fiscais.',
    },
    {
      cargo: 'Estágio COEP',
      empresa: 'Caixa Economica Federal',
      periodo: 'jan de 2005 - dez de 2006',
      duracao: '2 anos',
      local: 'São Gabriel da Palha, Espírito Santo, Brasil',
      descricao:
        'Estágio administrativo com atendimento ao público, auxiliando nas operações de agência e atendimento a beneficiários de programas sociais.',
    },
  ],
};

export default portfolioData;
