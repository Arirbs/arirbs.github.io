# Portfólio de Ariane Rocha

Site estático em português, com catálogo de projetos, trajetória, competências, cursos e certificações.

## Executar

Com Node.js 24:

```sh
npm ci --ignore-scripts
npm run dev
```

A prévia usa a porta 3000. Após editar o conteúdo, gere novamente com `npm run build`. Para servir um build existente, use `npm run preview`. `HOST` e `PORT` configuram o servidor. A prévia envia `X-Robots-Tag: noindex, nofollow`.

## Validar

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run check:links
npx --no-install playwright install chromium
npm run test:e2e
npm run audit:dependencies
npm run audit:secrets
```

Use `CHROMIUM_BIN` para um Chromium local. `npm run check:links -- --external` também consulta os destinos HTTPS. A auditoria de segredos usa Gitleaks 8.30.1 no PATH. Para medir o Lighthouse, execute `HOST=127.0.0.1 PORT=3030 node scripts/serve.ts --audit` e, em outro terminal, `npm run audit:performance`. Os relatórios são gerados em `.cache/lighthouse/`.

## Publicar e reverter

O endereço de produção é [arirbs.github.io](https://arirbs.github.io/). A configuração anterior usa **Deploy from a branch**, na raiz da `main`. Após aprovação da proprietária, coordene a mudança de **Settings → Pages → Source** para **GitHub Actions** antes de integrar a branch. Depois de integrar, execute manualmente **Publicar no GitHub Pages** na `main` e valide a home, uma rota direta, assets e a 404. Os workflows de push e PR executam verificações e entregam o artefato `portfolio-build`.

Para reverter a uma versão anterior desta arquitetura, reverta o commit por PR e execute a publicação manual após a integração. Para voltar à versão estática anterior à migração, restaure o commit-base por PR e recoloque **Deploy from a branch** na raiz da `main` depois que o HTML legado estiver novamente nela. Para adotar um domínio, atualize `src/content/site.ts`, configure o domínio e HTTPS no Pages e valide os metadados e redirecionamentos.

[Arquitetura](ARCHITECTURE.md) · [Conteúdo](CONTENT_GUIDE.md) · [Segurança](SECURITY.md) · [Estado da implementação](docs/IMPLEMENTATION_STATUS.md)
