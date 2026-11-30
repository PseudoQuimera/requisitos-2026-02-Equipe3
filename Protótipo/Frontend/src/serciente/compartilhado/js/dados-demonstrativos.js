// Dados de exemplo compartilhados pelos CDUs de consulta.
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
