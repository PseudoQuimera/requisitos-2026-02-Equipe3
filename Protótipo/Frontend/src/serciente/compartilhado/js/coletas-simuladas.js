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
// Estado em memória por processo: permanece ao navegar entre CDUs, mas não após recarregar.
const execucoesColeta = {18: null, 19: null};
const duracaoColetaSimulada = 1800;
function simularColeta(id, falha = false) {
    if (cur !== 5 || !processosColeta.includes(id) || !configuracaoColetas[id] || execucoesColeta[id]?.emAndamento) return false;
    // Captura as fontes salvas no início, mesmo que o administrador altere a preferência depois.
    const origem = id === 18 ? 'AT-07 / AT-08' : nomesFontesColeta(configuracaoColetas[19].fontes);
    execucoesColeta[id] = {emAndamento: true, origem, resultado: ''};
    atualizarControlesColeta();
    setTimeout(() => {
        let resultado = 'Falha simulada';
        if (!falha) {
            const itens = id === 18 ? P : [{t:'Edital demonstrativo A'}, {t:'Mobilidade demonstrativa B'}];
            const chaves = itens.map(x => x.t.trim().toLowerCase());
            resultado = 'Concluído (simulação) · ' + (chaves.length - new Set(chaves).size) + ' possível(is) duplicidade(s)';
        }
        runs.unshift([`CDU-${id}`, origem, new Date().toLocaleString('pt-BR'), resultado]);
        execucoesColeta[id] = {emAndamento: false, origem, resultado};
        atualizarControlesColeta();
        // Não redesenha formulários: alterações ainda não salvas são preservadas.
        document.querySelectorAll('[data-historico-coletas]').forEach(el => { el.innerHTML = conteudoHistoricoColetas(); });
        if (cur === 5) toast(`CDU-${id}: ${falha ? 'falha simulada' : 'coleta simulada concluída'}`);
    }, duracaoColetaSimulada);
    return true;
}
function conteudoHistoricoColetas() {
    return `<b>Histórico de execuções simuladas</b>${tb(['Processo','Origem','Data','Resultado'], runs.map(r => r.map(esc)))}`;
}
function tabelaExecucoesSimuladas() {
    return `<div class="box" data-historico-coletas>${conteudoHistoricoColetas()}</div>`;
}
function conteudoControleColeta(id, modo) {
    const estado = execucoesColeta[id];
    const configurado = !!configuracaoColetas[id];
    const ocupado = !!estado?.emAndamento;
    const desabilitado = !configurado || ocupado ? 'disabled' : '';
    const mensagem = ocupado ? `Simulando coleta: ${estado.origem}…` : estado ? `${estado.resultado} · ${estado.origem}` : configurado ? 'Pronto para simular com a configuração salva.' : 'Salve a configuração antes de iniciar.';
    return `<div class="coleta-execucao-acoes">
        <button type="button" ${desabilitado} onclick="simularColeta(${id},false)">${ocupado ? 'Coletando…' : modo === 'integracoes' ? 'Simular execução' : 'Coletar agora'}</button>
        ${modo === 'integracoes' ? `<button type="button" class="g" ${desabilitado} onclick="simularColeta(${id},true)">Simular falha</button>` : ''}
    </div>
    ${ocupado ? '<progress class="coleta-progresso" aria-label="Coleta simulada em andamento"></progress>' : ''}
    <p class="coleta-execucao-status" role="status">${esc(mensagem)}</p>`;
}
function controleColeta(id, modo) {
    return `<div class="coleta-execucao" data-coleta-processo="${id}" data-coleta-modo="${modo}">${conteudoControleColeta(id, modo)}</div>`;
}
function atualizarControlesColeta() {
    document.querySelectorAll('[data-coleta-processo]').forEach(el => {
        const id = Number(el.dataset.coletaProcesso);
        if (processosColeta.includes(id)) el.innerHTML = conteudoControleColeta(id, el.dataset.coletaModo);
    });
}
function controlesExecucoesSimuladas() {
    return `<div class="box"><b>Controles de demonstração (não são operações do sistema real)</b><p>Configure os intervalos no CDU-20 antes de simular. Nenhuma fonte será acessada.</p>${processosColeta.map(id => `<div><b>CDU-${id}</b>${controleColeta(id, 'integracoes')}</div>`).join('')}</div>`;
}
