import { load } from 'cheerio';
import { readFile, mkdir, writeFile, rename } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const fonte = 'https://euraxess.ec.europa.eu/jobs';
const destino = resolve('Protótipo/Frontend/src/serciente/data/oportunidades.json');
const limpar = texto => texto.replace(/\s+/gu, ' ').trim();
function linkSeguro(valor) {
  if (!valor?.trim()) throw new Error('Link ausente');
  const url = new URL(valor.trim(), fonte);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error('Link inválido');
  return url.href;
}
export function extrair(html) {
  const $ = load(html);
  const secao = texto => $('main h2').filter((_, h) => limpar($(h).text()) === texto).first().closest('.ecl-u-mb-2xl').next();
  const nacionais = secao('National and Regional Initiatives (NEW)').find('article.ecl-card');
  const europeus = secao('European Funding Initiatives (NEW)').find('.ecl-accordion__item');
  const contador = Number($('.highlighted-block__number').first().text().trim());
  if (!nacionais.length || !europeus.length || contador !== nacionais.length) throw new Error(`Estrutura inesperada: contador ${contador}, cards ${nacionais.length}, europeus ${europeus.length}`);
  const registros = [];
  const incluir = (titulo, pais, descricao, link, grupo) => {
    const item = { titulo: limpar(titulo), pais: pais === null ? null : limpar(pais), descricao: limpar(descricao), link: linkSeguro(link), grupo, fonte: 'EURAXESS' };
    if (!item.titulo || !item.descricao || item.pais === '') throw new Error('Registro incompleto');
    registros.push(item);
  };
  nacionais.each((_, el) => {
    const c = $(el);
    incluir(c.find('.ecl-content-block__title').text(), c.find('.ecl-content-block__primary-meta-item').text(), c.find('.ecl-content-block__description').text(), c.find('.ecl-content-block__title a').attr('href'), 'nacional-regional');
  });
  europeus.each((_, el) => {
    const c = $(el), corpo = c.find('.ecl-accordion__content');
    const descricao = corpo.find('p').filter((_, p) => !$(p).find('a.ecl-button').length).map((_, p) => limpar($(p).text())).get().join(' ');
    incluir(c.find('.ecl-accordion__toggle-title').text(), null, descricao, corpo.find('a.ecl-button').first().attr('href'), 'europeu');
  });
  const chaves = registros.map(r => `${r.grupo}|${r.pais}|${r.titulo}`);
  if (new Set(chaves).size !== chaves.length) throw new Error('Registros duplicados');
  return { fonte, coletadoEm: new Date().toISOString(), registros };
}
async function executar() {
  const args = process.argv.slice(2);
  let html;
  if (args.length === 2 && args[0] === '--html') {
    html = await readFile(args[1], 'utf8');
  } else if (!args.length) {
    const resposta = await fetch(fonte, { redirect: 'manual', signal: AbortSignal.timeout(30000) });
    if (!resposta.ok || !resposta.headers.get('content-type')?.includes('text/html')) throw new Error(`Resposta inválida: HTTP ${resposta.status}`);
    html = await resposta.text();
  } else throw new Error('Uso: node scripts/coletor.mjs [--html arquivo.html]');
  const dados = extrair(html);
  await mkdir(dirname(destino), { recursive: true });
  await writeFile(`${destino}.tmp`, JSON.stringify(dados, null, 2) + '\n', 'utf8');
  await rename(`${destino}.tmp`, destino);
  console.log(`${dados.registros.length} programas extraídos; JSON salvo em ${destino}`);
}
executar().catch(erro => { console.error(erro.message); process.exitCode = 1; });
