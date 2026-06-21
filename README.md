# Amparo Odontologia — Site institucional

Site estático (HTML, CSS, JS puro, sem dependências de build).

## Estrutura
```
amparo-site/
├── index.html          página única
├── css/styles.css      estilos
├── js/script.js        menu, FAQ, scroll reveal
├── assets/             imagens (ver assets/README.txt)
├── favicon.svg         ícone (placeholder do logo)
├── robots.txt
└── sitemap.xml
```

## Antes de publicar
1. Preencher todos os campos entre [colchetes] no index.html (endereço, horário, CRO, CNPJ, nomes da equipe, convênios).
2. Substituir os blocos `<div class="media">` por `<img>` reais (ver assets/README.txt).
3. Trocar o domínio `amparoodontologia.com.br` em: canonical e og:url (index.html), robots.txt e sitemap.xml.
4. Adicionar `assets/og-image.jpg` (1200x630) para o preview ao compartilhar no WhatsApp/Instagram.

## Deploy
- **Netlify / Vercel:** arraste a pasta `amparo-site` ou conecte o repositório. Sem build.
- **Hospedagem tradicional (cPanel/Hostinger):** suba o conteúdo da pasta para `public_html`.
- **GitHub Pages:** publique a pasta na branch configurada.

Garantir HTTPS ativo no domínio final.
