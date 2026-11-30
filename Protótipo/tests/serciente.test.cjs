// Teste offline de regressão: node "Protótipo/tests/serciente.test.cjs"
// Simula apenas as APIs de DOM/armazenamento necessárias; não substitui teste de navegador.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '../Frontend/src/serciente');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
for (const [, href] of html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)) {
    if (!href.startsWith('https:')) assert(fs.existsSync(path.join(root, href)), href);
}
const registros = JSON.parse(fs.readFileSync(path.join(root,'data/oportunidades.json'),'utf8'));
function ambiente(perfil, storage = new Map(), dados = {}) {
    const nodes = new Map();
    const timers = new Map();
    let timerId = 0;
    const el = s => {
        if (!nodes.has(s)) nodes.set(s,{innerHTML:'',textContent:'',style:{},addEventListener(){},setAttribute(){}});
        return nodes.get(s);
    };
    const sandbox = vm.createContext({console, URL, Intl, Date, setTimeout:(fn,delay)=>{const id=++timerId;timers.set(id,{fn,delay});return id;}, clearTimeout:id=>timers.delete(id),
        location:{hash:'#perfil='+perfil}, document:{querySelector:s=>s.startsWith('#coleta-') ? null : el(s),querySelectorAll:()=>[],body:{classList:{remove(){},toggle(){},contains(){return false}}},addEventListener(){}},
        localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},
        fetch:async url=>{if(url==='data/oportunidades.json')return {ok:true,json:async()=>registros};if(Object.hasOwn(dados,url))return {ok:true,json:async()=>dados[url]};return {ok:false,status:404};}});
    const run = code=>vm.runInContext(code,sandbox);
    scripts.forEach(src=>vm.runInContext(fs.readFileSync(path.join(root,src),'utf8'),sandbox,{filename:src}));
    const concluirColetas = () => {
        for (const [id,t] of [...timers]) if(t.delay===1800) {timers.delete(id);t.fn();}
    };
    return {run,el,storage,concluirColetas};
}
(async()=>{
    for (const [perfil,ids] of [[1,[1,7,8]],[2,[1,7,8,10,11,15]],[5,[15,16,17,20]]]) {
        const a=ambiente(perfil);
        assert.equal(a.run('M.filter(m=>m[2].includes(cur)).map(m=>m[0]).join()'),ids.join());
        for (const id of ids) {
            a.run(`scr=${id};go()`);
            if(id===8) { await new Promise(setImmediate); assert.match(a.el('#mn').innerHTML,/opp-card/); a.run("oppFiltro.busca='zzzzzzzz';");assert.match(a.run('resultadosOpp()'),/Nenhum programa corresponde/);a.run("oppFiltro.busca='';");assert.match(a.run('resultadosOpp()'),/opp-card/); }
            assert.match(a.el('#mn').innerHTML,/<h2>/);
        }
        if(perfil!==5) assert.equal(a.run("registrarConfiguracaoColeta(18,{quantidade:1,unidade:'horas'})"),false);
        console.log('OK: perfil '+perfil+' e CDUs '+ids.join(', '));
    }
    // Consulta unificada dos CDUs 01 e 03.
    const docente=ambiente(1);
    assert.match(docente.el('#mn').innerHTML,/Ana Beatriz Lima/);
    assert.match(docente.el('#mn').innerHTML,/Formação acadêmica/);
    assert.match(docente.el('#mn').innerHTML,/Publicações científicas/);
    assert.match(docente.el('#mn').innerHTML,/Fundamentos do processo coletivo/);
    assert.match(docente.el('#mn').innerHTML,/Congresso LGPD/);
    assert.doesNotMatch(docente.el('#mn').innerHTML,/Carlos Mendes|Telemedicina no Nordeste|Todos os docentes/);
    docente.run('sd=0;go()');
    assert.doesNotMatch(docente.el('#mn').innerHTML,/Carlos Mendes|Telemedicina no Nordeste/);
    docente.run('sd=4;go()');
    assert.match(docente.el('#mn').innerHTML,/Ana Beatriz Lima/);
    assert.doesNotMatch(docente.el('#mn').innerHTML,/Telemedicina no Nordeste/);
    const gestor=ambiente(2);
    gestor.run('sd=2;go()');
    assert.match(gestor.el('#mn').innerHTML,/TU München/);
    assert.match(gestor.el('#mn').innerHTML,/Otimização de redes elétricas/);
    assert.doesNotMatch(gestor.el('#mn').innerHTML,/Fundamentos do processo coletivo/);
    gestor.run('sd=3;go()');
    assert.match(gestor.el('#mn').innerHTML,/Ansiedade em estudantes universitários/);
    gestor.run('sd=4;go()');
    assert.match(gestor.el('#mn').innerHTML,/Formação indisponível na fonte/);
    assert.match(gestor.el('#mn').innerHTML,/Telemedicina no Nordeste/);
    assert.match(gestor.el('#mn').innerHTML,/Metadados indisponíveis/);
    gestor.run("sd=0;go()");
    assert.equal(gestor.run('P.every(p => document.querySelector("#mn").innerHTML.includes(p.t))'),true);
    gestor.run("filtroPublicacoesCurriculo.tipo='Livro';go()");
    assert.match(gestor.el('#mn').innerHTML,/Fundamentos do processo coletivo/);
    assert.doesNotMatch(gestor.el('#mn').innerHTML,/Telemedicina no Nordeste/);
    gestor.run("filtroPublicacoesCurriculo.ano='2025';go()");
    assert.match(gestor.el('#mn').innerHTML,/Nenhuma publicação corresponde aos filtros/);
    gestor.run('limparFiltrosPublicacoesCurriculo()');
    assert.match(gestor.el('#mn').innerHTML,/Telemedicina no Nordeste/);
    console.log('OK: consulta unificada, seleção, filtros, dados ausentes e restrição demonstrativa.');
    // Dados de teste independentes, não publicados no catálogo.
    const curriculos={curriculos:[{id:1,nome:'Docente fictício',fonte:'Lattes simulado',formacao:[],producoes:[]},{id:5,nome:'Docente teste A',fonte:'Lattes (representação autorizada)',formacao:[{nivel:'Doutorado',instituicao:'Instituição teste',pais:'Portugal'}],producoes:[{id:1,titulo:'Resumo de teste',tipo:'Artigo',natureza:'RESUMO',ano:2020,afiliacoesIdentificadas:[]}]},{id:6,nome:'Docente teste B',fonte:'Lattes (representação autorizada)',formacao:[],producoes:[]}]};
    const producoes=Array.from({length:13},(_,i)=>({id:'https://openalex.org/W'+(i+1),titulo:'Publicação teste '+(i+1),tipo:'Artigo',ano:2025,linkOriginal:'https://example.org/artigo',linkAberto:'https://example.org/texto.pdf',acessoAberto:true,autores:[{nome:'Autor teste',instituicoes:[{nome:'Instituição teste',pais:'PT'}]}]}));
    const oa={fonte:'OpenAlex',docentes:[{idDocente:1,estado:'nao_habilitado',producoes:[]},{idDocente:5,estado:'sucesso',producoes},{idDocente:6,estado:'inconclusivo',producoes:[]}]};
    const fixtures={'data/curriculos.json':curriculos,'data/openalex.json':oa};
    const ext=ambiente(2,new Map(),fixtures);await new Promise(setImmediate);
    ext.run('sd=5;go()');assert.match(ext.el('#mn').innerHTML,/Docente teste A/);assert.match(ext.el('#mn').innerHTML,/Artigo \(resumo\)/);assert.match(ext.el('#mn').innerHTML,/13 de 13/);assert.match(ext.el('#mn').innerHTML,/Versão de acesso aberto/);assert.match(ext.el('#mn').innerHTML,/Portugal/);assert.doesNotMatch(ext.el('#mn').innerHTML,/Publicação teste 13</);
    ext.run('filtroOpenAlex.pagina=2');assert.match(ext.run('resultadosOpenAlex()'),/Publicação teste 13/);
    ext.run("filtroOpenAlex.busca='inexistente'");assert.match(ext.run('resultadosOpenAlex()'),/Nenhuma produção disponível/);
    ext.run('sd=6;limparOpenAlex()');assert.match(ext.el('#mn').innerHTML,/Identificação inconclusiva/);assert.doesNotMatch(ext.el('#mn').innerHTML,/Publicação teste 1</);
    const extDoc=ambiente(1,new Map(),fixtures);await new Promise(setImmediate);assert.doesNotMatch(extDoc.el('#mn').innerHTML,/Docente teste A|Publicação teste/);
    console.log('OK: catálogo OpenAlex, JSON curricular, paginação, filtros, identificação inconclusiva e perfis.');
    const a=ambiente(5);
    for(const n of [0,-1,1.5,Infinity,NaN]) assert.equal(a.run(`intervaloValido(${n})`),false);
    assert.equal(a.run("configValida(19,{quantidade:1,unidade:'horas',fontes:[]})"),false);
    assert.equal(a.run("configValida(19,{quantidade:1,unidade:'horas',fontes:['desconhecida']})"),false);
    assert.equal(a.run("configValida(19,{quantidade:1,unidade:'horas',fontes:['euraxess','euraxess']})"),false);
    a.run("scr=20;go()");assert.match(a.el('#mn').innerHTML,/Erasmus\+/);assert.match(a.el('#mn').innerHTML,/Selecionar todos/);
    assert.equal(a.run("registrarConfiguracaoColeta(19,{quantidade:6,unidade:'horas',fontes:['euraxess','daad']})"),true);
    assert.equal(a.run("registrarConfiguracaoColeta(18,{quantidade:3,unidade:'dias'})"),true);
    const b=ambiente(5,a.storage);assert.equal(b.run('descricaoIntervalo(configuracaoColetas[19])'),'A cada 6 horas');assert.equal(b.run('descricaoIntervalo(configuracaoColetas[18])'),'A cada 3 dias');assert.equal(b.run('nomesFontesColeta(configuracaoColetas[19].fontes)'),'EURAXESS, DAAD');
    b.run('scr=20;go()');assert.match(b.el('#mn').innerHTML,/Coletar agora/);
    assert.equal(b.run('simularColeta(19,false)'),true);
    assert.equal(b.run('simularColeta(19,false)'),false);
    assert.equal(b.run('runs.length'),0);
    assert.match(b.run("conteudoControleColeta(19,'configuracao')"),/<progress/);
    assert.match(b.run("conteudoControleColeta(19,'configuracao')"),/disabled/);
    assert.match(b.run("conteudoControleColeta(19,'configuracao')"),/EURAXESS, DAAD/);
    b.run("registrarConfiguracaoColeta(19,{quantidade:6,unidade:'horas',fontes:['euraxess']})");
    b.run('scr=16;go()');assert.match(b.el('#mn').innerHTML,/<progress/);
    assert.equal(b.run('simularColeta(18,true)'),true);
    b.concluirColetas();assert.equal(b.run('runs.length'),2);
    assert.doesNotMatch(b.run("conteudoControleColeta(19,'configuracao')"),/<progress/);
    assert.match(b.run("conteudoControleColeta(19,'configuracao')"),/Concluído/);
    assert.match(b.run("conteudoControleColeta(19,'configuracao')"),/EURAXESS, DAAD/);
    b.run('go()');assert.match(b.el('#mn').innerHTML,/EURAXESS, DAAD/);assert.match(b.el('#mn').innerHTML,/Falha simulada/);b.run('scr=15;go()');assert.match(b.el('#mn').innerHTML,/EURAXESS, DAAD/);
    assert.equal(ambiente(5).run('simularColeta(19,false)'),false);
    assert.equal(ambiente(2,b.storage).run('simularColeta(19,false)'),false);
    console.log('OK: coleta manual simulada, carregamento, bloqueio de duplicidade, navegação e conclusão.');
    b.run('scr=20;go()');assert.match(b.el('#mn').innerHTML,/A cada 6 horas/);assert.match(b.el('#mn').innerHTML,/A cada 3 dias/);
    a.storage.set('serciente:configuracao-coletas:v1','{malformado');assert.equal(ambiente(5,a.storage).run('configuracaoColetas[19]'),null);
    // Exercita controles de seleção com caixas e formulário simulados.
    const caixas=[{checked:true,setCustomValidity(v){this.erro=v;}},{checked:false},{checked:false}];
    const todas={checked:false,indeterminate:false};const contador={textContent:''};const feedback={textContent:''};
    const form={elements:{todas},querySelectorAll:()=>caixas,querySelector:s=>s==='.coleta-contagem'?contador:feedback};todas.form=form;
    const c=ambiente(5);c.run('globalThis.testeSelecao=atualizarSelecaoFontes;globalThis.testeTodas=selecionarTodasFontes');
    c.run('testeSelecao')(form);assert(todas.indeterminate);assert.match(contador.textContent,/1 de 3/);todas.checked=true;c.run('testeTodas')(todas);assert(caixas.every(x=>x.checked));assert.match(contador.textContent,/3 de 3/);todas.checked=false;c.run('testeTodas')(todas);assert(caixas.every(x=>!x.checked));assert(caixas[0].erro);
    console.log('OK: validação, seleção de fontes, persistência simulada, independência e histórico.');
})().catch(e=>{console.error(e);process.exitCode=1;});
