import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const txt = v => typeof v === 'string' && v.trim() ? v.trim() : null;
const arr = v => Array.isArray(v) ? v : [];
export const idAutor = v => typeof v === 'string' && /^(?:https:\/\/openalex\.org\/)?A\d+$/.test(v) ? v.split('/').at(-1) : null;
const idObra = v => typeof v === 'string' && /^https:\/\/openalex\.org\/W\d+$/.test(v) ? v : null;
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
// Comparações locais conservadoras: não dependem da pontuação de relevância da API.
const normalizar = v => (txt(v) ?? '').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const particulas = new Set(['de','da','do','das','dos','e']);
const tokensNome = v => normalizar(v).split(' ').filter(x=>x && !particulas.has(x));
const chaveNome = v => tokensNome(v).sort().join(' ');
const nomeCompleto = v => tokensNome(v).length>=2 && tokensNome(v).every(t=>t.length>1);
const doiNormalizado = v => {
    const s=(txt(v) ?? '').replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/i,'').toLowerCase();
    return /^10\.\d{4,9}\/\S+$/.test(s) ? s : null;
};
const distintos = xs => [...new Set(xs.filter(Boolean))];
const nomesAutor = a => [a.nome,...arr(a.nomesAlternativos)];
function instituicaoIgual(a,b) {
    const x=normalizar(a), y=normalizar(b);
    if(!x || !y) return false;
    if(x===y) return true;
    const palavras = s => s.split(' ').filter(t=>!['de','da','do','das','dos','of','the','and','e'].includes(t));
    const sigla = s => palavras(s).map(t=>t[0]).join('');
    return (/^[a-z]{3,8}$/.test(x) && palavras(y).length>=3 && x===sigla(y)) ||
        (/^[a-z]{3,8}$/.test(y) && palavras(x).length>=3 && y===sigla(x));
}
export function resumirAutor(a) {
    return {id:idAutor(a.id), nome:txt(a.display_name),
        nomesAlternativos:distintos([txt(a.full_name),...arr(a.display_name_alternatives).map(txt),...arr(a.raw_author_names).map(txt)]),
        orcid:txt(a.orcid), instituicoes:arr(a.affiliations).map(x=>txt(x.institution?.display_name)).filter(Boolean),
        ultimasInstituicoes:arr(a.last_known_institutions).map(x=>txt(x.display_name)).filter(Boolean),
        topicos:distintos(arr(a.topics).flatMap(t=>[txt(t.display_name),txt(t.subfield?.display_name),txt(t.field?.display_name)]))};
}
export async function identificar(d, api) {
    // Identificadores previamente revisados continuam tendo prioridade.
    if (d.openalexId) {
        const id=idAutor(d.openalexId); if(!id) throw Error('ID OpenAlex inválido no cadastro');
        const a=resumirAutor(await api(`authors/${id}`));
        if(a.id!==id || (d.orcid && orcid(d.orcid)!==orcid(a.orcid))) return {estado:'inconclusivo', candidatos:[a], motivo:'identificador_divergente'};
        return {estado:'identificado',autor:a,motivo:'id_revisado'};
    }
    if(d.orcid) {
        const r=await api('authors',{filter:`orcid:${orcid(d.orcid)}`,per_page:100});
        const candidatos=lista(r).map(resumirAutor).filter(a=>a.id && orcid(a.orcid)===orcid(d.orcid));
        if(candidatos.length===1 && r.meta.count===1) return {estado:'identificado',autor:candidatos[0],motivo:'orcid_confirmado'};
        // Não substituir um ORCID cadastrado por uma associação contraditória por nome.
        return {estado:'inconclusivo',candidatos,motivo:'orcid_nao_confirmado'};
    }
    const nomes=distintos([d.nome,...arr(d.nomesBibliograficos)].map(txt));
    const chaves=new Set(nomes.map(chaveNome).filter(Boolean));
    const completos=new Set(nomes.filter(nomeCompleto).map(chaveNome));
    const coincide = xs => xs.some(n=>chaves.has(chaveNome(n)));
    const coincideCompleto = xs => xs.some(n=>completos.has(chaveNome(n)));
    const candidatos=new Map();
    const instituicoes=distintos(arr(d.formacao).map(f=>txt(f.instituicao)));
    let buscaLimitada=false, evidenciasLimitadas=false;
    const consultasLimitadas=[];
    function limitar(tipo,valor,decisiva=true) {
        buscaLimitada=true; if(decisiva) evidenciasLimitadas=true;
        consultasLimitadas.push({tipo,valor});
    }
    function incluir(a) {
        if(!candidatos.has(a.id)) candidatos.set(a.id,{autor:a,nomesObservados:[],publicacoes:new Map(),origens:new Set()});
        return candidatos.get(a.id);
    }
    for(const n of nomes) {
        const r=await api('authors',{search:n,per_page:100});
        const resultados=lista(r);
        // Uma busca por iniciais pode ser ampla; a confirmação depende de nome completo e obras.
        if(r.meta.count>resultados.length) limitar('nome',n,nomeCompleto(n));
        for(const a of resultados.map(resumirAutor)) if(a.id && coincide(nomesAutor(a))) incluir(a).origens.add('nome');
    }
    // Busca inversa: uma obra conhecida do currículo pode revelar um autor ausente da busca nominal.
    const select='id,title,display_name,doi,publication_year,authorships,is_authors_truncated';
    const vistos=new Set();
    for(const p of arr(d.producoes)) {
        const titulo=normalizar(p.titulo), doi=doiNormalizado(p.doi);
        const chave=doi || titulo;
        if(!chave || vistos.has(chave)) continue;
        vistos.add(chave);
        // Títulos muito curtos e sem DOI não discriminam suficientemente uma obra.
        if(!doi && (titulo.length<12 || titulo.split(' ').length<3)) continue;
        let r;
        if(doi) r=await api('works',{filter:`doi:${doi}`,per_page:100,corpus:'all',select});
        if(!doi || (lista(r).length===0 && titulo)) {
            if(!titulo) continue;
            r=await api('works',{search:`"${p.titulo.replace(/"/g,' ')}"`,...(Number.isInteger(p.ano)?{filter:`publication_year:${p.ano}`}:{ }),per_page:100,corpus:'all',select});
        }
        const resultados=lista(r);
        if(r.meta.count>resultados.length) limitar('publicacao',p.titulo || doi);
        for(const w of resultados) {
            if(!idObra(w.id)) continue;
            const wd=doiNormalizado(w.doi);
            const doiIgual=!!doi && doi===wd;
            const tituloIgual=!!titulo && [w.title,w.display_name].some(t=>normalizar(t)===titulo);
            const anoIgual=Number.isInteger(p.ano) && p.ano===w.publication_year;
            // DOI divergente não pode ser compensado por um título igual.
            if(doi && wd && !doiIgual) continue;
            if(!doiIgual && !(tituloIgual && anoIgual)) continue;
            if(doiIgual && !tituloIgual && !anoIgual) continue;
            if(w.is_authors_truncated===true || !Array.isArray(w.authorships)) limitar('autoria',w.id);
            for(const autoria of arr(w.authorships)) {
                const id=idAutor(autoria.author?.id);
                if(!id) continue;
                const observados=distintos([txt(autoria.author?.display_name),txt(autoria.raw_author_name)]);
                if(!candidatos.has(id) && !coincide(observados)) continue;
                let c=candidatos.get(id);
                if(!c) {
                    const perfil=resumirAutor(await api(`authors/${id}`));
                    if(perfil.id!==id) {limitar('perfil_divergente',id);continue;}
                    c=incluir(perfil);
                }
                c.origens.add('publicacao');
                c.nomesObservados=distintos([...c.nomesObservados,...observados]);
                const demais=arr(w.authorships).filter(a=>idAutor(a.author?.id)!==id);
                const coautores=arr(p.autores).map(a=>a.nome).filter(n=>nomeCompleto(n) && !coincide([n]));
                const coautoresCoincidentes=distintos(coautores.filter(n=>demais.some(a=>[a.author?.display_name,a.raw_author_name].some(x=>chaveNome(x)===chaveNome(n)))));
                const afiliacoes=distintos([...arr(autoria.institutions).map(i=>txt(i.display_name)),...arr(autoria.raw_affiliation_strings).map(txt)]);
                const instituicoesCoincidentes=instituicoes.filter(i=>afiliacoes.some(a=>instituicaoIgual(i,a)));
                const evid={idObra:w.id,titulo:p.titulo??null,anoCurriculo:p.ano??null,anoOpenAlex:w.publication_year??null,
                    doiCoincidente:doiIgual,tituloCoincidente:tituloIgual,anoCoincidente:anoIgual,
                    tituloDistintivo:titulo.length>=35 && titulo.split(' ').length>=6,coautoresCoincidentes,instituicoesCoincidentes};
                // Duplicatas não viram duas evidências independentes.
                const anterior=c.publicacoes.get(w.id);
                if(!anterior || (evid.doiCoincidente && !anterior.doiCoincidente)) c.publicacoes.set(w.id,{...evid,chaveCurricular:titulo || doi});
            }
        }
    }
    const avaliados=[...candidatos.values()].map(c=>{
        const nomeConfirmado=coincideCompleto([...nomesAutor(c.autor),...c.nomesObservados]);
        const publicacoes=[...c.publicacoes.values()];
        const instituicoesCoincidentes=instituicoes.filter(i=>[...c.autor.instituicoes,...c.autor.ultimasInstituicoes].some(a=>instituicaoIgual(i,a)));
        const motivos=[];
        if(publicacoes.some(p=>p.doiCoincidente)) motivos.push('doi_coincidente');
        if(new Set(publicacoes.filter(p=>p.tituloCoincidente && p.anoCoincidente).map(p=>p.chaveCurricular)).size>=2) motivos.push('duas_publicacoes_coincidentes');
        if(publicacoes.some(p=>p.tituloCoincidente && p.anoCoincidente && (p.tituloDistintivo || p.coautoresCoincidentes.length || p.instituicoesCoincidentes.length || instituicoesCoincidentes.length))) motivos.push('publicacao_distintiva_ou_corroborada');
        const suficiente=nomeConfirmado && motivos.length>0;
        return {...c.autor,evidencias:{origens:[...c.origens],nomeCompletoCoincidente:nomeConfirmado,nomesObservados:c.nomesObservados,
            publicacoes:publicacoes.map(({chaveCurricular,...p})=>p),instituicoesCoincidentes,areaCurricular:d.area??null,motivos,suficiente}};
    });
    const fortes=avaliados.filter(a=>a.evidencias.suficiente);
    // Se duas identidades possuem obras curriculares, pode haver homonímia ou perfis divididos.
    const comObras=avaliados.filter(a=>a.evidencias.publicacoes.length>0);
    const diagnostico={candidatos:avaliados,buscaLimitada,consultasLimitadas};
    if(fortes.length===1 && comObras.length===1 && !evidenciasLimitadas) {
        const {evidencias,...autor}=fortes[0];
        return {estado:'identificado',autor,motivo:'evidencias_curriculares',...diagnostico};
    }
    const motivo=evidenciasLimitadas?'busca_limitada':comObras.length>1?'autorias_concorrentes':avaliados.length?'evidencias_insuficientes':buscaLimitada?'busca_limitada':'sem_candidatos';
    return {estado:avaliados.length || buscaLimitada ? 'inconclusivo':'nao_localizado',motivo,...diagnostico};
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
            if(resultado.estado!=='identificado') {docentes.push({...base,estado:resultado.estado,coletadoEm:new Date().toISOString(),candidatos:resultado.candidatos,buscaLimitada:resultado.buscaLimitada,motivo:resultado.motivo,consultasLimitadas:resultado.consultasLimitadas});continue;}
            const producoes=await obras(resultado.autor.id,api);
            docentes.push({...base,estado:producoes.length?'sucesso':'sem_producoes',autor:resultado.autor,candidatos:resultado.candidatos,buscaLimitada:resultado.buscaLimitada,motivo:resultado.motivo,consultasLimitadas:resultado.consultasLimitadas,coletadoEm:new Date().toISOString(),producoes});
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
        const publico={...resultado,docentes:resultado.docentes.map(({candidatos,erro,autor,motivo,consultasLimitadas,...d})=>({...d,autorId:autor?.id??null}))};
        await writeFile(saida,JSON.stringify(publico,null,2)+'\n');
        console.log('OpenAlex:',resultado.docentes.map(d=>`${d.idDocente}: ${d.estado} (${d.producoes.length})`).join('; '));
    } catch { console.error('Falha na geração do catálogo OpenAlex'); process.exitCode=1; }
}
