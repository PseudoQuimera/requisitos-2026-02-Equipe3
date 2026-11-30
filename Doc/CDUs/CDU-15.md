# CDU-15 — Consultar origem e histórico de atualização dos dados

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Versão:** 0.2  
**Módulo:** M06 — Qualidade e Integrações  
**Prioridade:** Essencial (RF-15)  
**Escopo:** Inicial  
**Situação:** Especificação preliminar; validação institucional pendente.  
**Referências de versão:** Visão da Demanda v1.9, SRS v0.8 e protótipo v1.6.

## Histórico de versões

| Data | Versão | Descrição | Responsável |
| --- | --- | --- | --- |
| 30/11/2026 | 0.1 | Elaboração da especificação detalhada com base nos requisitos existentes e na inspeção do protótipo v1.5. | Equipe 3 (minuta para revisão) |
| 30/11/2026 | 0.2 | Atualização de realização e verificação na evolução curricular/OpenAlex. | Minuta para revisão da Equipe 3 |

## 1. Objetivo

Permitir identificar origem, obtenção e atualização dos dados e consultar o histórico disponível. O título do CDU descreve a interação humana; RF-15 também exige registro automático, associado aos processos de importação e atualização. Nenhum dos atores modifica a origem ou o histórico pela consulta.

## 2. Atores e abrangência

| Ator / participante | Participação |
| --- | --- |
| AT-02 — Gestor de Internacionalização | consulta metadados institucionais. |
| AT-05 — Administrador do Sistema | consulta exclusivamente para acompanhamento técnico. |
| Sistema | registra automaticamente os metadados previstos em RF-15, como responsabilidade interna, não ator externo adicional. |

As associações de atores do diagrama vigente são preservadas. Dependências técnicas ou responsabilidades internas não acrescentam novos atores ao modelo. INT-05 é dependência transversal dos acessos humanos, condicionada à disponibilização institucional.

## 3. Precondições

- Para consulta: usuário identificado e autorizado.
- Para registro: processo de obtenção/atualização autorizado que produza metadados.
- Para o fluxo principal: metadados disponíveis no escopo permitido.

Estas condições descrevem o sistema pretendido, não garantias oferecidas pelo protótipo.

## 4. Fluxo principal

| Passo | Ator / sistema | Ação |
| --- | --- | --- |
| 1 | Ator | Acessa a funcionalidade de origem e histórico. |
| 2 | Sistema | Verifica perfil e delimita as informações consultáveis. |
| 3 | Sistema | Recupera metadados e histórico de obtenção/atualização registrados. |
| 4 | Sistema | Apresenta fonte, data e hora de obtenção, última atualização, identificação do processo, situação e resultado, sempre que aplicável. |
| 5 | Ator | Consulta as informações disponíveis e encerra a operação. |

## 5. Fluxos alternativos e de exceção

Os tratamentos detalham os requisitos existentes como minuta para revisão. A política de tratamento, as mensagens e os detalhes operacionais não definidos no SRS permanecem sujeitos à validação; não constituem novos requisitos homologados.

### 5.1 Registro automático associado ao RF-15 (antes do passo 3, independente da consulta)

Durante obtenção ou atualização, o sistema registra fonte, datas, identificação, situação e resultado aplicáveis; preserva o vínculo com os dados. RF-18 e RF-19 fornecem informações de execução. A consulta não inicia esse processo.

### 5.2 Metadados parciais (passo 4)

Sinalizar campos indisponíveis sem inferir datas, origem ou sucesso.

### 5.3 Histórico vazio (passo 3)

Informar ausência de registros disponíveis; não afirmar que nenhuma atualização ocorreu.

### 5.4 Falha de registro ou recuperação (registro automático ou passo 3)

Registrar/tratar falha conforme INT-06 e INT-07 aplicáveis, sem inventar resultado; informar indisponibilidade na consulta.

### 5.5 Acesso negado (passo 2)

Impedir acesso aos metadados restritos.

## 6. Pós-condições

- Consulta preserva os registros sem alterações.
- O registro automático, quando realizado, mantém metadados vinculados ao processo; histórico persistente depende da solução definitiva.

## 7. Requisitos e regras relacionados

| Identificador | Relação com o caso de uso |
| --- | --- |
| NEC-07 / F-15 / RF-15 | Origem e rastreabilidade. |
| RI-01, RI-02, RI-04 | Consulta e mensagens. |
| RD-03, RD-13 a RD-15 | Origem curricular, histórico e auditoria, conforme aplicabilidade. |
| INT-06, INT-08 | Resultado e data de atualização. |
| RF-18, RF-19 | Processos que geram metadados. |
| RF-16 / INT-07 | Acompanhamento técnico e falhas. |
| RN-06, RN-08, RN-09 | Origem de dados de indicadores, permissões e responsabilidade da fonte oficial. |

### 7.1 Requisitos não funcionais e segurança

RNF-01, RNF-03 a RNF-06, RNF-08 a RNF-11, RNF-13, RNF-15 a RNF-19; RSP-04, RSP-06 e RSP-07.

A seleção acima indica aplicabilidade proposta. Definições, critérios normativos e metas permanecem no SRS; não altera a matriz vigente.

## 8. Representação no protótipo v1.6

**Situação de realização:** demonstrativa na tela, com metadados reais parciais fora dela.
A tabela fixa mostra Currículos (importação de exemplo), Publicações (coleta de exemplo) e Vínculos (fonte não informada), com datas e identificações fictícias ou ausentes. O histórico compartilhado de execuções simuladas apresenta processo, origem, data local e resultado, em ordem mais recente primeiro. O array `runs` recebe o resultado ao final da simulação e se perde na recarga; não identifica usuário autenticado. A tela não consulta logs reais do GitHub nem o JSON EURAXESS. O JSON de oportunidades possui fonte e `coletadoEm`, exibidos no CDU-08, mas não constitui histórico integrado ou persistente de auditoria. Não há edição de metadados.

**Impacto da evolução curricular:** O OpenAlex e o catálogo EURAXESS registram origem/data, e a coleta científica produz estado e artefato de revisão. Esses registros não alimentam a tela CDU-15; histórico central pendente.

### 8.1 Referências de implementação

- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-15-historico/script.js).
- [Recurso compartilhado — coletas-simuladas.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/coletas-simuladas.js).
- [oportunidades.json](../../Prot%C3%B3tipo/Frontend/src/serciente/data/oportunidades.json).
- [Suíte de regressão offline](../../Prot%C3%B3tipo/tests/serciente.test.cjs).

Não há nova captura de tela anexada. A documentação visual será tratada na etapa própria; os CDUs de processo não possuem telas independentes.

## 9. Critérios de aceitação e verificação

O critério normativo permanece no RF-15 do SRS. Os cenários seguintes detalham sua verificação e distinguem inspeção, asserções offline e lacunas.

| Cenário | Resultado esperado | Evidência e situação na v1.6 |
| --- | --- | --- |
| Consulta por perfil | AT-02 e AT-05 consultam conforme suas permissões. | Suíte verifica menu/cabeçalho; autorização real pendente. |
| Registro de origem e data | Metadados identificáveis para dados obtidos. | JSON contém fonte/data; tabela CDU-15 é fictícia; registro integrado pendente. |
| Histórico de execuções | Consultar resultados e informações disponíveis. | Suíte verifica origem simulada no CDU-15 após conclusão; histórico em memória. |
| Dados ausentes e preservação | Identificar lacunas, impedir manutenção e manter histórico real. | Tabela inspecionada; persistência e auditoria reais não realizadas. |

A suíte offline utiliza VM, mocks de DOM, armazenamento e fetch, e temporizadores controlados. O relatório de transferência registra execução bem-sucedida; as asserções citadas são as existentes no código. Nenhum novo teste foi executado para esta especificação. Testes offline não comprovam navegação visual, segurança ou integração institucional real.

## 10. Pendências e validação

- Confirmar campos obrigatórios, política de retenção, responsabilidades e controle de acesso (PQ-08, PQ-09).
- Definir registro persistente e integração com logs reais.
- Validar associação dos metadados aos registros e testar indisponibilidade, consulta e auditoria.
- Submeter a minuta à revisão da equipe e validação institucional.

## 11. Referências documentais

- [Visão da Demanda](../Vis%C3%A3o%20de%20Demanda.md), v1.9 — necessidades e escopo.
- [Especificação de Requisito de Software](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), v0.8 — 3.2.6, 3.3.5 e 3.8, seções 4 e 5 e Apêndice B.
- [Matriz de Rastreabilidade](../Matriz_de_Rastreabilidade.md), v0.8 — realização e evidências atualizadas.
- [Diagrama de Casos de Uso](../UML/Diagrama%20de%20Casos%20de%20Uso.puml) — associações vigentes.
- [Índice dos CDUs](README.md) — especificações relacionadas.
- Relatório de transferência de conhecimento técnico e acadêmico v1.5 — documento fornecido à revisão; não se presume que esteja arquivado no repositório.
