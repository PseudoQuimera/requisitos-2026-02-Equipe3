S[10] = () => {
    const a = fl.ia || '';

    const pb = P.filter(p =>
        !a || p.a == a
    );

    const q = [
        [
            'IND-01 Docentes com formação no exterior',
            D.filter(d =>
                d.f.some(f => f[2] != 'Brasil')
            ).length,
            D.length
        ],

        [
            'IND-02 Artigos em periódicos estrangeiros',
            pb.filter(p =>
                p.tp == 'Artigo' && p.ex
            ).length,
            pb.filter(p =>
                p.tp == 'Artigo'
            ).length
        ],

        [
            'IND-05 Produções distintas no período',
            pb.length,
            P.length
        ],

        [
            'IND-06 Missões internacionais',
            MS.length,
            MS.length || 1
        ],

        [
            'IND-07 Colaborações internacionais identificáveis nas produções',
            C.filter(c =>
                c[2] != 'Brasil' && pb.some(p => c[4] === 'P'+p.id && c[0] === p.d)
            ).length,
            C.filter(c => pb.some(p => c[4] === 'P'+p.id && c[0] === p.d)).length || 1
        ],

        [
            'IND-09 Docentes com formação completa',
            D.filter(d =>
                d.f.length
            ).length,
            D.length
        ]
    ];

    return hd(
        'Indicadores',
        'RF-10. Fórmulas sujeitas a homologação (P-03). IND-08 em reavaliação e por isso não exibido.'
    ) +

    `<div class="row">
        <label>
            Ano de referência

            <select onchange="fl.ia=this.value;go()">
                <option value="">Todos (2022–2025)</option>
                ${opt([2022, 2023, 2024, 2025], a)}
            </select>
        </label>
    </div>

    <div class="kp">
        ${q.map((k, i) =>
            `<div class="box"
                style="--c:${[
                    '#004AF7',
                    '#87B7FE',
                    '#004AF7',
                    '#87B7FE',
                    '#004AF7',
                    '#87B7FE'
                ][i]}">

                <span style="color:var(--mu);font-size:13px">
                    ${k[0]}
                </span>

                <strong>${k[1]}</strong>

                <div class="bar"
                    style="width:${k[2]
                        ? Math.round(100 * k[1] / k[2])
                        : 0}%">
                </div>

                <small style="color:var(--mu)">
                    de ${k[2]}
                    · período: ${a || 'todos'}
                    · versão
                    provisória
                </small>

            </div>`
        ).join('')}
    </div>`;
};

