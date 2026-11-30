import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SaxesParser } from 'saxes';

const base = path.dirname(fileURLToPath(import.meta.url));
const fonte = 'Lattes simulado';
const text = v => typeof v === 'string' && v.trim() ? v.trim() : null;
function exigir(ok, mensagem) { if (!ok) throw new Error(mensagem); }
function inteiro(v) { return /^\d+$/.test(v ?? '') && Number.isSafeInteger(Number(v)) ? Number(v) : null; }
function attr(n, k) { return text(n?.attributes[k]); }
function filho(n, k) { return n?.children.find(c => c.name === k); }
function filhos(n, k) { return n?.children.filter(c => c.name === k) ?? []; }
function xmlTree(xml) {
    const roots = [], stack = [];
    const parser = new SaxesParser({ xmlns: false });
    parser.on('doctype', () => { throw new Error('DOCTYPE não permitido'); });
    parser.on('error', e => { throw e; });
    parser.on('opentag', tag => {
        const node = { name: tag.name, attributes: tag.attributes, children: [] };
        (stack.at(-1)?.children ?? roots).push(node);
        stack.push(node);
    });
    parser.on('closetag', () => stack.pop());
    parser.write(xml).close();
    exigir(roots.length === 1 && roots[0].name === 'CURRICULO-VITAE', 'Raiz curricular inválida');
    return roots[0];
}
const niveis = new Map([
    ['GRADUACAO','Graduação'],
    ['ESPECIALIZACAO','Especialização'],
    ['MESTRADO','Mestrado'],
    ['DOUTORADO','Doutorado'],
    ['POS-DOUTORADO','Pós-doutorado']
]);
const rank = [...niveis.values()];
const situacoes = { CONCLUIDO: 'Concluído', EM_ANDAMENTO: 'Em andamento' };
const tipos = [
    { caminho: ['ARTIGOS-PUBLICADOS'], tag: 'ARTIGO-PUBLICADO', tipo: 'Artigo', b: 'ARTIGO', titulo: 'TITULO-DO-ARTIGO', ano: 'ANO-DO-ARTIGO', veiculo: 'TITULO-DO-PERIODICO-OU-REVISTA' },
    { caminho: ['LIVROS-E-CAPITULOS','LIVROS-PUBLICADOS-OU-ORGANIZADOS'], tag: 'LIVRO-PUBLICADO-OU-ORGANIZADO', tipo: 'Livro', b: 'LIVRO', titulo: 'TITULO-DO-LIVRO', ano: 'ANO', veiculo: 'NOME-DA-EDITORA' },
    { caminho: ['LIVROS-E-CAPITULOS','CAPITULOS-DE-LIVROS-PUBLICADOS'], tag: 'CAPITULO-DE-LIVRO-PUBLICADO', tipo: 'Capítulo', b: 'CAPITULO', titulo: 'TITULO-DO-CAPITULO-DO-LIVRO', ano: 'ANO', veiculo: 'NOME-DA-EDITORA' },
    { caminho: ['TRABALHOS-EM-EVENTOS'], tag: 'TRABALHO-EM-EVENTOS', tipo: 'Trabalho em evento', b: 'TRABALHO', titulo: 'TITULO-DO-TRABALHO', ano: 'ANO-DO-TRABALHO', veiculo: 'NOME-DO-EVENTO' },
];
function producoes(root) {
    const bibliografia = filho(root, 'PRODUCAO-BIBLIOGRAFICA');
    const registros = tipos.flatMap(t => filhos(t.caminho.reduce(filho, bibliografia), t.tag).map(n => {
        const b = filho(n, 'DADOS-BASICOS-DO-' + t.b), d = filho(n, 'DETALHAMENTO-DO-' + t.b);
        const id = inteiro(attr(n, 'SEQUENCIA-PRODUCAO')), titulo = attr(b, t.titulo);
        exigir(id > 0 && titulo, 'Produção sem sequência ou título válido');
        return { id, titulo, tipo: t.tipo, natureza: attr(b, 'NATUREZA'), ano: inteiro(attr(b, t.ano)), veiculo: attr(d, t.veiculo),
            paisPublicacao: attr(b, 'PAIS-DE-PUBLICACAO'), paisEvento: attr(b, 'PAIS-DO-EVENTO'),
            abrangenciaEvento: attr(d, 'CLASSIFICACAO-DO-EVENTO'), idioma: attr(b, 'IDIOMA'), doi: attr(b, 'DOI'),
            autores: filhos(n, 'AUTORES').map(a => ({ nome: attr(a, 'NOME-COMPLETO-DO-AUTOR') })).filter(a => a.nome),
            afiliacoesIdentificadas: [], fonte };
    }));
    exigir(new Set(registros.map(r => r.id)).size === registros.length, 'Sequência de produção duplicada no currículo');
    return registros.sort((a,b) => a.id-b.id);
}
export function normalizarCurriculo(xml, docente, catalogo) {
    const root = xmlTree(xml);
    const real = docente.dadosSinteticos === false;
    exigir(real ? docente.publicacaoAutorizada === true && attr(root,'SISTEMA-ORIGEM-XML') === 'SERCIENTE-DERIVADO-AUTORIZADO' : attr(root,'SISTEMA-ORIGEM-XML') === 'SERCIENTE-SIMULADO', 'Origem curricular ou autorização inválida');
    const fonte = real ? 'Lattes (representação autorizada)' : 'Lattes simulado';
    exigir(attr(root,'NUMERO-IDENTIFICADOR') === docente.idCurriculo, 'Vínculo curricular inválido');
    const geral = filho(root,'DADOS-GERAIS');
    exigir(attr(geral,'NOME-COMPLETO') === docente.nome, 'Nome curricular divergente do cadastro');
    const area = attr(filho(filho(geral,'AREAS-DE-ATUACAO'),'AREA-DE-ATUACAO'),'NOME-DA-AREA-DO-CONHECIMENTO');
    const formacao = (filho(geral,'FORMACAO-ACADEMICA-TITULACAO')?.children ?? []).filter(n => niveis.has(n.name)).map(n => {
        const instituicao = attr(n,'NOME-INSTITUICAO');
        const status = attr(n,'STATUS-DO-CURSO');
        return { nivel: niveis.get(n.name), curso: attr(n,'NOME-CURSO'), instituicao,
            pais: instituicao && Object.hasOwn(catalogo, instituicao) ? text(catalogo[instituicao]) : null,
            anoInicio: inteiro(attr(n,'ANO-DE-INICIO')), anoConclusao: inteiro(attr(n,'ANO-DE-CONCLUSAO')),
            situacao: status && (Object.hasOwn(situacoes,status) ? situacoes[status] : status) };
    }).sort((a,b) => rank.indexOf(b.nivel)-rank.indexOf(a.nivel));
    const maior = formacao.find(
        f => f.situacao === 'Concluído' && f.nivel !== 'Pós-doutorado'
    );
    // O rótulo Doutora/Doutor/Mestra vem do cadastro; não atribuímos gênero pelo XML.
    const rotulos = { 'Doutorado': ['Doutor','Doutora','Doutorado'], 'Mestrado': ['Mestre','Mestra','Mestrado'] };
    const confirmada = maior ? (rotulos[maior.nivel]?.includes(docente.titulacao) ? docente.titulacao : maior.nivel) : null;
    return { id: docente.id, nome: docente.nome, dadosSinteticos: !real,
        nomesBibliograficos: (attr(geral,'NOME-EM-CITACOES-BIBLIOGRAFICAS') ?? '').split(';').map(s=>s.trim()).filter(Boolean),
        consultaOpenAlex: real && docente.consultaOpenAlex === true,
        ...(real && docente.consultaOpenAlex === true ? {openalexId: text(docente.openalexId), orcid: text(docente.orcid)} : {}), area: area ?? text(docente.area), titulacao: confirmada ?? text(docente.titulacao),
        origemTitulacao: maior ? fonte : (text(docente.titulacao) ? (real ? 'Cadastro institucional autorizado' : 'Cadastro institucional simulado') : null), fonte, formacao, producoes: producoes(root).map(p=>({...p,fonte})) };
}
export async function processar(diretorio) {
    const ler = nome => readFile(path.join(diretorio,nome),'utf8');
    const cadastro = JSON.parse(await ler('docentes.json'));
    const catalogo = JSON.parse(await ler('instituicoes.json'));
    exigir(typeof cadastro.dadosSinteticos === 'boolean' && Array.isArray(cadastro.docentes) && cadastro.docentes.length > 0, 'Cadastro sintético inválido');
    exigir(catalogo && typeof catalogo === 'object' && !Array.isArray(catalogo), 'Catálogo inválido');
    const docentes = new Map(); const ids = new Set();
    for (const d of cadastro.docentes) {
        exigir(Number.isSafeInteger(d.id) && d.id > 0 && text(d.nome) && (d.dadosSinteticos === false ? cadastro.dadosSinteticos === false && d.publicacaoAutorizada === true && /^REAL-\d+$/.test(d.idCurriculo) : /^DEMO-\d+$/.test(d.idCurriculo)) && !docentes.has(d.idCurriculo) && !ids.has(d.id), 'Docente inválido ou duplicado');
        docentes.set(d.idCurriculo,d); ids.add(d.id);
    }
    const curriculos = [];
    for (const arquivo of (await readdir(diretorio)).filter(a => a.endsWith('.xml')).sort()) {
        const xml = await ler(arquivo); const root = xmlTree(xml); const id = attr(root,'NUMERO-IDENTIFICADOR');
        exigir(docentes.has(id), 'XML sem vínculo único no cadastro');
        curriculos.push(normalizarCurriculo(xml,docentes.get(id),catalogo)); docentes.delete(id);
    }
    exigir(docentes.size === 0, 'Existem docentes sem XML vinculado');
    return { versaoEsquema: '1.1', dadosSinteticos: curriculos.every(c=>c.dadosSinteticos), curriculos: curriculos.sort((a,b) => a.id-b.id) };
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
    try {
        const destino = process.argv[2];
        exigir(destino, 'Informe o caminho de saída do JSON');
        const dados = await processar(path.join(base,'fontes','curriculos'));
        await mkdir(path.dirname(path.resolve(destino)),{recursive:true});
        await writeFile(destino,JSON.stringify(dados,null,2)+'\n');
        console.log(`Processamento concluído: ${dados.curriculos.length} currículos; ${dados.curriculos.reduce((s,c)=>s+c.formacao.length,0)} formações; ${dados.curriculos.reduce((s,c)=>s+c.producoes.length,0)} produções.`);
    } catch (e) { console.error('Falha no processamento curricular:', e.message); process.exitCode = 1; }
}
