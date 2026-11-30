// Seção do CDU-03 incorporada à tela do CDU-01; permanece um módulo funcional.
const filtroPublicacoesCurriculo = { tipo: '', ano: '' };
function limparFiltrosPublicacoesCurriculo() {
    filtroPublicacoesCurriculo.tipo = '';
    filtroPublicacoesCurriculo.ano = '';
    go();
}
function renderPublicacoesCurriculo(ids) {
    const disponiveis = publicacoesCurriculares(ids);
    const l = disponiveis.filter(p =>
        (!filtroPublicacoesCurriculo.tipo || p.tp == filtroPublicacoesCurriculo.tipo) &&
        (!filtroPublicacoesCurriculo.ano || p.a == filtroPublicacoesCurriculo.ano)
    );
    return `<h3>Publicações científicas — currículo Lattes</h3>
    <p class="sub">Colaborações limitadas aos metadados das produções. Ausência de dados não implica ausência de colaboração.</p>
    <div class="row">
        <label>Tipo
            <select onchange="filtroPublicacoesCurriculo.tipo=this.value;go()">
                <option value="">Todos</option>
                ${opt(['Artigo', 'Livro', 'Capítulo', 'Trabalho em evento'], filtroPublicacoesCurriculo.tipo)}
            </select>
        </label>
        <label>Ano
            <select onchange="filtroPublicacoesCurriculo.ano=this.value;go()">
                <option value="">Todos</option>
                ${opt([...new Set(disponiveis.map(p => p.a).filter(Boolean))].sort(), filtroPublicacoesCurriculo.ano)}
            </select>
        </label>
        <button class="g" onclick="limparFiltrosPublicacoesCurriculo()">Limpar filtros</button>
    </div>
    <div class="box">
        ${tb(['Título', 'Docente', 'Tipo', 'Ano', 'Periódico/editora', 'Instituições e países identificados'],
            l.map(p => [esc(p.t), esc(p.docente||dn(p.d)), esc(p.tp)+(p.natureza?.toUpperCase()==='RESUMO'?' (resumo)':''), esc(p.a),
                p.v ? esc(p.v) : '<span class="tag w">ausente</span>',
                (dadosCurriculares ? (p.afiliacoes||[]).map(a=>esc(typeof a==='string'?a:JSON.stringify(a))).join('; ') : C.filter(c => c[4] === 'P'+p.id && c[0] === p.d).map(c => esc(c[1])+' — '+esc(c[2])).join('; ')) || 'Metadados indisponíveis']),
            disponiveis.length ? 'Nenhuma publicação corresponde aos filtros.' : 'Nenhuma publicação disponível na fonte.')}
    </div>`;
}
