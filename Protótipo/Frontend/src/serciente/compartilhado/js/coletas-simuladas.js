// Estado compartilhado entre CDU-15, CDU-16 e CDU-20. Não acessa fontes externas.
const chaveColetas = 'serciente:configuracao-coletas:v1';
const fontesOportunidades = Object.freeze([
    { id: 'euraxess', nome: 'EURAXESS', detalhe: 'Coletor existente; seleção apenas demonstrativa.' },
    { id: 'erasmus', nome: 'Erasmus+', detalhe: 'Fonte ilustrativa — coletor não implementado.' },
    { id: 'daad', nome: 'DAAD', detalhe: 'Fonte ilustrativa — coletor não implementado.' }
]);
const unidadesColeta = ['horas', 'dias'];
const processosColeta = [18, 19];
const intervaloValido = n => Number.isSafeInteger(n) && n > 0;
function fontesValidas(ids) {
    return Array.isArray(ids) && ids.length > 0 && new Set(ids).size === ids.length && ids.every(id => fontesOportunidades.some(f => f.id === id));
}
function configValida(id, c) {
    return c && intervaloValido(c.quantidade) && unidadesColeta.includes(c.unidade) && (id !== 19 || fontesValidas(c.fontes));
}
function lerConfiguracaoColetas() {
    const resultado = {18: null, 19: null};
    try {
        const salvo = JSON.parse(localStorage.getItem(chaveColetas));
        for (const id of processosColeta) {
            if (configValida(id, salvo?.[id])) {
                const { quantidade, unidade, fontes } = salvo[id];
                resultado[id] = { quantidade, unidade, ...(id === 19 ? { fontes: [...fontes] } : {}) };
            }
        }
    } catch { /* Armazenamento indisponível ou inválido: iniciar sem configuração. */ }
    return resultado;
}
let configuracaoColetas = lerConfiguracaoColetas();
function registrarConfiguracaoColeta(id, config) {
    if (cur !== 5 || !processosColeta.includes(id) || !configValida(id, config)) return false;
    const nova = {...configuracaoColetas, [id]: config};
    try { localStorage.setItem(chaveColetas, JSON.stringify(nova)); }
    catch { return false; }
    configuracaoColetas = nova;
    return true;
}
function descricaoIntervalo(c) {
    return c ? `A cada ${c.quantidade} ${c.quantidade === 1 ? c.unidade.slice(0, -1) : c.unidade}` : 'Não definido';
}
function nomesFontesColeta(ids) {
    return fontesOportunidades.filter(f => ids.includes(f.id)).map(f => f.nome).join(', ');
}
const runs = [];
function simularColeta(id, falha) {
    if (cur !== 5 || !processosColeta.includes(id) || !configuracaoColetas[id]) return;
    const origem = id === 18 ? 'AT-07 / AT-08' : nomesFontesColeta(configuracaoColetas[19].fontes);
    let resultado = 'Falha simulada';
    if (!falha) {
        const itens = id === 18 ? P : [{t:'Edital demonstrativo A'}, {t:'Mobilidade demonstrativa B'}];
        const chaves = itens.map(x => x.t.trim().toLowerCase());
        resultado = 'Concluído (simulação) · ' + (chaves.length - new Set(chaves).size) + ' possível(is) duplicidade(s)';
    }
    runs.unshift([`CDU-${id}`, origem, new Date().toLocaleString('pt-BR'), resultado]);
    go();
}
function tabelaExecucoesSimuladas() {
    return `<div class="box"><b>Histórico de execuções simuladas</b>${tb(['Processo','Origem','Data','Resultado'], runs.map(r => r.map(esc)))}</div>`;
}
function controlesExecucoesSimuladas() {
    return `<div class="box"><b>Controles de demonstração (não são operações do sistema real)</b><p>Configure os intervalos no CDU-20 antes de simular. Nenhuma fonte será acessada.</p>${processosColeta.map(id => `<div class="row"><span>CDU-${id}</span><button ${configuracaoColetas[id] ? '' : 'disabled'} onclick="simularColeta(${id},false)">Simular execução</button><button ${configuracaoColetas[id] ? '' : 'disabled'} onclick="simularColeta(${id},true)">Simular falha</button></div>`).join('')}</div>`;
}
