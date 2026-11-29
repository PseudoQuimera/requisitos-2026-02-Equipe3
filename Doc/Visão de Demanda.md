# Visão da Demanda (VD) — Gestão da Produção Científica e Internacionalização Docente (SerCiente)

**Sistema de Gestão da Produção Científica e Internacionalização Docente — Universidade de Fortaleza (Unifor)**

> **Natureza:** proposta de desenvolvimento de novo sistema, elaborada para apoiar a elicitação e a especificação de requisitos no processo LAPIS. As funcionalidades, prioridades, integrações, regras de negócio e indicadores apresentados constituem propostas preliminares e dependem de validação com os representantes institucionais.

## Identificação e histórico

| Campo | Informação |
|---|---|
| Nome da demanda | Sistema de Gestão da Produção Científica e Internacionalização Docente (SerCiente) |
| Instituição | Universidade de Fortaleza (Unifor) |
| Tipo | Novo sistema |
| Área solicitante | Diretoria de Relações Internacionais (DRI) |
| Interlocutor de negócio | Marcelo Ponte — Supervisor de Apoio Docente |
| E-mail de contato | marceloponte@unifor.br |
| Telefone de contato | +55 85 3477-3405 |
| Responsável pela elaboração | Grupo 3 |
| Responsável pela aprovação formal | Direção da DRI |
| Representante responsável pela aprovação | A confirmar |
| Documento de origem | Visão da Demanda (VD) — SerCiente |
| Referenciais | IEEE 830-1998; ISO/IEC/IEEE 29148:2011; ISO/IEC 12207 |
| Versão | 1.7 — redução do escopo de colaborações |
| Documento relacionado | SRS — versão 0.6 |
| Data de referência | 28/11/2026 |
| Situação | Rascunho para revisão e validação; não aprovado institucionalmente |

**Distinção de responsabilidades:** Marcelo Ponte é o interlocutor de negócio para contato e alinhamento das necessidades. A aprovação formal da demanda compete à Direção da DRI, cujo representante nominal ainda deverá ser confirmado.

### Histórico de alterações

| Data | Versão | Descrição | Autor |
|---|---|---|---|
| 01/11/2026 | 1.0 | Criação inicial com base na proposta 2 do Eixo I — Internacionalização. | Equipe do projeto |
| 08/11/2026 | 1.1 | Ampliação e consolidação preliminar das funcionalidades. | Equipe do projeto |
| 09/11/2026 | 1.2 | Atualização da identificação institucional e dos responsáveis. | Grupo 3 |
| 25/11/2026 | 1.3 | Revisão de escopo para explicitar a produção científica nacional e internacional, distinguir capacidades atuais de evoluções futuras e registrar decisões ainda pendentes de validação. | Grupo 3 — proposta de revisão |
| 25/11/2026 | 1.4 | Consolidação das decisões de M01 a M07, explicitação da proposta preliminar de níveis de acesso e registro de que a matriz de permissões será discutida futuramente com a DRI. | Grupo 3 — proposta de revisão |
| 28/11/2026 | 1.5 | Delimitação do AT-02 como perfil gerencial de consulta, acompanhamento e relatórios, sem operações de cadastro, edição, classificação ou configuração/manutenção. | Grupo 3 — proposta de revisão |

| 28/11/2026 | 1.6 | Consolidação do escopo inicial, atores, automações e rastreabilidade; incorporação dos adendos anteriores. | Grupo 3 — proposta de revisão |

| 28/11/2026 | 1.7 | Incorporação das colaborações às publicações, com redução de escopo. | Grupo 3 — revisão acadêmica |

## 1. Objetivo

Desenvolver uma solução de apoio à gestão da produção científica e à internacionalização docente da Universidade de Fortaleza (Unifor), capaz de centralizar, organizar, consultar e acompanhar informações acadêmicas e científicas dos professores.

O SerCiente deverá contemplar informações curriculares, formação e titulação, publicações e demais produções científicas, colaborações acadêmicas e atividades de internacionalização. O acompanhamento da produção científica deverá abranger produções nacionais e internacionais, com destaque para a dimensão internacional nos indicadores de interesse da DRI.

A solução deverá apoiar os docentes na consulta de informações relacionadas à própria trajetória acadêmica e científica e os gestores institucionais no acompanhamento da produção, das colaborações e das atividades internacionais, por meio de consultas, indicadores e relatórios.

A versão inicial prevê dois processos automáticos independentes: coleta de produções científicas e atualização de oportunidades internacionais. A manutenção manual de dados próprios pelo docente permanece condicionada à definição de requisitos e permissões.

## 2. Contexto, problema e descrição da demanda

### 2.1. Contexto

O acompanhamento da produção científica e da internacionalização docente envolve informações de diferentes naturezas e origens, tais como:

- currículos acadêmicos, formação, titulação e trajetória profissional;
- artigos, livros, capítulos e trabalhos apresentados em eventos;
- periódicos, editoras, instituições e países relacionados às produções;
- colaborações científicas e acadêmicas nacionais e internacionais;
- missões, visitas técnicas, intercâmbios e outras atividades internacionais;
- indicadores relacionados à produção acadêmica e à internacionalização.

Essas informações podem estar distribuídas entre plataformas externas, registros institucionais e documentos mantidos pelas áreas responsáveis. Ainda é necessário investigar como a Unifor realiza atualmente o registro, a atualização, a consulta e a consolidação desses dados.

### 2.2. Problema ou oportunidade

A dispersão de informações acadêmicas e científicas pode dificultar a consulta à trajetória dos docentes, o acompanhamento da produção científica nacional e internacional, a identificação de colaborações e atividades internacionais e a consolidação de indicadores institucionais.

A demanda busca investigar como uma plataforma centralizada pode apoiar esse acompanhamento, oferecendo informações organizadas, rastreáveis e consultáveis para subsidiar análises e decisões institucionais.

**Problema a investigar:** Como apoiar o acompanhamento da produção científica e das oportunidades de atuação internacional dos docentes?

A consulta de oportunidades internacionais integra o escopo inicial, com alimentação automática por fontes externas. O cadastro e gerenciamento manual de oportunidades não integram essa versão.

### 2.3. Públicos afetados e impactos esperados

- **Docentes:** consulta a informações curriculares, publicações, colaborações e atividades internacionais.
- **Diretoria de Relações Internacionais (DRI):** acompanhamento da dimensão internacional da produção e das atividades dos docentes, com apoio de indicadores e relatórios.
- **Gestores acadêmicos:** consulta a informações consolidadas para análises e planejamento.
- **Responsáveis pela pesquisa científica:** acompanhamento da produção acadêmica e de sua evolução.
- **Responsáveis pela internacionalização:** acompanhamento de colaborações e atividades internacionais.
- **Equipe de tecnologia da informação:** avaliação de fontes, integrações, segurança, infraestrutura e sustentação.
- **Direção da DRI:** apreciação e aprovação formal da demanda.

Os impactos específicos e os perfis de acesso deverão ser confirmados durante a elicitação.

### 2.4. Evidências disponíveis e limitações

A referência inicial é o documento institucional *Propostas de Projetos de Sistemas — Internacionalização e ENADE, semestre 2026.2*, especificamente a proposta 2 do Eixo I — Gestão da Produção Científica e Internacionalização Docente. Essa proposta contempla a organização e o acompanhamento de informações sobre currículos, publicações, colaborações científicas e missões internacionais.

A documentação atual identifica a DRI como área solicitante e Marcelo Ponte como interlocutor de negócio. Entretanto, ainda não há evidências suficientes para confirmar os processos atualmente utilizados pela Universidade, a disponibilidade de todas as fontes de dados, os mecanismos autorizados de integração ou a necessidade de cada funcionalidade complementar.

### 2.5. Descrição sumária da demanda

Propor o desenvolvimento de uma plataforma que reúna informações curriculares e científicas dos docentes da Unifor e permita acompanhar a produção científica nacional e internacional, as colaborações acadêmicas e as atividades de internacionalização. A solução deverá oferecer consultas, indicadores e relatórios, além de mecanismos de atualização e rastreabilidade das informações.

A obtenção de produções científicas e oportunidades internacionais ocorrerá por processos automáticos independentes, sujeitos à viabilidade técnica das fontes. A manutenção manual de dados próprios permanece a especificar.

## 3. Proposta de valor e resultados esperados

| Benefício esperado | Evidência possível | Resultado pretendido |
|---|---|---|
| Centralização das informações | Informações curriculares e científicas organizadas em um ambiente comum. | Facilitar a localização e consulta dos dados dos docentes. |
| Acompanhamento da produção científica | Publicações organizadas por docente, tipo, período e demais critérios definidos. | Apoiar análises da produção nacional e internacional. |
| Acompanhamento da internacionalização | Informações sobre colaborações e atividades internacionais. | Facilitar a análise da atuação internacional dos docentes. |
| Apoio à gestão da DRI | Indicadores e relatórios sobre a dimensão internacional. | Subsidiar o planejamento e o acompanhamento institucional. |
| Qualidade e rastreabilidade | Origem e data de atualização dos registros, além da identificação de possíveis duplicidades nas coletas. | Aumentar a transparência e a confiabilidade das informações. |

Não foram estabelecidas metas quantitativas, pois não há linha de base confirmada. Os indicadores, critérios de cálculo e resultados esperados deverão ser validados com os interessados.

## 4. Partes interessadas

| Parte interessada | Papel e interesse | Representante/situação |
|---|---|---|
| Universidade de Fortaleza (Unifor) | Instituição beneficiária da solução. | Instituição |
| Diretoria de Relações Internacionais (DRI) | Área solicitante e interessada no acompanhamento da internacionalização docente. | Direção da DRI |
| Interlocutor de negócio | Esclarecer necessidades e apoiar o alinhamento com a área solicitante. | Marcelo Ponte — Supervisor de Apoio Docente |
| Área responsável pela pesquisa científica | Validar informações e critérios relativos à produção científica. | Representante a identificar |
| Docentes | Beneficiários e possíveis usuários para consulta de informações. | Comunidade docente |
| Gestores acadêmicos | Utilizar informações consolidadas em análises e planejamento. | Representantes a identificar |
| Responsáveis pela internacionalização | Validar necessidades relativas a colaborações e atividades internacionais. | Representantes a identificar |
| Grupo 3 | Elaborar a documentação e desenvolver a proposta acadêmica do projeto. | Grupo 3 |
| Tecnologia da Informação | Avaliar viabilidade técnica, segurança, infraestrutura e integrações. | Representante a identificar |
| Responsáveis por proteção de dados | Orientar o tratamento adequado de dados pessoais. | Representante a identificar |
| Direção da DRI | Aprovar formalmente a demanda. | Representante nominal a confirmar |

## 5. Usuários e atores externos

| ID | Usuário, sistema ou fonte | Papel na interação |
|---|---|---|
| AT-01 | Docente | Consultar informações próprias e oportunidades internacionais. Titular das informações de sua produção científica; manutenção de dados próprios condicionada à especificação de permissões. |
| AT-02 | Gestor de Internacionalização | Consulta institucional de todos os docentes, publicações, colaborações, missões, oportunidades, indicadores e origem dos dados; geração e consulta de relatórios. Sem operações de manutenção ou configuração. |
| AT-05 | Administrador do Sistema | Administrar usuários e permissões, acompanhar tecnicamente integrações e configurar independentemente a periodicidade das duas coletas. Sem governança científica ou metodológica. |
| AT-07 | Sistema de Integração Institucional da UNIFOR com o Lattes | Fornecer dados curriculares e científicos por infraestrutura institucional, assumida como premissa acadêmica. |
| AT-08 | Bases de Publicações Científicas | Fornecer dados de produções nacionais e internacionais. |
| AT-09 | Sistemas Acadêmicos Institucionais | Fornecer dados cadastrais e vínculos docentes. |
| AT-10 | Fontes de Oportunidades Internacionais | Fornecer editais, chamadas, programas de mobilidade e oportunidades internacionais. |

AT-03, AT-04 e AT-06 foram descontinuados; seus identificadores não serão reutilizados. Partes interessadas não são necessariamente atores do sistema. As fontes externas dependem de autorização e viabilidade técnica.

## 6. Escopo da demanda

### 6.1. Incluído no escopo inicial

- Consulta curricular, formação e titulação (RF-01 e RF-02).
- Consulta e filtragem de produções científicas nacionais e internacionais (RF-03).
- Consulta de colaborações identificáveis nas publicações (RF-03) e de missões e oportunidades internacionais (RF-07 e RF-08).
- Consulta de indicadores e geração de relatórios (RF-10 e RF-11).
- Registro automático e consulta de origem e atualização dos dados (RF-15).
- Acompanhamento técnico das integrações e administração de usuários e permissões (RF-16 e RF-17).
- Coleta automática de produções e atualização automática de oportunidades, com identificação de possíveis duplicidades (RF-18 e RF-19).
- Configuração independente da periodicidade dos dois processos pelo administrador (RF-20).

**Limite das colaborações:** Na versão inicial, colaborações científicas limitam-se às coautorias e afiliações institucionais identificáveis nos metadados das produções coletadas. Projetos conjuntos, grupos de pesquisa e outras parcerias sem produção registrada ficam fora do escopo inicial e poderão ser avaliados futuramente. A ausência de registros não implica inexistência de colaboração; a cobertura depende da disponibilidade, completude e qualidade dos metadados. Não haverá cadastro manual de colaborações.

### 6.2. Fora do escopo inicial

- Substituição da Plataforma Lattes ou de outras fontes oficiais.
- Alteração direta de dados em plataformas externas, salvo se houver integração autorizada e requisito específico aprovado.
- Gestão de contratação, avaliação funcional ou progressão na carreira docente.
- Gestão financeira de projetos, bolsas, viagens ou recursos de internacionalização.
- Gestão de processos acadêmicos de estudantes.
- Gestão completa de convênios e contratos internacionais.
- Garantia de integração com fontes externas antes da confirmação de autorização e viabilidade técnica.
- Gerenciamento de inscrições em programas de mobilidade estudantil.

### 6.3. Evoluções futuras ou funcionalidades a validar

- RF-05: consulta específica ao histórico da produção científica, prevista para evolução futura.
- RF-12 e RF-13: configuração e versionamento de indicadores, fora da versão inicial enquanto não houver governança metodológica definida.
- RF-14: funcionalidade independente de identificação e análise de inconsistências suspensa; identificação de possíveis duplicidades permanece nas coletas.
- RF-04 e RF-09: excluídos do escopo, sem reutilização dos identificadores.
- Registro, edição e exclusão de missões: fora da versão inicial; origem e responsável pelo registro pendentes.
- Manutenção manual de dados próprios pelo docente: definição funcional e permissões pendentes.
- Demais possibilidades já levantadas, sem compromisso de implementação: identificação de parceiros, análise avançada de redes, painéis avançados e notificações.

O SerCiente não é portal de periódicos, biblioteca digital ou plataforma de publicação científica.

### 6.4. Entregas do projeto acadêmico

As entregas da disciplina incluem a documentação de visão e requisitos, modelagem UML, especificação SRS, revisão de consistência, wireframes e protótipo navegável. A implementação de integrações reais com plataformas externas não deve ser presumida como parte do protótipo; sua demonstração poderá ocorrer por fluxo ilustrativo ou dados de exemplo, desde que isso seja explicitado.

## 7. Necessidades e funcionalidades preliminares

As necessidades abaixo derivam da proposta institucional e da análise inicial. Prioridades e funcionalidades dependem de validação.

| ID | Necessidade | Origem/situação |
|---|---|---|
| NEC-01 | Consultar informações curriculares e trajetória dos docentes. | Proposta institucional e detalhamento a validar. |
| NEC-02 | Consultar e acompanhar a produção científica nacional e internacional. | Proposta institucional; abrangência nacional e internacional alinhada na revisão. |
| NEC-03 | Identificar características de internacionalização das produções científicas. | Necessidade histórica; classificação RF-04 excluída do escopo inicial. |
| NEC-04 | Consultar colaborações identificáveis nas produções científicas coletadas. | Proposta institucional. |
| NEC-05 | Acompanhar missões e atividades internacionais dos docentes. | Proposta institucional; forma de registro a validar. |
| NEC-06 | Disponibilizar indicadores, consultas e relatórios. | Proposta institucional e aprofundamento analítico. |
| NEC-07 | Manter qualidade, origem, atualização e rastreabilidade das informações. | Necessidade transversal a detalhar. |
| NEC-08 | Controlar usuários e permissões de acesso. | Necessidade transversal a detalhar. |
| NEC-09 | Consultar oportunidades internacionais. | Escopo inicial, com alimentação automática. |

### 7.1. Catálogo e rastreabilidade preliminar

| Necessidade | RF | CDU | Atores | Situação |
|---|---|---|---|---|
| NEC-01 | RF-01, RF-02 | CDU-01 | AT-01, AT-02 | Inicial |
| NEC-02, NEC-04 | RF-03 | CDU-03 | AT-01, AT-02 | Inicial |
| NEC-03 | RF-04 | CDU-04 | — | Excluído |
| NEC-02 | RF-05 | CDU-05 | AT-01, AT-02 | Futuro |
| NEC-04 | RF-03 (RF-06 incorporado) | CDU-03 (CDU-06 incorporado) | AT-01, AT-02 | Inicial, abrangência reduzida |
| NEC-05 | RF-07 | CDU-07 | AT-01, AT-02 | Inicial: consulta |
| NEC-09 | RF-08 | CDU-08 | AT-01, AT-02 | Inicial |
| NEC-09 | RF-09 | CDU-09 | — | Excluído |
| NEC-06 | RF-10, RF-11 | CDU-10, CDU-11 | AT-02 | Inicial |
| NEC-06 | RF-12, RF-13 | CDU-12, CDU-13 | Pendente | Fora da versão inicial |
| NEC-07 | RF-14 | CDU-14 | — | Suspenso |
| NEC-07 | RF-15 | CDU-15 | AT-02, AT-05 | Inicial: consulta; registro automático |
| NEC-07 | RF-16 | CDU-16 | AT-05 | Inicial |
| NEC-08 | RF-17 | CDU-17 | AT-05 | Inicial |
| NEC-02, NEC-04, NEC-07 | RF-18 | CDU-18 | AT-07, AT-08 | Inicial proposto |
| NEC-09, NEC-07 | RF-19 | CDU-19 | AT-10 | Inicial proposto |
| NEC-07 | RF-20 | CDU-20 | AT-05 | Inicial proposto |

CDU-02 permanece incorporado ao CDU-01. AT-09 relaciona-se à alimentação cadastral (INT-03); sua associação a um CDU permanece a definir. A matriz expressa a proposta acadêmica refletida no SRS 0.6 e no UML 0.6; validação institucional pendente.

## 8. Visão geral da solução

O SerCiente é concebido como uma plataforma de consulta e acompanhamento, com informações provenientes de fontes externas e de registros mantidos no próprio sistema.

### 8.1. Alimentação das informações

A coleta de produções científicas (RF-18) utiliza AT-07 e AT-08 e identifica coautorias e afiliações quando disponíveis; a atualização de oportunidades internacionais (RF-19) utiliza AT-10 e contempla editais, chamadas, prazos e disponibilidade conforme a fonte. Os processos são independentes e têm periodicidades configuráveis separadamente pelo AT-05 (RF-20), sem frequência fixa. AT-09 fornece dados cadastrais e vínculos. A manutenção manual de dados próprios permanece a especificar.

### 8.2. Qualidade, origem e histórico de atualização

As coletas identificam possíveis duplicidades e registram origem, data e resultado. O RF-15 prevê registro automático e consulta de metadados pelo AT-02 e pelo AT-05, este último exclusivamente para acompanhamento técnico. A análise de inconsistências fica suspensa. O histórico de atualização não se confunde com o histórico da produção científica (RF-05), previsto para o futuro.

### 8.3. Consultas, indicadores e relatórios

O sistema deverá apoiar consultas à produção científica nacional e internacional e às atividades de internacionalização. Os indicadores deverão ter critérios explícitos, fontes identificadas e período de referência. A DRI deverá ter acesso a informações relevantes para o acompanhamento da internacionalização, mas a composição final de um painel específico, seus indicadores e filtros depende de validação institucional.

### 8.4. Fontes e integrações potenciais

| INT | Finalidade proposta |
|---|---|
| INT-01 | Integração institucional com Lattes/CNPq (AT-07). |
| INT-02 | Bases de publicações científicas (AT-08). |
| INT-03 | Sistemas acadêmicos institucionais (AT-09). |
| INT-04 | Fontes de oportunidades internacionais (AT-10). |
| INT-05 | Autenticação institucional. |
| INT-06 | Registro de resultados das integrações. |
| INT-07 | Identificação e registro de falhas. |
| INT-08 | Registro da última atualização. |

A infraestrutura institucional de integração com o Lattes é premissa acadêmica, não fato verificado. Interfaces, autorizações e disponibilidade permanecem sujeitas à avaliação técnica.

### 8.5. Organização lógica preliminar

| Área funcional | Responsabilidade |
|---|---|
| Docentes e currículos | Organizar e consultar informações curriculares e trajetória acadêmica. |
| Produção científica | Consultar e acompanhar publicações e demais produções nacionais e internacionais. |
| Internacionalização | Consultar missões e atividades internacionais; colaborações são consultadas em Produção científica. |
| Indicadores e relatórios | Apresentar informações consolidadas para acompanhamento e análise. |
| Oportunidades internacionais | Consultar oportunidades alimentadas automaticamente. |
| Qualidade e integrações | Registrar origem, atualização, possíveis duplicidades e acompanhar integrações. |
| Identidade e controle de acesso | Administrar autenticação, usuários e permissões. |

O módulo de oportunidades internacionais integra o escopo inicial exclusivamente para consulta e alimentação automática. Esta organização é lógica e não determina arquitetura técnica.

### 8.6. Controle de acesso

A proposta preserva o controle por perfis (RBAC), menor privilégio e rastreabilidade de concessões e revogações. AT-01 consulta dados próprios e oportunidades; AT-02 consulta institucionalmente e gera relatórios, sem cadastro, edição, exclusão, classificação, registro de missões ou configuração de indicadores; AT-05 administra usuários e permissões e configura tecnicamente as coletas, sem assumir governança de dados. A autoridade institucional para aprovar acessos, o compartilhamento de dados próprios e as permissões de escrita do docente permanecem pendentes. A autenticação institucional depende de avaliação técnica.

## 9. Condições, premissas e restrições

| Tipo | Condição | Situação |
|---|---|---|
| Premissa | O sistema deverá apoiar o acompanhamento da produção científica e da internacionalização docente. | Base da proposta. |
| Premissa | A produção científica considerada deverá abranger produções nacionais e internacionais. | Direção de escopo discutida; validar com os interessados. |
| Premissa | Os dados deverão possuir origem identificável e data de atualização. | Proposta a especificar. |
| Premissa | Dois processos automáticos independentes; manutenção manual própria a especificar. | Direção de solução discutida; detalhamento pendente. |
| Restrição | Acesso a fontes externas depende de autorização e disponibilidade técnica. | Aplicável. |
| Restrição | O sistema não substitui plataformas oficiais de currículos e publicações. | Diretriz proposta. |
| Restrição | O tratamento de dados pessoais deverá observar a legislação aplicável, incluindo a LGPD. | Aplicável. |
| Dependência | A integração com fontes curriculares e bibliográficas depende de avaliação técnica. | A investigar. |
| Dependência | Indicadores dependem de critérios e regras de cálculo validados. | A definir. |
| Dependência | Perfis e permissões dependem da definição das responsabilidades institucionais. | A definir. |
| Dependência | Aprovação formal depende da apreciação da Direção da DRI. | Pendente. |

## 10. Riscos e questões em aberto

| ID | Questão ou risco | Próxima ação |
|---|---|---|
| PQ-01 | Quem será o representante nominal da Direção da DRI responsável pela aprovação? | Confirmar com a DRI. |
| PQ-02 | Quais mecanismos autorizados existem para obter dados do Lattes? | Investigar com TI e responsáveis pelas fontes. |
| PQ-03 | Quais bases de publicações serão utilizadas? | Consultar responsáveis pela pesquisa científica. |
| PQ-04 | Quais valores de periodicidade serão adotados? | AT-05 configura separadamente; valores a validar. |
| PQ-05 | Como serão tratados dados incompletos, duplicados ou inconsistentes? | Definir regras de qualidade e deduplicação. |
| PQ-06 | Quais critérios sustentam os indicadores de internacionalização? | Validar metodologia, sem reintroduzir RF-04. |
| PQ-07 | Quais indicadores são relevantes para a DRI e para a pesquisa científica? | Levantar e validar com os gestores. |
| PQ-08 | Quais perfis poderão consultar, cadastrar, alterar e administrar informações? | Definir matriz de permissões. |
| PQ-09 | Qual será o limite entre dados importados e dados mantidos manualmente? | Definir fonte de verdade e regras de conciliação. |
| PQ-10 | Quais informações deverão ser registradas sobre missões internacionais e quem será responsável pelo registro? | Investigar o processo atual com a DRI. |
| PQ-11 | Quais fontes de oportunidades internacionais serão integradas? | Consulta inicial aprovada pelo grupo; validar fontes e viabilidade. |
| PQ-12 | O painel da DRI será específico ou uma visão configurada dos indicadores gerais? | Validar necessidades e permissões. |
| PQ-13 | Como serão considerados docentes inativos e produções anteriores ao vínculo com a Unifor? | Definir critérios temporais e institucionais. |
| PQ-14 | Quais representantes das áreas de pesquisa e internacionalização participarão da validação? | Identificar junto à DRI. |

## 11. Documentos relacionados e referências

| Documento | Responsabilidade | Situação |
|---|---|---|
| Propostas de Projetos — Internacionalização e ENADE | Contexto e descrição inicial da oportunidade de projeto. | Referência institucional disponível. |
| Visão da Demanda (VD) — SerCiente | Contexto, objetivos, escopo, partes interessadas e necessidades. | Versão 1.7 — proposta de revisão. |
| SRS — SerCiente | Especificação dos requisitos funcionais, não funcionais, interfaces e restrições. | Versão 0.6 — revisão acadêmica. |
| Regras de negócio | Critérios de classificação, acompanhamento e gestão das informações. | A elaborar/consolidar. |
| Casos de uso | Fluxos, atores, precondições, exceções e critérios de aceitação. | A revisar após consolidação dos requisitos. |
| Catálogo de indicadores | Definições, medidas, fontes, regras de cálculo e periodicidade. | A validar. |
| Arquitetura e integrações | Definições técnicas e contratos de comunicação com fontes externas. | Dependente de análise de viabilidade. |
| Glossário | Definições dos termos acadêmicos, científicos e de internacionalização. | A elaborar. |

### 11.1. Referenciais metodológicos

- **IEEE 830-1998:** referência histórica para estruturação de especificações de requisitos de software.
- **ISO/IEC/IEEE 29148:2011:** referência para processos e documentação de requisitos de sistemas e software.
- **ISO/IEC 12207:** referência para processos de ciclo de vida de sistemas e software.

A aplicação desses referenciais deverá ser compatibilizada com o processo LAPIS e com as orientações acadêmicas da disciplina.

## 12. Validação da Visão

### 12.1. Situação da validação

Esta versão organiza a proposta de solução e incorpora decisões de direcionamento discutidas durante a revisão, mas **não representa aprovação institucional**. As prioridades, integrações, indicadores, regras de negócio e responsabilidades ainda dependem de validação com os representantes da Unifor.

### 12.2. Pendências para validação

- Confirmar o representante da Direção da DRI responsável pela aprovação formal.
- Validar o problema, o objetivo e o escopo com a DRI.
- Consultar representantes das áreas de pesquisa científica e internacionalização.
- Investigar os processos atualmente utilizados pela Universidade.
- Confirmar fontes de dados, autorização de acesso e viabilidade das integrações.
- Validar valores de periodicidade e fontes; configuração independente atribuída ao AT-05.
- Validar critérios metodológicos dos indicadores, sem reintroduzir RF-04.
- Definir os indicadores, regras de cálculo e responsável pela governança; reavaliar IND-08 sem tratá-lo como homologado.
- Definir perfis, permissões e responsabilidades de cadastro e manutenção.
- Esclarecer a necessidade e o processo de registro das missões internacionais.
- Compatibilizar a consulta inicial de oportunidades e as automações com o SRS.
- Revisar a rastreabilidade entre necessidades, requisitos, casos de uso e diagramas.

### 12.3. Registro da aprovação

| Versão | Responsável | Data | Situação | Observação |
|---|---|---|---|---|
| 1.0 | Equipe do projeto | 01/11/2026 | Rascunho | Elaboração inicial. |
| 1.1 | Equipe do projeto | 08/11/2026 | Rascunho consolidado | Ampliação do escopo conceitual. |
| 1.2 | Grupo 3 | 09/11/2026 | Rascunho para revisão | Atualização institucional. |
| 1.3 | Grupo 3 | 25/11/2026 | Proposta de revisão | Ajuste de foco e explicitação de pontos pendentes. |
| 1.6 | Grupo 3 | 28/11/2026 | Proposta de revisão | Consolidação acadêmica; validação institucional pendente. |
| 1.7 | Grupo 3 | 28/11/2026 | Proposta de revisão | Redução de colaborações; validação institucional pendente. |
| A aprovar | Direção da DRI | A preencher | Pendente | Registrar decisão formal, responsável, data e ressalvas. |

**Nota:** a elaboração desta versão não representa aprovação institucional da demanda, nem confirmação de que todas as funcionalidades, regras ou integrações serão implementadas.
