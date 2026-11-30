let opp = [];
let oppDados = null, oppErro = false, oppCarregando = false;
const oppFiltro = { busca: '', pais: '', grupo: '', pagina: 1 };
const nomesPais = new Intl.DisplayNames(['pt-BR'], {type:'region'});
const paisesISO = {Germany:'DE',Spain:'ES',Austria:'AT',France:'FR',Belgium:'BE',Poland:'PL',Sweden:'SE',Netherlands:'NL',Luxembourg:'LU',Slovakia:'SK',Estonia:'EE',Lithuania:'LT',Ireland:'IE',Czechia:'CZ',Portugal:'PT',Italy:'IT',Hungary:'HU',Bulgaria:'BG',Cyprus:'CY',Malta:'MT',Slovenia:'SI',Romania:'RO',Croatia:'HR',Latvia:'LV',Finland:'FI',Greece:'GR',Denmark:'DK'};
const nomePais = p => p ? (paisesISO[p] ? nomesPais.of(paisesISO[p]) : p) : 'União Europeia';
const nomeGrupo = g => g === 'europeu' ? 'Programa europeu' : 'Iniciativa nacional/regional';
const normalizarOpp = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
function linkOpp(s) { try { const u = new URL(s); return ['http:','https:'].includes(u.protocol) && !u.username && !u.password ? u.href : null; } catch { return null; } }
async function carregarOpp() {
    if (oppCarregando) return;
    oppCarregando = true; oppErro = false;
    try {
        const resposta = await fetch('data/oportunidades.json', {cache:'no-cache'});
        if (!resposta.ok) throw Error('HTTP ' + resposta.status);
        const dados = await resposta.json();
        if (!Array.isArray(dados.registros) || !dados.registros.length || !dados.registros.every(o => typeof o.titulo === 'string' && typeof o.descricao === 'string' && (o.pais === null || typeof o.pais === 'string') && ['europeu','nacional-regional'].includes(o.grupo) && linkOpp(o.link))) throw Error('Dados inválidos');
        opp = dados.registros; oppDados = dados;
    } catch { oppErro = true; }
    finally { oppCarregando = false; if (scr === 8) go(); }
}
function filtrarOpp(campo, valor) { oppFiltro[campo] = valor; oppFiltro.pagina = 1; renderOpp(); }
function limparOpp() { Object.assign(oppFiltro,{busca:'',pais:'',grupo:'',pagina:1}); go(); }
function paginarOpp(pagina) { oppFiltro.pagina = pagina; renderOpp(); document.querySelector('#opp-resultados')?.scrollIntoView({block:'start'}); }
function renderOpp() { const alvo = document.querySelector('#opp-resultados'); if (alvo) alvo.innerHTML = resultadosOpp(); }
function resultadosOpp() {
    const busca = normalizarOpp(oppFiltro.busca.trim());
    const filtrados = opp.filter(o => (!oppFiltro.pais || (o.pais || 'UE') === oppFiltro.pais) && (!oppFiltro.grupo || o.grupo === oppFiltro.grupo) && (!busca || normalizarOpp([o.titulo,o.descricao,o.pais || '',nomePais(o.pais)].join(' ')).includes(busca)));
    const tamanho = 12, paginas = Math.max(1,Math.ceil(filtrados.length/tamanho));
    oppFiltro.pagina = Math.min(oppFiltro.pagina,paginas);
    const inicio = (oppFiltro.pagina-1)*tamanho;
    return `<p class="opp-contagem" role="status">${filtrados.length} de ${opp.length} programas encontrados</p>${filtrados.length ? `<div class="opp-grid">${filtrados.slice(inicio,inicio+tamanho).map(o => `<article class="opp-card"><div class="opp-meta"><span class="opp-grupo">${esc(nomeGrupo(o.grupo))}</span><span class="opp-pais">${esc(nomePais(o.pais))}</span></div><h3>${esc(o.titulo)}</h3><p class="opp-descricao" lang="en">${esc(o.descricao)}</p><div class="opp-rodape"><small>Fonte: EURAXESS</small><a class="opp-link" href="${esc(linkOpp(o.link))}" target="_blank" rel="noopener noreferrer">Acessar programa ↗</a></div></article>`).join('')}</div><div class="opp-paginacao"><button class="g" ${oppFiltro.pagina===1?'disabled':''} onclick="paginarOpp(${oppFiltro.pagina-1})">Anterior</button><span>Página ${oppFiltro.pagina} de ${paginas}</span><button class="g" ${oppFiltro.pagina===paginas?'disabled':''} onclick="paginarOpp(${oppFiltro.pagina+1})">Próxima</button></div>` : '<div class="box empty">Nenhum programa corresponde aos filtros.</div>'}`;
}
S[8] = () => {
    const cab = hd('Oportunidades internacionais','RF-08 · Programas de pesquisa, financiamento e mobilidade provenientes do EURAXESS; somente consulta.');
    if (!oppDados) {
        if (oppErro) return cab + `<div class="box">Não foi possível carregar os programas. Se estiver abrindo o HTML diretamente, use um servidor HTTP local.<p><button onclick="oppErro=false;go()">Tentar novamente</button></p></div>`;
        if (!oppCarregando) carregarOpp();
        return cab + '<div class="box" role="status">Carregando programas...</div>';
    }
    const paises = [...new Set(opp.map(o=>o.pais || 'UE'))].sort((a,b)=>nomePais(a==='UE'?null:a).localeCompare(nomePais(b==='UE'?null:b),'pt-BR'));
    const opcoes = (itens, selecionado) => itens.map(([v,n])=>`<option value="${esc(v)}" ${v===selecionado?'selected':''}>${esc(n)}</option>`).join('');
    return cab + `<div class="opp-intro"><strong>Catálogo de programas internacionais</strong><p>Consulte a página original para confirmar elegibilidade, prazos e inscrições. Os dados não comprovam vagas abertas. Área, modalidade e prazo não são fornecidos como campos estruturados nesta fonte.</p><small>Fonte: <a href="https://euraxess.ec.europa.eu/jobs" target="_blank" rel="noopener noreferrer">EURAXESS</a> · Referência dos dados: ${esc(oppDados.coletadoEm.slice(0,10).split('-').reverse().join('/'))} · Descrições no idioma original.</small></div><div class="box opp-filtros"><div class="row"><label class="opp-busca">Buscar programa<input type="search" placeholder="Nome, país ou palavra-chave" value="${esc(oppFiltro.busca)}" oninput="filtrarOpp('busca',this.value)"></label><label>País / região<select onchange="filtrarOpp('pais',this.value)"><option value="">Todos</option>${opcoes(paises.map(p=>[p,nomePais(p==='UE'?null:p)]),oppFiltro.pais)}</select></label><label>Grupo<select onchange="filtrarOpp('grupo',this.value)"><option value="">Todos</option>${opcoes([['nacional-regional','Nacional / regional'],['europeu','Europeu']],oppFiltro.grupo)}</select></label><button class="g" onclick="limparOpp()">Limpar filtros</button></div></div><section id="opp-resultados" aria-label="Resultados">${resultadosOpp()}</section>`;
};
