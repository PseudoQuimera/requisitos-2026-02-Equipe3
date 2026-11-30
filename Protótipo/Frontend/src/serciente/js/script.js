
const A = {1:'AT-01 Docente',2:'AT-02 Gestor de internacionalização',5:'AT-05 Administrador do sistema'};

const M = [[1, "CDU-01 Currículo e formação", [1, 2]], [3, "CDU-03 Publicações", [1, 2]], [7, "CDU-07 Missões internacionais", [1, 2]], [8, "CDU-08 Oportunidades internacionais", [1, 2]], [10, "CDU-10 Indicadores", [2]], [11, "CDU-11 Relatórios", [2]], [15, "CDU-15 Origem e histórico", [2, 5]], [16, "CDU-16 Integrações", [5]], [17, "CDU-17 Usuários e permissões", [5]], [20, "CDU-20 Periodicidade das coletas", [5]]];

const D = [
    {
        id: 1,
        n: 'Ana Beatriz Lima',
        c: 'Direito',
        t: 'Doutora',
        f: [
            ['Doutorado', 'Universidade de Coimbra', 'Portugal'],
            ['Mestrado', 'UFC', 'Brasil']
        ]
    },
    {
        id: 2,
        n: 'Carlos Mendes',
        c: 'Engenharia',
        t: 'Doutor',
        f: [
            ['Doutorado', 'TU München', 'Alemanha']
        ]
    },
    {
        id: 3,
        n: 'Beatriz Souza',
        c: 'Psicologia',
        t: 'Mestra',
        f: [
            ['Mestrado', 'USP', 'Brasil']
        ]
    },
    {
        id: 4,
        n: 'Rafael Ponte',
        c: 'Medicina',
        t: 'Doutor',
        f: []
    }
];

const P = [
    {
        id: 1,
        t: 'Direito digital e proteção de dados',
        d: 1,
        tp: 'Artigo',
        a: 2024,
        v: 'European Data Law Review',
        ex: 1,
        co: 1,
        cl: 'Pendente'
    },
    {
        id: 2,
        t: 'Fundamentos do processo coletivo',
        d: 1,
        tp: 'Livro',
        a: 2022,
        v: 'Editora Forense',
        ex: 0,
        co: 0,
        cl: 'Pendente'
    },
    {
        id: 3,
        t: 'Otimização de redes elétricas',
        d: 2,
        tp: 'Artigo',
        a: 2024,
        v: 'IEEE Transactions on Power Systems',
        ex: 1,
        co: 1,
        cl: 'Internacional'
    },
    {
        id: 4,
        t: 'Estruturas em concreto reforçado',
        d: 2,
        tp: 'Capítulo',
        a: 2023,
        v: 'Springer',
        ex: 1,
        co: 0,
        cl: 'Pendente'
    },
    {
        id: 5,
        t: 'Ansiedade em estudantes universitários',
        d: 3,
        tp: 'Artigo',
        a: 2023,
        v: 'Revista Psicologia em Foco',
        ex: 0,
        co: 0,
        cl: 'Nacional'
    },
    {
        id: 6,
        t: 'Telemedicina no Nordeste',
        d: 4,
        tp: 'Trabalho em evento',
        a: 2025,
        v: null,
        ex: 0,
        co: 0,
        cl: 'Pendente'
    },
    {
        id: 7,
        t: 'Direito digital e proteção de dados',
        d: 1,
        tp: 'Trabalho em evento',
        a: 2024,
        v: 'Congresso LGPD',
        ex: 0,
        co: 0,
        cl: 'Nacional'
    }
];

const C = [
    [1, 'Univ. de Coimbra', 'Portugal', '2022–2024', 'P1'],
    [2, 'TU München', 'Alemanha', '2023–2025', 'P3'],
    [2, 'Univ. de São Paulo', 'Brasil', '2024', 'P4'],
    [3, 'UFC', 'Brasil', '2023', 'P5']
];

let MS = [
    {
        d: 2,
        dest: 'TU München',
        p: 'Alemanha',
        per: '03/2025',
        fin: 'Pesquisa colaborativa'
    }
];

let US = [
    ['Ana Beatriz Lima', 'AT-01', 'N1', 1],
    ['Carlos Mendes', 'AT-01', 'N1', 1],
    ['Gestor demonstrativo', 'AT-02', 'N4', 1],
    ['Lucas Reis', 'AT-05', 'N5', 1]
];

let LG = [];
let cur = 0;
let scr = 1;
let sd = 1;
let fl = {};



// O login é feito na tela do AVA; o perfil chega por #perfil=N
function perfilDaUrl() {
    const m = location.hash.match(/perfil=(\d+)/);
    return m && A[+m[1]] ? +m[1] : 1;
}

function logout() {
    if (window.parent !== window) {
        window.parent.postMessage({ type: 'sc-logout' }, '*');
    }
}

const $ = s => document.querySelector(s);
const y = new Date().toLocaleDateString('pt-BR');

const toast = m => {
    const t = $('#toast');

    t.textContent = m;
    t.style.display = 'block';

    clearTimeout(t._t);

    t._t = setTimeout(() => {
        t.style.display = 'none';
    }, 2600);
};

const dn = i => D.find(d => d.id == i).n;

const esc = s => String(s).replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
}[c]));

const ds = () => cur == 1
    ? D.filter(d => d.id == 1)
    : D;

const ps = () => cur == 1
    ? P.filter(p => p.d == 1)
    : P;

const opt = (a, s) => a.map(x =>
    `<option ${x == s ? 'selected' : ''}>${x}</option>`
).join('');

const tb = (h, r, e = 'Nenhum registro encontrado.') =>
    r.length
        ? `<div class="tw">
            <table>
                <tr>
                    ${h.map(x => `<th>${x}</th>`).join('')}
                </tr>

                ${r.map(x =>
                    `<tr>${x.map(c => `<td>${c}</td>`).join('')}</tr>`
                ).join('')}
            </table>
        </div>`
        : `<div class="empty">${e}</div>`;

const hd = (t, s) =>
    `<h2>${t}</h2><p class="sub">${s}</p>`;

function go() {
    if (!cur) cur = perfilDaUrl();

    document.body.classList.remove('out');

    $('#who').textContent = A[cur];

    const al = M.filter(m => m[2].includes(cur));

    if (!al.find(m => m[0] == scr)) {
        scr = al[0][0];
    }

    $('#nv').innerHTML = al.map(m =>
        `<button class="${m[0] == scr ? 'on' : ''}"
            onclick="scr=${m[0]};go()">
            ${m[1]}
        </button>`
    ).join('');

    $('#mn').innerHTML = S[scr]();
}

const S = {};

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


S[7] = () => hd('Missões internacionais','RF-07 · Somente consulta. Origem e responsável pelo registro a validar.') + `<div class="box">${tb(['Docente','Destino','País','Período','Finalidade'],MS.filter(m=>cur!==1||m.d===1).map(m=>[dn(m.d),m.dest,m.p,m.per,m.fin]))}</div>`;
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

    </div>`;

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

    </div>`;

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

    </div>`;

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

function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    $('#hb').setAttribute('aria-expanded', String(open));
}

function toggleNav() {
    setNav(!document.body.classList.contains('nav-open'));
}

$('#nv').addEventListener('click', e => {
    if (e.target.closest('button') && matchMedia('(max-width: 760px)').matches) setNav(false);
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') setNav(false);
});

// Inicia com o menu expandido
setNav(true);

let opp = [];
let oppDados = null, oppErro = false, oppCarregando = false;
const periods = {18:'',19:''};
const runs = [];
const oppFiltro = { busca: '', pais: '', grupo: '', pagina: 1 };
const nomesPais = new Intl.DisplayNames(['pt-BR'], {type:'region'});
const paisesISO = {Germany:'DE',Spain:'ES',Austria:'AT',France:'FR',Belgium:'BE',Poland:'PL',Sweden:'SE',Netherlands:'NL',Luxembourg:'LU',Slovakia:'SK',Estonia:'EE',Lithuania:'LT',Ireland:'IE',Czechia:'CZ',Portugal:'PT',Italy:'IT',Hungary:'HU',Bulgaria:'BG',Cyprus:'CY',Malta:'MT',Slovenia:'SI',Romania:'RO',Croatia:'HR',Latvia:'LV',Finland:'FI',Greece:'GR',Denmark:'DK'};
const nomePais = p => p ? (paisesISO[p] ? nomesPais.of(paisesISO[p]) : p) : 'União Europeia';
const nomeGrupo = g => g === 'europeu' ? 'Programa europeu' : 'Iniciativa nacional/regional';
const normalizarOpp = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
function linkOpp(s) { try { const u = new URL(s); return ['http:','https:'].includes(u.protocol) && !u.username && !u.password ? u.href : null; } catch { return null; } }
async function carregarOpp() {
    if (oppCarregando) return;
    oppCarregando = true; oppErro = false;
    try {
        const resposta = await fetch('data/oportunidades.json', {cache:'no-cache'});
        if (!resposta.ok) throw Error('HTTP ' + resposta.status);
        const dados = await resposta.json();
        if (!Array.isArray(dados.registros) || !dados.registros.length || !dados.registros.every(o => typeof o.titulo === 'string' && typeof o.descricao === 'string' && (o.pais === null || typeof o.pais === 'string') && ['europeu','nacional-regional'].includes(o.grupo) && linkOpp(o.link))) throw Error('Dados inválidos');
        opp = dados.registros; oppDados = dados;
    } catch { oppErro = true; }
    finally { oppCarregando = false; if (scr === 8) go(); }
}
function filtrarOpp(campo, valor) { oppFiltro[campo] = valor; oppFiltro.pagina = 1; renderOpp(); }
function limparOpp() { Object.assign(oppFiltro,{busca:'',pais:'',grupo:'',pagina:1}); go(); }
function paginarOpp(pagina) { oppFiltro.pagina = pagina; renderOpp(); document.querySelector('#opp-resultados')?.scrollIntoView({block:'start'}); }
function renderOpp() { const alvo = document.querySelector('#opp-resultados'); if (alvo) alvo.innerHTML = resultadosOpp(); }
function resultadosOpp() {
    const busca = normalizarOpp(oppFiltro.busca.trim());
    const filtrados = opp.filter(o => (!oppFiltro.pais || (o.pais || 'UE') === oppFiltro.pais) && (!oppFiltro.grupo || o.grupo === oppFiltro.grupo) && (!busca || normalizarOpp([o.titulo,o.descricao,o.pais || '',nomePais(o.pais)].join(' ')).includes(busca)));
    const tamanho = 12, paginas = Math.max(1,Math.ceil(filtrados.length/tamanho));
    oppFiltro.pagina = Math.min(oppFiltro.pagina,paginas);
    const inicio = (oppFiltro.pagina-1)*tamanho;
    return `<p class="opp-contagem" role="status">${filtrados.length} de ${opp.length} programas encontrados</p>${filtrados.length ? `<div class="opp-grid">${filtrados.slice(inicio,inicio+tamanho).map(o => `<article class="opp-card"><div class="opp-meta"><span class="opp-grupo">${esc(nomeGrupo(o.grupo))}</span><span class="opp-pais">${esc(nomePais(o.pais))}</span></div><h3>${esc(o.titulo)}</h3><p class="opp-descricao" lang="en">${esc(o.descricao)}</p><div class="opp-rodape"><small>Fonte: EURAXESS</small><a class="opp-link" href="${esc(linkOpp(o.link))}" target="_blank" rel="noopener noreferrer">Acessar programa ↗</a></div></article>`).join('')}</div><div class="opp-paginacao"><button class="g" ${oppFiltro.pagina===1?'disabled':''} onclick="paginarOpp(${oppFiltro.pagina-1})">Anterior</button><span>Página ${oppFiltro.pagina} de ${paginas}</span><button class="g" ${oppFiltro.pagina===paginas?'disabled':''} onclick="paginarOpp(${oppFiltro.pagina+1})">Próxima</button></div>` : '<div class="box empty">Nenhum programa corresponde aos filtros.</div>'}`;
}
S[8] = () => {
    const cab = hd('Oportunidades internacionais','RF-08 · Programas de pesquisa, financiamento e mobilidade provenientes do EURAXESS; somente consulta.');
    if (!oppDados) {
        if (oppErro) return cab + `<div class="box">Não foi possível carregar os programas. Se estiver abrindo o HTML diretamente, use um servidor HTTP local.<p><button onclick="oppErro=false;go()">Tentar novamente</button></p></div>`;
        if (!oppCarregando) carregarOpp();
        return cab + '<div class="box" role="status">Carregando programas...</div>';
    }
    const paises = [...new Set(opp.map(o=>o.pais || 'UE'))].sort((a,b)=>nomePais(a==='UE'?null:a).localeCompare(nomePais(b==='UE'?null:b),'pt-BR'));
    const opcoes = (itens, selecionado) => itens.map(([v,n])=>`<option value="${esc(v)}" ${v===selecionado?'selected':''}>${esc(n)}</option>`).join('');
    return cab + `<div class="opp-intro"><strong>Catálogo de programas internacionais</strong><p>Consulte a página original para confirmar elegibilidade, prazos e inscrições. Os dados não comprovam vagas abertas. Área, modalidade e prazo não são fornecidos como campos estruturados nesta fonte.</p><small>Fonte: <a href="https://euraxess.ec.europa.eu/jobs" target="_blank" rel="noopener noreferrer">EURAXESS</a> · Referência dos dados: ${esc(oppDados.coletadoEm.slice(0,10).split('-').reverse().join('/'))} · Descrições no idioma original.</small></div><div class="box opp-filtros"><div class="row"><label class="opp-busca">Buscar programa<input type="search" placeholder="Nome, país ou palavra-chave" value="${esc(oppFiltro.busca)}" oninput="filtrarOpp('busca',this.value)"></label><label>País / região<select onchange="filtrarOpp('pais',this.value)"><option value="">Todos</option>${opcoes(paises.map(p=>[p,nomePais(p==='UE'?null:p)]),oppFiltro.pais)}</select></label><label>Grupo<select onchange="filtrarOpp('grupo',this.value)"><option value="">Todos</option>${opcoes([['nacional-regional','Nacional / regional'],['europeu','Europeu']],oppFiltro.grupo)}</select></label><button class="g" onclick="limparOpp()">Limpar filtros</button></div></div><section id="opp-resultados" aria-label="Resultados">${resultadosOpp()}</section>`;
};
function savePeriod(id){if(cur!==5)return; const v=Number($('#period'+id).value); if(!Number.isInteger(v)||v<1)return toast('Informe um intervalo inteiro positivo.'); periods[id]=v; toast('Periodicidade simulada registrada');go();}
function simulate(id,fail){if(cur!==5||!periods[id])return; const source=id===18?'AT-07 / AT-08':'AT-10'; let result='Falha simulada'; if(!fail){const items=id===18?P:[{t:"Edital demonstrativo A"},{t:"Mobilidade demonstrativa B"}];const keys=items.map(x=>x.t.trim().toLowerCase());const duplicates=keys.length-new Set(keys).size;result='Concluído · '+duplicates+' possível(is) duplicidade(s)';} runs.unshift([id===18?'CDU-18':'CDU-19',source,new Date().toLocaleString('pt-BR'),result]);go();}
S[20]=()=>hd('Periodicidade das coletas','RF-20 · Configuração independente. Unidade em horas apenas para demonstração; sem frequência institucional definida.')+ [18,19].map(id=>`<div class="box"><b>${id===18?'CDU-18 · Produções científicas':'CDU-19 · Oportunidades internacionais'}</b><div class="row"><label>Intervalo (horas)<input id="period${id}" type="number" min="1" step="1" value="${periods[id]}"></label><button onclick="savePeriod(${id})">Salvar intervalo</button></div><p>Intervalo registrado: ${periods[id]||'Não definido'}</p></div>`).join('');
const old15=S[15],old16=S[16],old17=S[17];
const runTable=()=>`<div class="box"><b>Histórico de execuções simuladas</b>${tb(['Processo','Origem','Data','Resultado'],runs)}</div>`;
S[15]=()=>old15()+runTable();
S[16]=()=>old16()+`<div class="box"><b>Controles de demonstração (não são operações do sistema real)</b><p>Representam o disparo automático dos processos externos. Configure os intervalos no CDU-20 antes de simular.</p>${[18,19].map(id=>`<div class="row"><span>CDU-${id}</span><button ${periods[id]?'':'disabled'} onclick="simulate(${id},false)">Simular execução</button><button ${periods[id]?'':'disabled'} onclick="simulate(${id},true)">Simular falha</button></div>`).join('')}</div>`+runTable();
function addUser(){if(cur!==5)return;const n=$('#newuser').value.trim();if(!n)return toast('Informe um nome.');US.push([esc(n),$('#newrole').value,'',1]);LG.unshift(y+' · Habilitação: '+n);go();}
S[17]=()=>old17()+`<div class="box"><b>Habilitar usuário demonstrativo</b><div class="row"><label>Nome<input id="newuser"></label><label>Perfil<select id="newrole">${opt(['AT-01','AT-02','AT-05'])}</select></label><button onclick="addUser()">Habilitar</button></div></div>`;

// Inicialização do sistema
go();
setNav(true);