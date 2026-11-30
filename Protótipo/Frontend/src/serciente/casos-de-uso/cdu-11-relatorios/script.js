// CDU-11 — relatório por fonte, sem combinar registros potencialmente duplicados.
const filtroRelatorio = { fonte: 'curriculo', docente: '', tipo: '', ano: '' };
const colunasRelatorio = ['Docente', 'Título', 'Tipo', 'Ano', 'Periódico/editora', 'Instituições e países identificados', 'Fonte'];
const campoRelatorio = v => v == null || v === '' ? 'Não informado' : String(v);
function dadosRelatorio() {
    if (cur !== 2) return [];
    const docentes = docentesCurriculares();
    const nomes = new Map(docentes.map(d => [d.id, d.n]));
    if (filtroRelatorio.fonte === 'openalex') {
        if (!dadosCurriculares || !dadosOpenAlex) return [];
        return dadosOpenAlex.docentes.filter(d => nomes.has(d.idDocente) && d.estado === 'sucesso').flatMap(d => d.producoes.map(p => ({
            docente: d.idDocente, nome: nomes.get(d.idDocente), titulo: p.titulo, tipo: p.tipo, ano: p.ano, veiculo: p.veiculo,
            afiliacoes: [...new Set((p.autores || []).flatMap(a => (a.instituicoes || []).map(i => `${i.nome || 'Instituição não informada'} (${paisCientifico(i.pais)})`)))].join('; '), fonte: 'OpenAlex'
        })));
    }
    return publicacoesCurriculares([...nomes.keys()]).map(p => ({
        docente: p.d, nome: nomes.get(p.d), titulo: p.t,
        tipo: p.tp, natureza: p.natureza, ano: p.a, veiculo: p.v,
        afiliacoes: dadosCurriculares ? (p.afiliacoes || []).map(a => typeof a === 'string' ? a : JSON.stringify(a)).join('; ') :
            C.filter(c => c[4] === 'P'+p.id && c[0] === p.d).map(c => `${c[1]} — ${c[2]}`).join('; '),
        fonte: dadosCurriculares ? 'Currículo Lattes' : 'Dados demonstrativos locais'
    }));
}
function relatorioFiltrado() {
    const f = filtroRelatorio;
    return dadosRelatorio().filter(p => (!f.docente || String(p.docente) === f.docente) &&
        (!f.tipo || p.tipo === f.tipo) && (!f.ano || String(p.ano) === f.ano));
}
function linhaRelatorio(p) {
    return [p.nome, p.titulo, campoRelatorio(p.tipo) + (p.natureza?.toUpperCase() === 'RESUMO' ? ' (resumo)' : ''), p.ano, p.veiculo,
        p.afiliacoes || 'Metadados indisponíveis', p.fonte].map(campoRelatorio);
}
function mudarFonteRelatorio(fonte) {
    Object.assign(filtroRelatorio, {fonte, docente: '', tipo: '', ano: ''});
    go();
}
function limparFiltrosRelatorio() {
    Object.assign(filtroRelatorio, {docente: '', tipo: '', ano: ''});
    go();
}
function opcoesRelatorio(valores, selecionado) {
    return valores.map(([v, rotulo]) => `<option value="${esc(v)}" ${String(v) === selecionado ? 'selected' : ''}>${esc(rotulo)}</option>`).join('');
}
// CSV com BOM UTF-8, delimitador ponto e vírgula e proteção contra fórmulas de planilha.
function celulaCSVRelatorio(v) {
    let s = String(v ?? '');
    if (/^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
}
function csvRelatorio(linhas) {
    return '\uFEFF' + [colunasRelatorio, ...linhas.map(linhaRelatorio)].map(l => l.map(celulaCSVRelatorio).join(';')).join('\r\n') + '\r\n';
}
function relatorioCarregando() {
    return ['pendente', 'carregando'].includes(estadoCurricular) ||
        (filtroRelatorio.fonte === 'openalex' && ['pendente', 'carregando'].includes(estadoOpenAlex));
}
function exportarRelatorio() {
    if (cur !== 2 || relatorioCarregando()) return false;
    const linhas = relatorioFiltrado();
    if (!linhas.length) { toast('Nenhum registro para exportar.'); return false; }
    let url, link;
    try {
        const arquivo = new Blob([csvRelatorio(linhas)], {type: 'text/csv;charset=utf-8'});
        url = URL.createObjectURL(arquivo);
        link = document.createElement('a');
        link.href = url;
        const fonte = linhas[0].fonte === 'Dados demonstrativos locais' ? 'demonstrativo' : filtroRelatorio.fonte;
        link.download = `serciente-relatorio-${fonte}-${new Date().toISOString().slice(0,10)}.csv`;
        document.body.appendChild(link);
        link.click();
        toast('Download solicitado: ' + linhas.length + ' registro(s).');
        return true;
    } catch {
        toast('Falha ao exportar o relatório. Tente novamente.');
        return false;
    } finally {
        if (link) link.remove();
        if (url) setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
}
S[11] = () => {
    if (cur !== 2) return hd('Relatórios', 'Acesso restrito ao gestor de internacionalização.');
    if (estadoCurricular === 'pendente') carregarDadosCientificos();
    const f = filtroRelatorio, externo = f.fonte === 'openalex';
    const carregando = relatorioCarregando();
    const registros = carregando ? [] : dadosRelatorio(), linhas = carregando ? [] : relatorioFiltrado();
    const tipos = [...new Set(registros.map(p => p.tipo).filter(Boolean))].sort();
    const anos = [...new Set(registros.map(p => p.ano).filter(Boolean))].sort((a,b) => b-a);
    const status = carregando ? 'Carregando dados científicos…' : externo ?
        (!dadosCurriculares || !dadosOpenAlex ? 'Catálogo OpenAlex ou currículo indisponível. Nenhum dado externo exibido.' : 'OpenAlex: somente registros de coletas bem-sucedidas com vínculo curricular. Cobertura possivelmente incompleta.') :
        (dadosCurriculares ? 'Fonte: currículo Lattes disponível no protótipo.' : 'JSON curricular indisponível. Exibindo dados demonstrativos locais (fictícios).');
    return hd('Relatórios', 'RF-11. Produção científica e afiliações identificadas, por fonte.') + `
    <div class="box">
        <p class="sub" role="status">${esc(status)} ${!carregando && (!dadosCurriculares || (externo && !dadosOpenAlex)) ? '<button class="g" onclick="carregarDadosCientificos();go()">Tentar novamente</button>' : ''}</p>
        <p class="sub">Registros por docente e fonte; não são contagens de obras únicas. Afiliações não comprovam convênios nem a ausência de colaboração.</p>
        <div class="row">
            <label>Fonte<select onchange="mudarFonteRelatorio(this.value)">${opcoesRelatorio([['curriculo','Currículo Lattes'],['openalex','OpenAlex']], f.fonte)}</select></label>
            <label>Docente<select onchange="filtroRelatorio.docente=this.value;go()"><option value="">Todos</option>${opcoesRelatorio(docentesCurriculares().map(d => [d.id,d.n]), f.docente)}</select></label>
            <label>Tipo de produção<select onchange="filtroRelatorio.tipo=this.value;go()"><option value="">Todos</option>${opcoesRelatorio(tipos.map(v=>[v,v]), f.tipo)}</select></label>
            <label>Ano<select onchange="filtroRelatorio.ano=this.value;go()"><option value="">Todos</option>${opcoesRelatorio(anos.map(v=>[v,v]), f.ano)}</select></label>
            <button class="g" onclick="limparFiltrosRelatorio()">Limpar filtros</button>
            <button onclick="exportarRelatorio()" ${linhas.length ? '' : 'disabled'}>Exportar CSV</button>
        </div>
        <p role="status"><b>${linhas.length}</b> de ${registros.length} registros · <b>${new Set(linhas.map(p=>p.docente)).size}</b> docente(s)</p>
        ${tb(colunasRelatorio, linhas.map(p => linhaRelatorio(p).map(esc)), carregando ? 'Aguarde o carregamento.' : 'Nenhum dado para os filtros selecionados.')}
    </div>`;
};
