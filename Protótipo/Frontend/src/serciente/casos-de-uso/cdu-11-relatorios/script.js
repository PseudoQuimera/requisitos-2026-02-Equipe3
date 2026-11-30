S[11] = () => {
    const l = P.filter(p =>
        !fl.rt || p.tp == fl.rt
    );

    return hd(
        'Relatórios',
        'RF-11. Painel da DRI: visão de indicadores internacionais. Exportação simulada.'
    ) +

    `<div class="box">

        <div class="row">

            <label>
                Tipo de produção

                <select onchange="fl.rt=this.value;go()">
                    <option value="">Todas</option>

                    ${opt([
                        'Artigo',
                        'Livro',
                        'Capítulo',
                        'Trabalho em evento'
                    ], fl.rt)}
                </select>
            </label>

            <button onclick="toast('Exportação simulada: arquivo CSV com '+${l.length}+' linhas')">
                Exportar CSV
            </button>

        </div>

        ${tb(
            [
                'Docente',
                'Título',
                'Tipo',
                'Ano',
                'Periódico/editora',
                'Instituições e países identificados'
            ],
            l.map(p => [
                dn(p.d),
                p.t,
                p.tp,
                p.a,
                p.v || "—"
            ]),
            'Nenhum dado para os filtros selecionados.'
        )}

    </div>`;
};

