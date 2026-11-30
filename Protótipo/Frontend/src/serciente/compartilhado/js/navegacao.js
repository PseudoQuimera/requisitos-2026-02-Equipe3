
const A = {1:'AT-01 Docente',2:'AT-02 Gestor de internacionalização',5:'AT-05 Administrador do sistema'};

// CDUs ocultados da navegação, sem excluir seus módulos.
const M = [
    [1, "CDU-01/03 Currículo e produção científica", [1, 2]],
    // [7, "CDU-07 Missões internacionais", [1, 2]],
    [8, "CDU-08 Oportunidades internacionais", [1, 2]],
    // [10, "CDU-10 Indicadores", [2]],
    [11, "CDU-11 Relatórios", [2]],
    // [15, "CDU-15 Origem e histórico", [2, 5]],
    // [16, "CDU-16 Integrações", [5]],
    [17, "CDU-17 Usuários e permissões", [5]],
    [20, "CDU-20 Periodicidade das coletas", [5]],
];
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
    if (scr === 20) iniciarCDU20();
}

const S = {};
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

