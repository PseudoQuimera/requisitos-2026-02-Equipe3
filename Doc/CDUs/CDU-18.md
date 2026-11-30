# CDU-18 — Coletar e atualizar produções científicas automaticamente

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Versão:** 0.2  
**Módulo:** Automações — transversal a M02 e M06  
**Prioridade:** Essencial (proposta) (RF-18)  
**Escopo:** Inicial  
**Situação:** Especificação preliminar; validação institucional pendente.  
**Referências de versão:** Visão da Demanda v1.9, SRS v0.8 e protótipo v1.6.

## Histórico de versões

| Data | Versão | Descrição | Responsável |
| --- | --- | --- | --- |
| 30/11/2026 | 0.1 | Elaboração da especificação detalhada com base nos requisitos existentes e na inspeção do protótipo v1.5. | Equipe 3 (minuta para revisão) |
| 30/11/2026 | 0.2 | Atualização de realização e verificação na evolução curricular/OpenAlex. | Minuta para revisão da Equipe 3 |

## 1. Objetivo

Coletar e atualizar produções científicas nacionais e internacionais a partir de fontes autorizadas, associando-as aos docentes, preservando titularidade, identificando possíveis duplicidades e coautorias/afiliações disponíveis nos metadados. Registrar origem, data, resultado e falhas. O processo é independente de RF-19; não reativa a análise independente suspensa RF-14.

## 2. Atores e abrangência

| Ator / participante | Participação |
| --- | --- |
| AT-07 — Sistema de Integração Institucional da UNIFOR com o Lattes | fornece dados autorizados. |
| AT-08 — Bases de Publicações Científicas | fornecem dados de produções nacionais e internacionais autorizados. |
| Sistema | inicia automaticamente o processo conforme RF-20; não é ator externo. AT-05 configura e acompanha em CDUs próprios, sem associação direta a CDU-18 no diagrama. |

As associações de atores do diagrama vigente são preservadas. Dependências técnicas ou responsabilidades internas não acrescentam novos atores ao modelo. INT-05 é dependência transversal dos acessos humanos, condicionada à disponibilização institucional.

## 3. Precondições

- Fontes e mecanismos de integração autorizados e disponíveis (INT-01, INT-02).
- Periodicidade independente válida definida em RF-20; execução automática disponível no sistema pretendido.
- Critérios de identificação, vinculação e tratamento de duplicidades definidos antes da operação real.

Estas condições descrevem o sistema pretendido, não garantias oferecidas pelo protótipo.

## 4. Fluxo principal

| Passo | Ator / sistema | Ação |
| --- | --- | --- |
| 1 | Sistema | Inicia o processo quando a periodicidade própria definida em RF-20 determina a execução. |
| 2 | Sistema | Solicita dados às fontes autorizadas AT-07 e AT-08 conforme mecanismos aprovados. |
| 3 | AT-07 / AT-08 | Fornecem os registros disponíveis conforme suas interfaces autorizadas. |
| 4 | Sistema | Valida os dados recebidos, identifica produções e vínculos docentes, preservando titularidade. |
| 5 | Sistema | Identifica possíveis duplicidades segundo os critérios aprovados e associa coautorias/afiliações identificáveis, sem inferir dados ausentes. |
| 6 | Sistema | Atualiza os registros conforme políticas aprovadas, preservando integridade e responsabilidade das fontes. |
| 7 | Sistema | Registra origem, data, situação e resultado de processamento conforme RF-15 e INT-06 a INT-08. |
| 8 | Sistema | Disponibiliza os dados e metadados atualizados para consultas autorizadas e acompanhamento técnico. |

## 5. Fluxos alternativos e de exceção

Os tratamentos detalham os requisitos existentes como minuta para revisão. A política de tratamento, as mensagens e os detalhes operacionais não definidos no SRS permanecem sujeitos à validação; não constituem novos requisitos homologados.

### 5.1 Fonte não autorizada ou indisponível (passos 2–3)

Não acessar fora das condições autorizadas; registrar falha ou indisponibilidade e aplicar política de recuperação a definir.

### 5.2 Metadados incompletos (passos 4–5)

Preservar informação disponível e indicar lacunas; não criar coautores ou vínculos fictícios.

### 5.3 Possível duplicidade (passo 5)

Sinalizar conforme RN-03 e RNF-12; o tratamento definitivo não se presume como exclusão automática.

### 5.4 Falha de validação ou atualização (passos 4–6)

Impedir atualização inválida, preservar integridade, registrar resultado/falha e disponibilizar informação técnica.

### 5.5 Periodicidade não definida (passo 1)

Não presumir frequência institucional; tratamento de ausência de configuração deve ser validado.

### 5.5 Identidade de pesquisador e dados externos

Quando a fonte exige identificação do pesquisador, usar identificador revisado ou ORCID previamente confirmado com correspondência única. Busca nominal gera candidatos para revisão; não vincular automaticamente. Sem confirmação, não recuperar produções. Distinguir não habilitado, não localizado, inconclusivo, sem produções, falha e sucesso. Em erro de paginação, descartar lote parcial; retenção do catálogo anterior permanece pendente.

## 6. Pós-condições

- Em caso de sucesso, os registros são atualizados conforme as regras aprovadas, com vínculos e metadados preservados.
- Falhas e resultados são registráveis para consulta; não se altera a periodicidade independente de RF-19.

## 7. Requisitos e regras relacionados

| Identificador | Relação com o caso de uso |
| --- | --- |
| NEC-02, NEC-04, NEC-07 / RF-18 | Não há F histórico associado. |
| RI-06, RI-07 | Mecanismos de obtenção autorizados. |
| RD-04 a RD-06, RD-09, RD-13 | Produções, docentes, possíveis duplicidades, metadados e origem. |
| RN-03, RN-07, RN-09 | Critérios de deduplicação, temporalidade do vínculo e responsabilidade da fonte oficial quando aplicável. |
| RF-15, RF-20 | Registro e periodicidade independente. |
| INT-01, INT-02, INT-06 a INT-08 | Integrações e registros técnicos. |
| RPD-01 a RPD-03, RPD-06 | Fontes oficiais, autorização e proteção de dados. |

### 7.1 Requisitos não funcionais e segurança

RNF-05, RNF-08 a RNF-13, RNF-15 a RNF-17; RNP-03 e RNP-04 para processamento e concorrência conforme critérios ainda não validados.

A seleção acima indica aplicabilidade proposta. Definições, critérios normativos e metas permanecem no SRS; não altera a matriz vigente.

## 8. Representação no protótipo v1.6

**Situação de realização:** parcial. Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. OpenAlex: integração real pela API oficial, pesquisa de autores evidenciada; identidade inconclusiva para o docente real, três candidatos não vinculados. Recuperação paginada de produções implementada e testada com respostas simuladas, ainda sem validação real. Os workflows são independentes quanto às coletas; deploy.yml executa processamento curricular e coleta OpenAlex a cada push na main ou disparo manual, sem agendamento. Os controles administrativos continuam simulados e não acionam workflows.

No runner, processar XML, consultar OpenAlex para docentes habilitados após confirmação de identidade, paginar obras por autor e deduplicar por ID da obra dentro do docente. Gerar JSON externo e relatório de revisão; publicar JSON curricular sem identificadores internos de pesquisa. Sem retenção automática do catálogo anterior em caso de falha. Evidência fornecida: revisao-openalex(2).json, 30/11/2026 09:03:28.070 UTC; IDs 1–4 nao_habilitado, ID 6 inconclusivo, três candidatos, buscaLimitada=false. Não comprova inexistência do autor, recuperação real de obras ou conclusão do deploy.

A simulação administrativa preserva os arrays demonstrativos, carregamento de 1800 ms, contagem por título e histórico volátil; não aciona o pipeline real. A revisão de candidatos é técnica pelo artefato, sem tela própria.

### 8.1 Referências de implementação

- [Processador curricular](../../Prot%C3%B3tipo/scripts/processar-curriculos.mjs).
- [Workflow de deploy](../../.github/workflows/deploy.yml).
- [Coletor OpenAlex](../../Prot%C3%B3tipo/scripts/coletar-openalex.mjs).
- [Integração OpenAlex](../../Prot%C3%B3tipo/scripts/INTEGRACAO-OPENALEX.md).

- [Recurso compartilhado — coletas-simuladas.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/coletas-simuladas.js).
- [Recurso compartilhado — dados-demonstrativos.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/dados-demonstrativos.js).
- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-20-configuracao-coleta/script.js).
- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-16-integracoes/script.js).
- [Suíte de regressão offline](../../Prot%C3%B3tipo/tests/serciente.test.cjs).

Não há nova captura de tela anexada. A documentação visual será tratada na etapa própria; os CDUs de processo não possuem telas independentes.

## 9. Critérios de aceitação e verificação

O critério normativo permanece no RF-18 do SRS. Os cenários seguintes detalham sua verificação e distinguem inspeção, asserções offline e lacunas.

| Cenário | Resultado esperado | Evidência e situação na v1.6 |
| --- | --- | --- |
| Coleta periódica autorizada | Executar na frequência própria e atualizar dados de teste. | Execução real por deploy/push; periodicidade configurável não implementada. |
| Duplicidades e titularidade | Identificar possíveis duplicidades e preservar associações docentes. | Deduplicação por ID por docente testada com mocks; identificação inconclusiva real; consolidação pendente. |
| Registro de resultados/falhas | Registrar origem, data e resultado em histórico consultável. | Suíte verifica falha simulada de CDU-18 durante execução de CDU-19 e dois registros ao concluir. |
| Independência | Não alterar periodicidade ou estado do outro processo. | Suíte verifica preferências separadas e concorrência simulada; coletor EURAXESS independente; agendamento real pendente. |

**Evidência atual:** Testes locais nesta revisão (Node.js v22.16.0): 9/9 testes OpenAlex com mocks e regressão frontend (7 mensagens OK) aprovados; suíte curricular bloqueada por ausência de SAXES (ERR_MODULE_NOT_FOUND). Logs completos do Actions e teste visual não disponíveis. Evidência fornecida: revisao-openalex(2).json, 30/11/2026 09:03:28.070 UTC; IDs 1–4 nao_habilitado, ID 6 inconclusivo, três candidatos, buscaLimitada=false. Não comprova inexistência do autor, recuperação real de obras ou conclusão do deploy. Consulte [testes e evidências](../../Prot%C3%B3tipo/tests/README.md).

## 10. Pendências e validação

- PQ-02, PQ-03: mecanismos e bases autorizadas.
- PQ-04, PQ-05, PQ-15: frequência, deduplicação e critérios temporais.
- PQ-08, PQ-09 e PQ-14: acesso, privacidade e integrações institucionais.
- Definir política de falhas, persistência e scheduler real; testar dados controlados e integração autorizada.
- Submeter a minuta à revisão da equipe e validação institucional.

## 11. Referências documentais

- [Visão da Demanda](../Vis%C3%A3o%20de%20Demanda.md), v1.9 — necessidades e escopo.
- [Especificação de Requisito de Software](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), v0.8 — 3.2.8, 3.2.9, 3.3.2 e 3.8, seções 4 e 5 e Apêndice B.
- [Matriz de Rastreabilidade](../Matriz_de_Rastreabilidade.md), v0.8 — realização e evidências atualizadas.
- [Diagrama de Casos de Uso](../UML/Diagrama%20de%20Casos%20de%20Uso.puml) — associações vigentes.
- [Índice dos CDUs](README.md) — especificações relacionadas.
- Relatório de transferência de conhecimento técnico e acadêmico v1.5 — documento fornecido à revisão; não se presume que esteja arquivado no repositório.
