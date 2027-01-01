# Montessori Desde o Berço

Página de vendas do manual digital **Montessori Desde o Berço** (6 a 24 meses), em HTML, CSS e JavaScript puros. Não há instalação nem build.

## Ver no computador

Abra o `index.html` no navegador.

## O que editar

Preços, quantidades de páginas, garantia, links de checkout, suporte e rastreamento ficam em [`js/config.js`](js/config.js).

Se alterar quantidades de páginas ou módulos, atualize também o `<title>`, as meta tags no topo do `index.html` e a lista de módulos.

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Página de vendas |
| `termos.html`, `privacidade.html` | Páginas legais |
| `css/style.css` | Identidade visual (verde `#018D3E`, creme `#FDF7E6`, vermelho `#E71506`) |
| `js/config.js` | Configuração central |
| `js/main.js` | Comportamento da página |
| `IMAGENS.md` | Lista completa de prompts para gerar todas as imagens |
| `assets/`, `fonts/` | Imagens, SVGs (`favicon.svg`, `padrao-montessori.svg`) e fonte fallback |

## Substituir as imagens

Todas as imagens necessárias — com nomes exatos, medidas e prompts prontos — estão documentadas em [`IMAGENS.md`](IMAGENS.md). Enquanto um arquivo `.webp` novo não for salvo em `assets/`, a prévia local mostra automaticamente um quadro indicador com o nome e o tamanho esperado.

## Antes de publicar

- Preencher `CHECKOUT_ESSENCIAL_URL`, `CHECKOUT_COMPLETO_URL` e `suporte` em `js/config.js`.
- Adicionar o ID do Meta Pixel / UTMify em `js/config.js` (se aplicável).
- Substituir `og:image` no `index.html` pela URL absoluta do domínio final.
- Revisar o conteúdo pedagógico e confirmar que as quantidades de páginas entregues correspondem ao anunciado.

## Publicar

Na Vercel, importe o repositório com o preset "Other", sem comando de build.
