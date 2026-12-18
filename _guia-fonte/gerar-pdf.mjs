// Gera guia-10-dicas-pets.pdf a partir de conteudo.mjs + guia.css
// Uso:  npm install   (só na primeira vez)
//       npm run pdf
import { writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { chromium } from 'playwright';
import { PDFDocument, PDFName } from 'pdf-lib';
import { capa, intro, dicas, oferta, URL_MANUAL, URL_MANUAL_VISIVEL, PRECO_MANUAL } from './conteudo.mjs';

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = join(AQUI, '..');
const SAIDA_HTML = join(AQUI, 'guia.html');
const SAIDA_PDF = join(RAIZ, 'guia-10-dicas-pets.pdf');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const dois = n => String(n).padStart(2, '0');
const TOTAL = dicas.length + 3;

const cab = (dir) => `<div class="cab"><span><b>Raio-X Animal</b> · Guia prático</span><span>${dir}</span></div>`;
const rod = (n) => `<div class="rod"><span>10 Dicas Essenciais Para Proteger Seu Pet</span><span class="n">${n} / ${TOTAL}</span></div>`;

const paginaCapa = `
<section class="pg capa">
  <div class="topo"><img class="selo" src="../avatar.jpg" alt="">
    <div class="marca">Raio-X Animal<span>Material oficial do canal</span></div></div>
  <div class="miolo">
    <span class="rotulo">${esc(capa.rotulo)}</span>
    <h1>${esc(capa.titulo).replace('10 Dicas Essenciais', '<em>10 Dicas Essenciais</em>')}</h1>
    <p class="sub">${esc(capa.subtitulo)}</p>
  </div>
  <div class="faixa">${capa.rodape.map((t, i) => {
    const [a, ...b] = t.split(' ');
    return `<div><b>${i === 0 ? `<i>${esc(a)}</i>` : esc(a)}</b>${esc(b.join(' '))}</div>`;
  }).join('')}</div>
</section>`;

const paginaIntro = `
<section class="pg intro">${cab('Introdução')}
  <div class="conteudo">
    <span class="rotulo">${esc(intro.rotulo)}</span>
    <h2>${esc(intro.titulo)}</h2>
    <div class="texto">${intro.paragrafos.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <ol class="sumario">${dicas.map((d, i) => `<li><span class="num">${dois(i + 1)}</span><span class="tt">${esc(d.tema)}</span><span class="pgn">p. ${i + 3}</span></li>`).join('')}</ol>
    <div class="aviso"><div><b>Aviso importante.</b> ${esc(intro.aviso)}</div></div>
  </div>${rod(2)}
</section>`;

const paginasDicas = dicas.map((d, i) => `
<section class="pg dica">${cab(`Dica ${dois(i + 1)} de ${dois(dicas.length)}`)}
  <div class="conteudo">
    <div class="topo-dica"><span class="numero">${dois(i + 1)}</span><span class="rotulo">${esc(d.tema)}</span></div>
    <h2>${esc(d.titulo)}</h2>
    <div class="porque"><div class="sub-tit">Por que isso importa</div><p>${esc(d.porque)}</p></div>
    <div class="pratica"><div class="sub-tit">O que fazer na prática</div><ol>${d.passos.map(p => `<li>${esc(p)}</li>`).join('')}</ol></div>
    <div class="erro"><div class="sub-tit">Erro comum que quase todo tutor comete</div><p>${esc(d.erro)}</p></div>
  </div>${rod(i + 3)}
</section>`).join('');

const paginaOferta = `
<section class="pg oferta">${cab('Próximo passo')}
  <div class="conteudo">
    <span class="rotulo">${esc(oferta.rotulo)}</span>
    <h2>${esc(oferta.titulo)}</h2>
    <p class="texto">${esc(oferta.texto)}</p>
    <div class="bloco"><img class="capinha" src="../capa-ebook.jpg" alt="Capa do Manual Raio-X Animal">
      <div><div class="sub-tit">O que o Manual aprofunda</div>
      <ul>${oferta.itens.map(([t, d]) => `<li><b>${esc(t)}:</b> ${esc(d)}</li>`).join('')}</ul></div></div>
    <p class="garantia">${esc(oferta.garantia)}</p>
    <div class="preco-box"><div class="v">Manual Raio-X Animal<b><small>R$</small>${esc(PRECO_MANUAL)}</b></div>
      <div class="v" style="text-align:right">${oferta.detalhes.split(" • ").map(esc).join("<br>")}</div></div>
    <a class="botao" href="${URL_MANUAL}">${esc(oferta.botao)} <span>→</span></a>
    <p class="url"><a href="${URL_MANUAL}">${esc(URL_MANUAL_VISIVEL)}</a></p>
  </div>
  <div class="rod rod-oferta"><span class="assin"><img src="../avatar.jpg" alt="">Raio-X Animal</span><span class="n">${TOTAL} / ${TOTAL}</span></div>
</section>`;

const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">
<title>Guia Prático: 10 Dicas Essenciais Para Proteger Seu Pet</title>
<link rel="stylesheet" href="guia.css"></head><body>
${paginaCapa}${paginaIntro}${paginasDicas}${paginaOferta}
</body></html>`;
writeFileSync(SAIDA_HTML, html);

// ---------- renderizar ----------
let browser;
try { browser = await chromium.launch(); }
catch { browser = await chromium.launch({ channel: 'chrome' }); } // usa o Chrome instalado se o Chromium do Playwright não estiver baixado
const page = await browser.newPage({ deviceScaleFactor: 2 });
await page.goto(pathToFileURL(SAIDA_HTML).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

// ---------- checagens de diagramação ----------
const relatorio = await page.evaluate(() => [...document.querySelectorAll('.pg')].map((pg, i) => {
  const c = pg.querySelector('.conteudo') || pg;
  const transborda = c.scrollHeight - c.clientHeight > 1;
  const kids = [...c.children];
  const fim = Math.max(...kids.map(k => k.getBoundingClientRect().bottom));
  const ini = c.getBoundingClientRect().top;
  const ocupacao = (fim - ini) / c.clientHeight;
  const fonte = getComputedStyle(pg).fontFamily;
  return { pagina: i + 1, transborda, ocupacao: Math.round(ocupacao * 100), fonte: document.fonts.check('12px Inter') };
}));
let problemas = 0;
for (const r of relatorio) {
  const avisos = [];
  if (r.transborda) avisos.push('TEXTO CORTADO (passa do limite da página)');
  if (r.pagina > 2 && r.pagina < relatorio.length && r.ocupacao < 60) avisos.push(`página quase vazia (${r.ocupacao}% ocupada)`);
  if (!r.fonte) avisos.push('fonte Inter não carregou');
  if (avisos.length) problemas++;
  console.log(`p.${String(r.pagina).padStart(2)}  ocupação ${String(r.ocupacao).padStart(3)}%  ${avisos.length ? '⚠ ' + avisos.join('; ') : 'ok'}`);
}

// imagem da capa usada na página do site
await page.locator('.pg').first().screenshot({ path: join(RAIZ, 'assets', 'guia-capa.jpg'), type: 'jpeg', quality: 84, scale: 'css' });

await page.pdf({ path: SAIDA_PDF, preferCSSPageSize: true, printBackground: true });
await browser.close();

// ---------- metadados + checagem do link ----------
const doc = await PDFDocument.load(readFileSync(SAIDA_PDF));
doc.setTitle('Guia Prático: 10 Dicas Essenciais Para Proteger Seu Pet Todos os Dias');
doc.setAuthor('Raio-X Animal');
doc.setSubject('Guia gratuito para tutores de cães e gatos');
doc.setLanguage('pt-BR');
writeFileSync(SAIDA_PDF, await doc.save());

const paginas = doc.getPages();
const ultima = paginas[paginas.length - 1];
const annots = ultima.node.Annots();
const links = annots ? annots.asArray().map(r => {
  const a = doc.context.lookup(r);
  const acao = a.get(PDFName.of('A'));
  return acao ? String(doc.context.lookup(acao).get(PDFName.of('URI'))?.decodeText?.() ?? doc.context.lookup(acao).get(PDFName.of('URI'))) : null;
}).filter(Boolean) : [];

console.log(`\nPáginas: ${paginas.length} (esperado ${TOTAL})`);
console.log(`Links clicáveis na última página: ${links.length ? links.join(', ') : 'NENHUM'}`);
if (paginas.length !== TOTAL) problemas++;
if (!links.some(l => l.includes(URL_MANUAL))) problemas++;
console.log(problemas ? `\n⚠ ${problemas} problema(s) encontrado(s). Ajuste os textos e rode de novo.` : `\n✓ PDF gerado sem problemas: ${SAIDA_PDF}`);
process.exitCode = problemas ? 1 : 0;
