let US = [
    ['Ana Beatriz Lima', 'AT-01', 'N1', 1],
    ['Carlos Mendes', 'AT-01', 'N1', 1],
    ['Gestor demonstrativo', 'AT-02', 'N4', 1],
    ['Lucas Reis', 'AT-05', 'N5', 1]
];

let LG = [];
S[17] = () =>
    hd(
        'Usuários e permissões',
        'RF-17. Perfis preliminares. Alterações simuladas nesta sessão.'
    ) +

    `<div class="box">

        ${tb(
            [
                'Usuário',
                'Perfil',
                'Acesso'
            ],

            US.map((u, i) => [
                u[0],

                `<select
                    aria-label="Perfil"
                    onchange="uc(${i},1,this.value)">
                    ${opt(
                        [
                            'AT-01',
                            'AT-02',
                            'AT-05'
                        ],
                        u[1]
                    )}
                </select>`,


                `<button class="g"
                    onclick="uc(${i},3,${u[3] ? 0 : 1})">
                    ${u[3]
                        ? 'Ativo · desativar'
                        : 'Inativo · ativar'}
                </button>`
            ])
        )}

    </div>

    <div class="box">

        <b>Registro de alterações</b>

        ${LG.length
            ? '<ul>' +
                LG.map(l =>
                    '<li>' + esc(l) + '</li>'
                ).join('') +
                '</ul>'

            : '<div class="empty">Nenhuma alteração nesta sessão.</div>'
        }

    </div>` + `<div class="box"><b>Habilitar usuário demonstrativo</b><div class="row"><label>Nome<input id="newuser"></label><label>Perfil<select id="newrole">${opt(['AT-01','AT-02','AT-05'])}</select></label><button onclick="addUser()">Habilitar</button></div></div>`;
function uc(i, k, v) {
    if(cur!==5) return;
    US[i][k] = v;

    LG.unshift(
        y + ' · ' +
        US[i][0] +
        ': ' +
        ['', 'perfil', 'nível', 'acesso'][k] +
        ' → ' +
        (k == 3
            ? (v ? 'ativo' : 'inativo')
            : v)
    );

    toast('Alteração registrada');

    go();
}

function addUser(){if(cur!==5)return;const n=$('#newuser').value.trim();if(!n)return toast('Informe um nome.');US.push([esc(n),$('#newrole').value,'',1]);LG.unshift(y+' · Habilitação: '+n);go();}
