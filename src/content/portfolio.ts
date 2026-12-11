import { portfolioSchema } from "./schema.ts";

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
      categories: ["saas", "desenvolvimento"],
      visual: "saas",
      featured: true,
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
      solution:
        "Organização de indicadores em visualizações interativas para facilitar o acompanhamento e a exploração de informações.",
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
      technologies: [
        "SQL",
        "Modelagem de bancos de dados",
        "Otimização de consultas",
      ],
    },
  ],
  experiences: [
    {
      title: "Plataforma Digital para o Setor Gastronômico",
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
      title: "Vendas B2B e atendimento ao cliente",
      kind: "Experiência profissional",
      summary:
        "Experiência em vendas entre empresas e atendimento ao cliente, com foco em comunicação e entendimento de necessidades de negócio.",
    },
  ],
  education: [],
  certificates: [
    {
      title: "Google Data Analytics Professional Certificate",
      issuer: "Google",
      period: "Março de 2023",
    },
    {
      title: "Power BI Data Analyst Associate",
      issuer: "Microsoft",
      period: "Junho de 2023",
    },
    {
      title: "Tableau Desktop Specialist",
      issuer: "Tableau",
      period: "Agosto de 2023",
    },
  ],
});
