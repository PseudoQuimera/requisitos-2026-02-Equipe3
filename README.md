# SerCiente

> Sistema de Gestão da Produção Científica e Internacionalização Docente

![Projeto acadêmico](https://img.shields.io/badge/Projeto-Acadêmico-005CA9) ![Equipe](https://img.shields.io/badge/Equipe-03-blue) ![SRS](https://img.shields.io/badge/SRS-v0.7-blue) ![Protótipo](https://img.shields.io/badge/Protótipo-v1.5-blue)

Projeto de extensão desenvolvido pela **Equipe 3**, na disciplina de **Requisitos e Modelagem de Sistemas** da Universidade de Fortaleza (Unifor), semestre 2026.2.

## 📌 Sobre o projeto

O SerCiente é uma proposta de sistema de apoio à Diretoria de Relações Internacionais (DRI) da Unifor, voltada à centralização, organização e consulta de informações acadêmicas e científicas dos docentes.

A solução busca facilitar o acompanhamento da produção científica nacional e internacional, apoiar a identificação de colaborações científicas e oportunidades internacionais e subsidiar a tomada de decisões institucionais.

O trabalho contempla a elicitação, a especificação, a modelagem e a prototipação de requisitos, utilizando o LAPIS como referência complementar.

## 🎯 Funcionalidades propostas

- Consulta de informações curriculares, formação e titulação docente;
- Consulta de publicações científicas nacionais e internacionais;
- Identificação de coautorias e afiliações institucionais a partir dos metadados das publicações;
- Consulta de missões e oportunidades internacionais;
- Acompanhamento de indicadores e relatórios gerenciais;
- Gerenciamento de usuários e permissões;
- Coleta e atualização automatizada de informações, com periodicidades independentes e sinalização de possíveis duplicidades.

As funcionalidades e integrações propostas estão sujeitas à validação institucional. Projetos conjuntos, grupos de pesquisa e parcerias sem produção registrada não integram o escopo inicial.

## 🔎 Situação funcional do protótipo v1.5

O protótipo é uma aplicação estática com dez CDUs navegáveis. Os CDUs 18 e 19 são processos, sem telas próprias. O sistema pretendido possui 13 RFs no escopo inicial, distribuídos em 12 CDUs ativos.

| Capacidade | Realização |
| --- | --- |
| Currículos, publicações, missões, indicadores e relatórios | Dados fictícios; exportação CSV simulada. |
| Oportunidades (CDU-08) | Catálogo real parcial do EURAXESS, em JSON estático, com 120 programas no snapshot de 29/11/2026; não são 120 vagas abertas. |
| Coleta científica (CDU-18) | Simulação, sem integração real com Lattes ou bases científicas. |
| Coleta de oportunidades (CDU-19) | Coletor Node.js/Cheerio independente, acionado manualmente no GitHub Actions, sem agendamento periódico. Publicação condicional pós-coleta ainda não validada de ponta a ponta. |
| Administração (CDUs 15, 16, 17 e 20) | Usuários, permissões e histórico demonstrativos; preferências independentes em horas/dias no LocalStorage; execução manual e falhas simuladas. |

A configuração administrativa não aciona o coletor real. Erasmus+ e DAAD são opções ilustrativas, sem integração real. Não há backend permanente, API própria, banco de dados dedicado nem autenticação institucional. A equipe não solicitou autorização formal de reutilização do conteúdo EURAXESS nesta etapa acadêmica, experimental e não comercial; a permissão histórica de rastreamento de `/jobs` não comprova autorização de reutilização. Consultar o SRS, seção 3.8, antes de novas publicações.

## 👥 Perfis de usuário

| Perfil | Responsabilidade prevista |
| --- | --- |
| Docente | Consulta de informações próprias e oportunidades internacionais. |
| Gestor de Internacionalização | Consulta institucional, acompanhamento de indicadores e relatórios. |
| Administrador do Sistema | Gerenciamento de usuários, permissões e configurações técnicas das coletas. |

## 📚 Documentação

| Artefato | Descrição | Versão |
| --- | --- | --- |
| [Relatório inicial](Doc/Relatorios/Relat%C3%B3rio%20Inicial%20de%20Levantamento%20de%20Informa%C3%A7%C3%B5es%20do%20Projeto.md) | Levantamento preliminar e registro histórico. | 0.1 |
| [Visão da Demanda](Doc/Vis%C3%A3o%20de%20Demanda.md) | Contexto, objetivos, escopo e necessidades. | 1.8 |
| [Especificação de Requisitos de Software (SRS)](Doc/Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md) | Especificação formal dos requisitos. | 0.7 |
| [Especificações dos Casos de Uso](Doc/CDUs/README.md) | 12 casos de uso ativos, fluxos e verificação. | 0.1 |
| [Diagrama de Casos de Uso](Doc/UML/Diagrama%20de%20Casos%20de%20Uso.puml) | Atores, funcionalidades e associações do sistema pretendido. | — |
| [Diagrama de Componentes](Doc/UML/Diagrama%20de%20Componentes.puml) | Arquitetura e dependências entre componentes. | — |
| [Diagrama de Implantação](Doc/UML/Diagrama%20de%20Implanta%C3%A7%C3%A3o.puml) | Ambientes de execução e hospedagem. | — |
| [Matriz de Rastreabilidade](Doc/Matriz_de_Rastreabilidade.md) | Relações entre requisitos, CDUs, implementação e evidências. | 0.7 |
| [Relatórios técnicos](Doc/Relatorios/README.md) | Histórico, decisões técnicas e integrações. | — |
| [Documentação do protótipo](Prot%C3%B3tipo/SerCiente%20-%20Prot%C3%B3tipo%20naveg%C3%A1vel.md) | Interfaces, funcionalidades e limitações. | 1.5 |
| [Wireframes](Prot%C3%B3tipo/Wireframes%20-%20SerCiente%20v1.5.svg) | Reconstruções esquemáticas das interfaces atuais. | 1.5 |
| [Protótipo navegável](Prot%C3%B3tipo/Frontend/src/) | Implementação demonstrativa. | 1.5 |
| [Testes e evidências](Prot%C3%B3tipo/tests/README.md) | Suíte de regressão offline, cobertura e resultados. | 1.5 |

Consulte o [índice UML](Doc/UML/README.md) para visualizar e exportar os diagramas PlantUML.

## 🗂️ Estrutura do repositório

Estrutura resumida (arquivos auxiliares omitidos):

```text
requisitos-2026-02-Equipe3/
├── .github/workflows/
│   ├── coletor.yml
│   └── deploy.yml
├── Doc/
│   ├── Visão de Demanda.md
│   ├── Especificação de Requisito de Software.md
│   ├── Matriz_de_Rastreabilidade.md
│   ├── CDUs/                 # 12 especificações + README
│   ├── UML/                  # 3 diagramas .puml + README
│   ├── Relatorios/           # levantamento inicial, relatórios por data e README
│   ├── log_de_prompts/
│   └── refs/
├── Protótipo/
│   ├── Frontend/src/
│   │   ├── README.md
│   │   ├── index.html
│   │   ├── assets/
│   │   ├── login-ava/
│   │   └── serciente/
│   │       ├── index.html
│   │       ├── casos-de-uso/
│   │       ├── compartilhado/
│   │       └── data/oportunidades.json
│   ├── scripts/
│   │   ├── coletor.mjs
│   │   └── package.json
│   ├── tests/
│   │   ├── README.md
│   │   └── serciente.test.cjs
│   ├── SerCiente - Protótipo navegável.md
│   └── Wireframes - SerCiente v1.5.svg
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

O protótipo usa HTML, CSS e JavaScript. O [workflow de deploy](.github/workflows/deploy.yml) publica `Protótipo/Frontend/src/` no GitHub Pages. Consulte o ambiente `github-pages` ou as configurações Pages para obter a URL efetiva; a implantação da v1.5 ainda precisa de confirmação.

Para executar localmente, clone o repositório ou baixe o ZIP, extraia-o e abra a raiz no VS Code. Com a extensão Live Server instalada, abra `Protótipo/Frontend/src/index.html` com **Open with Live Server**. Utilize a URL HTTP informada pela extensão. O catálogo usa `fetch`, portanto não abra apenas pelo protocolo `file://`.

Alternativamente, com Node.js e npm instalados, na raiz do repositório:

```bash
npx http-server "Protótipo/Frontend/src" -p 8000
```

O comando pode precisar baixar o pacote `http-server` na primeira execução. Nesse caso, acesse `http://localhost:8000/`. Faça login fictício e selecione SerCiente no AVA.

| Perfil | Usuário | Senha fictícia |
| --- | --- | --- |
| Docente | `docente` | `doc123` |
| Gestor | `gestor.dri` | `dri123` |
| Administrador | `admin` | `adm123` |

> Não utilize credenciais ou dados institucionais reais. O controle de acesso é uma demonstração em JavaScript, não um mecanismo de segurança.

Consulte as [instruções do protótipo](Prot%C3%B3tipo/Frontend/src/README.md) para acesso direto por perfil e detalhes de demonstração.

## 🧪 Testes

Com Node.js instalado, execute na raiz do repositório:

```bash
node "Protótipo/tests/serciente.test.cjs"
```

Não são necessárias dependências npm para a suíte. A execução registrada em 30/11/2026 com Node.js v22.16.0 foi bem-sucedida; a verificação sintática também passou. Veja [testes e evidências](Prot%C3%B3tipo/tests/README.md). A regressão offline não substitui testes em navegador, validação da publicação real, auditoria de segurança ou homologação.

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

Projeto acadêmico em fase de revisão e validação de requisitos. A Visão da Demanda v1.8 e o SRS v0.7, revisados em 30/11/2026, ainda não foram aprovados institucionalmente. O protótipo v1.5 está implementado para demonstração, com integração parcial real ao EURAXESS. Permanecem pendentes os testes completos em navegador, a confirmação do deploy final e da publicação pós-coleta, as integrações institucionais e a validação dos requisitos. As datas das sprints são as previstas pela disciplina; o fechamento de issues, o acesso do professor e as entregas no AVA não foram verificados. O backlog não foi incorporado como documento separado, embora seja exigido na M1.

---

**SerCiente — Equipe 3 | Unifor · 2026.2**
