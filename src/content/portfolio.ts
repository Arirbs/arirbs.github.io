import { portfolioSchema } from "./schema.ts";
import { site } from "./site.ts";

export const portfolio = portfolioSchema.parse({
  profile: {
    name: "Ariane Rocha",
    position:
      "Tecnologia, desenvolvimento de software, dados e inteligência artificial.",
    tagline:
      "Transformo desafios de negócio em soluções tecnológicas, conectando desenvolvimento, análise e experiência do usuário.",
    biography: [
      "Minha trajetória passa por vendas B2B e atendimento ao cliente. Foi nesse contato com pessoas e operações que aprendi a escutar, entender o contexto de um problema e enxergar o que uma solução precisa resolver na prática.",
      "Hoje levo essa visão para projetos de tecnologia. Trabalho com análise de requisitos, testes e melhorias de usabilidade em iniciativas colaborativas, enquanto aprofundo meus conhecimentos em dados, desenvolvimento de aplicações e inteligência artificial.",
    ],
    portrait: {
      src: "/assets/retrato.webp",
      small: "/assets/retrato-192.webp",
      alt: "Retrato profissional do portfólio de Ariane Rocha",
      width: 384,
      height: 512,
    },
    github: "https://github.com/Arirbs",
    linkedin:
      "https://www.linkedin.com/in/ariane-rocha-borges-dos-santos-9247b6213/",
  },
  areas: [
    { title: "Desenvolvimento de software", icon: "code" },
    { title: "Dados e Business Intelligence", icon: "chart" },
    { title: "Inteligência artificial", icon: "spark" },
    { title: "Produtos digitais e SaaS", icon: "layers" },
  ],
  skills: [
    {
      title: "Software Development",
      applied: [
        "Desenvolvimento web colaborativo",
        "Análise de requisitos",
        "Regras de negócio",
      ],
      learning: ["Desenvolvimento de aplicações"],
    },
    {
      title: "Data & Analytics",
      applied: [
        "Análise e visualização de dados",
        "Tratamento e qualidade de dados",
        "SQL",
        "Python",
        "Power BI",
        "Excel",
      ],
      learning: ["Ciência de dados"],
    },
    {
      title: "Artificial Intelligence",
      applied: ["Engenharia de prompts aplicada ao desenvolvimento"],
      interests: ["IA generativa", "Agentes de IA"],
    },
    {
      title: "Automation",
      interests: ["Automação de processos", "Integração de sistemas"],
    },
    {
      title: "Software Quality",
      applied: [
        "Testes funcionais",
        "Quality Assurance",
        "Validação de funcionalidades",
        "Documentação e organização",
      ],
    },
    {
      title: "Digital Products & SaaS",
      applied: ["Melhorias de usabilidade", "Colaboração em produto SaaS"],
      interests: [
        "Desenvolvimento de produtos digitais",
        "Tecnologia e inovação",
      ],
    },
  ],
  projects: [
    {
      slug: "plataforma-saas-de-gestao-empresarial",
      title: "Plataforma SaaS de Gestão Empresarial",
      summary:
        "Uma plataforma por assinatura para centralizar a operação de negócios gastronômicos.",
      introduction:
        "Plataforma colaborativa por assinatura, voltada inicialmente ao setor gastronômico, para reunir processos operacionais, administrativos, financeiros e estratégicos.",
      status: "Em desenvolvimento — fase de testes",
      participation: "Projeto colaborativo",
      sourceNote: "Código-fonte privado — projeto comercial em desenvolvimento",
      categories: ["saas", "desenvolvimento"],
      visual: "saas",
      featured: true,
      showInCareer: true,
      context:
        "Negócios gastronômicos acompanham rotinas de operação, compras, atendimento e finanças. O projeto propõe reuni-las em um único ambiente de gestão.",
      model:
        "Receita recorrente por assinatura, com funcionalidades e quantidade de estabelecimentos definidas pelo plano contratado.",
      planned: [
        {
          title: "Operação e estoque",
          items: [
            "Cadastro e gestão de múltiplos estabelecimentos",
            "Gestão de cardápios e produtos",
            "Controle de estoque, precificação e desperdícios",
            "Gestão de fornecedores e de compras",
            "Gestão de delivery e de caixa",
          ],
        },
        {
          title: "Finanças e gestão",
          items: [
            "Gestão financeira e fluxo de caixa",
            "Contas a pagar e a receber",
            "Conciliação financeira",
            "Gestão de equipes, cargos e permissões",
            "Dashboards gerenciais, indicadores de desempenho e relatórios",
          ],
        },
        {
          title: "Clientes e plataforma",
          items: [
            "CRM, fidelização de clientes e gestão de promoções",
            "Integrações",
            "Planos de assinatura",
            "Limites de estabelecimentos por plano",
            "Configurações operacionais",
          ],
        },
      ],
      next: "O escopo pode se expandir para mercados e outros segmentos comerciais.",
    },
    {
      slug: "analise-e-visualizacao-de-dados",
      title: "Análise e visualização de dados",
      summary:
        "Dashboards interativos para acompanhar indicadores e dar visibilidade a métricas de negócio.",
      introduction:
        "Criação de dashboards interativos no Power BI para acompanhar indicadores de negócio e facilitar a leitura das métricas relevantes pelas partes interessadas.",
      categories: ["dados", "bi"],
      status: "Aplicação prática",
      visual: "bi",
      example: "sales-dashboard",
      solution:
        "Organização de indicadores em visualizações interativas para facilitar o acompanhamento e a exploração de informações.",
      context:
        "Um exemplo em Excel reúne vendas, comissões por vendedor e metas mensais. Ele ajuda a definir o que um painel comercial pode mostrar sobre volume de vendas e desempenho em relação às metas.",
      implemented: [
        "Consulta de valores por vendedor com PROCV e com a combinação de ÍNDICE e CORRESP.",
        "Soma condicional por vendedor e período com SOMASES.",
        "Exemplos de cálculo de comissão e sinalização de meta atingida na planilha.",
      ],
      learnings: [
        "Antes de automatizar o painel, vale conferir se as fórmulas consultam as taxas e metas cadastradas ou usam valores fixos do exercício.",
      ],
      technologies: ["Power BI", "Excel"],
    },
    {
      slug: "analise-exploratoria-com-python",
      title: "Análise exploratória com Python",
      summary:
        "Limpeza, transformação e exploração de dados para identificar padrões e tendências.",
      introduction:
        "Uso de Python para limpar, transformar e explorar conjuntos de dados, com foco na identificação de padrões e tendências de mercado.",
      categories: ["dados"],
      status: "Aplicação prática",
      visual: "python",
      solution:
        "Preparação dos dados com Pandas e exploração visual com Matplotlib.",
      context:
        "O arquivo de exemplo reúne registros de vendas com data, produto, valor e forma de pagamento.",
      problem:
        "Como comparar a frequência dos meios de pagamento sem identificar os clientes?",
      learnings: [
        "A contagem mostra quantos registros usaram cada meio de pagamento. Para comparar faturamento, seria preciso somar o campo de valor por meio.",
      ],
      breakdown: {
        title: "Registros por forma de pagamento",
        description: "Contagem agregada do CSV de exemplo.",
        entries: [
          { label: "Cartão", count: 56 },
          { label: "Dinheiro", count: 50 },
          { label: "Pix", count: 49 },
          { label: "Boleto", count: 45 },
        ],
      },
      technologies: ["Python", "Pandas", "Matplotlib"],
    },
    {
      slug: "consultas-e-analise-com-sql",
      title: "Consultas e análise com SQL",
      summary:
        "Consultas relacionais para organizar dados de múltiplas fontes e preparar análises.",
      introduction:
        "Desenvolvimento de consultas SQL para extrair e estruturar dados de múltiplas fontes relacionais, preparando as informações para análises subsequentes.",
      categories: ["dados"],
      status: "Aplicação prática",
      visual: "sql",
      example: "sales-sql",
      context:
        "Formas de pagamento e produtos são dimensões de uma venda. Consultas relacionais permitem preparar esses recortes para um relatório.",
      solution:
        "Uma consulta pode agrupar os registros por produto e período, contar vendas e somar valores. Antes de juntar tabelas, é importante conferir a cardinalidade das chaves para evitar duplicar registros e inflar totais.",
      technologies: [
        "SQL",
        "Modelagem de bancos de dados",
        "Otimização de consultas",
      ],
    },
    {
      slug: "este-portfolio",
      title: "Este portfólio",
      summary:
        "Como este site reúne projetos, demonstrações navegáveis e testes em um portfólio técnico.",
      introduction:
        "Este estudo de caso apresenta as escolhas de design, desenvolvimento e qualidade do portfólio que você está navegando.",
      categories: ["desenvolvimento"],
      status: "Aplicação prática",
      visual: "portfolio",
      example: "portfolio",
      image: {
        src: "/assets/portfolio-home.webp",
        alt: "Página inicial do portfólio em tema escuro, com a apresentação e o retrato de Ariane Rocha",
        width: 1120,
        height: 632,
      },
      context:
        "A versão anterior era uma página com foco em análise de dados. A revisão preservou os projetos existentes e abriu espaço para desenvolvimento, produtos digitais e QA.",
      solution:
        "O site gera páginas estáticas a partir de conteúdo validado. O catálogo, os temas e os exemplos interativos usam JavaScript nativo, e a navegação básica continua disponível com o JavaScript desativado.",
      technologies: [
        "TypeScript",
        "HTML e CSS",
        "JavaScript nativo",
        "Playwright",
        "axe",
        "GitHub Actions",
      ],
      implemented: [
        "Catálogo filtrável com uma página por projeto e uma demonstração de vendas com dados agregados.",
        "Testes automatizados de navegação por teclado, acessibilidade, filtros e responsividade.",
        "Build de prévia para revisar cada versão da Pull Request antes da publicação.",
      ],
      learnings: [
        "Separar as páginas de projeto da apresentação principal permite mostrar contexto e evidências sem sobrecarregar a home.",
      ],
      repository: site.repository,
    },
  ],
  experiences: [
    {
      title: "Analista de Sistemas Júnior",
      organization: "DLP Technologies",
      kind: "Experiência profissional",
      period: "Atual · 1 ano",
      summary:
        "A empresa atua principalmente no desenvolvimento de software sob encomenda e tem treinamento em informática como atividade secundária.",
      contributions: [
        "Levantamento de necessidades dos usuários, organização de regras de negócio e documentação de requisitos e cenários de teste.",
        "Validação de funcionalidades, registro de falhas, retestes após ajustes e sugestões de melhoria nos fluxos de uso.",
        "Organização de dados e preparação de indicadores ou relatórios para apoiar decisões.",
      ],
    },
    {
      title: "Plataforma Digital para o Setor Gastronômico",
      catalogSlug: "plataforma-digital-setor-gastronomico",
      sourceNote: "Código-fonte não disponibilizado — projeto colaborativo",
      kind: "Participação em projeto colaborativo encerrado",
      period: "Novembro de 2026",
      summary:
        "Participação no desenvolvimento e no aprimoramento de uma aplicação web voltada à gestão de restaurantes, à centralização de processos operacionais e à experiência do cliente.",
      contributions: [
        "Análise de requisitos e avaliação de regras de negócio",
        "Testes funcionais, Quality Assurance, identificação de falhas e validação de funcionalidades",
        "Implementação de ajustes, melhorias de usabilidade e proposição de soluções",
        "Engenharia de prompts aplicada ao desenvolvimento",
      ],
    },
    {
      title: "Estágio em suporte técnico",
      organization: "Prefeitura Municipal de Juquitiba",
      kind: "Estágio",
      period: "2024",
      summary:
        "Atuação no suporte de informática da administração municipal, com manutenção de redes e computadores e atendimento técnico aos usuários.",
      contributions: [
        "Apoio à manutenção da infraestrutura de rede e dos computadores utilizados nas atividades da Prefeitura.",
        "Assistência a usuários na identificação e na resolução de dificuldades técnicas no uso de computadores e da rede.",
      ],
    },
    {
      title: "Vendas B2B e atendimento ao cliente",
      kind: "Experiência profissional",
      summary:
        "Experiência em vendas entre empresas e atendimento ao cliente, com foco em comunicação e entendimento de necessidades de negócio.",
    },
  ],
  education: [{ title: "Ciências da Computação", institution: "FMU" }],
  certificates: [
    {
      title: "Ambiente de Desenvolvimento e Primeiros Passos com Python",
      issuer: "DIO",
      period: "9 de dezembro de 2026",
      hours: 1,
    },
    {
      title: "Introdução à Engenharia de Prompts",
      issuer: "DIO",
      period: "8 de dezembro de 2026",
      hours: 1,
    },
    {
      title:
        "Potencializando Sua Jornada com Inteligência Artificial e Agentes",
      issuer: "DIO",
      period: "8 de dezembro de 2026",
      hours: 7,
    },
    {
      title:
        "Fundamentos da IA Moderna: Machine Learning, LLMs, IA Generativa e Agentes",
      issuer: "DIO",
      period: "7 de dezembro de 2026",
      hours: 2,
    },
    {
      title:
        "Potencializando Seus Estudos e Carreira com IA (Chatbots, Copilotos e Agentes)",
      issuer: "DIO",
      period: "7 de dezembro de 2026",
      hours: 2,
    },
    {
      title: "Análise de Dados no Power BI",
      issuer: "Fundação Bradesco · Escola Virtual",
      period: "14 de maio de 2025",
      hours: 4,
    },
    {
      title: "Administrando Banco de Dados",
      issuer: "Fundação Bradesco · Escola Virtual",
      period: "14 de maio de 2025",
      hours: 15,
    },
    {
      title: "Intensivão de Python",
      issuer: "Hashtag Treinamentos",
      period: "18 de maio de 2023",
      hours: 8,
    },
    {
      title: "Google Data Analytics Professional Certificate",
      issuer: "Google",
      language: "en",
      period: "Março de 2023",
    },
    {
      title: "Power BI Data Analyst Associate",
      issuer: "Microsoft",
      language: "en",
      period: "Junho de 2023",
    },
    {
      title: "Tableau Desktop Specialist",
      issuer: "Tableau",
      language: "en",
      period: "Agosto de 2023",
    },
  ],
});
