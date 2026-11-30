S[3] = () => {
    const l = ps().filter(p =>
        (!fl.d || p.d == fl.d) &&
        (!fl.tp || p.tp == fl.tp) &&
        (!fl.a || p.a == fl.a)
    );

    return hd(
        'Publicações científicas',
        'RF-03. Colaborações limitadas aos metadados das produções. Ausência de dados não implica ausência de colaboração.'
    ) +

    `<div class="row">

        ${cur != 1 ? `
            <label>
                Docente
                <select onchange="fl.d=+this.value;go()">
                    <option value="">Todos</option>

                    ${D.map(d =>
                        `<option value="${d.id}"
                            ${fl.d == d.id ? 'selected' : ''}>
                            ${d.n}
                        </option>`
                    ).join('')}
                </select>
            </label>
        ` : ''}

        <label>
            Tipo
            <select onchange="fl.tp=this.value;go()">
                <option value="">Todos</option>
                ${opt([
                    'Artigo',
                    'Livro',
                    'Capítulo',
                    'Trabalho em evento'
                ], fl.tp)}
            </select>
        </label>

        <label>
            Ano
            <select onchange="fl.a=this.value;go()">
                <option value="">Todos</option>
                ${opt([2022, 2023, 2024, 2025], fl.a)}
            </select>
        </label>

        <button class="g" onclick="fl={};go()">
            Limpar filtros
        </button>

    </div>

    <div class="box">
        ${tb(
            [
                'Título',
                'Docente',
                'Tipo',
                'Ano',
                'Periódico/editora',
                'Instituições e países identificados'
            ],
            l.map(p => [
                p.t,
                dn(p.d),
                p.tp,
                p.a,
                p.v || '<span class="tag w">ausente</span>',
                C.filter(c => c[4] === 'P'+p.id && c[0] === p.d).map(c => c[1]+' — '+c[2]).join('; ') || 'Metadados indisponíveis'
            ]),
            'Nenhuma publicação corresponde aos filtros.'
        )}
    </div>`;
};


