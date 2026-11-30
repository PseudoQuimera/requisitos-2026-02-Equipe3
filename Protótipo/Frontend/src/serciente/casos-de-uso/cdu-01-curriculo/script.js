S[1] = () => {
    if (estadoCurricular === 'pendente') carregarDadosCientificos();
    const l = docentesCurriculares();
    const todos = cur == 2 && sd === 0;
    if (!todos && !l.some(d => d.id == sd)) sd = l[0]?.id;
    const selecionados = todos ? l : l.filter(d => d.id == sd);

    return hd(
        'Currículo e produção científica',
        'RF-01, RF-02 e RF-03. ' + (cur == 1
            ? 'Você vê apenas os seus dados.'
            : 'Dados curriculares e produções autorizados.')
    ) + (cur == 2 ? `<div class="row">
        <label>Docente
            <select onchange="sd=+this.value;limparOpenAlex()">
                <option value="0" ${todos ? 'selected' : ''}>Todos os docentes</option>
                ${l.map(x => `<option value="${x.id}" ${x.id == sd ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}
            </select>
        </label>
    </div>` : '') + (dadosCurriculares ? '' : '<div class="box">'+(estadoCurricular==='erro'?'JSON curricular indisponível; exibindo somente dados demonstrativos locais.':'Carregando JSON curricular; dados demonstrativos provisórios.')+'</div>') + (selecionados.length ? selecionados.map(d => `
    <div class="box">
        <b>${esc(d.n)}</b> <span class="tag">${esc(d.t)}</span>
        <br><span style="color:var(--mu)">${esc(d.c)}</span>
        <h3>Formação acadêmica</h3>
        <p class="sub">Fonte: ${esc(d.fonte||'Dados demonstrativos locais')}</p>
        ${tb(['Nível', 'Instituição', 'País'], d.f.map(r => r.map(esc)),
            'Formação indisponível na fonte. Nenhum dado foi preenchido.')}
    </div>`).join('') : '<div class="empty">Nenhum currículo disponível.</div>') +
    renderPublicacoesCurriculo(selecionados.map(d => d.id)) + renderOpenAlex();
};
