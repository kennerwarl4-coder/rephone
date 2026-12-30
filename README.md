# Conserta Celular

Página de vendas do manual digital Conserta Celular, em HTML, CSS e JavaScript puros. Não há instalação nem build.

## Ver no computador

Abra o `index.html` no navegador.

## O que editar

Preços, quantidades, garantia, links de checkout, suporte e rastreamento ficam em [`js/config.js`](js/config.js).

Se mudar a quantidade de fichas ou de capítulos, atualize também o `<title>` e as descrições no topo do `index.html`.

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Página de vendas |
| `termos.html`, `privacidade.html` | Páginas legais |
| `css/style.css` | Estilos |
| `js/config.js` | Configuração |
| `js/main.js` | Comportamento da página |
| `assets/`, `fonts/` | Imagens e fontes |

## Trocar uma imagem

Cada imagem tem versões leves em AVIF (`nome-360.avif`, `nome-640.avif` etc.) e um `.webp` de reserva para navegadores antigos. Trocar só o `.webp` não muda o que a maioria das pessoas vê: gere também as versões AVIF com os mesmos nomes e larguras.

## Antes de publicar

- Preencher os links de checkout e o contato de suporte em `js/config.js`.
- Trocar a `og:image` do `index.html` pelo endereço completo, com o domínio.

## Publicar

Na Vercel, importe o repositório com o preset "Other", sem comando de build.
