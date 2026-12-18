# Guia "10 Dicas Essenciais" — como regerar o PDF

Esta pasta não é publicada no site (o GitHub Pages ignora pastas que começam com `_`).

## Editar textos
Todos os textos do PDF estão em `_guia-fonte/conteudo.mjs` (dicas, capa, introdução, oferta,
preço e o link do botão final). O visual está em `_guia-fonte/guia.css`.

## Regerar
Na pasta raiz do repositório:

```bash
npm install      # só na primeira vez
npm run pdf
```

O comando gera:
- `guia-10-dicas-pets.pdf` (raiz do site, é o arquivo baixado pela página inicial)
- `assets/guia-capa.jpg` (imagem da capa mostrada na página)
- `_guia-fonte/guia.html` (prévia; abra no navegador para ver as páginas)

E confere automaticamente: texto cortado, páginas quase vazias, total de 13 páginas
e o link clicável da última página. Se algo falhar, ele avisa qual página ajustar.

Se aparecer erro de navegador, rode `npx playwright install chromium` uma vez
(ou deixe o Google Chrome instalado: o script usa ele como alternativa).
