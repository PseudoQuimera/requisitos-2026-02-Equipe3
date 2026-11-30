S[16] = () =>
    hd(
        'Situação das integrações',
        'RF-16 (condicional). Depende de autorização e viabilidade técnica (P-05).'
    ) +

    `<div class="box">

        ${tb(
            [
                'Integração',
                'Situação',
                'Última execução'
            ],

            [
                [
                    'Plataforma Lattes/CNPq',
                    'Não configurada',
                    '—'
                ],

                [
                    'Bases científicas',
                    'Não configurada',
                    '—'
                ],

                [
                    'Sistemas acadêmicos',
                    'Não configurada',
                    '—'
                ],

                [
                    'Autenticação institucional',
                    'Não configurada',
                    '—'
                ]
            ]
        )}

        <p class="sub" style="margin:10px 0 0">
            Nenhuma integração foi implementada neste protótipo.
        </p>

    </div>` + controlesExecucoesSimuladas() + tabelaExecucoesSimuladas();
