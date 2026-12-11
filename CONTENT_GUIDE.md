# Guia de conteúdo

Edite os registros em `src/content/portfolio.ts` e valide com `npm test && npm run build && npm run check:links`.

- **Projetos** — adicione um slug estável, resumo, descrição, categorias, status e visual. Use `featured` em até um projeto e `public: false` para excluir uma entrada do build. O código do repositório é público, portanto guarde informações confidenciais fora dele. Preencha resultados e funcionalidades implementadas com evidência e registre separadamente os planos.
- **Trajetória** — adicione experiências e formação nas respectivas listas. Inclua instituições, cargos e períodos confirmados.
- **Certificações** — adicione título, emissor e período. Credencial HTTPS, código, horas e competências são opcionais. Os três registros legados preservam os nomes e datas originais.
- **Currículo** — coloque o PDF autorizado, revisado quanto a dados pessoais e metadados, em `public/assets/` e referencie-o em `profile.resume`. Visualização e download aparecem automaticamente.
- **Perfil** — use canais profissionais confirmados em `profile`. O retrato atual veio da imagem do portfólio legado. Para trocá-lo, registre o asset autorizado, texto alternativo, dimensões e variante menor.
- **Design** — altere tokens no início de `src/styles/site.css`. Manrope e Space Grotesk são servidas localmente e têm licenças SIL OFL na pasta das fontes. A imagem social compartilhada fica em `public/assets/compartilhar.png`.
