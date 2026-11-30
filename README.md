# SerCiente

> Sistema de Gestão da Produção Científica e Internacionalização Docente

![Projeto acadêmico](https://img.shields.io/badge/Projeto-Acadêmico-005CA9) ![Equipe](https://img.shields.io/badge/Equipe-03-blue) ![SRS](https://img.shields.io/badge/SRS-v0.6-blue) ![Protótipo](https://img.shields.io/badge/Protótipo-v1.3-blue)

Projeto de extensão desenvolvido pela **Equipe 3**, na disciplina de **Requisitos e Modelagem de Sistemas** da Universidade de Fortaleza (Unifor), semestre 2026.2.

## 📌 Sobre o projeto

O SerCiente é uma proposta de sistema de apoio à Diretoria de Relações Internacionais (DRI) da Unifor, voltada à centralização, organização e consulta de informações acadêmicas e científicas dos docentes.

A solução busca facilitar o acompanhamento da produção científica nacional e internacional, apoiar a identificação de colaborações científicas e oportunidades internacionais e subsidiar a tomada de decisões institucionais.

O trabalho contempla a elicitação, a especificação, a modelagem e a prototipação de requisitos, seguindo o modelo LAPIS.

## 🎯 Funcionalidades propostas

- Consulta de informações curriculares, formação e titulação docente;
- Consulta de publicações científicas nacionais e internacionais;
- Identificação de coautorias e afiliações institucionais a partir dos metadados das publicações;
- Consulta de missões e oportunidades internacionais;
- Acompanhamento de indicadores e relatórios gerenciais;
- Gerenciamento de usuários e permissões;
- Coleta e atualização automatizada de informações, com periodicidades independentes e sinalização de possíveis duplicidades.

As funcionalidades e integrações propostas estão sujeitas à validação institucional. Projetos conjuntos, grupos de pesquisa e parcerias sem produção registrada não integram o escopo inicial.

## 👥 Perfis de usuário

| Perfil | Responsabilidade prevista |
| --- | --- |
| Docente | Consulta de informações próprias e oportunidades internacionais. |
| Gestor de Internacionalização | Consulta institucional, acompanhamento de indicadores e relatórios. |
| Administrador do Sistema | Gerenciamento de usuários, permissões e configurações técnicas das coletas. |

## 📚 Documentação

| Artefato | Descrição | Versão |
| --- | --- | --- |
| [Relatório inicial](Doc/Relatorios/Relat%C3%B3rio%20Inicial%20de%20Levantamento%20de%20Informa%C3%A7%C3%B5es%20do%20Projeto.md) | Levantamento preliminar de informações e registro histórico. | 0.1 |
| [Visão da Demanda](Doc/Vis%C3%A3o%20de%20Demanda.md) | Contexto, objetivos, escopo e necessidades do negócio. | 1.8 |
| [Especificação de Requisitos de Software (SRS)](Doc/Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md) | Especificação formal dos requisitos do sistema. | 0.7 |
| [Especificações dos Casos de Uso](Doc/CDUs/README.md) | Especificações detalhadas dos 12 casos de uso ativos. | 0.1 |
| [Diagrama de Casos de Uso](Doc/UML/Diagrama%20de%20Casos%20de%20Uso.puml) | Modelagem dos atores, funcionalidades e associações do sistema pretendido. | — |
| [Diagrama de Componentes](Doc/UML/Diagrama%20de%20Componentes.puml) | Modelagem da arquitetura e das dependências entre componentes. | — |
| [Diagrama de Implantação](Doc/UML/Diagrama%20de%20Implanta%C3%A7%C3%A3o.puml) | Modelagem dos ambientes de execução e hospedagem. | — |
| [Matriz de Rastreabilidade](Doc/Matriz_de_Rastreabilidade.md) | Relacionamento entre necessidades, funcionalidades, requisitos e casos de uso. | 0.6 |
| [Relatórios técnicos](Doc/Relatorios/README.md) | Histórico de desenvolvimento, decisões arquiteturais e integrações. | — |
| [Documentação do protótipo](Prot%C3%B3tipo/SerCiente%20-%20Prot%C3%B3tipo%20naveg%C3%A1vel.md) | Descrição das interfaces, funcionalidades e limitações do protótipo. | 1.5 |
| [Wireframes](Prot%C3%B3tipo/Wireframes%20-%20SerCiente%20v1.5.svg) | Representação esquemática das interfaces do protótipo. | 1.5 |
| [Protótipo navegável](Prot%C3%B3tipo/Frontend/src/) | Implementação demonstrativa das interfaces e dos fluxos de interação. | 1.5 |

## 🗂️ Estrutura do repositório

```text
requisitos-2026-02-Equipe3/
├── Doc/
│   ├── Relatório Inicial de Levantamento de Informações do Projeto.md
│   ├── Visão de Demanda.md
│   ├── Especificação de Requisito de Software.md
│   ├── Diagrama de Casos de Uso.puml
│   ├── Matriz_de_Rastreabilidade.md
│   ├── log_de_prompts/
│   └── refs/
├── Protótipo/
│   ├── Protótipo-v1_.7z
│   ├── SerCiente - Protótipo navegável.md
│   └── src/
│       ├── index.html
│       ├── assets/
│       ├── login-ava/
│       └── serciente/
├── links_uteis.txt
└── README.md
```

## 📅 Planejamento e entregas

O projeto é organizado em três sprints, conforme o planejamento da disciplina.

| Sprint | Milestone | Período | Objetivo |
| --- | --- | --- | --- |
| Sprint 1 | M1 — P1 | 19/10 a 01/11/2026 | Elicitação, visão, requisitos, backlog e modelagem UML inicial. |
| Sprint 2 | M2 — P2 | 02/11 a 22/11/2026 | Especificação formal (SRS), revisão de consistência e prototipação. |
| Sprint 3 | M3 — Pitch Final | 23/11 a 29/11/2026 | Consolidação dos artefatos e apresentação da solução. |

Acompanhe o trabalho pelas [Issues](https://github.com/PseudoQuimera/requisitos-2026-02-Equipe3/issues) e pelos [Milestones](https://github.com/PseudoQuimera/requisitos-2026-02-Equipe3/milestones) do repositório.

## 💻 Como acessar o protótipo

O protótipo foi desenvolvido utilizando HTML, CSS e JavaScript.

1. Clone o repositório ou faça o download pelo GitHub.

   ```bash
   git clone https://github.com/PseudoQuimera/requisitos-2026-02-Equipe3.git
   ```

2. Acesse a pasta `Protótipo/src/`.
3. Abra o arquivo `index.html` no navegador.
4. Utilize um dos perfis fictícios abaixo.

| Perfil | Usuário | Senha fictícia |
| --- | --- | --- |
| Docente | `docente` | `doc123` |
| Gestor | `gestor.dri` | `dri123` |
| Administrador | `admin` | `adm123` |

Consulte também as [instruções do protótipo](Prot%C3%B3tipo/Frontend/src/README.md).

> **Importante:** o protótipo utiliza dados fictícios e não possui autenticação, controle de acesso ou integrações reais. As coletas, atualizações e exportações são simulações. Não utilize credenciais institucionais reais.

## 🛠️ Metodologia e referenciais

- [Modelo LAPIS — Liderança, Agilidade, Padronização, Integração e Sucesso](https://github.com/marcelobezerra-dotcom/Lapis-unifor);
- IEEE 830-1998 — Especificação de Requisitos de Software;
- ISO/IEC/IEEE 29148:2011 — Engenharia de Requisitos;
- ISO/IEC 12207 — Processos do Ciclo de Vida de Software;
- UML e PlantUML — Modelagem de sistemas;
- Git e GitHub — Versionamento e acompanhamento das atividades.

## 🏛️ Identificação institucional

| Campo | Informação |
| --- | --- |
| Instituição | Universidade de Fortaleza (Unifor) |
| Disciplina | Requisitos e Modelagem de Sistemas |
| Semestre | 2026.2 |
| Equipe | Grupo 3 |
| Professor | Marcelo Bezerra de Alcântara |
| Área solicitante | Diretoria de Relações Internacionais (DRI) |
| Interlocutor de negócio | Prof. Marcelo Ponte — Supervisor de Apoio Docente |

## 🚧 Situação do projeto

Projeto acadêmico em fase de revisão e validação de requisitos. A Visão da Demanda 1.7 e o SRS 0.6, de 28/11/2026, ainda não foram aprovados institucionalmente. As integrações reais e os testes de navegador da revisão do protótipo permanecem pendentes.

---

**SerCiente — Equipe 3 | Unifor · 2026.2**
