# Arquitetura

O checkout original continha uma única página HTML, com Tailwind executado no navegador e assets de terceiros. O novo gerador estático usa Node.js 24, TypeScript strict e Zod. Ele mantém HTML semântico por rota e evita um framework, um bundle de hidratação e dependências JavaScript em produção.

| Local                 | Responsabilidade                                                   |
| --------------------- | ------------------------------------------------------------------ |
| `src/content/`        | Conteúdo pt-BR, schema, categorias, origem canônica e caminhos     |
| `src/components/`     | Layout, páginas, ícones, cards, timeline e escape de HTML          |
| `src/styles/site.css` | Tokens, tipografia local, breakpoints e estados dos dois temas     |
| `src/client/`         | Tema, menu responsivo e filtros com histórico e URL compartilhável |
| `public/`             | Assets prontos para servir e licenças das fontes                   |
| `scripts/`, `tests/`  | Geração, prévia local, verificações, testes e auditorias           |

O build copia os arquivos estáticos e gera `index.html`, o catálogo, um `index.html` por projeto público, sitemap, robots.txt e 404. GitHub Pages serve cada rota diretamente no domínio raiz. Os fragmentos legados `#projects`, `#skills`, `#about`, `#certifications` e `#contact` continuam disponíveis.

O tema segue o sistema até o visitante escolher uma opção, armazenada localmente. Sem JavaScript, o tema do sistema, a navegação e todos os projetos permanecem disponíveis. O catálogo oferece filtros por categoria e uma seção de colaborações.

Novas coleções públicas podem seguir o padrão de conteúdo validado e geração por rota. O idioma e a origem canônica ficam em `site.ts`. Para uma futura versão en-US, crie a coleção traduzida e seu próprio layout localizado, com sitemap, canonical e hreflang correspondentes.
