# ESPECIFICAÇÃO DE REQUISITOS DE SOFTWARE (SRS)

# Sistema de Gestão da Produção Científica e Internacionalização Docente (SerCiente)

**Universidade de Fortaleza (Unifor)**

| Campo | Informação |
| --- | --- |
| Nome do sistema | Sistema de Gestão da Produção Científica e Internacionalização Docente (SerCiente) |
| Instituição | Universidade de Fortaleza (Unifor) |
| Tipo de sistema | Novo sistema |
| Área solicitante | Diretoria de Relações Internacionais (DRI) da Unifor |
| Interlocutor de negócio | Prof. Marcelo Ponte — Supervisor de Apoio Docente |
| E-mail de contato | marceloponte@unifor.br |
| Telefone de contato | +55 85 3477-3405 |
| Responsável pela elaboração | Grupo 3 |
| Responsável pela aprovação formal | Direção da DRI |
| Nome do responsável pela aprovação | A confirmar |
| Documento de origem | Visão da Demanda (VD) — SerCiente, versão 1.9 |
| Referencial de especificação | IEEE 830-1998 e ISO/IEC/IEEE 29148:2011 |
| Processo de ciclo de vida | ISO/IEC 12207 |
| Versão do SRS | 0.8 |
| Protótipo de referência | v1.6 — evolução de 30/11/2026 |
| Data de referência técnica | 30/11/2026 |
| Data da revisão | 30/11/2026 |
| Situação | Rascunho consolidado para revisão acadêmica e validação; não aprovado institucionalmente |

* * *

# IDENTIFICAÇÃO E HISTÓRICO DE ALTERAÇÕES

## Histórico de versões

| Data | Versão | Descrição | Autor |
| --- | --- | --- | --- |
| 08/11/2026 | 0.1 | Elaboração inicial da especificação de requisitos com base na VD-SerCiente 1.1. Estruturação dos requisitos funcionais, não funcionais, interfaces, restrições, rastreabilidade e verificação. | Grupo 3 |
| 08/11/2026 | 0.2 | Atualização da identificação institucional, definição da DRI como área solicitante, inclusão do interlocutor de negócio, atualização dos contatos e correção da responsabilidade pela aprovação formal. Revisão da governança, do gerenciamento de mudanças e da consistência geral do documento. | Grupo 3 |
| 25/11/2026 | 0.3 | Consolidação das decisões M01–M07; atualização da rastreabilidade RF/CDU; proposta preliminar de atores, níveis de acesso e critérios de aceitação; registro explícito das pendências institucionais. | Grupo 3 |
| 28/11/2026 | 0.4 | Delimitação das permissões do AT-02 como consulta, acompanhamento e relatórios; remoção de associações a operações de cadastro, classificação, registro e configuração/manutenção; preservação dos IDs dos requisitos. | Grupo 3 |
| 28/11/2026 | 0.5 | Consolidação do escopo inicial, atores, automações, permissões e rastreabilidade. | Grupo 3 — revisão acadêmica |
| 28/11/2026 | 0.6 | Incorporação de RF-06 ao RF-03 e redução de abrangência. | Grupo 3 — revisão acadêmica |
| 30/11/2026 | 0.7 | Revisão integral com base na VD 1.8 e no protótipo 1.5; separação entre escopo, realização e verificação; atualização de interfaces, dados, integrações, restrições, indicadores, rastreabilidade e artefatos; preservação dos requisitos e decisões anteriores. | Proposta de revisão para o Grupo 3 |
| 30/11/2026 | 0.8 | Refinamento proposto de RF-03; atualização da realização de RF-01/02/03/18, integrações, dados, segurança e evidências do OpenAlex; identificadores e escopo preservados. | Proposta de revisão para o Grupo 3 |

## Convenção de versionamento

O documento utilizará versionamento semântico adaptado ao gerenciamento de requisitos:

-   **0.x:** versões preliminares em elaboração, levantamento e elicitação.
-   **1.0:** primeira versão validada e aprovada institucionalmente.
-   **1.x:** revisões posteriores que não alterem substancialmente o escopo aprovado.
-   **2.0 ou superior:** revisões que introduzam alterações significativas no escopo ou nas capacidades aprovadas.

Toda alteração deverá ser registrada no histórico de versões, identificando o requisito afetado, a justificativa, a origem da solicitação, os impactos identificados e o responsável pela aprovação.

## Governança do documento

A Diretoria de Relações Internacionais (DRI) da Universidade de Fortaleza é a área solicitante e responsável pela validação institucional das necessidades relacionadas ao SerCiente.

O Prof. Marcelo Ponte, Supervisor de Apoio Docente, constitui o interlocutor de negócio indicado para o acompanhamento e esclarecimento das necessidades da área solicitante.

A elaboração desta especificação é de responsabilidade da equipe de alunos(Grupo 3), no contexto de um documento preparado para orientação docente.

A aprovação formal da especificação compete à Direção da DRI, cujo representante nominal deverá ser identificado antes da aprovação da linha de base.

* * *

# SUMÁRIO

1.  Introdução
    -   1.1 Propósito
    -   1.2 Escopo
    -   1.3 Definições, acrônimos e abreviações
    -   1.4 Referências
    -   1.5 Organização do documento
2.  Descrição geral
    -   2.1 Perspectiva do produto
    -   2.2 Funções do produto
    -   2.3 Classes e características dos usuários
    -   2.4 Ambiente operacional
    -   2.5 Restrições de projeto
    -   2.6 Premissas e dependências
    -   2.7 Distribuição e priorização dos requisitos
3.  Requisitos específicos
    -   3.1 Interfaces externas
    -   3.2 Requisitos funcionais
    -   3.3 Requisitos de dados
    -   3.4 Requisitos de desempenho
    -   3.5 Restrições de projeto
    -   3.6 Atributos de qualidade
    -   3.7 Requisitos de segurança e privacidade
    -   3.8 Requisitos de integração
    -   3.9 Regras de negócio
4.  Requisitos de verificação e validação
5.  Rastreabilidade dos requisitos
6.  Apêndices
7.  Índice de identificadores
8.  Controle e aprovação do documento

* * *

# 1\. INTRODUÇÃO

## 1.1 Propósito

Este documento especifica os requisitos de software do Sistema de Gestão da Produção Científica e Internacionalização Docente (SerCiente), proposto para a Universidade de Fortaleza (Unifor), tendo como área solicitante a Diretoria de Relações Internacionais (DRI).

O objetivo desta especificação é estabelecer uma descrição organizada das funcionalidades, interfaces, restrições, requisitos de dados e atributos de qualidade esperados para a solução.

O documento deverá servir como referência para:

-   Identificação e validação das necessidades dos usuários e interessados.
-   Definição do escopo funcional e não funcional do sistema.
-   Modelagem dos casos de uso e processos.
-   Elaboração dos modelos de dados e interfaces.
-   Planejamento e execução do desenvolvimento.
-   Elaboração dos casos de teste e critérios de aceitação.
-   Acompanhamento da evolução dos requisitos.
-   Verificação da conformidade do software com as necessidades institucionais aprovadas.

A elaboração desta versão é conduzida pelo Grupo 3, considerando a Visão da Demanda (VD) do SerCiente, versão 1.9, e as informações institucionais apresentadas na identificação deste documento.

Os requisitos aqui apresentados possuem caráter preliminar e deverão ser discutidos e validados com os representantes da DRI e demais áreas institucionais envolvidas.

## 1.2 Escopo

O SerCiente será uma nova solução de software destinada a organizar, consultar, acompanhar e analisar informações relacionadas à formação acadêmica, à produção científica e à internacionalização dos docentes da Universidade de Fortaleza.

A iniciativa tem como área solicitante a Diretoria de Relações Internacionais (DRI), considerando sua necessidade de dispor de informações estruturadas para apoiar o acompanhamento e a análise das atividades acadêmicas e científicas de caráter internacional.

O escopo inicial acadêmico contempla RF-01, RF-02, RF-03, RF-07, RF-08, RF-10, RF-11, RF-15, RF-16, RF-17, RF-18, RF-19 e RF-20: consultas curriculares, científicas e internacionais, indicadores e relatórios, rastreabilidade, administração de acessos e duas coletas automáticas independentes. RF-05 é evolução futura; RF-12 e RF-13 aguardam governança; RF-04 e RF-09 foram excluídos; RF-14 está suspenso como funcionalidade independente. Não há cadastro de missões ou oportunidades na versão inicial. O SerCiente não é portal de periódicos, biblioteca digital ou plataforma de publicação.

O SerCiente não terá como objetivo substituir a Plataforma Lattes, as bases oficiais de publicações científicas ou os sistemas acadêmicos institucionais.

A obtenção automática de informações dependerá da disponibilidade de mecanismos autorizados de integração, da viabilidade técnica e da aprovação institucional.

### Delimitação da entrega acadêmica

O escopo inicial acima descreve o **sistema pretendido**, não uma implementação integral. CDU-01 e CDU-03 compartilham a aba Currículo e produção científica, sem fusão formal. Nove entradas de navegação representam dez CDUs de interface; CDU-18 e CDU-19 são processos. Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. OpenAlex: integração real pela API oficial, pesquisa de autores evidenciada; identidade inconclusiva para o docente real, três candidatos não vinculados. Recuperação paginada de produções implementada e testada com respostas simuladas, ainda sem validação real. O EURAXESS permanece integração parcial independente; login, administração e controles de coleta são demonstrativos. Não há homologação institucional.

A M1 abrange elicitação, requisitos, backlog e UML inicial; a M2, SRS, consistência, UML atualizado, wireframes e protótipo navegável; a M3, apresentação e demonstração do projeto. A revisão documental é posterior ao marco de referência de 29/11/2026 e não comprova entrega tempestiva, aprovação ou encerramento de issues.

### 1.2.1 Objetivos do sistema

São objetivos preliminares do SerCiente:

-   Centralizar a consulta de informações acadêmicas e científicas dos docentes.
-   Apoiar a DRI na análise da produção científica institucional sob a perspectiva da internacionalização.
-   Facilitar a identificação de competências e experiências acadêmicas internacionais.
-   Apoiar o acompanhamento de missões e colaborações internacionais.
-   Disponibilizar informações consolidadas para gestores e responsáveis institucionais.
-   Melhorar a rastreabilidade e a qualidade dos dados utilizados nas análises.
-   Apoiar o planejamento institucional das atividades de pesquisa e internacionalização.
-   Facilitar a identificação de oportunidades de colaboração científica internacional.

### 1.2.2 Limites do sistema

Não fazem parte do escopo inicial:

-   Substituição das plataformas oficiais de currículos.
-   Alteração direta de currículos nas fontes externas.
-   Gestão de contratação e progressão funcional docente.
-   Gestão financeira de projetos e bolsas.
-   Gestão de mobilidade estudantil.
-   Submissão automática de artigos científicos.
-   Gestão integral de convênios e contratos internacionais.

Qualquer ampliação desses limites deverá ser submetida à análise de impacto e à aprovação dos responsáveis institucionais.

## 1.3 Definições, acrônimos e abreviações

| Termo | Definição |
| --- | --- |
| SerCiente | Sistema de Gestão da Produção Científica e Internacionalização Docente. |
| SRS | Software Requirements Specification — Especificação de Requisitos de Software. |
| VD | Visão da Demanda. |
| DRI | Diretoria de Relações Internacionais da Unifor. |
| LAPIS | Processo de levantamento e especificação de requisitos utilizado no projeto. |
| Unifor | Universidade de Fortaleza. |
| Docente | Professor vinculado à instituição. |
| Produção científica | Artigos, livros, capítulos, trabalhos e outras produções acadêmicas. |
| Internacionalização | Características relacionadas à atuação acadêmica e científica internacional. |
| Missão internacional | Atividade acadêmica realizada em instituição ou ambiente internacional. |
| Colaboração científica | Atuação conjunta entre pesquisadores ou instituições. |
| Indicador | Medida utilizada para representar determinada característica ou resultado. |
| Rastreabilidade | Capacidade de identificar a origem e o histórico de uma informação ou requisito. |
| Fonte externa | Sistema ou serviço externo que disponibiliza informações ao SerCiente. |
| Deduplicação | Identificação e tratamento de registros que representam a mesma informação. |
| LGPD | Lei Geral de Proteção de Dados Pessoais. |
| CDU | Caso de Uso. |
| RF | Requisito Funcional. |
| RNF | Requisito Não Funcional. |
| RN | Regra de Negócio. |
| RI | Requisito de Interface. |
| RD | Requisito de Dados. |
| RNP | Requisito de Desempenho. |
| RPD | Restrição de Projeto. |
| RSP | Requisito de Segurança e Privacidade. |
| IND | Indicador. |
| INT | Requisito de Integração. |
| TBD | To Be Determined — informação ainda a determinar. |
| AVA | Ambiente Virtual de Aprendizagem; sua representação no protótipo é fictícia. |
| EURAXESS | Fonte externa de programas e iniciativas internacionais consultada pelo coletor. |
| JSON | Formato de intercâmbio de dados; utilizado no catálogo estático e na serialização das preferências locais. |
| LocalStorage | Armazenamento do navegador associado à origem; não é persistência central nem configuração do GitHub. |
| Workflow | Fluxo de execução definido no GitHub Actions. |
| Agendamento periódico | Disparo de um processo em intervalos configurados; distinto de execução automatizada sob demanda. |
| Simulação | Representação interativa de comportamento, sem realizar a operação externa correspondente. |
| Snapshot | Conjunto de dados registrado em determinado momento; não garante vigência atual. |
| robots.txt | Arquivo de diretivas para rastreamento automatizado; não constitui licença de reprodução ou reutilização. |

## 1.4 Referências

| Referência | Documento |
| --- | --- |
| REF-01 | IEEE Std 830-1998 — IEEE Recommended Practice for Software Requirements Specifications. |
| REF-02 | ISO/IEC 12207 — Software Life Cycle Processes. |
| REF-03 | ISO/IEC/IEEE 29148:2011 — Systems and Software Engineering: Life Cycle Processes — Requirements Engineering. |
| REF-04 | [Visão da Demanda — SerCiente](Vis%C3%A3o%20de%20Demanda.md), versão 1.9, 30/11/2026; versão 1.7 de 28/11/2026 preservada no histórico. |
| REF-05 | Documento de propostas de projetos de sistemas — Internacionalização e ENADE, semestre 2026.2, Eixo I, proposta 2. |
| REF-06 | Lei nº 13.709/2018 — Lei Geral de Proteção de Dados Pessoais (LGPD). |

**Referências complementares da revisão:** [Relatório Inicial de Levantamento de Informações do Projeto v0.1](Relatorios/Relat%C3%B3rio%20Inicial%20de%20Levantamento%20de%20Informa%C3%A7%C3%B5es%20do%20Projeto.md), [relatórios técnicos](Relatorios/), relatório de transferência de conhecimento técnico e acadêmico v1.5 (29/11/2026, fornecido à equipe para esta revisão), código e testes do protótipo, Descrição das Entregas da disciplina e repositório LAPIS como referência complementar. As fontes do EURAXESS são indicadas na seção 3.8.

**Nota bibliográfica:** mantém-se a referência ISO/IEC/IEEE 29148:2011 utilizada na linha de base acadêmica. O levantamento inicial cita a edição de 2018; a diferença de edição fica registrada, sem declarar equivalência entre versões, atualização normativa obrigatória ou conformidade certificada. A definição da edição a adotar deverá seguir a orientação da disciplina. A estrutura IEEE 830 é mantida conforme a exigência de M2.

## 1.5 Organização do documento

A seção 1 apresenta o propósito, o escopo, as definições e as referências da especificação.

A seção 2 descreve a perspectiva geral do produto, os usuários envolvidos, as funções previstas, o ambiente operacional, as restrições e as dependências.

A seção 3 apresenta os requisitos específicos, incluindo funcionalidades, interfaces, dados, desempenho, segurança, integrações e atributos de qualidade.

A seção 4 estabelece os métodos previstos para verificação e validação dos requisitos.

A seção 5 apresenta a rastreabilidade entre necessidades, funcionalidades e requisitos de software.

A seção 6 reúne indicadores preliminares, questões em aberto e artefatos complementares.

A seção 7 apresenta os identificadores utilizados na especificação.

A seção 8 registra a situação do documento, as pendências para aprovação e os responsáveis institucionais.

* * *

# 2\. DESCRIÇÃO GERAL

## 2.1 Perspectiva do produto

O SerCiente é proposto como um novo sistema de apoio à gestão da produção científica e internacionalização docente da Universidade de Fortaleza.

A solução deverá operar como um ambiente integrado de consulta e acompanhamento de informações acadêmicas e científicas, atendendo às necessidades de informação da DRI e dos demais usuários institucionais autorizados.

O sistema poderá utilizar dados provenientes de:

-   Sistema de Integração Institucional da UNIFOR com o Lattes (premissa acadêmica).
-   Bases de publicações científicas.
-   Sistemas acadêmicos institucionais.
-   Fontes de oportunidades internacionais.
-   Registros disponíveis; manutenção manual própria a especificar.

A disponibilidade, a autorização e a forma de integração com essas fontes deverão ser investigadas antes da definição da arquitetura definitiva.

### 2.1.1 Diagrama de contexto

```mermaid
flowchart LR
    D[AT-01 Docente] --> G[SerCiente]
    I[AT-02 Gestor de Internacionalização] --> G
    A[AT-05 Administrador] --> G
    L[AT-07 Integração institucional com Lattes] --> G
    B[AT-08 Bases científicas] --> G
    S[AT-09 Sistemas acadêmicos] --> G
    O[AT-10 Fontes de oportunidades internacionais] --> G
```

Modelo conceitual; não comprova integrações reais.

## 2.2 Funções do produto

As funcionalidades principais serão organizadas nos seguintes módulos:

| Módulo | Nome | Responsabilidade |
| --- | --- | --- |
| M01 | Docentes e Currículos | Consulta da formação e trajetória acadêmica dos docentes. |
| M02 | Produção Científica | Consulta e coleta automática de publicações. |
| M03 | Internacionalização | Consulta de missões internacionais; colaborações incorporadas a M02. |
| M04 | Oportunidades Científicas | Consulta e atualização automática de oportunidades internacionais. |
| M05 | Indicadores e Relatórios | Consulta de indicadores e geração de relatórios. |
| M06 | Qualidade e Integrações | Rastreabilidade, acompanhamento e configuração técnica das coletas. |
| M07 | Identidade e Controle de Acesso | Administração de usuários e permissões. |

### 2.2.1 Dependências funcionais

O módulo de indicadores dependerá da disponibilidade e da qualidade dos dados provenientes dos módulos de currículos, produção científica, internacionalização e oportunidades.

O módulo de controle de acesso deverá proteger os recursos dos demais módulos, respeitando as permissões atribuídas aos usuários.

O módulo de qualidade e integrações deverá registrar informações relacionadas à origem, atualização e processamento dos dados utilizados pelo sistema.

As funcionalidades de integração dependerão da autorização e da disponibilidade técnica das fontes externas.

## 2.3 Classes e características dos usuários

| ID | Perfil | Responsabilidades e limites |
|---|---|---|
| AT-01 | Docente | Consulta de dados próprios e oportunidades; titular de suas informações científicas. Escrita própria a especificar. |
| AT-02 | Gestor de Internacionalização | Consulta institucional de todos os docentes, indicadores e geração/consulta de relatórios; sem manutenção de dados ou configuração. |
| AT-05 | Administrador do Sistema | Usuários, permissões, acompanhamento técnico e periodicidade independente das coletas; sem governança científica ou metodológica. |

AT-03, AT-04 e AT-06 descontinuados, sem reutilização. Controle por perfis e menor privilégio; concessões, alterações e revogações auditáveis. Autoridade para aprovar acessos e eventual acumulação de perfis dependem de validação institucional. AT-02 não cadastra, edita, exclui, classifica, registra missões, gerencia oportunidades ou configura indicadores.

### 2.3.1 Interlocução institucional

A interlocução de negócio para o levantamento e esclarecimento das necessidades da área solicitante será realizada com:

| Campo | Informação |
| --- | --- |
| Interlocutor | Prof. Marcelo Ponte |
| Função | Supervisor de Apoio Docente |
| Área solicitante | Diretoria de Relações Internacionais (DRI) |
| E-mail | marceloponte@unifor.br |
| Telefone | +55 85 3477-3405 |

A interlocução de negócio não substitui a aprovação formal dos requisitos, que compete à Direção da DRI.

### 2.3.2 Sistemas externos

| ID | Sistema ou fonte | Finalidade | ID histórico |
|---|---|---|---|
| AT-07 | Sistema de Integração Institucional da UNIFOR com o Lattes | Dados curriculares e científicos | EXT-01 |
| AT-08 | Bases de Publicações Científicas | Produções nacionais e internacionais | EXT-02 |
| AT-09 | Sistemas Acadêmicos Institucionais | Dados cadastrais e vínculos | EXT-03 |
| AT-10 | Fontes de Oportunidades Internacionais | Editais, chamadas e mobilidade | EXT-04 |

A integração institucional com Lattes é premissa acadêmica, não fato tecnicamente comprovado. Todas as interfaces dependem de autorização e viabilidade.

## 2.4 Ambiente operacional

O ambiente operacional definitivo deverá ser definido em conjunto com a equipe de tecnologia da informação da Unifor.

Como proposta inicial, considera-se:

-   Aplicação acessível por navegador web.
-   Acesso por rede institucional ou internet, conforme a política da universidade.
-   Persistência dos dados em sistema gerenciador de banco de dados.
-   Comunicação com fontes externas por mecanismos autorizados.
-   Utilização de autenticação institucional, caso disponível.
-   Infraestrutura compatível com os requisitos de segurança, disponibilidade e desempenho definidos pela Unifor.

Tecnologias, sistemas operacionais, navegadores homologados e infraestrutura permanecem como informações a determinar.

### 2.4.1 Ambiente efetivamente utilizado no protótipo v1.6

| Elemento | Implementação e limite |
|---|---|
| Navegador | HTML, CSS e JavaScript; AVA/login demonstrativos e página única SerCiente com módulos por CDU e recursos compartilhados. |
| Dados curriculares e científicos | XML, cadastro e catálogo complementar; JSON curricular e científico gerados no runner. Fallback e demais módulos demonstrativos. |
| Preferências de coleta | LocalStorage na mesma origem/navegador, sem sincronização, identidade autenticada ou acesso pelo runner. |
| Catálogo de oportunidades | JSON versionado, consultado por HTTP pelo CDU-08; não há API própria. |
| Extração externa | Node.js 24 / SAXES 6.0.0 (currículos); API OpenAlex; Cheerio 1.1.2 (EURAXESS); runners temporários GitHub Actions. |
| Publicação | GitHub Pages, raiz `Protótipo/Frontend/src`; caminho de publicação condicional pós-coleta implementado, ainda sem validação completa. |
| Testes | Testes curriculares, coletor OpenAlex e regressão frontend no deploy; validação visual e institucional pendentes. |

Não há backend Java, servidor de aplicação permanente, banco de dados dedicado, API de configuração, autenticação institucional ou agendador periódico implementados. As propostas de arquitetura registradas em relatórios anteriores permanecem como histórico, não como descrição vigente. A execução local do catálogo requer servidor HTTP (não apenas abertura por `file://`).

## 2.5 Restrições de projeto

As restrições de projeto estabelecem condições que deverão ser observadas durante a concepção, o desenvolvimento e a implantação do SerCiente.

As restrições detalhadas e seus respectivos identificadores estão especificados na seção 3.5 deste documento.

As restrições deverão ser consideradas na definição da arquitetura, das integrações, dos mecanismos de segurança, do tratamento de dados e das funcionalidades do sistema.

## 2.6 Premissas e dependências

### 2.6.1 Premissas

-   A DRI disponibilizará representantes para validação das necessidades do sistema.
-   O interlocutor de negócio indicado auxiliará no esclarecimento das necessidades da área solicitante.
-   A Direção da DRI será responsável pela aprovação formal da especificação.
-   As informações utilizadas deverão possuir origem identificável.
-   AT-05 configura separadamente a periodicidade de cada coleta, sem frequência fixa.
-   Os usuários deverão possuir permissões compatíveis com suas responsabilidades.
-   Os critérios de internacionalização e indicadores serão definidos com as áreas responsáveis.
-   As definições institucionais deverão ser registradas antes da aprovação da linha de base dos requisitos.

As premissas acima dizem respeito ao sistema pretendido; sua realização não foi homologada. As menções P-03 (metodologia dos indicadores) e P-05 (autorização/viabilidade das integrações) nas telas do protótipo são referências legadas, sem numeração correspondente explícita nesta versão do SRS. O conteúdo está tratado nas premissas, em RF-10/RNF-14 e em RPD-02/RPD-03/INT-01 a INT-08. Não se atribuem novos identificadores a essas premissas sem recuperar sua origem histórica.

### 2.6.2 Dependências

-   Disponibilidade de informações curriculares.
-   Disponibilidade de bases de publicações científicas.
-   Autorização de acesso aos sistemas acadêmicos.
-   Definição metodológica dos indicadores.
-   Definição das regras de cálculo dos indicadores.
-   Definição das políticas de segurança e privacidade.
-   Disponibilidade de infraestrutura institucional.
-   Validação das necessidades pela DRI.
-   Aprovação formal pela Direção da DRI.

Para o protótipo v1.6, a disponibilidade do catálogo depende do JSON publicado; novas extrações dependem da estrutura HTML, disponibilidade e condições de acesso do EURAXESS e da execução autorizada no GitHub. A reutilização do conteúdo permanece sem confirmação formal. A disponibilidade de Erasmus+ e DAAD como fontes reais não foi verificada.

## 2.7 Distribuição e priorização dos requisitos

Será utilizada a seguinte classificação:

| Prioridade | Significado |
| --- | --- |
| Essencial | Necessário para atender a uma capacidade central da solução. |
| Importante | Agrega capacidade relevante, mas poderá ser priorizado conforme o planejamento. |
| Desejável | Funcionalidade complementar, sujeita à disponibilidade de recursos e validação. |

As prioridades representam uma proposta inicial de organização dos requisitos e não constituem compromisso institucional de implementação.

A priorização definitiva deverá ser validada pela área solicitante e pelos responsáveis pela aprovação do sistema.

* * *

# 3\. REQUISITOS ESPECÍFICOS

Os requisitos desta seção deverão ser descritos de maneira individual, identificável e verificável.

Cada requisito deverá possuir:

-   Identificador único.
-   Descrição objetiva.
-   Prioridade.
-   Origem ou necessidade relacionada.
-   Critério de aceitação ou verificação.
-   Situação de validação.

A expressão "O sistema deverá" representa uma capacidade esperada, sujeita à aprovação dos interessados. As tabelas e observações de realização do protótipo são descritivas e não alteram automaticamente o requisito pretendido. Distinguem-se situação de escopo (inicial, futuro, excluído, suspenso, incorporado ou governança pendente), realização (demonstrativa, parcial ou não implementada), verificação (inspeção, teste offline, relato anterior ou pendente) e validação (acadêmica ou institucional). A aprovação institucional permanece pendente.

## 3.1 INTERFACES EXTERNAS

### 3.1.1 Interface com usuários

**RI-01 — Interface de acesso**

O sistema deverá disponibilizar uma interface que permita aos usuários acessar as funcionalidades autorizadas conforme seu perfil.

Verificação: demonstração das funcionalidades disponíveis para cada perfil.

**RI-02 — Consulta de informações**

O sistema deverá apresentar as informações curriculares e científicas em estruturas organizadas e compreensíveis.

Verificação: inspeção das telas e demonstração das consultas.

**RI-03 — Filtros de consulta**

O sistema deverá permitir a aplicação de filtros compatíveis com a consulta selecionada, conforme os campos disponíveis.

Verificação: teste funcional dos filtros.

**RI-04 — Mensagens de retorno**

O sistema deverá apresentar mensagens que informem o resultado das operações realizadas e eventuais problemas encontrados.

Verificação: execução de operações bem-sucedidas e situações de erro.

**RI-05 — Visualização de indicadores**

O sistema deverá disponibilizar uma interface para visualização dos indicadores autorizados.

Verificação: demonstração da consulta de indicadores.

### 3.1.2 Interface com sistemas externos

**RI-06 — Fontes curriculares**

O sistema deverá permitir a obtenção de informações curriculares por mecanismos autorizados, por meio da integração institucional com Lattes, sujeita à viabilidade e autorização.

Verificação: teste de integração com fonte homologada.

**RI-07 — Bases científicas**

O sistema deverá permitir a obtenção ou importação de informações de publicações provenientes de fontes científicas autorizadas.

Verificação: teste de integração ou importação.

**RI-08 — Sistemas institucionais**

O sistema deverá permitir a utilização de informações cadastrais e de vínculo provenientes de sistemas institucionais autorizados, caso a integração seja aprovada.

Verificação: teste de integração.

**RI-09 — Fontes de oportunidades**

O sistema deverá permitir a consulta ou obtenção de informações sobre oportunidades internacionais por fontes autorizadas, conforme viabilidade.

Verificação: demonstração de consulta ou importação.

### 3.1.3 Interface de hardware

**RI-10 — Dispositivos de acesso**

O sistema deverá operar em dispositivos compatíveis com os navegadores e ambientes homologados pela instituição.

Verificação: teste nos ambientes definidos na homologação.

### 3.1.4 Interface de comunicação

**RI-11 — Comunicação externa**

As integrações deverão utilizar mecanismos de comunicação autorizados e documentados, conforme os contratos técnicos definidos para cada fonte.

Verificação: inspeção dos contratos e testes de integração.

Os protocolos, formatos e mecanismos de autenticação ainda deverão ser definidos.

**Cobertura das interfaces no protótipo:** RI-01 a RI-05 são representadas por login demonstrativo e consultas; RI-06 a RI-08 têm realização parcial por processamento XML e API OpenAlex, sem integração institucional Lattes/sistemas acadêmicos. RI-09/11: EURAXESS e comunicação HTTPS; navegador lê JSON estático. JSON curricular público v1.1 e científico OpenAlex v1.0 são gerados no runner; não estão versionados neste snapshot. Sem JSON curricular, há fallback explicitamente demonstrativo. Chave OPENALEX_API_KEY via Secrets; navegador não consulta a API. Dados públicos não são protegidos pelo login fictício.

* * *

## 3.2 REQUISITOS FUNCIONAIS

### 3.2.1 Módulo M01 — Docentes e Currículos

#### RF-01 — Consultar informações curriculares

**Descrição:** O sistema deverá permitir que usuários autorizados consultem informações curriculares dos docentes.

**Dados esperados:**

-   Identificação do docente.
-   Formação acadêmica.
-   Titulação.
-   Instituições de formação.
-   Trajetória acadêmica.
-   Informações curriculares disponíveis na fonte.

**Atores:** AT-01, AT-02.

**Abrangência do AT-02:** consulta das informações curriculares de todos os docentes da instituição, exclusivamente em modo de leitura.

**Prioridade:** Essencial.

**Critério de aceitação:** Dado qualquer docente com informações disponíveis, quando AT-02 solicitar a consulta, o sistema deverá apresentar os dados curriculares permitidos sem disponibilizar comandos de inclusão, edição ou exclusão.

**Verificação:** Teste funcional.

AT-01 consulta somente informações próprias; AT-02 consulta institucionalmente, sem operações de escrita.

**Origem:** NEC-01 / F-01.

**Situação:** Escopo inicial; validação institucional pendente.


#### RF-02 — Consultar formação e titulação

O sistema deverá permitir a consulta das informações de formação acadêmica e titulação dos docentes, incluindo instituições e países relacionados à trajetória acadêmica.

**Atores:** AT-01, AT-02.

**Abrangência do AT-02:** consulta da formação acadêmica e titulação de todos os docentes da instituição, exclusivamente em modo de leitura.

**Prioridade:** Essencial.

**Critério de aceitação:** AT-02 deverá conseguir identificar a formação e titulação registradas para qualquer docente selecionado, sem disponibilizar comandos de inclusão, edição ou exclusão.

**Verificação:** Teste funcional e inspeção.

AT-01 consulta somente informações próprias; AT-02 consulta institucionalmente, sem operações de escrita.

**Origem:** NEC-01 / F-02.

**Situação:** Escopo inicial; validação institucional pendente.


### 3.2.2 Módulo M02 — Produção Científica

#### RF-03 — Consultar publicações científicas e colaborações identificáveis

O sistema deverá permitir a consulta das produções científicas associadas aos docentes.

As publicações poderão incluir:

-   Artigos científicos.
-   Livros.
-   Capítulos de livros.
-   Trabalhos apresentados em eventos.
-   Outras categorias institucionais aprovadas.

A consulta deverá permitir filtros por docente, tipo de produção, ano, periódico e editora, conforme a disponibilidade dos dados. Como refinamento proposto nesta revisão, deverá identificar a fonte, permitir consulta por fonte e disponibilizar endereços externos para a publicação original e versão aberta quando informados, sem armazenar textos integrais. Deverá apresentar coautorias e afiliações institucionais disponíveis, vinculadas à produção correspondente. Na versão inicial, colaborações científicas limitam-se às coautorias e afiliações institucionais identificáveis nos metadados das produções coletadas. Projetos conjuntos, grupos de pesquisa e outras parcerias sem produção registrada ficam fora do escopo inicial e poderão ser avaliados futuramente. A ausência de registros não implica inexistência de colaboração; a cobertura depende da disponibilidade, completude e qualidade dos metadados. Não haverá cadastro manual de colaborações.

**Atores:** AT-01, AT-02.

**Prioridade:** Essencial.

**Critério de aceitação:** Dada uma base de publicações cadastradas ou importadas, o usuário deverá conseguir consultar as produções, aplicar os filtros disponíveis e visualizar coautorias e afiliações quando presentes; metadados ausentes devem ser indicados sem inferir inexistência de colaboração. Identificar a fonte, disponibilizar links externos válidos quando existentes e sinalizar sua ausência, sem garantir acesso integral (refinamento proposto).

**Verificação:** Teste funcional.

AT-01 consulta somente informações próprias; AT-02 consulta institucionalmente, sem operações de escrita.

**Origem:** NEC-02, NEC-04 / F-03 (F-06 incorporada).

**Situação:** Escopo inicial; validação institucional pendente.


#### RF-04 — Classificar internacionalização das produções

**Situação:** Excluído. Identificador histórico preservado; sem atores ativos, implementação ou aceitação na versão inicial.

**Origem:** NEC-03 / F-04.


#### RF-05 — Consultar histórico da produção científica

O sistema deverá permitir a consulta histórica da produção científica por período e critérios institucionais.

A consulta deverá possibilitar a identificação da evolução da produção científica.

**Atores:** AT-01, AT-02.

**Prioridade:** Essencial.

**Critério de aceitação:** O usuário deverá conseguir selecionar um período e consultar as produções correspondentes.

**Verificação:** Teste funcional.

**Origem:** NEC-02 / F-05.

**Situação:** Evolução futura.


### 3.2.3 Módulo M03 — Internacionalização

#### RF-06 — Consultar colaborações científicas

**Situação:** Incorporado ao RF-03; CDU-06 incorporado ao CDU-03; F-06 incorporada à F-03. Identificadores históricos preservados, sem funcionalidade independente.

**Origem:** NEC-04 / F-06.

#### RF-07 — Consultar missões internacionais

Consultar missões disponíveis; AT-01 consulta apenas as próprias e AT-02 consulta institucionalmente. Cadastro, edição e exclusão fora do escopo; origem e responsável pelo registro pendentes.

**Atores:** AT-01, AT-02.

**Prioridade:** Essencial.

**Critério de aceitação:** Dadas missões disponíveis, cada perfil consulta apenas o escopo autorizado; nenhuma operação de registro é disponibilizada.

**Verificação:** Teste funcional.

**Origem:** NEC-05 / F-07.

**Situação:** Escopo inicial; validação institucional pendente.


### 3.2.4 Módulo M04 — Oportunidades Científicas

#### RF-08 — Consultar oportunidades internacionais

Consultar editais, chamadas, mobilidade, prazos e disponibilidade fornecidos por RF-19; filtros por área, país, modalidade e prazo conforme dados disponíveis.

**Atores:** AT-01, AT-02.

**Prioridade:** Essencial.

**Critério de aceitação:** Dadas oportunidades coletadas, AT-01 e AT-02 consultam os registros e filtros disponíveis sem comandos de manutenção.

**Verificação:** Teste funcional.

**Origem:** NEC-09 / F-08.

**Situação:** Escopo inicial; validação institucional pendente.


#### RF-09 — Cadastrar oportunidades científicas

**Situação:** Excluído. Identificador histórico preservado; sem atores ativos, implementação ou aceitação na versão inicial.

**Origem:** NEC-09 / F-09.


### 3.2.5 Módulo M05 — Indicadores e Relatórios

#### RF-10 — Consultar indicadores

O sistema deverá disponibilizar indicadores relacionados à produção científica e à internacionalização docente.

Os indicadores deverão utilizar critérios de cálculo institucionalmente aprovados.

**Atores:** AT-02.

**Prioridade:** Essencial.

**Critério de aceitação:** O usuário autorizado deverá conseguir consultar os indicadores disponibilizados, identificando a medida, o período e os critérios utilizados.

**Verificação:** Teste funcional e análise dos resultados.

**Origem:** NEC-06 / F-10.

**Situação:** Escopo inicial; validação institucional pendente.


#### RF-11 — Gerar relatórios

O sistema deverá permitir a geração de relatórios consolidados sobre produção científica e internacionalização, conforme as permissões do usuário.

O sistema deverá permitir a exportação das informações em formatos previamente definidos.

**Atores:** AT-02.

**Prioridade:** Essencial.

**Critério de aceitação:** O usuário deverá conseguir gerar um relatório utilizando os filtros disponíveis e exportar as informações autorizadas.

**Verificação:** Teste funcional e inspeção dos arquivos gerados.

**Origem:** NEC-06 / F-11.

**Situação:** Escopo inicial; validação institucional pendente.


#### RF-12 — Configurar indicadores

O sistema deverá permitir que usuários autorizados configurem indicadores a partir de medidas, filtros, agrupamentos e critérios previamente disponibilizados.

A configuração deverá ocorrer por interface guiada, não sendo necessário disponibilizar edição livre de comandos SQL.

**Atores:** Perfil de governança metodológica a definir.

**Observação:** AT-02 não configura indicadores; pode apenas consultar os indicadores disponibilizados.

**Prioridade:** Importante.

**Critério de aceitação:** O usuário autorizado deverá conseguir configurar um indicador utilizando os elementos disponibilizados pelo sistema.

**Verificação:** Teste funcional.

**Origem:** NEC-06 / F-12.

**Situação:** Governança pendente.


#### RF-13 — Versionar indicadores

O sistema deverá manter versões das definições dos indicadores, preservando o histórico de alterações metodológicas.

Cada versão deverá possuir, no mínimo:

-   Identificador.
-   Nome do indicador.
-   Descrição.
-   Definição de cálculo.
-   Critérios de inclusão e exclusão.
-   Fontes de dados.
-   Responsável pela definição.
-   Data da alteração.
-   Situação da versão.

**Atores:** Perfil de governança metodológica a definir.

**Observação:** AT-02 não cria, altera ou versiona definições de indicadores; pode consultar os resultados e relatórios disponíveis.

**Prioridade:** Importante.

**Critério de aceitação:** Ao alterar uma definição, o sistema deverá preservar a versão anterior e permitir identificar as diferenças entre as versões.

**Verificação:** Teste funcional e inspeção dos registros históricos.

**Origem:** NEC-06 / F-13.

**Situação:** Governança pendente.


### 3.2.6 Módulo M06 — Qualidade e Integrações

#### RF-14 — Identificar inconsistências

**Situação:** Suspenso. Identificador histórico preservado; sem atores ativos, implementação ou aceitação na versão inicial. A identificação de possíveis duplicidades permanece em RF-18 e RF-19.

**Origem:** NEC-07 / F-14.


#### RF-15 — Registrar origem e atualização dos dados

O sistema deverá registrar automaticamente informações que permitam identificar a origem e o histórico de obtenção ou atualização dos dados.

Sempre que aplicável, deverão ser registrados:

-   Fonte de origem.
-   Data e hora de obtenção.
-   Data da última atualização.
-   Identificação do processo de importação.
-   Situação da obtenção.
-   Resultado do processamento.

**Atores:** AT-02, AT-05 (consulta).

**Prioridade:** Essencial.

**Critério de aceitação:** Para registros obtidos de fontes externas ou processos de atualização, deverá ser possível identificar a origem e a data correspondente.

**Verificação:** Inspeção dos registros e testes funcionais.

AT-02 consulta metadados institucionais; AT-05 consulta exclusivamente para acompanhamento técnico. Nenhum deles altera os registros de origem.

**Origem:** NEC-07 / F-15.

**Situação:** Escopo inicial; validação institucional pendente.


#### RF-16 — Consultar situação das integrações

O sistema deverá permitir que usuários autorizados consultem informações sobre a situação das integrações externas, incluindo atualizações realizadas e falhas identificadas.

**Atores:** AT-05.

**Prioridade:** Importante.

**Critério de aceitação:** O administrador deverá conseguir consultar o histórico de processamento e identificar operações concluídas ou com falha.

**Verificação:** Testes de integração e inspeção dos registros.

**Origem:** NEC-07 / F-17.

**Situação:** Escopo inicial; validação institucional pendente.


### 3.2.7 Módulo M07 — Identidade e Controle de Acesso

#### RF-17 — Administrar usuários e permissões

O sistema deverá permitir que usuários autorizados administrem os acessos e permissões dos usuários conforme os perfis institucionais definidos.

As operações deverão contemplar:

-   Cadastro ou habilitação de usuários.
-   Consulta de usuários.
-   Alteração de permissões.
-   Ativação e desativação de acessos.
-   Associação a perfis.
-   Consulta da situação dos usuários.

**Atores:** AT-05.

**Prioridade:** Essencial.

**Critério de aceitação:** O administrador deverá conseguir administrar os usuários e suas permissões, respeitando as regras de autorização.

**Verificação:** Testes funcionais e testes de controle de acesso.

**Origem:** NEC-08 / F-16.

**Situação:** Escopo inicial; validação institucional pendente.


* * *

### 3.2.8 Automações (transversais a M02, M04 e M06)

#### RF-18 — Coletar e atualizar produções científicas automaticamente

Coletar e atualizar produções nacionais e internacionais por AT-07 e AT-08, identificar possíveis duplicidades, registrar origem, data e resultado e preservar a titularidade docente. Identificar coautorias e afiliações disponíveis nos metadados, vinculadas à produção, sem inferir dados ausentes. Dependências: RF-15, RF-20, INT-01, INT-02, INT-06 a INT-08.

**Atores:** AT-07, AT-08.

**Prioridade:** Essencial (proposta).

**Origem:** NEC-02, NEC-04, NEC-07.

**Critério de aceitação:** Com fontes autorizadas e dados de teste, executar coleta na periodicidade configurada, registrar resultado e sinalizar possíveis duplicidades; falhas são registradas.

**Verificação:** Teste funcional e inspeção.

**Situação:** Escopo inicial; validação institucional pendente.

#### RF-19 — Atualizar oportunidades internacionais automaticamente

Coletar e atualizar editais, chamadas, programas de mobilidade, prazos e disponibilidade conforme AT-10; identificar possíveis duplicidades e registrar origem, data e resultado. Dependências: RF-15, RF-20, INT-04, INT-06 a INT-08.

**Atores:** AT-10.

**Prioridade:** Essencial (proposta).

**Origem:** NEC-09, NEC-07.

**Critério de aceitação:** Com fonte autorizada, executar atualização independente na periodicidade definida em RF-20, refletir dados fornecidos, sinalizar possíveis duplicidades e registrar resultado ou falha.

**Verificação:** Teste funcional e inspeção.

**Situação:** Escopo inicial; validação institucional pendente.

#### RF-20 — Configurar periodicidade das coletas automáticas

Permitir ao AT-05 configurar independentemente a periodicidade de RF-18 e RF-19, sem frequência fixa.

**Atores:** AT-05.

**Prioridade:** Essencial (proposta).

**Origem:** NEC-07.

**Critério de aceitação:** Alterar a periodicidade de um processo sem alterar a do outro, verificar que a execução real respeita a configuração autorizada e impedir configuração por AT-01 e AT-02.

**Verificação:** Teste funcional e inspeção.

**Situação:** Escopo inicial; validação institucional pendente.

### 3.2.9 Situação de realização dos requisitos no protótipo v1.6

As descrições a seguir registram a cobertura técnica observada, sem modificar a situação de escopo ou aprovação dos requisitos da seção 3.2. Os critérios de aceitação do sistema pretendido não são substituídos pelos testes do protótipo.

| RF / CDU | Realização | Comportamento observado e lacunas |
|---|---|---|
| RF-01 / CDU-01 | Parcial | Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. Consulta própria ou seleção pelo gestor; fallback demonstrativo. |
| RF-02 / CDU-01 | Parcial | Formação e titulação normalizadas, com origem da titulação e instituições/países conforme disponibilidade; CDU-02 incorporado. |
| RF-03 / CDU-03 | Parcial | Fontes Lattes e OpenAlex apresentadas separadamente; sem deduplicação consolidada. Links externos para publicação original, versão aberta e registro OpenAlex quando disponíveis; sem hospedagem de textos integrais. Afiliação não equivale a nacionalidade ou parceria institucional. Busca textual título/autor/veículo, tipo/ano, paginação de 12 no catálogo externo; OpenAlex: integração real pela API oficial, pesquisa de autores evidenciada; identidade inconclusiva para o docente real, três candidatos não vinculados. Recuperação paginada de produções implementada e testada com respostas simuladas, ainda sem validação real. |
| RF-04 / CDU-04 | Não aplicável | Excluído; identificação histórica preservada. |
| RF-05 / CDU-05 | Não implementado como CDU próprio | Evolução futura; filtros temporais de outros CDUs não reativam o requisito. |
| RF-06 / CDU-06 | Incorporado | Cobertura registrada em RF-03, sem implementação independente. |
| RF-07 / CDU-07 | Demonstrativa | Missões fictícias, consulta própria ou institucional; sem registro/manutenção. Origem e responsável institucional pendentes. |
| RF-08 / CDU-08 | Parcial, dados reais | Catálogo EURAXESS em JSON; busca por título, descrição e país, filtros por país/região e grupo, paginação de 12 registros, links de origem e estados de carregamento/erro. Não há filtros estruturados de área, modalidade ou prazo, nem garantia de inscrições abertas. |
| RF-09 / CDU-09 | Não aplicável | Excluído; não há manutenção de oportunidades pela interface. |
| RF-10 / CDU-10 | Demonstrativa | Indicadores IND-01, IND-02, IND-05, IND-06, IND-07 e IND-09 calculados sobre dados fictícios; limitações no Apêndice A. |
| RF-11 / CDU-11 | Demonstrativa | Relatório de produções de exemplo com filtro por tipo; botão CSV apenas exibe mensagem. O cabeçalho possui seis colunas e as linhas cinco valores, omitindo instituições/países; correção de código não realizada. |
| RF-12 / CDU-12 | Não implementado | Governança pendente. |
| RF-13 / CDU-13 | Não implementado | Governança pendente. |
| RF-14 / CDU-14 | Não aplicável | Suspenso; verificações de duplicidade das coletas não o reativam. |
| RF-15 / CDU-15 | Parcial técnica; interface demonstrativa | Fonte, data e estado nos JSONs e artefato OpenAlex; histórico administrativo volátil não integrado. |
| RF-16 / CDU-16 | Demonstrativa | Artefato de revisão e estados técnicos externos à interface; sem monitoramento persistente. |
| RF-17 / CDU-17 | Demonstrativa | Habilitação, perfil e ativação/desativação de usuários fictícios, com registro em memória; não modifica autenticação ou permissões reais. |
| RF-18 / CDU-18 | Parcial | Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. OpenAlex: integração real pela API oficial, pesquisa de autores evidenciada; identidade inconclusiva para o docente real, três candidatos não vinculados. Recuperação paginada de produções implementada e testada com respostas simuladas, ainda sem validação real. Os workflows são independentes quanto às coletas; deploy.yml executa processamento curricular e coleta OpenAlex a cada push na main ou disparo manual, sem agendamento. Os controles administrativos continuam simulados e não acionam workflows. |
| RF-19 / CDU-19 | Parcial, coleta real sob demanda | Coletor EURAXESS independente, disparado manualmente via GitHub Actions; publicação condicional implementada, ainda não validada de ponta a ponta. Sem agendamento. A execução na interface é exclusivamente simulada. |
| RF-20 / CDU-20 | Demonstrativa | Preferências independentes em horas/dias, salvas no LocalStorage; escolha de fontes de oportunidades e coleta manual simulada. Não altera a execução real nem o cron (inexistente). |

#### Configuração e execução simulada (RF-18, RF-19 e RF-20)

- AT-05 informa quantidade inteira positiva e unidade horas/dias para cada processo, sem periodicidade efetiva inicial. O exemplo de sete dias é apenas placeholder; o limite superior é técnico (inteiro seguro do JavaScript).
- No CDU-19, é possível selecionar uma, várias ou todas as fontes ilustradas: EURAXESS, Erasmus+ e DAAD. Apenas EURAXESS dispõe de coletor real, independente da seleção; as duas outras não foram confirmadas como fontes autorizadas ou integradas. CDU-18 não permite seleção individual de bases.
- A configuração só é aplicada ao estado demonstrativo após validação e sucesso de gravação local. Preferências inválidas não substituem as válidas; não há envio a servidor, Git ou workflow.
- Após salvar, o botão **Coletar agora** no CDU-20 e **Simular execução** no CDU-16 iniciam a mesma simulação. CDU-16 oferece **Simular falha**. A interface indica carregamento indeterminado durante aproximadamente 1,8 segundo, bloqueia repetição do mesmo processo e permite execução simultânea dos dois processos. A origem é capturada no início da simulação.
- Ao concluir, o resultado e a contagem demonstrativa de possíveis duplicidades por título normalizado são exibidos; o histórico é consultável nos CDUs 15/16. Falhas são simuladas. Não há importação, atualização do catálogo, auditoria persistente, cancelamento ou comunicação com logs reais. Estado e histórico se perdem ao recarregar, enquanto preferências válidas permanecem na mesma origem/navegador.

As escolhas de interface acima são decisões de prototipação, não novas regras de negócio ou requisitos homologados. A eventual incorporação da seleção de fontes e execução manual real à especificação definitiva depende de validação e gerenciamento de mudanças. Não se cria RF ou CDU adicional nesta revisão.

As especificações detalhadas dos 12 casos de uso ativos serão elaboradas em [CDUs/](CDUs/README.md), preservando os títulos, atores e associações da seção 5.1. O SRS permanece a referência dos requisitos, regras, restrições e critérios de aceitação; os CDUs detalharão seus fluxos e exceções.

## 3.3 REQUISITOS DE DADOS

### 3.3.1 Dados curriculares

**RD-01:** O sistema deverá manter ou consultar informações curriculares dos docentes conforme os dados disponibilizados pelas fontes autorizadas.

**RD-02:** O sistema deverá permitir a identificação das informações de formação, titulação e instituições relacionadas aos docentes.

**RD-03:** O sistema deverá permitir a identificação da origem dos dados curriculares.

### 3.3.2 Dados de produção científica

**RD-04:** O sistema deverá manter ou consultar os atributos necessários para identificar uma produção científica.

Os atributos candidatos incluem:

-   Título.
-   Tipo de produção.
-   Ano.
-   Autores.
-   Periódico ou editora.
-   Identificador da publicação, quando disponível.
-   País ou instituição relacionada.
-   Fonte de obtenção.
-   Docentes associados.

**RD-05:** O sistema deverá permitir a associação de uma publicação a mais de um docente, quando aplicável.

**RD-06:** O sistema deverá permitir identificar registros potencialmente duplicados.

### 3.3.3 Dados de internacionalização

**RD-07:** Fora do escopo inicial, vinculado historicamente ao RF-04 excluído.

**RD-08:** O sistema deverá disponibilizar dados de missões para consulta, conforme campos aprovados; origem pendente.

**RD-09:** O sistema deverá manter coautorias e afiliações identificáveis vinculadas às produções coletadas, sem cadastro manual de colaborações.

### 3.3.4 Dados de indicadores

**RD-10:** O sistema deverá manter a definição dos indicadores disponibilizados.

**RD-11:** O sistema deverá preservar as versões das definições dos indicadores, caso aprovada a funcionalidade de versionamento.

**RD-12:** Os resultados dos indicadores deverão possuir informações sobre período de referência, critérios de cálculo e fontes utilizadas.

### 3.3.5 Dados de auditoria e rastreabilidade

**RD-13:** O sistema deverá manter registros de origem e atualização das informações.

**RD-14:** O sistema deverá preservar o histórico das alterações relevantes realizadas por usuários autorizados.

**RD-15:** Os registros históricos deverão permitir identificar a operação, a data e o usuário responsável, quando aplicável.

* * *

### 3.3.6 Dados efetivamente utilizados no protótipo

| Conjunto | Estrutura e limite |
|---|---|
| Currículos e produção Lattes | `curriculos.json` (v1.1): fonte, natureza, titularidade, formação, produção, dados sintéticos/reais autorizados; XML intermediário normalizado. |
| Produção OpenAlex | `openalex.json` (v1.0): docente, estado/data, obras, DOI, links, licença, autores, instituições/país/ROR quando disponíveis; nulos/listas vazias. |
| Missões, indicadores, relatórios, usuários | Dados JavaScript demonstrativos; não migrados para o novo contrato. |
| Catálogo EURAXESS | `oportunidades.json` contém `fonte`, `coletadoEm` e `registros`; cada registro possui `titulo`, `pais` (nulo para programas europeus), `descricao`, `link`, `grupo` e `fonte`. Grupos: `nacional-regional` e `europeu`. |
| Preferências de coleta | Chave `serciente:configuracao-coletas:v1` no LocalStorage; processos 18 e 19 inicialmente sem configuração, com `quantidade`, `unidade` e, apenas para 19, `fontes`. |
| Histórico de execuções simuladas | Estado em memória com processo, origem, data/hora local e resultado; não contém usuário autenticado nem constitui trilha de auditoria. |

O snapshot de 29/11/2026 contém 120 programas (117 nacionais/regionais e 3 europeus), não 120 vagas abertas. Seu campo `coletadoEm` contém apenas a data; o coletor escreve data/hora ISO quando executado. Não há prazo, área ou modalidade estruturados nem controle de vigência no catálogo. As descrições permanecem no idioma original.

RD-01 a RD-06 e RD-09 possuem realização parcial nos contratos curriculares e científicos, sem persistência institucional. RD-06: deduplicação por ID OpenAlex por docente; sem consolidação entre docentes ou fontes; critérios institucionais pendentes. RD-07 permanece fora do escopo. RD-13 parcial (fonte, estado, data); demais dados institucionais não comprovados. JSON curricular público v1.1 e científico OpenAlex v1.0 são gerados no runner; não estão versionados neste snapshot. Sem JSON curricular, há fallback explicitamente demonstrativo. Chave OPENALEX_API_KEY via Secrets; navegador não consulta a API. Dados públicos não são protegidos pelo login fictício. Consulte [processamento curricular](../Prot%C3%B3tipo/scripts/PROCESSAMENTO-CURRICULAR.md) e [integração OpenAlex](../Prot%C3%B3tipo/scripts/INTEGRACAO-OPENALEX.md).

## 3.4 REQUISITOS DE DESEMPENHO

Os valores quantitativos deverão ser definidos após levantamento da quantidade de usuários, volume de dados, infraestrutura e carga esperada.

**RNP-01 — Tempo de resposta:** O sistema deverá responder às consultas de informações e indicadores dentro dos limites de tempo definidos e aprovados na homologação.

Meta quantitativa: TBD.

Verificação: teste de desempenho.

**RNP-02 — Processamento de relatórios:** O sistema deverá processar relatórios dentro dos limites de tempo estabelecidos para os volumes de dados homologados.

Meta quantitativa: TBD.

Verificação: teste de carga.

**RNP-03 — Importação de dados:** O sistema deverá processar as operações de importação de acordo com os limites de volume e periodicidade definidos para cada fonte.

Meta quantitativa: TBD.

Verificação: teste de desempenho e integração.

**RNP-04 — Concorrência:** O sistema deverá suportar a quantidade de usuários simultâneos definida pela instituição.

Meta quantitativa: TBD.

Verificação: teste de carga.

**RNP-05 — Escalabilidade:** A solução deverá permitir a ampliação dos recursos de processamento e armazenamento conforme a evolução do volume de dados e usuários.

Verificação: análise técnica e teste de capacidade.

* * *

**Situação de verificação na v1.6:** não foram estabelecidos ou medidos limites institucionais de desempenho, carga, concorrência ou escalabilidade. A duração programada da simulação (1,8 s) não é métrica de tempo de coleta; o bloqueio de repetição por processo no navegador não comprova controle de concorrência multiusuário ou do runner.

## 3.5 RESTRIÇÕES DE PROJETO

**RPD-01 — Não substituição de fontes oficiais:** O sistema não deverá substituir plataformas oficiais responsáveis pela manutenção de currículos e publicações científicas.

**RPD-02 — Acesso autorizado às fontes externas:** O sistema deverá utilizar somente mecanismos de acesso autorizados às fontes externas de informações.

**RPD-03 — Condições de integração:** As integrações deverão respeitar as condições de utilização, os contratos técnicos e os limites estabelecidos pelas fontes externas.

**RPD-04 — Critérios institucionais de internacionalização:** Restrição histórica vinculada ao RF-04, fora do escopo inicial.

**RPD-05 — Configuração de indicadores:** Configuração de indicadores fora do escopo inicial; metodologia depende de governança.

**RPD-06 — Proteção de dados pessoais:** O sistema deverá observar a legislação aplicável e as diretrizes institucionais de proteção de dados pessoais.

**RPD-07 — Compatibilidade tecnológica:** As tecnologias, os padrões de infraestrutura e os mecanismos de comunicação deverão ser compatíveis com as diretrizes estabelecidas pela equipe de Tecnologia da Informação da Unifor.

**Verificação:** Inspeção documental, análise técnica e testes de conformidade, conforme a natureza de cada restrição.

* * *

**Aplicação de RPD-01 a RPD-03 no protótipo:** a extração limita-se à página pública EURAXESS `/jobs`, sem navegação recursiva ou acesso a `/jobs/search`; não há mecanismos de contorno de autenticação, restrições ou bloqueios. As diretivas de rastreamento foram verificadas durante o desenvolvimento, mas a autorização legal de reutilização não está formalmente confirmada. Detalhamento e referências na seção 3.8. A finalidade acadêmica não dispensa a avaliação das condições legais. RPD-06 e RPD-07 não possuem homologação institucional comprovada.

## 3.6 ATRIBUTOS DE QUALIDADE

Os requisitos de qualidade abaixo são propostas iniciais. As metas quantitativas e condições de homologação deverão ser definidas com os interessados e aprovadas institucionalmente.

### 3.6.1 Usabilidade

**RNF-01:** O sistema deverá apresentar informações acadêmicas e científicas em estruturas organizadas e compreensíveis.

Verificação: avaliação de usabilidade com usuários representativos.

**RNF-02:** O sistema deverá permitir que os usuários realizem as consultas principais utilizando filtros e mecanismos de navegação disponíveis.

Verificação: testes de usabilidade.

**RNF-03:** O sistema deverá apresentar mensagens claras para operações concluídas e situações de erro.

Verificação: inspeção e testes funcionais.

### 3.6.2 Segurança

**RNF-04:** O sistema deverá restringir o acesso às funcionalidades e informações conforme as permissões atribuídas ao usuário.

Verificação: testes de autorização.

**RNF-05:** O sistema deverá proteger as informações durante a transmissão por mecanismos de comunicação aprovados pela instituição.

Verificação: inspeção técnica e testes de segurança.

**RNF-06:** O sistema deverá registrar operações relevantes realizadas por usuários autorizados.

Verificação: inspeção dos registros de auditoria.

**RNF-07:** O sistema deverá proteger credenciais e mecanismos de autenticação conforme as políticas institucionais de segurança.

Verificação: análise técnica.

### 3.6.3 Privacidade

**RNF-08:** O sistema deverá tratar dados pessoais conforme as finalidades e bases legais definidas pela instituição.

Verificação: análise de conformidade e documentação.

**RNF-09:** O sistema deverá disponibilizar informações pessoais somente a usuários autorizados, respeitando as políticas de acesso.

Verificação: testes de autorização.

**RNF-10:** O sistema deverá permitir a identificação das informações pessoais tratadas e de suas respectivas origens.

Verificação: inspeção dos dados e registros.

### 3.6.4 Integridade e confiabilidade

**RNF-11:** O sistema deverá preservar a integridade dos registros armazenados durante operações de inclusão, atualização e consulta.

Verificação: testes de integridade.

**RNF-12:** O sistema deverá identificar possíveis duplicidades nas coletas conforme critérios estabelecidos; análise independente suspensa.

Verificação: testes com dados controlados.

**RNF-13:** O sistema deverá manter informações de origem e atualização para permitir a rastreabilidade dos dados.

Verificação: inspeção dos registros.

**RNF-14:** O sistema deverá apresentar indicadores calculados conforme as definições e versões metodológicas aprovadas.

Verificação: comparação dos resultados com conjuntos de dados de referência.

### 3.6.5 Disponibilidade

**RNF-15:** O sistema deverá apresentar disponibilidade compatível com a necessidade operacional definida pela instituição.

Meta de disponibilidade: TBD.

Verificação: monitoramento e análise dos registros de disponibilidade.

### 3.6.6 Manutenibilidade

**RNF-16:** O sistema deverá permitir a manutenção de suas funcionalidades sem comprometer a integridade dos dados existentes.

Verificação: testes de regressão e análise técnica.

**RNF-17:** As integrações deverão possuir documentação suficiente para permitir sua manutenção e acompanhamento.

Verificação: inspeção da documentação técnica.

### 3.6.7 Portabilidade e compatibilidade

**RNF-18:** O sistema deverá operar nos navegadores e ambientes homologados pela instituição.

Verificação: testes de compatibilidade.

### 3.6.8 Acessibilidade

**RNF-19:** A interface deverá observar as diretrizes de acessibilidade digital definidas pela instituição.

O padrão e o nível de conformidade deverão ser definidos durante a especificação técnica.

Verificação: inspeção e testes de acessibilidade.

* * *

### 3.6.9 Evidências de qualidade e lacunas do protótipo

| Requisitos | Evidência disponível e limite |
|---|---|
| RNF-01 a RNF-03 | Telas, filtros, mensagens e feedback de carregamento; avaliação de usabilidade com usuários reais pendente. |
| RNF-04 a RNF-07 | Menu e validação lógica por perfil, HTTPS do fluxo externo, token restrito ao runner; não há autorização no servidor, identidade real, auditoria durável nem teste de segurança abrangente. |
| RNF-08 a RNF-10 | Dados acadêmicos de exemplo; política de tratamento de dados pessoais reais e conformidade institucional não validadas. |
| RNF-11 | Validações de extração, escrita temporária seguida de renomeação do JSON, validação de preferências locais; não comprova integridade transacional central, backup ou recuperação. |
| RNF-12 | Rejeição de duplicatas EURAXESS pela chave `grupo/pais/titulo`; OpenAlex deduplica por ID dentro do docente; contagem simulada por título; critérios institucionais de deduplicação pendentes. |
| RNF-13 | Metadados reais do JSON e histórico demonstrativo em memória; rastreabilidade de produção incompleta. |
| RNF-14 | Fórmulas demonstrativas, sem homologação; divergências detalhadas no Apêndice A. |
| RNF-15 | Dependência do GitHub e fontes externas; SLA e monitoramento de disponibilidade não definidos. |
| RNF-16 | Modularização por CDU e recursos compartilhados, suíte offline de regressão; não comprova ausência de defeitos ou manutenção de dados de produção. |
| RNF-17 | Relatórios, código e documentação técnica existentes, em atualização. |
| RNF-18 | Compatibilidade e regressão visual em navegador real pendentes. |
| RNF-19 | Campos com rótulos, status/progresso e preferência por movimento reduzido; avaliação de acessibilidade completa pendente. |

A inspeção dos mecanismos existentes não substitui os métodos de verificação de cada RNF.

## 3.7 REQUISITOS DE SEGURANÇA E PRIVACIDADE

Esta seção complementa os requisitos de qualidade relacionados à proteção das informações.

**RSP-01:** O sistema deverá identificar o usuário responsável pelas operações autenticadas.

**RSP-02:** O sistema deverá impedir que usuários executem operações para as quais não possuam autorização.

**RSP-03:** O sistema deverá permitir a administração das permissões por usuários autorizados.

**RSP-04:** O sistema deverá manter registros de auditoria das operações relevantes.

**RSP-05:** O sistema deverá impedir a divulgação de informações restritas em consultas e relatórios não autorizados.

**RSP-06:** O sistema deverá permitir a identificação da origem dos dados pessoais tratados.

**RSP-07:** O sistema deverá respeitar os prazos de retenção e descarte definidos pelas políticas institucionais e legislação aplicável.

**RSP-08:** A exportação de informações deverá respeitar as permissões atribuídas ao usuário.

* * *

**Limitações de segurança do protótipo (RSP-01 a RSP-08):** JSON curricular público v1.1 e científico OpenAlex v1.0 são gerados no runner; não estão versionados neste snapshot. Sem JSON curricular, há fallback explicitamente demonstrativo. Chave OPENALEX_API_KEY via Secrets; navegador não consulta a API. Dados públicos não são protegidos pelo login fictício.  a entrada AVA e o login são fictícios, com credenciais públicas de exemplo, mensagens entre iframes e perfis selecionáveis por hash. Os controles JavaScript não impedem a manipulação do estado pelo visitante. O histórico de usuários e de coletas é volátil; preferências locais não representam dados isolados por conta autenticada. Não há autenticação institucional, RBAC no servidor, auditoria persistente, política de retenção homologada ou exportação efetiva de relatórios. Não inserir dados pessoais ou credenciais institucionais reais no protótipo público. O token de publicação é administrado no ambiente GitHub Actions, não no frontend; esse cuidado não comprova conformidade de segurança do sistema.

## 3.8 REQUISITOS DE INTEGRAÇÃO

Integrações condicionadas à autorização e viabilidade técnica.

| ID | Requisito | Rastreabilidade |
|---|---|---|
| INT-01 | Obter dados curriculares e científicos via integração institucional com Lattes/CNPq. | AT-07; RF-01, RF-02, RF-18 |
| INT-02 | Obter publicações nacionais e internacionais de bases autorizadas. | AT-08; RF-18 |
| INT-03 | Obter dados cadastrais e vínculos docentes dos sistemas acadêmicos. | AT-09; RF-01 (indireta) |
| INT-04 | Obter e atualizar oportunidades internacionais de fontes autorizadas. | AT-10; RF-19 |
| INT-05 | Possibilitar autenticação institucional, caso disponibilizada. | Transversal |
| INT-06 | Registrar resultados das integrações. | RF-15, RF-16, RF-18, RF-19 |
| INT-07 | Identificar e registrar falhas para consulta administrativa. | RF-16, RF-18, RF-19 |
| INT-08 | Registrar a data da última atualização dos dados externos. | RF-15, RF-16, RF-18, RF-19 |

Verificação: testes com fontes autorizadas ou simuladas, distinguindo evidência de protótipo de integração real.

### 3.8.1 Realização das integrações na v1.6

| INT | Realização e lacunas |
|---|---|
| INT-01 | Parcial: processamento de XML; acesso institucional Lattes não realizado. |
| INT-02 | Parcial: API OpenAlex real, identificação inconclusiva evidenciada; recuperação real pendente. |
| INT-03 | Não implementada; vínculo indireto com RF-01 preservado, sem CDU direto. |
| INT-04 | Parcial: coletor EURAXESS sob demanda e catálogo estático; fontes adicionais, agendamento e autorização de reutilização pendentes. |
| INT-05 | Não implementada; login AVA é fictício. |
| INT-06 | Resultados técnicos dos coletores e artefato de revisão OpenAlex; sem histórico administrativo integrado. |
| INT-07 | Tratamento de falhas dos coletores; OpenAlex descarta lote parcial em erro de paginação, sem retenção automática anterior; monitoramento persistente pendente. |
| INT-08 | Fonte/data de coleta no EURAXESS e OpenAlex, quando habilitado; histórico integrado não realizado. |

### 3.8.1.1 Integração científica e processamento curricular (INT-01/02)

Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. OpenAlex: integração real pela API oficial, pesquisa de autores evidenciada; identidade inconclusiva para o docente real, três candidatos não vinculados. Recuperação paginada de produções implementada e testada com respostas simuladas, ainda sem validação real. Os workflows são independentes quanto às coletas; deploy.yml executa processamento curricular e coleta OpenAlex a cada push na main ou disparo manual, sem agendamento. Os controles administrativos continuam simulados e não acionam workflows. Fontes Lattes e OpenAlex apresentadas separadamente; sem deduplicação consolidada. Links externos para publicação original, versão aberta e registro OpenAlex quando disponíveis; sem hospedagem de textos integrais. Afiliação não equivale a nacionalidade ou parceria institucional. JSON curricular público v1.1 e científico OpenAlex v1.0 são gerados no runner; não estão versionados neste snapshot. Sem JSON curricular, há fallback explicitamente demonstrativo. Chave OPENALEX_API_KEY via Secrets; navegador não consulta a API. Dados públicos não são protegidos pelo login fictício.

A identidade exige ID OpenAlex revisado ou ORCID previamente confirmado com correspondência única; pesquisa por nome completo e variantes bibliográficas somente retorna candidatos para revisão. Consulta de obras por autor confirmado, corpus=all, cursor e 100 registros por página, sem filtro prévio por ano ou tipo. Estados: nao_habilitado, nao_localizado, inconclusivo, sem_producoes, falha e sucesso. A ausência de resultado não indica inexistência de produção. Evidência fornecida: revisao-openalex(2).json, 30/11/2026 09:03:28.070 UTC; IDs 1–4 nao_habilitado, ID 6 inconclusivo, três candidatos, buscaLimitada=false. Não comprova inexistência do autor, recuperação real de obras ou conclusão do deploy.

### 3.8.2 Integração parcial com EURAXESS (INT-04)

O coletor existente em `Protótipo/scripts/coletor.mjs` utiliza Node.js e Cheerio para extrair programas das seções nacionais/regionais e europeias da página pública. Em execução normal realiza uma requisição HTTPS, sem seguir redirecionamentos automaticamente, com timeout de 30 segundos, valida resposta HTML, seções, contagem, campos obrigatórios, links HTTP(S) sem credenciais e chaves duplicadas. Em caso de falha, interrompe a execução; somente dados validados são escritos em arquivo temporário e renomeados para o JSON de destino. Existe modo local de leitura de captura HTML. Não há retry automático, rastreamento recursivo ou deduplicação aproximada.

O workflow `.github/workflows/coletor.yml` é acionado exclusivamente por `workflow_dispatch`, com `publicar=false` por padrão. O job de coleta disponibiliza um artifact para revisão. Quando `publicar=true` e a execução ocorre na `main`, o job condicional pode gravar o JSON alterado, efetuar commit/push e solicitar o workflow `deploy.yml`; não há commit ou solicitação de deploy se o JSON não mudar. A cadeia de publicação pós-coleta ainda não foi validada de ponta a ponta. O GitHub Pages hospeda arquivos estáticos; o CDU-08 carrega o JSON do próprio site, sem requisição direta à fonte. Não existe `schedule` ou cron nem ligação entre LocalStorage e Actions. Um sucesso de execução real anterior foi relatado, não reproduzido nesta revisão documental.

### 3.8.3 Conformidade de acesso e condições legais (RPD-02, RPD-03, RI-09, RI-11)

Conforme a análise de viabilidade de 29/11/2026 e o relatório de transferência v1.5, a coleta automatizada foi desenvolvida em conformidade com as diretivas do `robots.txt` verificadas durante o desenvolvimento. A página `/jobs` estava autorizada para rastreamento nas diretivas analisadas; os caminhos restritos, incluindo `/jobs/search`, não são utilizados pelo coletor. Não há mecanismos para contornar restrições de acesso, autenticação ou bloqueios. A extração é limitada à página pública selecionada, sem navegação recursiva. O SerCiente identifica EURAXESS como fonte e disponibiliza links para os programas originais.

O protótipo possui finalidade exclusivamente acadêmica, experimental e não comercial. A equipe optou por não solicitar autorização formal de reutilização nesta etapa. **A conformidade histórica com as diretivas de rastreamento não equivale à autorização legal de reprodução e reutilização do conteúdo.** A segunda permanece sem confirmação formal; a atribuição da fonte e a finalidade acadêmica não constituem licença. O snapshot existente no repositório tampouco comprova essa autorização. Antes de habilitar novas publicações ou uso recorrente, revisar permissões de reutilização, termos, direitos, atribuição e condições de acesso; o próprio workflow condiciona a publicação a essa revisão. Não foi feita nova auditoria externa das diretivas ou dos termos nesta revisão documental.

Fontes: [página EURAXESS](https://euraxess.ec.europa.eu/jobs) e [diretivas de rastreamento](https://euraxess.ec.europa.eu/robots.txt). Erasmus+ e DAAD são exemplos de interface, sem coletor ou autorização confirmada.

## 3.9 REGRAS DE NEGÓCIO

As regras a seguir representam definições necessárias para o funcionamento da solução, mas ainda precisam de aprovação institucional.

| ID | Regra de negócio | Situação |
| --- | --- | --- |
| RN-01 | A classificação de uma publicação como internacional deverá obedecer a critérios institucionais definidos. | Fora do escopo inicial |
| RN-02 | O idioma da publicação, isoladamente, não deverá determinar sua classificação como internacional. | Histórica; fora do escopo inicial |
| RN-03 | Publicações compartilhadas por vários docentes deverão possuir critérios de identificação e deduplicação. | A definir |
| RN-04 | Os indicadores deverão possuir definição metodológica identificável. | Proposta |
| RN-05 | Os indicadores deverão identificar o período de referência utilizado. | Proposta |
| RN-06 | Os dados utilizados nos indicadores deverão possuir origem identificável. | Proposta |
| RN-07 | A inclusão de produções anteriores ao vínculo institucional deverá seguir critérios temporais aprovados. | A definir |
| RN-08 | A consulta de dados deverá respeitar as permissões atribuídas aos usuários. | Proposta |
| RN-09 | A atualização de dados curriculares deverá respeitar a responsabilidade da fonte oficial. | A definir |
| RN-10 | As missões internacionais deverão possuir campos e critérios de registro definidos pelas áreas responsáveis. | A definir |

* * *

**Observações de realização:** RN-01 e RN-02 mantêm seu caráter histórico; RN-03 não está homologada pela comparação de títulos da simulação nem pela chave técnica do coletor. RN-04 a RN-06 permanecem propostas, com indicadores de exemplo e cobertura parcial de período/origem. RN-07 depende de critérios temporais institucionais; RN-08 é demonstrada apenas por perfis fictícios; RN-09 e RN-10 aguardam definição das fontes e responsabilidades. As validações de campos e a duração do carregamento do CDU-20 não são novas regras de negócio. Nenhuma regra foi aprovada institucionalmente nesta revisão.

# 4\. REQUISITOS DE VERIFICAÇÃO E VALIDAÇÃO

## 4.1 Objetivo

Esta seção estabelece os métodos previstos para verificar se o software atende aos requisitos especificados e validar se a solução atende às necessidades dos interessados.

A verificação deverá ocorrer ao longo do desenvolvimento, enquanto a validação deverá envolver representantes dos usuários e das áreas institucionais responsáveis.

Considerando que a DRI é a área solicitante, sua participação será fundamental para validar as necessidades de internacionalização e as funcionalidades relacionadas à produção científica.

A aprovação formal da especificação deverá ser realizada pela Direção da DRI.

## 4.2 Métodos de verificação

| Método | Descrição | Aplicação |
| --- | --- | --- |
| Inspeção | Análise de documentos, telas, registros e artefatos. | Interfaces, dados, documentação e rastreabilidade. |
| Demonstração | Apresentação da funcionalidade em execução. | Consultas, indicadores e relatórios. |
| Análise | Avaliação de resultados, cálculos e propriedades do sistema. | Indicadores, integridade e desempenho. |
| Teste | Execução de procedimentos com entradas e resultados esperados. | Requisitos funcionais e não funcionais. |

## 4.3 Matriz de verificação

| RF | Evidência esperada |
|---|---|
| RF-01 | Teste e inspeção conforme critério de aceitação da seção 3.2; verificar limites do perfil |
| RF-02 | Teste e inspeção conforme critério de aceitação da seção 3.2; verificar limites do perfil |
| RF-03 | Teste e inspeção conforme critério de aceitação da seção 3.2; verificar limites do perfil |
| RF-04 | Excluído; não aplicável à aceitação inicial |
| RF-05 | Evolução futura; não aplicável à aceitação inicial |
| RF-06 | Incorporado ao RF-03; sem teste independente |
| RF-07 | Dadas missões disponíveis, cada perfil consulta apenas o escopo autorizado; nenhuma operação de registro é disponibilizada. |
| RF-08 | Dadas oportunidades coletadas, AT-01 e AT-02 consultam os registros e filtros disponíveis sem comandos de manutenção. |
| RF-09 | Excluído; não aplicável à aceitação inicial |
| RF-10 | Teste e inspeção conforme critério de aceitação da seção 3.2; verificar limites do perfil |
| RF-11 | Teste e inspeção conforme critério de aceitação da seção 3.2; verificar limites do perfil |
| RF-12 | Governança pendente; não aplicável à aceitação inicial |
| RF-13 | Governança pendente; não aplicável à aceitação inicial |
| RF-14 | Suspenso; não aplicável à aceitação inicial |
| RF-15 | Teste e inspeção conforme critério de aceitação da seção 3.2; verificar limites do perfil |
| RF-16 | Teste e inspeção conforme critério de aceitação da seção 3.2; verificar limites do perfil |
| RF-17 | Teste e inspeção conforme critério de aceitação da seção 3.2; verificar limites do perfil |
| RF-18 | Com fontes autorizadas e dados de teste, executar coleta na periodicidade configurada, registrar resultado e sinalizar possíveis duplicidades; falhas são registradas. |
| RF-19 | Com fonte autorizada, executar atualização independente na periodicidade definida em RF-20, refletir dados fornecidos, sinalizar possíveis duplicidades e registrar resultado ou falha. |
| RF-20 | Alterar a periodicidade de um processo sem alterar a do outro, verificar que a execução real respeita a configuração autorizada e impedir configuração por AT-01 e AT-02. |

### 4.3.1 Evidências de verificação do protótipo

A matriz acima descreve a aceitação pretendida. Testes locais nesta revisão (Node.js v22.16.0): 9/9 testes OpenAlex com mocks e regressão frontend (7 mensagens OK) aprovados; suíte curricular bloqueada por ausência de SAXES (ERR_MODULE_NOT_FOUND). Logs completos do Actions e teste visual não disponíveis. Evidência fornecida: revisao-openalex(2).json, 30/11/2026 09:03:28.070 UTC; IDs 1–4 nao_habilitado, ID 6 inconclusivo, três candidatos, buscaLimitada=false. Não comprova inexistência do autor, recuperação real de obras ou conclusão do deploy. Consulte [testes e evidências](../Prot%C3%B3tipo/tests/README.md).

| RF / aspecto | Verificação disponível | Limite / próxima verificação |
|---|---|---|
| RF-01, RF-02, RF-03 | Regressão frontend: consulta unificada, filtros, dados ausentes, paginação e estado inconclusivo com mocks | Validar dados reais, links, identidade confirmada e controle de acesso. |
| RF-07, RF-10, RF-11, RF-17 | Menus e cabeçalhos | Fluxos, cálculos, exportação e permissões de produção pendentes. |
| RF-08 | JSON local via fetch simulado, geração de cards, busca sem resultado e limpeza | Testar aparência, paginação, links, demais filtros, erro, responsividade e catálogo publicado. |
| RF-15, RF-16, RF-18, RF-19 | Histórico/falhas simuladas; 9 testes OpenAlex com mocks e artefato real de identificação inconclusiva | Recuperação real, monitoramento persistente, agendamento e publicação pós-coleta pendentes. |
| RF-20 | Rejeição de perfis indevidos, intervalos/fontes inválidos, seleção geral/parcial, independência, persistência mockada, recuperação de JSON corrompido, execução concorrente por processo e bloqueio de repetição | Testar formulários e armazenamento em navegador real, inclusive falha de gravação; aplicação a um agendador real não implementada. |
| RNF-16 | Testes de regressão e inspeção da modularização | Expandir cobertura; deploy.yml executa testes antes da publicação; logs completos pendentes. |

Comando de regressão offline a partir da raiz: `node "Protótipo/tests/serciente.test.cjs"`. A suíte não requer Cheerio; a dependência pertence ao coletor. Para testar a interface localmente: `npx http-server "Protótipo/Frontend/src" -p 8000` e acessar `http://localhost:8000/`.

Continuam pendentes: evidência de deploy da v1.6 no Pages, teste visual completo de login e navegação, responsividade/acessibilidade, comportamento real do LocalStorage, verificação de segurança e desempenho, revisão das permissões de reutilização e validação do fluxo completo de publicação após coleta. O sucesso anterior relatado da coleta e o deploy de versão anterior não comprovam esses resultados. O plano de testes e a matriz de rastreabilidade deverão registrar evidências, versão/ambiente, resultado e limitações sem marcar aceitação institucional indevidamente.

## 4.4 Validação com os interessados

A validação deverá verificar:

-   Se os requisitos representam as necessidades apresentadas pela DRI.
-   Se as consultas atendem às necessidades dos docentes e gestores.
-   Se os critérios de internacionalização estão corretos.
-   Se os indicadores representam adequadamente as necessidades institucionais.
-   Se os relatórios fornecem informações suficientes para a tomada de decisão.
-   Se as permissões de acesso são compatíveis com as responsabilidades.
-   Se as integrações propostas são viáveis e autorizadas.
-   Se os dados apresentados possuem qualidade e rastreabilidade adequadas.
-   Se as funcionalidades propostas estão de acordo com o escopo da demanda.

O Prof. Marcelo Ponte, na condição de interlocutor de negócio, poderá participar das atividades de esclarecimento e validação das necessidades.

A validação institucional deverá envolver os representantes indicados pela DRI e demais áreas pertinentes.

## 4.5 Critérios de aprovação

Um requisito poderá ser considerado aprovado quando:

1.  Possuir descrição clara e individualizada.
2.  Possuir origem ou justificativa identificada.
3.  Possuir critérios de aceitação verificáveis.
4.  Possuir prioridade definida.
5.  Possuir responsável pela validação identificado.
6.  Não apresentar dúvidas impeditivas de implementação.
7.  Tiver sido validado pelos interessados responsáveis.

A aprovação da especificação como um todo deverá ser registrada formalmente pela Direção da DRI, mediante identificação do representante responsável e da data de aprovação.

* * *

# 5\. RASTREABILIDADE DOS REQUISITOS

## 5.1 Rastreabilidade entre necessidades, requisitos, casos de uso e atores

| NEC | F histórico | RF | CDU | Atores | Situação |
|---|---|---|---|---|---|
| NEC-01 | F-01 | RF-01 | CDU-01 | AT-01, AT-02 | Inicial |
| NEC-01 | F-02 | RF-02 | CDU-01 | AT-01, AT-02 | Inicial |
| NEC-02, NEC-04 | F-03 | RF-03 | CDU-03 | AT-01, AT-02 | Inicial |
| NEC-03 | F-04 | RF-04 | CDU-04 | — | Excluído |
| NEC-02 | F-05 | RF-05 | CDU-05 | AT-01, AT-02 | Evolução futura |
| NEC-04 | F-06 → F-03 | RF-06 → RF-03 | CDU-06 → CDU-03 | — | Incorporado |
| NEC-05 | F-07 | RF-07 | CDU-07 | AT-01, AT-02 | Inicial |
| NEC-09 | F-08 | RF-08 | CDU-08 | AT-01, AT-02 | Inicial |
| NEC-09 | F-09 | RF-09 | CDU-09 | — | Excluído |
| NEC-06 | F-10 | RF-10 | CDU-10 | AT-02 | Inicial |
| NEC-06 | F-11 | RF-11 | CDU-11 | AT-02 | Inicial |
| NEC-06 | F-12 | RF-12 | CDU-12 | — | Governança pendente |
| NEC-06 | F-13 | RF-13 | CDU-13 | — | Governança pendente |
| NEC-07 | F-14 | RF-14 | CDU-14 | — | Suspenso |
| NEC-07 | F-15 | RF-15 | CDU-15 | AT-02, AT-05 (consulta) | Inicial |
| NEC-07 | F-17 | RF-16 | CDU-16 | AT-05 | Inicial |
| NEC-08 | F-16 | RF-17 | CDU-17 | AT-05 | Inicial |
| NEC-02, NEC-04, NEC-07 | — | RF-18 | CDU-18 | AT-07, AT-08 | Inicial |
| NEC-09, NEC-07 | — | RF-19 | CDU-19 | AT-10 | Inicial |
| NEC-07 | — | RF-20 | CDU-20 | AT-05 | Inicial |

CDU-02 incorporado ao CDU-01. AT-09 fornece dados via INT-03; associação direta a CDU pendente. F-16 e F-17 mantêm correspondências históricas com RF-17 e RF-16. NEC-10 era referência divergente do SRS anterior; a matriz utiliza o catálogo NEC-01 a NEC-09 da Visão 1.9 (preservando o catálogo anterior). Não há renumeração dos requisitos. O [diagrama de casos de uso](UML/Diagrama%20de%20Casos%20de%20Uso.puml) existente conserva as 18 associações AT × CDU previstas; atualizado conforme SRS 0.8. Os 13 RFs iniciais correspondem a 12 CDUs ativos, dez de interface em nove entradas de navegação.

## 5.2 Rastreabilidade dos requisitos não funcionais

| Categoria | Requisitos | Necessidade relacionada |
| --- | --- | --- |
| Usabilidade | RNF-01 a RNF-03 | NEC-01 a NEC-09 |
| Segurança | RNF-04 a RNF-07 | NEC-08 |
| Privacidade | RNF-08 a RNF-10 | NEC-07 e NEC-08 |
| Integridade | RNF-11 a RNF-14 | NEC-07 |
| Disponibilidade | RNF-15 | NEC-01 a NEC-09 |
| Manutenibilidade | RNF-16 e RNF-17 | NEC-07 |
| Compatibilidade | RNF-18 | NEC-01 a NEC-09 |
| Acessibilidade | RNF-19 | NEC-01 a NEC-09 |

A inclusão de NEC-09 nas categorias transversais de usabilidade, disponibilidade, compatibilidade e acessibilidade nesta versão explicita sua aplicação à consulta de oportunidades, já presente no escopo; não cria nova necessidade. A correspondência de qualidade com requisitos específicos será aprofundada na matriz final.

## 5.3 Rastreabilidade reversa

A rastreabilidade reversa deverá permitir identificar a necessidade, funcionalidade ou justificativa associada a cada requisito.

Nenhum requisito deverá ser incorporado definitivamente à linha de base sem justificativa ou origem documentada.

A rastreabilidade também deverá permitir identificar quais requisitos serão afetados por eventuais alterações de escopo solicitadas pela área demandante.

## 5.4 Rastreabilidade futura

A matriz deverá ser ampliada durante o projeto para contemplar:

-   Necessidades.
-   Requisitos funcionais.
-   Requisitos não funcionais.
-   Regras de negócio.
-   Casos de uso.
-   Modelos de dados.
-   Interfaces.
-   Casos de teste.
-   Evidências de verificação.
-   Registros de aprovação.

* * *

A [matriz de rastreabilidade](Matriz_de_Rastreabilidade.md) v0.8 preserva as correspondências históricas e incorpora a realização registrada na seção 3.2.9, as evidências da seção 4.3.1, os CDUs detalhados e os diagramas técnicos. A ausência de INT direto em uma linha não elimina dependências indiretas (por exemplo RF-08 depende de RF-19). Os estados de escopo, realização, verificação e validação devem ser mantidos separados.

# 6\. APÊNDICES

## APÊNDICE A — Indicadores preliminares

Os indicadores abaixo são propostas para discussão com a DRI e demais áreas envolvidas. Não representam indicadores institucionais homologados.

| ID | Indicador | Medida |
| --- | --- | --- |
| IND-01 | Docentes com formação acadêmica no exterior | Quantidade de docentes distintos. |
| IND-02 | Publicações em periódicos estrangeiros | Quantidade de artigos distintos. |
| IND-03 | Livros e capítulos publicados por editoras estrangeiras | Quantidade de obras distintas. |
| IND-04 | Participação em eventos científicos internacionais | Quantidade de participações registradas. |
| IND-05 | Evolução anual da produção científica | Quantidade de produções distintas. |
| IND-06 | Missões internacionais realizadas | Quantidade de registros de missões. |
| IND-07 | Colaborações científicas internacionais | Quantidade de colaborações internacionais identificáveis nos metadados das produções coletadas; metodologia a validar. |
| IND-08 | Oportunidades científicas disponíveis | Quantidade de oportunidades vigentes. |
| IND-09 | Cobertura e qualidade dos dados curriculares | Percentual de registros completos e atualizados. |

A utilização desses indicadores dependerá da disponibilidade dos dados e da aprovação das respectivas fórmulas, critérios de inclusão e exclusão e períodos de referência.

### Representação dos indicadores no CDU-10

| Indicador | Demonstração na v1.6 e limite |
|---|---|
| IND-01 | Conta docentes de exemplo com formação em país diferente de Brasil; não é filtrado pelo ano de referência. |
| IND-02 | Conta artigos de exemplo marcados como estrangeiros; considera o filtro de ano das publicações. |
| IND-03 | Não exibido. |
| IND-04 | Não exibido. |
| IND-05 | Conta registros de produções no ano selecionado (ou todos); não comprova deduplicação ou série histórica institucional. |
| IND-06 | Conta missões fictícias; não considera o filtro de ano. |
| IND-07 | Conta registros de colaboração com país diferente de Brasil associados às publicações filtradas; metodologia e unicidade não homologadas. |
| IND-08 | Não exibido, em reavaliação; catálogo de programas não comprova oportunidades vigentes. |
| IND-09 | Conta docentes com algum registro de formação, com barra proporcional ao total; não equivale ao percentual de registros completos e atualizados definido acima. Não considera o ano. |

A interface apresenta período de referência também para medidas não filtradas por ano. Essa limitação e a divergência do IND-09 são registradas para avaliação posterior; os indicadores pretendidos permanecem inalterados. Não houve alteração do código ou aprovação de fórmulas nesta revisão.

## APÊNDICE B — Questões em aberto

| ID | Questão | Impacto |
| --- | --- | --- |
| PQ-01 | Qual será o nome do representante da Direção da DRI responsável pela aprovação formal? | Governança. |
| PQ-02 | Existe mecanismo autorizado de acesso ao Lattes? | Integração. |
| PQ-03 | Quais bases científicas serão utilizadas? | Abrangência dos dados. |
| PQ-04 | Quais valores de periodicidade serão autorizados para cada coleta independente? | Atualidade dos dados. |
| PQ-05 | Quais critérios de deduplicação serão adotados? | Qualidade dos dados. |
| PQ-06 | Como será definida a internacionalização de uma publicação? | Indicadores. |
| PQ-07 | Quais indicadores serão oficiais? | Gestão. |
| PQ-08 | Quais serão as permissões de cada perfil? | Segurança. |
| PQ-09 | Quais restrições de privacidade deverão ser aplicadas? | Conformidade. |
| PQ-10 | Os docentes poderão atualizar informações no sistema? | Escopo funcional. |
| PQ-11 | Quais informações serão exigidas para missões internacionais? | Dados. |
| PQ-12 | Quais fontes de oportunidades internacionais serão autorizadas? | Escopo funcional. |
| PQ-13 | Os indicadores serão configuráveis ou apenas predefinidos? | Complexidade. |
| PQ-14 | Quais sistemas institucionais estarão disponíveis para integração? | Arquitetura. |
| PQ-15 | Como serão tratadas produções anteriores ao vínculo institucional? | Regras de negócio. |

### Correspondência com as questões em aberto da Visão v1.9

Os códigos PQ são preservados em seus documentos de origem, pois não são integralmente equivalentes. Ao citar uma questão, identificar se pertence à VD ou ao SRS.

| PQ do SRS | PQ da VD | Correspondência / situação |
|---|---|---|
| PQ-01 a PQ-08 | PQ-01 a PQ-08 | Temas próximos: aprovação, fontes, periodicidade, qualidade, metodologia, indicadores e permissões; continuam pendentes. |
| PQ-09 | Sem equivalente direto | Privacidade; relacionada às restrições da VD. |
| PQ-10 | PQ-09 (parcial) | Escrita docente e conciliação de dados importados/manuais. |
| PQ-11 | PQ-10 | Dados e responsabilidade por registro de missões. |
| PQ-12 | PQ-11 | Fontes externas; EURAXESS parcialmente integrado, reutilização não confirmada; outras fontes a validar. |
| PQ-13 | PQ-12 (parcial) | Configuração e painel de indicadores. |
| PQ-14 | PQ-02 e seção 8.4 (relacionadas, não equivalentes) | Disponibilidade dos sistemas institucionais. |
| PQ-15 | PQ-13 (parcial) | Produções anteriores ao vínculo e docentes inativos. |
| Sem equivalente direto | PQ-14 | Representantes das áreas participantes da validação. |

A configuração demonstrativa não resolve PQ-04; critérios e limites reais permanecem a definir. Nenhuma das questões é encerrada apenas por haver uma representação no protótipo.

## APÊNDICE C — Artefatos complementares previstos

| Artefato | Identificador proposto | Situação |
| --- | --- | --- |
| [Diagrama geral de casos de uso](UML/Diagrama%20de%20Casos%20de%20Uso.puml) | DCU-SerCiente | Atualizado conforme SRS v0.8; renderização pendente |
| [Casos de uso detalhados](CDUs/README.md) | CDU-01 a CDU-20 (12 ativos; históricos preservados) | 12 especificações existentes; oito atualizadas para v0.2, quatro mantidas v0.1 |
| [Diagrama de componentes](UML/Diagrama%20de%20Componentes.puml) | — | Atualizado; renderização pendente |
| [Diagrama de implantação](UML/Diagrama%20de%20Implanta%C3%A7%C3%A3o.puml) | — | Atualizado; renderização pendente |
| Modelo conceitual de dados | MCD-SerCiente | A elaborar |
| Modelo de processos | MP-SerCiente | A elaborar |
| [Protótipo navegável](../Prot%C3%B3tipo/SerCiente%20-%20Prot%C3%B3tipo%20naveg%C3%A1vel.md) | PT-SerCiente | Código da evolução v1.6; documentação atualizada, evidências visuais pendentes |
| [Wireframes v1.5](../Prot%C3%B3tipo/Wireframes%20-%20SerCiente%20v1.5.svg) | — | Reconstrução histórica; esquema atualizado no relatório de frontend, captura real pendente |
| Backlog priorizado | — | Prioridades no SRS; documento separado não incorporado, exigência acadêmica da M1 permanece |
| Roteiro e resultados de entrevistas | — | Obrigatório M1; recuperar evidências reais, sem inventar resultados |
| Catálogo de regras de negócio | RN-SerCiente | Preliminar, mantido na seção 3.9 |
| Catálogo de indicadores | IND-SerCiente | A validar |
| Especificação das integrações | INT-SerCiente | Seção 3.8 revisada; complementação nos relatórios técnicos |
| Plano de testes | PTST-SerCiente | Cenários na seção 4 e [evidências de testes](../Prot%C3%B3tipo/tests/README.md); validações reais pendentes |
| Pitch final | — | Slides PDF, demonstração e roteiro de 8–10 minutos; não localizados no snapshot |

## APÊNDICE D — Governança e gerenciamento de mudanças

A governança dos requisitos deverá observar as responsabilidades estabelecidas na identificação do documento.

| Responsabilidade | Responsável |
| --- | --- |
| Área solicitante | Diretoria de Relações Internacionais (DRI) |
| Interlocução de negócio | Prof. Marcelo Ponte — Supervisor de Apoio Docente |
| Contato institucional | marceloponte@unifor.br / +55 85 3477-3405 |
| Elaboração da especificação | Grupo 3 |
| Validação das necessidades | Representantes indicados pela DRI e áreas envolvidas |
| Aprovação formal | Direção da DRI |
| Identificação nominal do aprovador | A confirmar |

Toda solicitação de alteração deverá seguir um processo de gerenciamento de mudanças, contemplando:

1.  Registro formal da solicitação.
2.  Identificação da origem e justificativa.
3.  Identificação dos requisitos afetados.
4.  Análise dos impactos no escopo, nos dados, nas integrações e nos atributos de qualidade.
5.  Avaliação da prioridade.
6.  Submissão à aprovação dos responsáveis institucionais.
7.  Atualização da especificação e do histórico de versões, quando aprovada.

As alterações que impliquem ampliação significativa do escopo deverão ser avaliadas pela área solicitante e submetidas à aprovação formal da Direção da DRI.

* * *

# 7\. ÍNDICE DE IDENTIFICADORES

| Prefixo | Significado |
| --- | --- |
| RF | Requisito funcional. |
| RNF | Requisito não funcional. |
| RI | Requisito de interface. |
| RD | Requisito de dados. |
| RNP | Requisito de desempenho. |
| RPD | Restrição de projeto. |
| RSP | Requisito de segurança e privacidade. |
| INT | Requisito de integração. |
| RN | Regra de negócio. |
| NEC | Necessidade. |
| F | Funcionalidade. |
| CDU | Caso de uso. |
| IND | Indicador. |
| PQ | Ponto em aberto. |
| EXT | Identificador histórico de sistema externo; ver seção 2.3.2. |
| AT | Ator interno ou externo. |
| RP | Restrição de projeto utilizada na seção 2.5. |
| RF-01 a RF-20 | Requisitos funcionais. |
| RNF-01 a RNF-19 | Atributos de qualidade. |
| RI-01 a RI-11 | Requisitos de interface. |
| RD-01 a RD-15 | Requisitos de dados. |
| RNP-01 a RNP-05 | Requisitos de desempenho. |
| RPD-01 a RPD-07 | Restrições de projeto detalhadas. |
| RSP-01 a RSP-08 | Requisitos de segurança e privacidade. |
| INT-01 a INT-08 | Requisitos de integração. |
| RN-01 a RN-10 | Regras de negócio. |

* * *

# 8\. CONTROLE E APROVAÇÃO DO DOCUMENTO

## 8.1 Situação da especificação

**Versão 0.8 — Rascunho consolidado para revisão acadêmica e validação.**

Esta versão apresenta a especificação de requisitos de software do Sistema de Gestão da Produção Científica e Internacionalização Docente (SerCiente), proposto para a Universidade de Fortaleza (Unifor), tendo como área solicitante a Diretoria de Relações Internacionais (DRI).

O documento foi elaborado pelo Grupo 3, com base na Visão da Demanda (VD) — SerCiente, versão 1.9, e nas informações institucionais registradas na identificação deste documento.

A interlocução de negócio está atribuída ao Prof. Marcelo Ponte, Supervisor de Apoio Docente, por meio dos contatos institucionais informados.

Os requisitos funcionais foram organizados a partir das funcionalidades F-01 a F-17 e complementados por RF-18 a RF-20 em revisões anteriores, cujos identificadores e escopo são preservados. Os requisitos não funcionais, de interface, dados, integração, segurança e desempenho foram propostos como complementos necessários à especificação.

As definições ainda não confirmadas foram mantidas como propostas, dependências ou informações a determinar. A cobertura da v1.6 foi registrada separadamente; não implica aceitação dos requisitos de produção. A matriz, os CDUs afetados e os diagramas foram revisados; novas evoluções exigirão atualização incremental.

A aprovação formal do documento compete à Direção da DRI, permanecendo pendente a identificação nominal do representante responsável.

Esta versão não representa aprovação institucional das funcionalidades, prioridades, integrações, regras de negócio, matriz de permissões ou metas de qualidade.

## 8.2 Pendências para a versão 1.0

Pendências preservadas: origem e responsável pelo registro de missões; governança de RF-12 e RF-13; permissões de escrita do docente; associação direta de AT-09 a CDU; critérios de deduplicação; autenticação e viabilidade das fontes. RF-05 permanece evolução futura. IND-08 e demais indicadores não estão homologados.

Antes da aprovação da linha de base, deverão ser realizadas as seguintes atividades:

-   [ ] Validar os requisitos funcionais com a DRI e demais áreas responsáveis.
-   [ ] Confirmar os atores e seus níveis de acesso.
-   [ ] Identificar o representante da Direção da DRI responsável pela aprovação formal.
-   [ ] Detalhar os 12 casos de uso ativos da matriz 5.1.
-   [ ] Validar critérios metodológicos dos indicadores, sem reintroduzir RF-04.
-   [ ] Homologar os indicadores e suas fórmulas.
-   [ ] Definir as regras de negócio.
-   [ ] Validar as necessidades de integração e confirmar autorização de acesso e reutilização das fontes, inclusive EURAXESS.
-   [ ] Confirmar a responsabilidade pelos processos reais de coleta e os critérios de periodicidade.
-   [ ] Recuperar registros autênticos de elicitação e validação com interessados, caso existentes.
-   [ ] Definir os requisitos de desempenho quantitativos.
-   [ ] Definir as metas de disponibilidade.
-   [ ] Validar os requisitos de segurança e privacidade.
-   [ ] Definir os requisitos de acessibilidade.
-   [ ] Elaborar os critérios de aceitação detalhados.
-   [ ] Validar a rastreabilidade dos requisitos.
-   [ ] Realizar revisão formal do documento.
-   [ ] Submeter a versão consolidada à aprovação da Direção da DRI.

## 8.3 Registro de aprovação

| Responsável | Papel | Data | Resultado |
| --- | --- | --- | --- |
| A identificar | Representante da pesquisa científica | A definir | Pendente |
| A identificar | Representante da internacionalização / DRI | A definir | Pendente |
| A identificar | Representante de tecnologia da informação | A definir | Pendente |
| A identificar | Responsável pela proteção de dados | A definir | Pendente |
| A confirmar | Representante institucional aprovador — Direção da DRI | A definir | Pendente |

## 8.4 Responsabilidade pela aprovação

A aprovação formal deste documento deverá ser realizada pela Direção da Diretoria de Relações Internacionais da Universidade de Fortaleza.

A identificação nominal do aprovador deverá ser preenchida no momento da formalização da aprovação.

O Prof. Marcelo Ponte atua como interlocutor de negócio e contato indicado para esclarecimento das necessidades, não sendo automaticamente considerado o aprovador formal da especificação.

* * *

**FIM DO DOCUMENTO**

**SRS-SerCiente — Versão 0.8**

**Data: 30/11/2026**

**Instituição: Universidade de Fortaleza (Unifor)**

**Área solicitante: Diretoria de Relações Internacionais (DRI)**

**Situação: Rascunho para revisão e validação**

---
