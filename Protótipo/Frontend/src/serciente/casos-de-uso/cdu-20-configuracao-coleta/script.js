// CDU-20 / RF-20 — Preferências locais; sem efeito no coletor real.
function formularioColeta(id) {
    const c = configuracaoColetas[id];
    const fontes = c?.fontes ?? ['euraxess'];
    return `<form class="box coleta-form" id="coleta-${id}" onsubmit="salvarColeta(event,${id})">
        <h3>CDU-${id} · ${id === 18 ? 'Produções científicas' : 'Oportunidades internacionais'}</h3>
        <p class="coleta-atual">Intervalo registrado: <strong>${descricaoIntervalo(c)}</strong></p>
        <div class="row coleta-intervalo">
            <label>Quantidade<input name="quantidade" type="number" min="1" step="1" max="9007199254740991" required placeholder="Ex.: 7" value="${c?.quantidade ?? ''}"></label>
            <label>Unidade de tempo<select name="unidade"><option value="horas" ${c?.unidade === 'horas' ? 'selected' : ''}>Horas</option><option value="dias" ${!c || c.unidade === 'dias' ? 'selected' : ''}>Dias</option></select></label>
        </div>
        ${id === 19 ? `<fieldset class="coleta-fontes"><legend>Fontes de coleta</legend>
            <p class="sub">Escolha um ou mais coletores para a demonstração.</p>
            <label class="coleta-todos"><input type="checkbox" name="todas" onchange="selecionarTodasFontes(this)"> Selecionar todos os coletores</label>
            ${fontesOportunidades.map(f => `<label class="coleta-fonte"><input type="checkbox" name="fontes" value="${f.id}" ${fontes.includes(f.id) ? 'checked' : ''} onchange="atualizarSelecaoFontes(this.form)"><span><strong>${f.nome}</strong><small>${f.detalhe}</small></span></label>`).join('')}
            <p class="coleta-contagem" aria-live="polite"></p>
            <p class="coleta-atual">Fontes registradas: <strong>${c ? nomesFontesColeta(c.fontes) : 'Não definidas'}</strong></p>
        </fieldset>` : ''}
        <div class="coleta-acoes"><button type="submit">Salvar configuração</button><span class="coleta-feedback" role="status"></span></div>
        <div class="coleta-manual">
            <h3>Coleta manual</h3>
            <p class="sub">Simule uma execução imediata com a configuração salva. Nenhuma fonte externa será acessada.</p>
            ${controleColeta(id, 'configuracao')}
        </div>
    </form>`;
}
function atualizarSelecaoFontes(form) {
    const caixas = [...form.querySelectorAll('input[name="fontes"]')];
    const n = caixas.filter(x => x.checked).length;
    const todas = form.elements.todas;
    todas.checked = n === caixas.length;
    todas.indeterminate = n > 0 && n < caixas.length;
    form.querySelector('.coleta-contagem').textContent = `${n} de ${caixas.length} coletores selecionados.`;
    caixas[0].setCustomValidity(n ? '' : 'Selecione pelo menos um coletor.');
    form.querySelector('.coleta-feedback').textContent = '';
}
function selecionarTodasFontes(caixa) {
    caixa.form.querySelectorAll('input[name="fontes"]').forEach(x => { x.checked = caixa.checked; });
    atualizarSelecaoFontes(caixa.form);
}
function iniciarCDU20() {
    const form = document.querySelector('#coleta-19');
    if (form) atualizarSelecaoFontes(form);
    document.querySelectorAll('.coleta-form').forEach(f => f.addEventListener('input', () => { f.querySelector('.coleta-feedback').textContent = ''; }));
}
function salvarColeta(event, id) {
    event.preventDefault();
    if (cur !== 5 || !processosColeta.includes(id)) return;
    const form = event.currentTarget;
    const config = {quantidade: form.elements.quantidade.valueAsNumber, unidade: form.elements.unidade.value};
    if (id === 19) config.fontes = [...form.querySelectorAll('input[name="fontes"]:checked')].map(x => x.value);
    const feedback = form.querySelector('.coleta-feedback');
    if (!configValida(id, config)) { feedback.textContent = 'Informe um intervalo inteiro positivo e selecione as fontes aplicáveis.'; return; }
    if (!registrarConfiguracaoColeta(id, config)) { feedback.textContent = 'Não foi possível salvar neste navegador. Verifique o armazenamento local.'; return; }
    // Atualiza apenas este formulário: o outro pode ter alterações ainda não salvas.
    form.querySelector('.coleta-atual strong').textContent = descricaoIntervalo(config);
    if (id === 19) form.querySelector('.coleta-fontes .coleta-atual strong').textContent = nomesFontesColeta(config.fontes);
    feedback.textContent = 'Preferência salva neste navegador.';
    atualizarControlesColeta();
    toast('Configuração demonstrativa salva');
}
S[20] = () => hd('Configuração da coleta','RF-20 · Configure independentemente a periodicidade de cada processo.') +
    '<div class="box coleta-aviso"><strong>Modo protótipo</strong><p>As preferências ficam neste navegador e não alteram o agendamento do GitHub Actions, o coletor real nem os dados publicados. Não há periodicidade institucional definida.</p></div>' +
    formularioColeta(19) + formularioColeta(18);
