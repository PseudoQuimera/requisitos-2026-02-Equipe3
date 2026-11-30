import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const txt = v => typeof v === 'string' && v.trim() ? v.trim() : null;
const arr = v => Array.isArray(v) ? v : [];
export const idAutor = v => typeof v === 'string' && /^(?:https:\/\/openalex\.org\/)?A\d+$/.test(v) ? v.split('/').at(-1) : null;
const idObra = v => typeof v === 'string' && /^https:\/\/openalex\.org\/W\d+$/.test(v) ? v : null;
const nome = v => (txt(v) ?? '').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(' ').sort().join(' ');
const orcid = v => (txt(v) ?? '').replace(/^https:\/\/orcid\.org\//i,'').toUpperCase();
function url(v) { try { const u = new URL(v); return ['http:','https:'].includes(u.protocol) && !u.username && !u.password && ![...u.searchParams.keys()].some(k=>/api.?key|token|secret/i.test(k)) ? u.href : null; } catch { return null; } }
export function cliente(key, {fetchImpl=fetch, sleep=ms=>new Promise(r=>setTimeout(r,ms))}={}) {
    return async (endpoint, params={}) => {
        if (!key) throw Error('Chave OpenAlex não configurada');
        const u = new URL(endpoint,'https://api.openalex.org/');
        if (u.origin !== 'https://api.openalex.org') throw Error('Endpoint inválido');
        for (const [k,v] of Object.entries(params)) u.searchParams.set(k,v);
        u.searchParams.set('api_key',key);
        for(let i=0;i<3;i++) {
            let r;
            try { r=await fetchImpl(u,{signal:AbortSignal.timeout(30000),redirect:'error'}); } catch { if(i===2) throw Error('Falha de conexão com OpenAlex'); await sleep(1000*(i+1)); continue; }
            if(r.ok) { try { return await r.json(); } catch { throw Error('Resposta JSON inválida do OpenAlex'); } }
            if(i===2 || !(r.status===429 || r.status>=500)) throw Error(`OpenAlex HTTP ${r.status}`);
            const espera=Number(r.headers?.get('retry-after')); await sleep(Math.min(30000,Math.max(1000*(i+1),Number.isFinite(espera)?espera*1000:0)));
        }
    };
}
function lista(res) { if(!Array.isArray(res?.results) || !res.meta || !Number.isSafeInteger(res.meta.count) || res.meta.count<0) throw Error('Lista OpenAlex inválida'); return res.results; }
export function resumirAutor(a) { return {id:idAutor(a.id), nome:txt(a.display_name), nomesAlternativos:arr(a.display_name_alternatives).filter(txt), orcid:txt(a.orcid), instituicoes:arr(a.affiliations).map(x=>txt(x.institution?.display_name)).filter(Boolean), ultimasInstituicoes:arr(a.last_known_institutions).map(x=>txt(x.display_name)).filter(Boolean)}; }
export async function identificar(d, api) {
    // Um ID revisado manualmente ou ORCID verificado é necessário para publicar resultados.
    if (d.openalexId) {
        const id=idAutor(d.openalexId); if(!id) throw Error('ID OpenAlex inválido no cadastro');
        const a=resumirAutor(await api(`authors/${id}`));
        if(a.id!==id || (d.orcid && orcid(d.orcid)!==orcid(a.orcid))) return {estado:'inconclusivo', candidatos:[a]};
        return {estado:'identificado',autor:a};
    }
    if(d.orcid) {
        const r=await api('authors',{filter:`orcid:${orcid(d.orcid)}`,per_page:100});
        const candidatos=lista(r).map(resumirAutor).filter(a=>a.id && orcid(a.orcid)===orcid(d.orcid));
        if(candidatos.length===1 && r.meta.count===1) return {estado:'identificado',autor:candidatos[0]};
        if(candidatos.length) return {estado:'inconclusivo',candidatos};
    }
    const candidatos=new Map(); let incompleto=false;
    const nomes=[...new Set([d.nome,...arr(d.nomesBibliograficos)].map(txt).filter(Boolean))];
    for(const n of nomes) {
        const r=await api('authors',{search:n,per_page:100});
        const resultados=lista(r); if(r.meta.count>resultados.length) incompleto=true;
        for(const a of resultados.map(resumirAutor)) if(a.id && [a.nome,...a.nomesAlternativos].some(x=>nome(x)===nome(n))) candidatos.set(a.id,a);
    }
    // Mesmo candidato único por nome não confirma identidade. Revisão evita homônimos.
    return {estado:candidatos.size || incompleto ? 'inconclusivo':'nao_localizado', candidatos:[...candidatos.values()], buscaLimitada:incompleto};
}
const tipos={article:'Artigo',book:'Livro','book-chapter':'Capítulo','proceedings-article':'Trabalho em evento',preprint:'Preprint',dissertation:'Dissertação/tese',review:'Revisão',dataset:'Conjunto de dados'};
export function normalizarObra(w) {
    if(!idObra(w.id)) throw Error('Produção sem identificador OpenAlex válido');
    const principal=w.primary_location ?? {}, aberta=w.best_oa_location ?? {};
    const oa= [aberta,...arr(w.locations).filter(l=>l.is_oa)].filter(l=>l.is_oa===true);
    const linkAberto=oa.map(l=>url(l.pdf_url)||url(l.landing_page_url)).find(Boolean) || null;
    return {id:w.id,titulo:txt(w.title)||txt(w.display_name),tipo:tipos[w.type] ?? txt(w.type) ?? 'Não informado',tipoOriginal:txt(w.type),ano:Number.isInteger(w.publication_year)?w.publication_year:null,veiculo:txt(principal.source?.display_name),doi:url(w.doi),idioma:txt(w.language),linkOriginal:url(principal.landing_page_url)||url(w.doi),linkAberto,acessoAberto:typeof w.open_access?.is_oa==='boolean'?w.open_access.is_oa:null,licenca:txt(aberta.license),autores:arr(w.authorships).map(a=>({id:idAutor(a.author?.id),nome:txt(a.author?.display_name)||txt(a.raw_author_name),instituicoes:arr(a.institutions).map(i=>({id:txt(i.id),nome:txt(i.display_name),pais:txt(i.country_code),ror:txt(i.ror)})),afiliacoesOriginais:arr(a.raw_affiliation_strings).filter(txt)})),fonte:'OpenAlex'};
}
export async function obras(id,api) {
    if(!idAutor(id)) throw Error('Autor inválido');
    const encontrados=new Map(), cursores=new Set(); let cursor='*';
    while(cursor) {
        if(cursores.has(cursor)) throw Error('Cursor repetido na API'); cursores.add(cursor);
        const r=await api('works',{filter:`authorships.author.id:${idAutor(id)}`,per_page:100,corpus:'all',cursor,select:'id,title,display_name,type,publication_year,primary_location,doi,language,best_oa_location,locations,open_access,authorships'});
        const registros=lista(r);
        for(const w of registros) {const n=normalizarObra(w); encontrados.set(n.id,n);}
        if(!Object.hasOwn(r.meta,'next_cursor')) throw Error('Resposta sem cursor');
        if(!registros.length) break;
        cursor=r.meta.next_cursor;
        if(cursor!==null && typeof cursor!=='string') throw Error('Cursor inválido');
    }
    return [...encontrados.values()].sort((a,b)=>(b.ano??0)-(a.ano??0)||a.id.localeCompare(b.id));
}
export async function coletar(curriculos,api) {
    const docentes=[];
    for(const d of curriculos) {
        const base={idDocente:d.id,coletadoEm:null,producoes:[]};
        if(d.dadosSinteticos!==false || d.consultaOpenAlex!==true) {docentes.push({...base,estado:'nao_habilitado'});continue;}
        try {
            const resultado=await identificar(d,api);
            // Candidatos ficam somente no relatório privado de revisão (não no JSON público).
            if(resultado.estado!=='identificado') {docentes.push({...base,estado:resultado.estado,coletadoEm:new Date().toISOString(),candidatos:resultado.candidatos,buscaLimitada:resultado.buscaLimitada});continue;}
            const producoes=await obras(resultado.autor.id,api);
            docentes.push({...base,estado:producoes.length?'sucesso':'sem_producoes',autor:resultado.autor,coletadoEm:new Date().toISOString(),producoes});
        } catch(e) {docentes.push({...base,estado:'falha',coletadoEm:new Date().toISOString(),erro:e.message});}
    }
    return {versaoEsquema:'1.0',fonte:'OpenAlex',docentes};
}
if(process.argv[1] && import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href) {
    try {
        const [entrada,saida,revisao]=process.argv.slice(2); if(!entrada||!saida||!revisao) throw Error('Uso: node coletar-openalex.mjs curriculos.json openalex.json revisao.json');
        const dados=JSON.parse(await readFile(entrada,'utf8'));
        const resultado=await coletar(dados.curriculos,cliente(process.env.OPENALEX_API_KEY));
        await mkdir(path.dirname(path.resolve(saida)),{recursive:true});
        await writeFile(revisao,JSON.stringify(resultado.docentes.map(({producoes,...d})=>d),null,2)+'\n');
        const publico={...resultado,docentes:resultado.docentes.map(({candidatos,erro,autor,...d})=>({...d,autorId:autor?.id??null}))};
        await writeFile(saida,JSON.stringify(publico,null,2)+'\n');
        console.log('OpenAlex:',resultado.docentes.map(d=>`${d.idDocente}: ${d.estado} (${d.producoes.length})`).join('; '));
    } catch { console.error('Falha na geração do catálogo OpenAlex'); process.exitCode=1; }
}
