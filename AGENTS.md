# Portfólio de Ariane Rocha

- Trabalhe no checkout existente, em branch separada. Preserve alterações do usuário.
- Antes de retomar, consulte `git status` e [docs/IMPLEMENTATION_STATUS.md](docs/IMPLEMENTATION_STATUS.md).
- Mantenha o site em pt-BR, estático e compatível com GitHub Pages. Use Node.js 24 e o lockfile.
- Edite conteúdo profissional em `src/content/portfolio.ts`. Valide fatos, fontes, permissões de imagem e URLs.
- Preserve projetos e caminhos públicos. Diferencie prática, estudo, interesse e escopo planejado.
- Use HTML semântico, CSS local e JavaScript nativo. Preserve navegação básica sem JavaScript e respeite o tema do sistema e movimento reduzido.
- Mantenha escopo, dependências e permissões pequenos. Use `rg` e ignore arquivos gerados.
- Rode `npm ci --ignore-scripts`, `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run check:links` e `npm run test:e2e`.
- Para revisão de segurança e publicação, siga [SECURITY.md](SECURITY.md) e [README.md](README.md). Exija autorização para merge ou publicação.
