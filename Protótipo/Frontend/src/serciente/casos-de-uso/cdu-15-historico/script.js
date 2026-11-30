S[15] = () =>
    hd(
        'Origem e histórico de atualização',
        'RF-15. Exibe apenas os metadados disponíveis.'
    ) +

    `<div class="box">

        ${tb(
            [
                'Dado',
                'Fonte',
                'Obtido em',
                'Processo',
                'Situação'
            ],

            [
                [
                    'Currículos',
                    'Importação de exemplo',
                    '10/11/2026 08:00',
                    'IMP-001',
                    'Concluído'
                ],

                [
                    'Publicações',
                    'Coleta de exemplo',
                    '12/11/2026 14:20',
                    '—',
                    'Concluído'
                ],

                [
                    'Vínculos',
                    'Não informada',
                    '—',
                    '—',
                    '<span class="tag w">metadados indisponíveis</span>'
                ]
            ]
        )}

    </div>` + tabelaExecucoesSimuladas();
