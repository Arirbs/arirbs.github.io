# Segurança e privacidade

- A aplicação é estática. Os links de contato são diretos e não coletam dados. A preferência visual usa armazenamento local. Fontes, imagens e scripts são servidos pela mesma origem.
- O build valida o conteúdo com Zod, restringe links externos a HTTPS sem credenciais, valida caminhos de assets, escapa HTML e impede que texto JSON-LD feche o elemento de script. Os filtros usam categorias fixas e apresentam feedback com `textContent`.
- A CSP por meta restringe scripts, estilos, imagens, fontes e conexões à origem, restringe objetos e bloqueia a substituição da URL base e o envio de formulários. GitHub Pages não permite configurar headers arbitrários por repositório. Diretivas que exigem header, como `frame-ancestors`, e políticas como Permissions-Policy não são impostas pelo site.
- O CI usa npm com lockfile, dependências instaladas sem scripts, auditoria de dependências, Gitleaks com checksum fixado e Actions fixadas por SHA. As credenciais de checkout não persistem. A publicação manual recebe somente as permissões necessárias de Pages e OIDC.
- Verifique imagem, currículo e credenciais antes de acrescentar material pessoal. Remova metadados privados. Os dados do SaaS devem se limitar ao escopo autorizado no registro público.

Relate vulnerabilidades pelo fluxo privado da aba **Security** do GitHub, quando disponível, ou por um canal profissional direto autorizado. Evite dados sensíveis em issues públicas.
