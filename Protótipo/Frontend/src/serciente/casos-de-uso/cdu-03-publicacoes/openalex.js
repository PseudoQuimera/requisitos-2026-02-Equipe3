// Catálogo externo: leitura de JSON estático, sem credenciais ou consultas da API no navegador.
let dadosCurriculares = null, dadosOpenAlex = null, estadoCurricular = 'pendente', estadoOpenAlex = 'pendente';
const filtroOpenAlex = {busca:'', tipo:'', ano:'', pagina:1};
async function carregarDadosCientificos() {
    if(estadoCurricular==='carregando'||estadoOpenAlex==='carregando') return;
    estadoCurricular=estadoOpenAlex='carregando';
    async function ler(arquivo, validar) {
        const r=await fetch('data/'+arquivo,{cache:'no-cache'}); if(!r.ok) throw Error('HTTP '+r.status);
        const j=await r.json(); if(!validar(j)) throw Error('Dados inválidos'); return j;
    }
    await Promise.all([
        ler('curriculos.json',j=>Array.isArray(j.curriculos)&&j.curriculos.every(c=>Number.isSafeInteger(c.id)&&typeof c.nome==='string'&&Array.isArray(c.formacao)&&Array.isArray(c.producoes)))
            .then(j=>{dadosCurriculares=j;estadoCurricular='ok';}).catch(()=>{estadoCurricular='erro';}),
        ler('openalex.json',j=>j.fonte==='OpenAlex'&&Array.isArray(j.docentes)&&j.docentes.every(d=>Number.isSafeInteger(d.idDocente)&&Array.isArray(d.producoes)))
            .then(j=>{dadosOpenAlex=j;estadoOpenAlex='ok';}).catch(()=>{estadoOpenAlex='erro';})
    ]);
    if(scr===1 || scr===11) go();
}
function docentesCurriculares() {
    if(!dadosCurriculares) return ds();
    return dadosCurriculares.curriculos.filter(c=>cur===2||c.id===1).map(c=>({id:c.id,n:c.nome,c:c.area||'Área não informada',t:c.titulacao||'Titulação não informada',fonte:c.fonte,f:c.formacao.map(f=>[f.nivel||'—',f.instituicao||'—',f.pais||'Não informado'])}));
}
function publicacoesCurriculares(ids) {
    if(!dadosCurriculares) return ps().filter(p=>ids.includes(p.d));
    return dadosCurriculares.curriculos.filter(c=>ids.includes(c.id)&&(cur===2||c.id===1)).flatMap(c=>c.producoes.map(p=>({id:p.id,d:c.id,t:p.titulo,tp:p.tipo,natureza:p.natureza,a:p.ano,v:p.veiculo,afiliacoes:p.afiliacoesIdentificadas,fonte:p.fonte,docente:c.nome,autores:p.autores,doi:p.doi})));
}
function linkCientifico(v) {try {const u=new URL(v);return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password ? u.href : null;}catch{return null;}}
function ancoraCientifica(v,rotulo) {const u=linkCientifico(v);return u?`<a class="opp-link" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(rotulo)} ↗</a>`:'';}
function paisCientifico(c) {try{return /^[A-Z]{2}$/.test(c||'')?new Intl.DisplayNames(['pt-BR'],{type:'region'}).of(c):c||'País não informado';}catch{return c||'País não informado';}}
const estadosOpenAlex={nao_habilitado:'Consulta não habilitada para este docente.',nao_localizado:'Docente não localizado na fonte consultada.',inconclusivo:'Identificação inconclusiva; requer revisão do vínculo.',sem_producoes:'Docente identificado, mas nenhuma produção retornada.',falha:'Não foi possível concluir a coleta na fonte externa.',sucesso:'Produções recuperadas com sucesso.'};
function filtrarOpenAlex(k,v){filtroOpenAlex[k]=v;filtroOpenAlex.pagina=1;atualizarOpenAlex();}
function limparOpenAlex(){Object.assign(filtroOpenAlex,{busca:'',tipo:'',ano:'',pagina:1});go();}
function paginarOpenAlex(p){filtroOpenAlex.pagina=p;atualizarOpenAlex();document.querySelector('#oa-resultados')?.scrollIntoView?.({block:'start'});}
function atualizarOpenAlex(){const alvo=document.querySelector('#oa-resultados');if(alvo)alvo.innerHTML=resultadosOpenAlex();}
function registrosOpenAlex(){const ids=new Set(docentesCurriculares().filter(d=>cur===2&&sd===0||d.id===sd).map(d=>d.id));return (dadosOpenAlex?.docentes||[]).filter(d=>ids.has(d.idDocente));}
function obrasOpenAlex(){const nomes=new Map(docentesCurriculares().map(d=>[d.id,d.n]));return registrosOpenAlex().filter(d=>d.estado==='sucesso').flatMap(d=>d.producoes.map(p=>({...p,docente:nomes.get(d.idDocente),dataColeta:d.coletadoEm})));}
function cardOpenAlex(p){
    const autores=Array.isArray(p.autores)?p.autores:[];
    const afiliacoes=autores.flatMap(a=>(a.instituicoes||[]).map(i=>`${a.nome||'Autor não informado'} — ${i.nome||'Instituição não informada'} (${paisCientifico(i.pais)})`));
    const brutas=autores.flatMap(a=>(a.afiliacoesOriginais||[]).map(i=>`${a.nome||'Autor não informado'} — ${i}`));
    const original=ancoraCientifica(p.linkOriginal,'Acessar publicação');const aberto=ancoraCientifica(p.linkAberto,'Versão de acesso aberto');
    return `<article class="opp-card"><div class="opp-meta"><span class="opp-grupo">${esc(p.tipo||'Não informado')}</span><span class="opp-pais">${esc(p.ano??'Ano não informado')}</span></div><h3>${esc(p.titulo||'Título não informado')}</h3><p class="opp-descricao"><b>Docente:</b> ${esc(p.docente||'')}<br><b>Autores:</b> ${esc(autores.map(a=>a.nome).filter(Boolean).join('; ')||'Não informados')}<br><b>Veículo:</b> ${esc(p.veiculo||'Não informado')}<br><b>Acesso aberto:</b> ${p.acessoAberto===true?'Identificado pela fonte':p.acessoAberto===false?'Não identificado pela fonte':'Não informado'}${p.licenca?'<br><b>Licença da versão:</b> '+esc(p.licenca):''}</p><details><summary>Afiliações identificadas</summary><p>${esc([...new Set(afiliacoes)].join('; ')||'Metadados estruturados indisponíveis')}</p>${brutas.length?'<p><b>Afiliações originais:</b> '+esc([...new Set(brutas)].join('; '))+'</p>':''}</details>${p.doi?'<p class="opp-descricao">DOI: '+ancoraCientifica(p.doi,p.doi)+'</p>':''}<div class="opp-rodape"><small>Fonte: OpenAlex${p.dataColeta?' · '+esc(p.dataColeta.slice(0,10).split('-').reverse().join('/')):''}</small><div>${original||'<small>Endereço original não localizado</small>'} ${aberto} ${ancoraCientifica(p.id,'Registro OpenAlex')}</div></div></article>`;
}
function resultadosOpenAlex(){
    const obras=obrasOpenAlex(), q=filtroOpenAlex.busca.toLowerCase().trim();
    const filtradas=obras.filter(p=>(!filtroOpenAlex.tipo||p.tipo===filtroOpenAlex.tipo)&&(!filtroOpenAlex.ano||String(p.ano)===filtroOpenAlex.ano)&&(!q||[p.titulo,p.docente,p.veiculo,...(p.autores||[]).map(a=>a.nome)].join(' ').toLowerCase().includes(q)));
    const paginas=Math.max(1,Math.ceil(filtradas.length/12));filtroOpenAlex.pagina=Math.min(Math.max(1,filtroOpenAlex.pagina),paginas);
    return `<p class="opp-contagem" role="status">${filtradas.length} de ${obras.length} produções recuperadas (por docente)</p>${filtradas.length?`<div class="opp-grid">${filtradas.slice((filtroOpenAlex.pagina-1)*12,filtroOpenAlex.pagina*12).map(cardOpenAlex).join('')}</div><div class="opp-paginacao"><button class="g" ${filtroOpenAlex.pagina===1?'disabled':''} onclick="paginarOpenAlex(${filtroOpenAlex.pagina-1})">Anterior</button><span>Página ${filtroOpenAlex.pagina} de ${paginas}</span><button class="g" ${filtroOpenAlex.pagina===paginas?'disabled':''} onclick="paginarOpenAlex(${filtroOpenAlex.pagina+1})">Próxima</button></div>`:'<div class="box empty">Nenhuma produção disponível para os filtros.</div>'}`;
}
function renderOpenAlex(){
    const intro='<h3>Produção científica — fonte externa</h3><div class="opp-intro"><strong>Catálogo de publicações</strong><p>Produções atribuídas ao docente pela fonte consultada. A cobertura pode ser incompleta. Afiliações não comprovam convênios. O acesso ao texto depende da fonte original.</p><small>Fonte: <a href="https://openalex.org/" target="_blank" rel="noopener noreferrer">OpenAlex</a> · Coleta automatizada pelo GitHub Actions.</small></div>';
    if(estadoOpenAlex==='carregando'||estadoOpenAlex==='pendente')return intro+'<div class="box" role="status">Carregando catálogo...</div>';
    if(estadoOpenAlex==='erro')return intro+'<div class="box">Catálogo externo indisponível. <button class="g" onclick="carregarDadosCientificos()">Tentar novamente</button></div>';
    if(!dadosCurriculares)return intro+'<div class="box">Currículo não carregado; vínculos externos não exibidos.</div>';
    const registros=registrosOpenAlex(), obras=obrasOpenAlex();
    const nomes=new Map(docentesCurriculares().map(d=>[d.id,d.n]));
    const status=registros.map(d=>`<p><b>${esc(nomes.get(d.idDocente))}:</b> ${esc(estadosOpenAlex[d.estado]||'Estado não informado')}${d.coletadoEm?' · '+esc(d.coletadoEm.slice(0,10).split('-').reverse().join('/')):''}</p>`).join('');
    const opcoes=(itens,selecionado)=>itens.map(v=>`<option value="${esc(v)}" ${String(v)===selecionado?'selected':''}>${esc(v)}</option>`).join('');
    return intro+`<div class="box" role="status">${status||'Nenhuma coleta externa disponível para a seleção.'}</div>`+(obras.length?`<div class="box opp-filtros"><div class="row"><label class="opp-busca">Buscar publicação<input type="search" value="${esc(filtroOpenAlex.busca)}" oninput="filtrarOpenAlex('busca',this.value)"></label><label>Tipo<select onchange="filtrarOpenAlex('tipo',this.value)"><option value="">Todos</option>${opcoes([...new Set(obras.map(p=>p.tipo).filter(Boolean))].sort(),filtroOpenAlex.tipo)}</select></label><label>Ano<select onchange="filtrarOpenAlex('ano',this.value)"><option value="">Todos</option>${opcoes([...new Set(obras.map(p=>p.ano).filter(Boolean))].sort((a,b)=>b-a),filtroOpenAlex.ano)}</select></label><button class="g" onclick="limparOpenAlex()">Limpar filtros</button></div></div><section id="oa-resultados" aria-label="Produções externas">${resultadosOpenAlex()}</section>`:'');
}
