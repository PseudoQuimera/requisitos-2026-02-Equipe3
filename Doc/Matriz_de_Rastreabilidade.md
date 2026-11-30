# SerCiente — Matriz de Rastreabilidade v0.8

**Data:** 30/11/2026  
**Situação:** revisão acadêmica; validação institucional pendente.  
**Base:** [Visão da Demanda v1.9](Vis%C3%A3o%20de%20Demanda.md), [SRS v0.8](Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), [CDUs v0.1/0.2](CDUs/README.md) e protótipo v1.6.

## Histórico de versões

| Versão | Registro |
| --- | --- |
| 0.6 | Consolidação das relações NEC, F, RF, CDU, AT e INT com o SRS v0.6. |
| 0.7 | Preservação das relações da v0.6; inclusão de implementação, evidências, integração parcial e relações transversais conforme SRS v0.7 e CDUs v0.1. |
| 0.8 | Atualização de realização, evidências e fontes da integração OpenAlex; relações históricas preservadas. |

## 1. Matriz consolidada

| NEC | F histórico | RF | CDU | Atores | INT direto ou indireto | Situação |
|---|---|---|---|---|---|---|
| NEC-01 | F-01 | RF-01 | CDU-01 | AT-01, AT-02 | INT-01, INT-03 (indireto) | Inicial |
| NEC-01 | F-02 | RF-02 | CDU-01 | AT-01, AT-02 | INT-01 | Inicial |
| NEC-02, NEC-04 | F-03 | RF-03 | CDU-03 | AT-01, AT-02 | — | Inicial |
| NEC-03 | F-04 | RF-04 | CDU-04 | — | — | Excluído |
| NEC-02 | F-05 | RF-05 | CDU-05 | AT-01, AT-02 | — | Evolução futura |
| NEC-04 | F-06 → F-03 | RF-06 → RF-03 | CDU-06 → CDU-03 | — | — | Incorporado |
| NEC-05 | F-07 | RF-07 | CDU-07 | AT-01, AT-02 | — | Inicial |
| NEC-09 | F-08 | RF-08 | CDU-08 | AT-01, AT-02 | — | Inicial |
| NEC-09 | F-09 | RF-09 | CDU-09 | — | — | Excluído |
| NEC-06 | F-10 | RF-10 | CDU-10 | AT-02 | — | Inicial |
| NEC-06 | F-11 | RF-11 | CDU-11 | AT-02 | — | Inicial |
| NEC-06 | F-12 | RF-12 | CDU-12 | — | — | Governança pendente |
| NEC-06 | F-13 | RF-13 | CDU-13 | — | — | Governança pendente |
| NEC-07 | F-14 | RF-14 | CDU-14 | — | — | Suspenso |
| NEC-07 | F-15 | RF-15 | CDU-15 | AT-02, AT-05 (consulta) | INT-06, INT-08 | Inicial |
| NEC-07 | F-17 | RF-16 | CDU-16 | AT-05 | INT-06, INT-07, INT-08 | Inicial |
| NEC-08 | F-16 | RF-17 | CDU-17 | AT-05 | — | Inicial |
| NEC-02, NEC-04, NEC-07 | — | RF-18 | CDU-18 | AT-07, AT-08 | INT-01, INT-02, INT-06, INT-07, INT-08 | Inicial |
| NEC-09, NEC-07 | — | RF-19 | CDU-19 | AT-10 | INT-04, INT-06, INT-07, INT-08 | Inicial |
| NEC-07 | — | RF-20 | CDU-20 | AT-05 | — | Inicial |

A coluna Situação refere-se exclusivamente ao escopo pretendido. INT-05 é transversal, condicionado à disponibilidade da autenticação institucional. Ausência de INT específico não exclui dependências indiretas (RF-08 depende de RF-19; RF-03 depende da alimentação de RF-18). Não foram criados identificadores F para RF-18 a RF-20.

CDU-02 incorporado ao CDU-01; CDU-06 e RF-06 incorporados ao CDU-03 e RF-03, respectivamente. F-16 → RF-17 e F-17 → RF-16 preservados. AT-09 vinculado a INT-03, sem CDU direto. O diagrama de casos de uso mantém 18 associações AT × CDU; dez CDUs possuem interface (nove entradas de navegação), e CDU-18 e CDU-19 são processos.

## 2. Integrações — rastreabilidade reversa

| INT | Finalidade | Referências do SRS | Realização e lacunas |
| --- | --- | --- | --- |
| INT-01 | Obter dados curriculares e científicos via integração institucional com Lattes/CNPq. | AT-07; RF-01, RF-02, RF-18 | Parcial: XML processado; acesso institucional pendente. |
| INT-02 | Obter publicações nacionais e internacionais de bases autorizadas. | AT-08; RF-18 | OpenAlex real: identificação inconclusiva evidenciada; recuperação real de obras pendente. |
| INT-03 | Obter dados cadastrais e vínculos docentes dos sistemas acadêmicos. | AT-09; RF-01 (indireta) | Não implementada; vínculo indireto com RF-01 preservado, sem CDU direto. |
| INT-04 | Obter e atualizar oportunidades internacionais de fontes autorizadas. | AT-10; RF-19 | Parcial: coletor EURAXESS sob demanda e catálogo estático; fontes adicionais, agendamento e autorização de reutilização pendentes. |
| INT-05 | Possibilitar autenticação institucional, caso disponibilizada. | Transversal | Não implementada; login AVA é fictício. |
| INT-06 | Registrar resultados das integrações. | RF-15, RF-16, RF-18, RF-19 | Artefato de revisão OpenAlex e resultados técnicos EURAXESS; interface demonstrativa. |
| INT-07 | Identificar e registrar falhas para consulta administrativa. | RF-16, RF-18, RF-19 | Tratamento nos coletores; sem monitoramento persistente. |
| INT-08 | Registrar a data da última atualização dos dados externos. | RF-15, RF-16, RF-18, RF-19 | Fonte/data nos JSONs; histórico central pendente. |

INT-04 é parcial: o coletor acessa EURAXESS `/jobs` sob demanda via Actions, não o navegador; o CDU-08 lê o JSON publicado. A autorização de reutilização não está formalmente confirmada. A decisão de não solicitar autorização nesta etapa não equivale a licença; as diretivas de rastreamento analisadas durante o desenvolvimento permitiam `/jobs`, não `/jobs/search`. Não há contorno de restrições nem navegação recursiva. O caminho de publicação condicional após coleta permanece sem validação completa; Erasmus+ e DAAD são exemplos de interface. Ver SRS 3.8.2–3.8.3.

## 3. Realização e verificação dos requisitos funcionais

A tabela complementa a seção 1, sem redefinir escopo ou critérios de aceitação. A realização decorre de inspeção do código e SRS 3.2.9; a verificação deriva da [suíte offline e registro de execução](../Prot%C3%B3tipo/tests/README.md). O teste aprovado não significa RF integralmente atendido. Todos os requisitos pretendidos permanecem sem validação institucional comprovada.

| RF | Especificação | Artefato de implementação | Realização v1.6 | Verificação disponível |
| --- | --- | --- | --- | --- |
| RF-01 | [CDU-01](CDUs/CDU-01.md) | [script CDU-01](../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-01-curriculo/script.js); [processador curricular](../Prot%C3%B3tipo/scripts/processar-curriculos.mjs) | Parcial — Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. Consulta própria ou seleção pelo gestor; fallback demonstrativo. | Regressão frontend com mocks; identidade/recuperação real pendentes. |
| RF-02 | [CDU-01](CDUs/CDU-01.md) | [script CDU-01](../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-01-curriculo/script.js); [processador curricular](../Prot%C3%B3tipo/scripts/processar-curriculos.mjs) | Parcial — Formação e titulação normalizadas, com origem da titulação e instituições/países conforme disponibilidade; CDU-02 incorporado. | Regressão frontend com mocks; identidade/recuperação real pendentes. |
| RF-03 | [CDU-03](CDUs/CDU-03.md) | [script CDU-03](../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-03-publicacoes/script.js); [coletor OpenAlex](../Prot%C3%B3tipo/scripts/coletar-openalex.mjs); [cards OpenAlex](../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-03-publicacoes/openalex.js) | Parcial — Fontes Lattes e OpenAlex apresentadas separadamente; sem deduplicação consolidada. Links externos para publicação original, versão aberta e registro OpenAlex quando disponíveis; sem hospedagem de textos integrais. Afiliação não equivale a nacionalidade ou parceria institucional. Busca textual título/autor/veículo, tipo/ano, paginação de 12 no catálogo externo; OpenAlex: integração real pela API oficial, pesquisa de autores evidenciada; identidade inconclusiva para o docente real, três candidatos não vinculados. Recuperação paginada de produções implementada e testada com respostas simuladas, ainda sem validação real. | Regressão frontend com mocks; identidade/recuperação real pendentes. |
| RF-07 | [CDU-07](CDUs/CDU-07.md) | [script CDU-07](../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-07-missoes/script.js) | Demonstrativa — Missões fictícias, consulta própria ou institucional; sem registro/manutenção. Origem e responsável institucional pendentes. | Menu por perfil e cabeçalho. |
| RF-08 | [CDU-08](CDUs/CDU-08.md) | [script CDU-08](../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-08-oportunidades/script.js); [JSON real](../Prot%C3%B3tipo/Frontend/src/serciente/data/oportunidades.json) | Parcial, dados reais — Catálogo EURAXESS em JSON; busca por título, descrição e país, filtros por país/região e grupo, paginação de 12 registros, links de origem e estados de carregamento/erro. Não há filtros estruturados de área, modalidade ou prazo, nem garantia de inscrições abertas. | Fetch simulado do JSON local, cards, busca vazia e limpeza. |
| RF-10 | [CDU-10](CDUs/CDU-10.md) | [script CDU-10](../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-10-indicadores/script.js) | Demonstrativa — Indicadores IND-01, IND-02, IND-05, IND-06, IND-07 e IND-09 calculados sobre dados fictícios; limitações no Apêndice A. | Menu e cabeçalho; fórmulas apenas inspecionadas. |
| RF-11 | [CDU-11](CDUs/CDU-11.md) | [script CDU-11](../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-11-relatorios/script.js) | Demonstrativa — Relatório de produções de exemplo com filtro por tipo; botão CSV apenas exibe mensagem. O cabeçalho possui seis colunas e as linhas cinco valores, omitindo instituições/países; correção de código não realizada. | Menu e cabeçalho; exportação apenas simulada. |
| RF-15 | [CDU-15](CDUs/CDU-15.md) | [script CDU-15](../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-15-historico/script.js); [simulação compartilhada](../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/coletas-simuladas.js); [JSON real](../Prot%C3%B3tipo/Frontend/src/serciente/data/oportunidades.json); [coletor OpenAlex](../Prot%C3%B3tipo/scripts/coletar-openalex.mjs) | Parcial técnica; interface demonstrativa — Fonte, data e estado nos JSONs e artefato OpenAlex; histórico administrativo volátil não integrado. | Artefato de revisão; testes simulados; histórico institucional pendente. |
| RF-16 | [CDU-16](CDUs/CDU-16.md) | [script CDU-16](../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-16-integracoes/script.js); [simulação compartilhada](../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/coletas-simuladas.js); [coletor OpenAlex](../Prot%C3%B3tipo/scripts/coletar-openalex.mjs) | Demonstrativa — Artefato de revisão e estados técnicos externos à interface; sem monitoramento persistente. | Artefato de revisão; testes simulados; histórico institucional pendente. |
| RF-17 | [CDU-17](CDUs/CDU-17.md) | [script CDU-17](../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-17-usuarios/script.js) | Demonstrativa — Habilitação, perfil e ativação/desativação de usuários fictícios, com registro em memória; não modifica autenticação ou permissões reais. | Menu e cabeçalho; operações de usuários apenas inspecionadas. |
| RF-18 | [CDU-18](CDUs/CDU-18.md) | [simulação compartilhada](../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/coletas-simuladas.js); [processador curricular](../Prot%C3%B3tipo/scripts/processar-curriculos.mjs); [coletor OpenAlex](../Prot%C3%B3tipo/scripts/coletar-openalex.mjs) | Parcial — Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. OpenAlex: integração real pela API oficial, pesquisa de autores evidenciada; identidade inconclusiva para o docente real, três candidatos não vinculados. Recuperação paginada de produções implementada e testada com respostas simuladas, ainda sem validação real. Os workflows são independentes quanto às coletas; deploy.yml executa processamento curricular e coleta OpenAlex a cada push na main ou disparo manual, sem agendamento. Os controles administrativos continuam simulados e não acionam workflows. | 9 testes OpenAlex com mocks; artefato real inconclusivo; suíte curricular local bloqueada por SAXES. |
| RF-19 | [CDU-19](CDUs/CDU-19.md) | [simulação compartilhada](../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/coletas-simuladas.js); [JSON real](../Prot%C3%B3tipo/Frontend/src/serciente/data/oportunidades.json); [coletor real](../Prot%C3%B3tipo/scripts/coletor.mjs); [workflow de coleta](../.github/workflows/coletor.yml); [workflow de deploy](../.github/workflows/deploy.yml) | Parcial, coleta real sob demanda — Coletor EURAXESS independente, disparado manualmente via GitHub Actions; publicação condicional implementada, ainda não validada de ponta a ponta. Sem agendamento. A execução na interface é exclusivamente simulada. | Execução simulada testada; coletor real inspecionado, sucesso anterior relatado; publicação não validada. |
| RF-20 | [CDU-20](CDUs/CDU-20.md) | [script CDU-20](../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-20-configuracao-coleta/script.js); [simulação compartilhada](../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/coletas-simuladas.js) | Demonstrativa — Preferências independentes em horas/dias, salvas no LocalStorage; escolha de fontes de oportunidades e coleta manual simulada. Não altera a execução real nem o cron (inexistente). | Validação, seleção de fontes, independência, persistência mockada, JSON corrompido, coleta manual e bloqueios. |

### 3.1 Itens fora do escopo inicial

| RF | Situação de realização | Verificação |
| --- | --- | --- |
| RF-04 | Não aplicável — Excluído; identificação histórica preservada. | Sem teste de aceitação independente no escopo inicial. |
| RF-05 | Não implementado como CDU próprio — Evolução futura; filtros temporais de outros CDUs não reativam o requisito. | Sem teste de aceitação independente no escopo inicial. |
| RF-06 | Incorporado — Cobertura registrada em RF-03, sem implementação independente. | Sem teste de aceitação independente no escopo inicial. |
| RF-09 | Não aplicável — Excluído; não há manutenção de oportunidades pela interface. | Sem teste de aceitação independente no escopo inicial. |
| RF-12 | Não implementado — Governança pendente. | Sem teste de aceitação independente no escopo inicial. |
| RF-13 | Não implementado — Governança pendente. | Sem teste de aceitação independente no escopo inicial. |
| RF-14 | Não aplicável — Suspenso; verificações de duplicidade das coletas não o reativam. | Sem teste de aceitação independente no escopo inicial. |

## 4. Rastreabilidade dos requisitos não funcionais

### 4.1 Necessidades e categorias (SRS 5.2)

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

### 4.2 Aplicabilidade aos casos de uso e evidências

Relações extraídas das seções 7 e 7.1 das especificações dos CDUs. São aplicabilidades propostas, não novas obrigações homologadas nem prova de cobertura exaustiva. Um CDU não listado pode ser afetado por requisitos transversais.

| RNF | CDUs que referenciam o requisito | Evidência ou lacuna (SRS 3.6.9) |
| --- | --- | --- |
| RNF-01 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-20](CDUs/CDU-20.md) | Telas, filtros, mensagens e feedback de carregamento; avaliação de usabilidade com usuários reais pendente. |
| RNF-02 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md) | Telas, filtros, mensagens e feedback de carregamento; avaliação de usabilidade com usuários reais pendente. |
| RNF-03 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-20](CDUs/CDU-20.md) | Telas, filtros, mensagens e feedback de carregamento; avaliação de usabilidade com usuários reais pendente. |
| RNF-04 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-20](CDUs/CDU-20.md) | Menu e validação lógica por perfil, HTTPS do fluxo externo, token restrito ao runner; não há autorização no servidor, identidade real, auditoria durável nem teste de segurança abrangente. |
| RNF-05 | [CDU-01](CDUs/CDU-01.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-18](CDUs/CDU-18.md), [CDU-19](CDUs/CDU-19.md), [CDU-20](CDUs/CDU-20.md) | Menu e validação lógica por perfil, HTTPS do fluxo externo, token restrito ao runner; não há autorização no servidor, identidade real, auditoria durável nem teste de segurança abrangente. |
| RNF-06 | [CDU-01](CDUs/CDU-01.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-20](CDUs/CDU-20.md) | Menu e validação lógica por perfil, HTTPS do fluxo externo, token restrito ao runner; não há autorização no servidor, identidade real, auditoria durável nem teste de segurança abrangente. |
| RNF-07 | [CDU-01](CDUs/CDU-01.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-20](CDUs/CDU-20.md) | Menu e validação lógica por perfil, HTTPS do fluxo externo, token restrito ao runner; não há autorização no servidor, identidade real, auditoria durável nem teste de segurança abrangente. |
| RNF-08 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-17](CDUs/CDU-17.md), [CDU-18](CDUs/CDU-18.md) | Dados acadêmicos de exemplo; política de tratamento de dados pessoais reais e conformidade institucional não validadas. |
| RNF-09 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-17](CDUs/CDU-17.md), [CDU-18](CDUs/CDU-18.md) | Dados acadêmicos de exemplo; política de tratamento de dados pessoais reais e conformidade institucional não validadas. |
| RNF-10 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-17](CDUs/CDU-17.md), [CDU-18](CDUs/CDU-18.md) | Dados acadêmicos de exemplo; política de tratamento de dados pessoais reais e conformidade institucional não validadas. |
| RNF-11 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-18](CDUs/CDU-18.md), [CDU-19](CDUs/CDU-19.md), [CDU-20](CDUs/CDU-20.md) | Validações de extração, escrita temporária seguida de renomeação do JSON, validação de preferências locais; não comprova integridade transacional central, backup ou recuperação. |
| RNF-12 | [CDU-03](CDUs/CDU-03.md), [CDU-18](CDUs/CDU-18.md), [CDU-19](CDUs/CDU-19.md) | Rejeição de duplicatas pela chave `grupo/pais/titulo` no coletor e contagem simulada por título; critérios institucionais de deduplicação pendentes. |
| RNF-13 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-18](CDUs/CDU-18.md), [CDU-19](CDUs/CDU-19.md), [CDU-20](CDUs/CDU-20.md) | Metadados reais do JSON e histórico demonstrativo em memória; rastreabilidade de produção incompleta. |
| RNF-14 | [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md) | Fórmulas demonstrativas, sem homologação; divergências detalhadas no Apêndice A. |
| RNF-15 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-18](CDUs/CDU-18.md), [CDU-19](CDUs/CDU-19.md), [CDU-20](CDUs/CDU-20.md) | Dependência do GitHub e fontes externas; SLA e monitoramento de disponibilidade não definidos. |
| RNF-16 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-18](CDUs/CDU-18.md), [CDU-19](CDUs/CDU-19.md), [CDU-20](CDUs/CDU-20.md) | Modularização por CDU e recursos compartilhados, suíte offline de regressão; não comprova ausência de defeitos ou manutenção de dados de produção. |
| RNF-17 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-08](CDUs/CDU-08.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-18](CDUs/CDU-18.md), [CDU-19](CDUs/CDU-19.md), [CDU-20](CDUs/CDU-20.md) | Relatórios, código e documentação técnica existentes, em atualização. |
| RNF-18 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-20](CDUs/CDU-20.md) | Compatibilidade e regressão visual em navegador real pendentes. |
| RNF-19 | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-20](CDUs/CDU-20.md) | Campos com rótulos, status/progresso e preferência por movimento reduzido; avaliação de acessibilidade completa pendente. |

## 5. Regras de negócio — rastreabilidade reversa

Situação normativa preservada do SRS 3.9. Relações aos CDUs obtidas das respectivas seções 7. As regras históricas não são reativadas pela presença de indicadores ou filtros.

| RN | Regra de negócio | Situação | CDUs relacionados |
| --- | --- | --- | --- |
| RN-01 | A classificação de uma publicação como internacional deverá obedecer a critérios institucionais definidos. | Fora do escopo inicial | — |
| RN-02 | O idioma da publicação, isoladamente, não deverá determinar sua classificação como internacional. | Histórica; fora do escopo inicial | — |
| RN-03 | Publicações compartilhadas por vários docentes deverão possuir critérios de identificação e deduplicação. | A definir | [CDU-03](CDUs/CDU-03.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-18](CDUs/CDU-18.md) |
| RN-04 | Os indicadores deverão possuir definição metodológica identificável. | Proposta | [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md) |
| RN-05 | Os indicadores deverão identificar o período de referência utilizado. | Proposta | [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md) |
| RN-06 | Os dados utilizados nos indicadores deverão possuir origem identificável. | Proposta | [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md) |
| RN-07 | A inclusão de produções anteriores ao vínculo institucional deverá seguir critérios temporais aprovados. | A definir | [CDU-03](CDUs/CDU-03.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-18](CDUs/CDU-18.md) |
| RN-08 | A consulta de dados deverá respeitar as permissões atribuídas aos usuários. | Proposta | [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-20](CDUs/CDU-20.md) |
| RN-09 | A atualização de dados curriculares deverá respeitar a responsabilidade da fonte oficial. | A definir | [CDU-01](CDUs/CDU-01.md), [CDU-15](CDUs/CDU-15.md), [CDU-18](CDUs/CDU-18.md) |
| RN-10 | As missões internacionais deverão possuir campos e critérios de registro definidos pelas áreas responsáveis. | A definir | [CDU-07](CDUs/CDU-07.md) |

A comparação de títulos na simulação e a validação de chaves do coletor não homologam RN-03. RN-04 a RN-06 têm representação provisória; RN-07, RN-09 e RN-10 dependem de critérios institucionais. RN-08 possui apenas controle demonstrativo no frontend.

## 6. Interfaces, dados, segurança e restrições

Índice de referências explícitas dos CDUs, agrupado por categoria do SRS. Intervalos foram expandidos somente para identificar relações; não se atribuem novos requisitos. IDs sem referência explícita em CDU permanecem no SRS e podem ser transversais, futuros ou depender de análise adicional.

| Categoria | Identificadores e CDUs associados |
| --- | --- |
| RI | RI-01: [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-20](CDUs/CDU-20.md); RI-02: [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md); RI-03: [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md); RI-04: [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-07](CDUs/CDU-07.md), [CDU-08](CDUs/CDU-08.md), [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-20](CDUs/CDU-20.md); RI-05: [CDU-10](CDUs/CDU-10.md); RI-06: [CDU-01](CDUs/CDU-01.md), [CDU-18](CDUs/CDU-18.md); RI-07: [CDU-03](CDUs/CDU-03.md), [CDU-18](CDUs/CDU-18.md); RI-09: [CDU-08](CDUs/CDU-08.md), [CDU-19](CDUs/CDU-19.md); RI-11: [CDU-19](CDUs/CDU-19.md) |
| RD | RD-01: [CDU-01](CDUs/CDU-01.md); RD-02: [CDU-01](CDUs/CDU-01.md); RD-03: [CDU-01](CDUs/CDU-01.md), [CDU-15](CDUs/CDU-15.md); RD-04: [CDU-03](CDUs/CDU-03.md), [CDU-11](CDUs/CDU-11.md), [CDU-18](CDUs/CDU-18.md); RD-05: [CDU-03](CDUs/CDU-03.md), [CDU-11](CDUs/CDU-11.md), [CDU-18](CDUs/CDU-18.md); RD-06: [CDU-03](CDUs/CDU-03.md), [CDU-18](CDUs/CDU-18.md); RD-08: [CDU-07](CDUs/CDU-07.md), [CDU-11](CDUs/CDU-11.md); RD-09: [CDU-03](CDUs/CDU-03.md), [CDU-11](CDUs/CDU-11.md), [CDU-18](CDUs/CDU-18.md); RD-10: [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md); RD-11: [CDU-10](CDUs/CDU-10.md); RD-12: [CDU-10](CDUs/CDU-10.md), [CDU-11](CDUs/CDU-11.md); RD-13: [CDU-08](CDUs/CDU-08.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-18](CDUs/CDU-18.md), [CDU-19](CDUs/CDU-19.md); RD-14: [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-19](CDUs/CDU-19.md), [CDU-20](CDUs/CDU-20.md); RD-15: [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-19](CDUs/CDU-19.md), [CDU-20](CDUs/CDU-20.md) |
| RNP | RNP-03: [CDU-18](CDUs/CDU-18.md), [CDU-19](CDUs/CDU-19.md); RNP-04: [CDU-18](CDUs/CDU-18.md), [CDU-19](CDUs/CDU-19.md), [CDU-20](CDUs/CDU-20.md) |
| RPD | RPD-01: [CDU-01](CDUs/CDU-01.md), [CDU-08](CDUs/CDU-08.md), [CDU-18](CDUs/CDU-18.md), [CDU-19](CDUs/CDU-19.md); RPD-02: [CDU-01](CDUs/CDU-01.md), [CDU-08](CDUs/CDU-08.md), [CDU-18](CDUs/CDU-18.md), [CDU-19](CDUs/CDU-19.md), [CDU-20](CDUs/CDU-20.md); RPD-03: [CDU-01](CDUs/CDU-01.md), [CDU-08](CDUs/CDU-08.md), [CDU-18](CDUs/CDU-18.md), [CDU-19](CDUs/CDU-19.md), [CDU-20](CDUs/CDU-20.md); RPD-06: [CDU-01](CDUs/CDU-01.md), [CDU-18](CDUs/CDU-18.md); RPD-07: [CDU-01](CDUs/CDU-01.md) |
| RSP | RSP-01: [CDU-01](CDUs/CDU-01.md), [CDU-17](CDUs/CDU-17.md), [CDU-20](CDUs/CDU-20.md); RSP-02: [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-20](CDUs/CDU-20.md); RSP-03: [CDU-17](CDUs/CDU-17.md); RSP-04: [CDU-01](CDUs/CDU-01.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md), [CDU-20](CDUs/CDU-20.md); RSP-05: [CDU-01](CDUs/CDU-01.md), [CDU-03](CDUs/CDU-03.md), [CDU-17](CDUs/CDU-17.md); RSP-06: [CDU-01](CDUs/CDU-01.md), [CDU-15](CDUs/CDU-15.md), [CDU-17](CDUs/CDU-17.md); RSP-07: [CDU-01](CDUs/CDU-01.md), [CDU-15](CDUs/CDU-15.md), [CDU-16](CDUs/CDU-16.md), [CDU-17](CDUs/CDU-17.md); RSP-08: [CDU-11](CDUs/CDU-11.md) |
| IND | IND-01: [CDU-10](CDUs/CDU-10.md); IND-02: [CDU-10](CDUs/CDU-10.md); IND-03: [CDU-10](CDUs/CDU-10.md); IND-04: [CDU-10](CDUs/CDU-10.md); IND-05: [CDU-10](CDUs/CDU-10.md); IND-06: [CDU-10](CDUs/CDU-10.md); IND-07: [CDU-10](CDUs/CDU-10.md); IND-08: [CDU-10](CDUs/CDU-10.md); IND-09: [CDU-10](CDUs/CDU-10.md) |

## 7. Evidências e pendências

| Evidência | Situação |
| --- | --- |
| [Diagrama de casos de uso](UML/Diagrama%20de%20Casos%20de%20Uso.puml) | 12 CDUs ativos e 18 associações conferidos estaticamente; renderização não comprovada nesta revisão. |
| [Diagrama de componentes](UML/Diagrama%20de%20Componentes.puml) e [Diagrama de implantação](UML/Diagrama%20de%20Implanta%C3%A7%C3%A3o.puml) | Modelagem da arquitetura do protótipo; não comprovam implantação remota. |
| [Documentação do protótipo](../Prot%C3%B3tipo/SerCiente%20-%20Prot%C3%B3tipo%20naveg%C3%A1vel.md) e [wireframes](../Prot%C3%B3tipo/Wireframes%20-%20SerCiente%20v1.5.svg) | Wireframes históricos v1.5 reconstruídos a partir do código, não capturas reais nem evidência histórica original. |
| [Relatórios técnicos](Relatorios/README.md) | Histórico e decisões técnicas; não representam aprovação institucional. |
| [serciente.test.cjs](../Prot%C3%B3tipo/tests/serciente.test.cjs) e [README dos testes](../Prot%C3%B3tipo/tests/README.md) | Registro de 30/11/2026: Node.js v22.16.0, saída 0; 16 arquivos verificados sintaticamente. Hash do teste conferido com o ZIP de referência. Nenhum novo teste executado nesta atualização. |

Pendentes: testes em navegador real (login, filtros, relatórios, formulários, acessibilidade, compatibilidade e desempenho); armazenamento real; segurança de produção; confirmação da publicação v1.6 e do fluxo condicional de publicação; avaliação de autorização de reutilização; integração institucional e metodologia de indicadores; evidências de elicitação e validação com interessados. A ausência de backlog separado decorre da decisão de não incorporá-lo, embora seja exigido na M1; esta matriz não o substitui.

Na versão inicial, colaborações científicas limitam-se às coautorias e afiliações institucionais identificáveis nos metadados das produções coletadas. Projetos conjuntos, grupos de pesquisa e outras parcerias sem produção registrada ficam fora do escopo inicial e poderão ser avaliados futuramente. A ausência de registros não implica inexistência de colaboração; a cobertura depende da disponibilidade, completude e qualidade dos metadados. Não haverá cadastro manual de colaborações.

## 8. Manutenção

Atualizar esta matriz quando houver mudança autorizada de necessidade, RF, CDU, ator, integração, regra, artefato ou evidência. Manter escopo, realização, verificação e validação separados. O SRS é a referência normativa; os CDUs detalham os fluxos. A aprovação institucional e a aceitação integral dos requisitos permanecem pendentes.

### Evidência complementar da v0.8

Evidência fornecida: revisao-openalex(2).json, 30/11/2026 09:03:28.070 UTC; IDs 1–4 nao_habilitado, ID 6 inconclusivo, três candidatos, buscaLimitada=false. Não comprova inexistência do autor, recuperação real de obras ou conclusão do deploy. Testes locais nesta revisão (Node.js v22.16.0): 9/9 testes OpenAlex com mocks e regressão frontend (7 mensagens OK) aprovados; suíte curricular bloqueada por ausência de SAXES (ERR_MODULE_NOT_FOUND). Logs completos do Actions e teste visual não disponíveis. Veja [relatório de identificação](Relatorios/2026-11-30/03-identificacao-pesquisadores.md). RF-03 depende indiretamente de INT-02 via RF-18; a tabela histórica da seção 1 mantém o vínculo direto original. RD-07 e RF-04 permanecem fora do escopo.
