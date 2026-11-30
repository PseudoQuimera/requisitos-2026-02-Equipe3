# CDU-10 — Consultar indicadores

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Versão:** 0.2  
**Módulo:** M05 — Indicadores e Relatórios  
**Prioridade:** Essencial (RF-10)  
**Escopo:** Inicial  
**Situação:** Especificação preliminar; validação institucional pendente.  
**Referências de versão:** Visão da Demanda v1.9, SRS v0.8 e protótipo v1.6.

## Histórico de versões

| Data | Versão | Descrição | Responsável |
| --- | --- | --- | --- |
| 30/11/2026 | 0.1 | Elaboração da especificação detalhada com base nos requisitos existentes e na inspeção do protótipo v1.5. | Equipe 3 (minuta para revisão) |
| 30/11/2026 | 0.2 | Atualização de realização e verificação na evolução curricular/OpenAlex. | Minuta para revisão da Equipe 3 |

## 1. Objetivo

Consultar indicadores de produção científica e internacionalização calculados conforme critérios institucionalmente aprovados. RF-12 e RF-13 permanecem com governança pendente; AT-02 não exerce essa governança.

## 2. Atores e abrangência

| Ator / participante | Participação |
| --- | --- |
| AT-02 — Gestor de Internacionalização | consulta resultados e critérios disponíveis; não configura ou versiona indicadores. |

As associações de atores do diagrama vigente são preservadas. Dependências técnicas ou responsabilidades internas não acrescentam novos atores ao modelo. INT-05 é dependência transversal dos acessos humanos, condicionada à disponibilização institucional.

## 3. Precondições

- Gestor identificado e autorizado.
- Indicadores disponibilizados com definição metodológica, período e fontes identificáveis; dados adequados ao cálculo.

Estas condições descrevem o sistema pretendido, não garantias oferecidas pelo protótipo.

## 4. Fluxo principal

| Passo | Ator / sistema | Ação |
| --- | --- | --- |
| 1 | AT-02 | Acessa os indicadores. |
| 2 | Sistema | Verifica a autorização e recupera as definições disponibilizadas. |
| 3 | Sistema | Apresenta os indicadores e os períodos ou filtros disponíveis. |
| 4 | AT-02 | Seleciona o período de referência, quando aplicável. |
| 5 | Sistema | Obtém os dados autorizados e apresenta os resultados conforme as definições aprovadas. |
| 6 | Sistema | Identifica medida, período, critérios de cálculo e fontes utilizados. |
| 7 | AT-02 | Consulta os resultados; pode selecionar outro período. |

## 5. Fluxos alternativos e de exceção

Os tratamentos detalham os requisitos existentes como minuta para revisão. A política de tratamento, as mensagens e os detalhes operacionais não definidos no SRS permanecem sujeitos à validação; não constituem novos requisitos homologados.

### 5.1 Indicador não disponibilizado ou não homologado (passo 2)

Não apresentar como indicador oficial; indicar indisponibilidade ou condição provisória, conforme validação.

### 5.2 Dados insuficientes (passo 5)

Sinalizar lacunas; não confundir ausência de dados com resultado zero.

### 5.3 Período não aplicável (passo 4)

Informar a abrangência temporal efetiva; não atribuir período que não foi usado no cálculo.

### 5.4 Falha de cálculo ou acesso negado (passos 2 ou 5)

Comunicar erro ou impedir consulta não autorizada, sem resultados inventados.

## 6. Pós-condições

- Gestor visualiza resultados e critérios disponíveis, sem alterar definições.
- Os resultados devem corresponder aos dados e período utilizados.

## 7. Requisitos e regras relacionados

| Identificador | Relação com o caso de uso |
| --- | --- |
| NEC-06 / F-10 / RF-10 | Consulta de indicadores. |
| RI-01 a RI-05 | Acesso, consulta, filtros, mensagens e indicadores. |
| RD-10, RD-12 | Definições, períodos, critérios e fontes; RD-11 condicionado a RF-13. |
| RN-03 a RN-07, RN-08 | Deduplicação, metodologia, período, origem, vínculo e permissões, conforme aplicabilidade. |
| IND-01 a IND-09 | Propostas do Apêndice A, não homologadas. |
| RF-12, RF-13 | Governança pendente; não são operações deste CDU. |

### 7.1 Requisitos não funcionais e segurança

RNF-01 a RNF-04, RNF-11, RNF-13, RNF-14, RNF-15, RNF-16, RNF-18 e RNF-19; RNP conforme metas ainda a definir.

A seleção acima indica aplicabilidade proposta. Definições, critérios normativos e metas permanecem no SRS; não altera a matriz vigente.

## 8. Representação no protótipo v1.6

**Situação de realização:** demonstrativa.
A tela usa `D`, `P`, `MS`, `C`, filtro `fl.ia` e cartões com contagem e barra proporcional. O ano (2022–2025 ou todos) filtra publicações e afeta IND-02, IND-05 e IND-07; não afeta IND-01, IND-06 e IND-09, embora seja exibido nos cartões.
- IND-01: docentes com formação fora do Brasil; IND-02: artigos fictícios marcados como estrangeiros.
- IND-05: contagem de registros de produção, sem comprovar unicidade ou série histórica; IND-06: contagem de missões fictícias.
- IND-07: contagem de registros de colaboração estrangeira ligados às publicações filtradas, sem metodologia homologada.
- IND-09: docentes com algum registro de formação, não o percentual de registros completos e atualizados previsto no SRS.
- IND-03, IND-04 e IND-08 não exibidos (IND-08 em reavaliação).
Os cartões dizem versão provisória; a referência legada P-03 não tem correspondência direta no SRS atual. Não existe comprovação de metodologia oficial ou impacto mensurado.

**Impacto da evolução curricular:** Os indicadores permanecem na base demonstrativa anterior; não consomem os JSONs curriculares/OpenAlex nem inferem internacionalização pelas afiliações.

### 8.1 Referências de implementação

- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-10-indicadores/script.js).
- [Recurso compartilhado — dados-demonstrativos.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/dados-demonstrativos.js).
- [Recurso compartilhado — navegacao.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/navegacao.js).
- [Suíte de regressão offline](../../Prot%C3%B3tipo/tests/serciente.test.cjs).

Não há nova captura de tela anexada. A documentação visual será tratada na etapa própria; os CDUs de processo não possuem telas independentes.

## 9. Critérios de aceitação e verificação

O critério normativo permanece no RF-10 do SRS. Os cenários seguintes detalham sua verificação e distinguem inspeção, asserções offline e lacunas.

| Cenário | Resultado esperado | Evidência e situação na v1.6 |
| --- | --- | --- |
| Acesso gestor | Apenas AT-02 consulta indicadores. | Suíte verifica menu e cabeçalho; autorização efetiva pendente. |
| Cálculo e período | Resultados coerentes com medidas, período e critérios aprovados. | Código inspecionado; divergências de período e IND-09 documentadas; teste numérico específico pendente. |
| Rastreabilidade | Identificar medida, fontes e critérios. | Cartões provisórios; fontes e fórmulas oficiais não apresentadas integralmente. |
| Sem governança | Não modificar definições neste CDU. | Inspeção da interface; governança pendente. |

A suíte offline utiliza VM, mocks de DOM, armazenamento e fetch, e temporizadores controlados. O relatório de transferência registra execução bem-sucedida; as asserções citadas são as existentes no código. Nenhum novo teste foi executado para esta especificação. Testes offline não comprovam navegação visual, segurança ou integração institucional real.

## 10. Pendências e validação

- PQ-05, PQ-06, PQ-07, PQ-13 e PQ-15: critérios, medidas, governança e temporalidade.
- Validar IND-01 a IND-09 com DRI e dados de referência.
- Avaliar correção da divergência de período e IND-09 em etapa de código autorizada.
- Submeter a minuta à revisão da equipe e validação institucional.

## 11. Referências documentais

- [Visão da Demanda](../Vis%C3%A3o%20de%20Demanda.md), v1.9 — necessidades e escopo.
- [Especificação de Requisito de Software](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), v0.8 — 3.2.5, 3.3.4 e Apêndice A, seções 4 e 5 e Apêndice B.
- [Matriz de Rastreabilidade](../Matriz_de_Rastreabilidade.md), v0.8 — realização e evidências atualizadas.
- [Diagrama de Casos de Uso](../UML/Diagrama%20de%20Casos%20de%20Uso.puml) — associações vigentes.
- [Índice dos CDUs](README.md) — especificações relacionadas.
- Relatório de transferência de conhecimento técnico e acadêmico v1.5 — documento fornecido à revisão; não se presume que esteja arquivado no repositório.
