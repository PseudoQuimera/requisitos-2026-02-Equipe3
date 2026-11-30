S[1] = () => {
    const l = ds();

    if (!l.find(d => d.id == sd)) {
        sd = l[0].id;
    }

    const d = D.find(x => x.id == sd);

    return hd(
        'Currículo, formação e titulação',
        'Consolida RF-01 e RF-02. ' +
        (cur == 1
            ? 'Você vê apenas os seus dados.'
            : 'Dados curriculares autorizados.')
    ) +

    `<div class="row">
        <label>
            Docente
            <select onchange="sd=+this.value;go()">
                ${l.map(x =>
                    `<option value="${x.id}"
                        ${x.id == sd ? 'selected' : ''}>
                        ${x.n}
                    </option>`
                ).join('')}
            </select>
        </label>
    </div>

    <div class="box">
        <b>${d.n}</b>
        <span class="tag">${d.t}</span>
        <br>
        <span style="color:var(--mu)">${d.c}</span>
    </div>

    <div class="box">
        <b>Formação acadêmica</b>

        ${tb(
            ['Nível', 'Instituição', 'País'],
            d.f,
            'Formação indisponível na fonte. Nenhum dado foi preenchido.'
        )}
    </div>`;
};

