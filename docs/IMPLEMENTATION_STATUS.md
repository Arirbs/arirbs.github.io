# Estado da implementação

## Diagnóstico e inventário

- Base histórica `dcbd16d`. A versão anterior usava a raiz da `main` como fonte de publicação no GitHub Pages.
- Três projetos legados preservados — análise e visualização de dados (Power BI e Excel), análise exploratória com Python (Pandas e Matplotlib) e consultas e análise com SQL. Os cards não continham demos, repositórios, datasets ou imagens próprias.
- Três certificações legadas preservadas — Google Data Analytics Professional Certificate, Power BI Data Analyst Associate e Tableau Desktop Specialist. Os botões de credencial apontavam para `#`.
- Preservados o retrato usado no site anterior, a experiência em vendas B2B e atendimento ao cliente e as competências descritas. Fontes e imagem do site agora são locais.
- Currículo e formação acadêmica ausentes do checkout. O contato de e-mail usava um domínio de exemplo. LinkedIn, GitHub e Twitter eram placeholders. Confirmado o perfil público de GitHub pelo repositório. As métricas sem evidência no projeto Python permanecem no histórico legado.

## Implementação

- Branch `feat/portfolio-redesign`. Gerador estático com TypeScript strict e Zod, CSS local, tipografia otimizada e interações nativas.
- Home, catálogo filtrável, cinco páginas de projeto, trajetória, seis áreas de competências, certificações, contato, fallback sem JavaScript, 404 e SEO.
- SaaS em destaque, com escopo planejado e ilustração conceitual. Participação gastronômica encerrada apresentada na trajetória. Dados opcionais de currículo, formação e credenciais prontos para inclusão quando confirmados.
- CI de qualidade e workflow manual de publicação. O GitHub Pages usa GitHub Actions desde a publicação da Pull Request #1.

## Atualização de conteúdo

- O código-fonte fica acessível no rodapé e no início da página “Este portfólio”, com links para o repositório.

- DLP Technologies incluída na trajetória como experiência atual de um ano. O título descritivo de Analista de Sistemas Júnior reúne as atividades confirmadas de requisitos, documentação, testes, usabilidade e análise de dados.

- Estudo de caso “Este portfólio” no catálogo, com captura da home, arquitetura, testes, repositório e links para o painel de vendas, a consulta SQL e o caso de QA.

- Trajetória ampliada com Ciências da Computação na FMU, estágio de suporte técnico na Prefeitura Municipal de Juquitiba em 2024 e link para o SaaS atual, em desenvolvimento e testes.

- Demonstração web de vendas com filtros por produto e pagamento, CSV agregado e instruções de reprodução no Power BI. A contagem usa 200 registros de exemplo e exclui dados de clientes e valores monetários.
- A página de SQL inclui uma consulta executável com dados fictícios, testada em SQLite. O caso de QA do painel cobre filtros combinados e restauração da visão geral em Playwright.

- A participação gastronômica encerrada também aparece em Projetos, na seção Colaborações, com link para o resumo em Trajetória.

- LinkedIn confirmado pela proprietária e usado como contato principal. GitHub disponível na apresentação e no rodapé.
- Oito cursos dos certificados enviados incluídos com emissor, data e carga horária. PDFs, códigos de autenticação, planilha e CSV ficam fora do repositório.
- Projeto de Python com contagem agregada por meio de pagamento. Página de Power BI e Excel com exemplos de fórmulas da planilha. Página de SQL com abordagem prática e documentação de consultas como próxima etapa.

## Validação e próxima ação

- Instalação determinística, Prettier, Oxlint, TypeScript, build e Actionlint executados. Cinco testes de conteúdo e 17 testes Playwright passaram. O axe não registrou violações nas regras WCAG 2.2 AA verificadas, nos dois temas, nas oito rotas e no menu mobile aberto.
- Viewports de 320, 375, 390, 768, 1024, 1440 e 1920 px sem overflow horizontal nem falhas de recursos essenciais. Revisão visual no Chromium com capturas em 390, 768 e 1440 px, em ambos os temas.
- Verificação de 175 referências locais e do perfil público de GitHub por HTTPS. A auditoria npm não reportou vulnerabilidades e a varredura Gitleaks não encontrou segredos no histórico nem nas mudanças preparadas.
- A prévia local responde na porta 3000 com noindex. O ambiente não disponibiliza portal HTTP para essa porta.
- Pendências editoriais dependem de material confirmado da proprietária. Próxima ação: revisar a Pull Request e autorizar, quando for o caso, a transição de GitHub Pages e o deploy manual.

### Lighthouse

Lighthouse 13.8.0, Chromium 156, build servido em loopback, uma execução por configuração padrão mobile ou desktop. As quatro medições abaixo marcaram 100 em Performance, Acessibilidade, Boas práticas e SEO.

| Página/configuração |    LCP | CLS |  TBT |
| ------------------- | -----: | --: | ---: |
| Início, mobile      | 1,43 s |   0 | 0 ms |
| Início, desktop     | 0,34 s |   0 | 0 ms |
| Catálogo, mobile    | 0,91 s |   0 | 0 ms |
| SaaS, mobile        | 0,90 s |   0 | 0 ms |

Os dados são laboratoriais e variam conforme dispositivo e rede. INP e Core Web Vitals de campo dependem de uso real após publicação.
