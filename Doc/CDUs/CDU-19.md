# CDU-19 — Atualizar oportunidades internacionais automaticamente

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Versão:** 0.1  
**Módulo:** Automações — transversal a M04 e M06  
**Prioridade:** Essencial (proposta) (RF-19)  
**Escopo:** Inicial  
**Situação:** Especificação preliminar; validação institucional pendente.  
**Referências de versão:** Visão da Demanda v1.8, SRS v0.7 e protótipo v1.5.

## Histórico de versões

| Data | Versão | Descrição | Responsável |
| --- | --- | --- | --- |
| 30/11/2026 | 0.1 | Elaboração da especificação detalhada com base nos requisitos existentes e na inspeção do protótipo v1.5. | Equipe 3 (minuta para revisão) |

## 1. Objetivo

Coletar e atualizar informações de editais, chamadas, programas de mobilidade, prazos e disponibilidade conforme as fontes autorizadas. Identificar possíveis duplicidades, registrar origem, data, situação e resultado. Processo independente de RF-18, que alimenta RF-08 sem incluir manutenção manual excluída pelo RF-09.

## 2. Atores e abrangência

| Ator / participante | Participação |
| --- | --- |
| AT-10 — Fontes de Oportunidades Internacionais | fornece informações autorizadas sobre oportunidades. |
| Sistema | inicia a execução conforme periodicidade própria; não é ator externo. AT-05 configura e acompanha por CDUs próprios, sem associação direta a CDU-19. O operador GitHub é participante técnico da execução atual, não novo ator acadêmico. |

As associações de atores do diagrama vigente são preservadas. Dependências técnicas ou responsabilidades internas não acrescentam novos atores ao modelo. INT-05 é dependência transversal dos acessos humanos, condicionada à disponibilização institucional.

## 3. Precondições

- Fonte AT-10 autorizada, mecanismo de integração viável e condições de acesso e reutilização avaliadas.
- Periodicidade própria definida em RF-20 e mecanismo de execução automática disponível.
- Critérios de identificação, duplicidades e atualização aprovados para operação real.

Estas condições descrevem o sistema pretendido, não garantias oferecidas pelo protótipo.

## 4. Fluxo principal

| Passo | Ator / sistema | Ação |
| --- | --- | --- |
| 1 | Sistema | Inicia a atualização quando a periodicidade própria configurada determina a execução. |
| 2 | Sistema | Solicita dados à fonte AT-10, respeitando as condições de acesso e uso autorizadas. |
| 3 | AT-10 | Fornece as informações disponíveis. |
| 4 | Sistema | Valida os dados recebidos e identifica oportunidades e campos disponibilizados, sem inferir prazos ou vigência ausentes. |
| 5 | Sistema | Identifica possíveis duplicidades conforme critérios definidos e registra o resultado do processamento. |
| 6 | Sistema | Atualiza os registros válidos conforme as condições de reutilização e políticas aprovadas. |
| 7 | Sistema | Registra origem, data, resultado e situação da atualização (RF-15 e INT-06 a INT-08). |
| 8 | Sistema | Disponibiliza os registros para consulta no CDU-08 e acompanhamento técnico nos CDUs 15 e 16. |

## 5. Fluxos alternativos e de exceção

Os tratamentos detalham os requisitos existentes como minuta para revisão. A política de tratamento, as mensagens e os detalhes operacionais não definidos no SRS permanecem sujeitos à validação; não constituem novos requisitos homologados.

### 5.1 Fonte ou reutilização não autorizada (passos 2 e 6)

Não contornar restrições nem disponibilizar conteúdo sem condições de uso avaliadas; registrar impedimento conforme política a definir.

### 5.2 Fonte indisponível ou resposta inválida (passos 2–4)

Interromper ou tratar falha conforme política aprovada; preservar integridade e registrar resultado, sem afirmar atualização bem-sucedida.

### 5.3 Campos de prazo ou disponibilidade ausentes (passo 4)

Manter somente informações disponíveis; indicar lacunas, sem tratar programas como vagas vigentes.

### 5.4 Possíveis duplicidades (passo 5)

Sinalizar conforme critérios definidos; tratamento de duplicados depende de política aprovada.

### 5.5 Falha de atualização ou publicação (passo 6)

Não declarar dados atualizados quando a etapa falhar; registrar falha para acompanhamento.

### 5.6 Periodicidade ausente (passo 1)

Não presumir frequência padrão; tratamento a validar.

## 6. Pós-condições

- Em caso de sucesso, os dados autorizados ficam disponíveis com metadados de origem e atualização.
- Falhas e possíveis duplicidades são registradas conforme requisitos; periodicidade de RF-18 permanece independente.

## 7. Requisitos e regras relacionados

| Identificador | Relação com o caso de uso |
| --- | --- |
| NEC-09, NEC-07 / RF-19 | Não há F histórico associado. |
| RF-08 / CDU-08 | Consulta dos registros coletados. |
| RF-15, RF-20 | Metadados e periodicidade independente. |
| RI-09, RI-11 | Fontes e comunicação autorizadas. |
| RD-13 a RD-15 | Origem, histórico e auditoria conforme aplicabilidade. |
| INT-04, INT-06 a INT-08 | Obtenção, resultado, falhas e última atualização. |
| RNF-12 | Identificação de possíveis duplicidades; critérios específicos a definir. |
| RPD-01 a RPD-03 | Respeito às fontes, autorização e reutilização. |

### 7.1 Requisitos não funcionais e segurança

RNF-05, RNF-11 a RNF-13, RNF-15 a RNF-17; RNP-03 e RNP-04 aplicáveis conforme critérios de processamento e concorrência a validar.

A seleção acima indica aplicabilidade proposta. Definições, critérios normativos e metas permanecem no SRS; não altera a matriz vigente.

## 8. Representação no protótipo v1.5

**Situação de realização:** parcial, com coletor real EURAXESS sob demanda e simulação independente na interface. Não há tela própria CDU-19.

### 8.1 Coleta real e disponibilização

O coletor `coletor.mjs` usa Node.js (24 no workflow) e Cheerio 1.1.2. Em execução normal consulta uma vez `https://euraxess.ec.europa.eu/jobs`, com timeout de 30 s e `redirect: manual`; o modo `--html` lê captura local. Exige resposta HTTP OK e HTML, seções nacionais/regionais e europeias, coincidência de contagem, campos obrigatórios e links HTTP(S) sem credenciais. Rejeita chaves duplicadas de grupo, país e título. Normaliza espaços; falha com código de saída 1 se inválido. Escreve JSON temporário e renomeia somente após validação; não há backup ou rollback comprovado. Não faz retry ou rastreamento recursivo.

O workflow `coletor.yml` usa somente `workflow_dispatch` e `publicar=false` por padrão. O job de coleta gera artifact com retenção de sete dias. Com `publicar=true` e branch main, o job dependente pode publicar o JSON alterado via commit/push e solicitar `deploy.yml`. Se não houver diferença, não há novo commit ou dispatch. O caminho completo pós-coleta não foi validado; sucesso de coleta real anterior foi relatado. Não há `schedule` ou cron. O snapshot de 29/11/2026 possui 120 programas, 117 nacionais/regionais e 3 europeus, não vagas abertas. O CDU-08 lê o JSON estático.

### 8.2 Limites de acesso e reutilização

Durante o desenvolvimento, as diretivas `robots.txt` analisadas permitiam rastrear `/jobs`. Os caminhos restritos, inclusive `/jobs/search`, não são utilizados. Não há contorno de bloqueios, autenticação ou restrições, nem navegação recursiva. A extração se limita à página pública selecionada; o catálogo identifica EURAXESS e fornece links originais. O protótipo é exclusivamente acadêmico, experimental e não comercial. Por decisão da equipe, não foi solicitada autorização formal de reutilização nesta etapa. A conformidade histórica de rastreamento não equivale à autorização legal de reprodução/reutilização, que permanece sem confirmação formal. A publicação condicional exige revisão das permissões. Não houve nova auditoria jurídica ou de diretivas nesta elaboração. Referências: [fonte EURAXESS](https://euraxess.ec.europa.eu/jobs) e [robots.txt](https://euraxess.ec.europa.eu/robots.txt).

### 8.3 Simulação administrativa independente

CDU-20 permite selecionar EURAXESS, Erasmus+ e DAAD; as duas últimas fontes são exemplos sem coletor e sem autorização confirmada. A seleção local não habilita/desabilita o coletor real. Após salvar, Coletar agora ou Simular execução/falha (CDU-16) usa dois itens fictícios, progresso de aproximadamente 1,8 s e contagem de possíveis duplicidades por título normalizado. O histórico volátil não corresponde ao JSON real nem aos logs de Actions. O botão nunca consulta fontes externas.

### 8.4 Referências de implementação

- [coletor.mjs](../../Prot%C3%B3tipo/scripts/coletor.mjs).
- [package.json](../../Prot%C3%B3tipo/scripts/package.json).
- [coletor.yml](../../.github/workflows/coletor.yml).
- [deploy.yml](../../.github/workflows/deploy.yml).
- [oportunidades.json](../../Prot%C3%B3tipo/Frontend/src/serciente/data/oportunidades.json).
- [Recurso compartilhado — coletas-simuladas.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/coletas-simuladas.js).
- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-20-configuracao-coleta/script.js).
- [Suíte de regressão offline](../../Prot%C3%B3tipo/tests/serciente.test.cjs).

Não há nova captura de tela anexada. A documentação visual será tratada na etapa própria; os CDUs de processo não possuem telas independentes.

## 9. Critérios de aceitação e verificação

O critério normativo permanece no RF-19 do SRS. Os cenários seguintes detalham sua verificação e distinguem inspeção, asserções offline e lacunas.

| Cenário | Resultado esperado | Evidência e situação na v1.5 |
| --- | --- | --- |
| Execução periódica independente | Executar coleta autorizada na frequência configurada. | Não realizada; workflow sob demanda sem scheduler. |
| Extração e integridade | Obter registros válidos e identificar possíveis duplicidades. | Validações inspecionadas; sucesso real anterior relatado; teste de coletor não repetido. |
| Publicação | Disponibilizar dados autorizados e confirmar atualização. | JSON existente; caminho condicional pós-coleta implementado mas não validado de ponta a ponta. |
| Registro de resultados | Registrar origem, data e falhas para acompanhamento. | JSON, artifact e tratamento de erro inspecionados; integração de histórico real pendente. |
| Simulação e independência | Demonstrar execução sem alterar dados reais. | Suíte verifica progresso, bloqueio repetido, origem capturada, conclusão, histórico e concorrência simulada. |

A suíte offline utiliza VM, mocks de DOM, armazenamento e fetch, e temporizadores controlados. O relatório de transferência registra execução bem-sucedida; as asserções citadas são as existentes no código. Nenhum novo teste foi executado para esta especificação. Testes offline não comprovam navegação visual, segurança ou integração institucional real.

## 10. Pendências e validação

- PQ-12: fontes autorizadas, licença/reutilização e condições de acesso; não habilitar nova publicação sem revisão dessas condições.
- PQ-04 e PQ-05: periodicidade e critérios de duplicidade.
- Validar coleta com artifact e, somente após avaliação de permissões, publicação condicional e deploy.
- Definir agendamento, monitoramento, tratamento de falhas e histórico durável do sistema definitivo.
- Erasmus+ e DAAD não são fontes reais confirmadas.
- Submeter a minuta à revisão da equipe e validação institucional.

## 11. Referências documentais

- [Visão da Demanda](../Vis%C3%A3o%20de%20Demanda.md), v1.8 — necessidades e escopo.
- [Especificação de Requisito de Software](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), v0.7 — 3.2.8, 3.2.9 e 3.8.1–3.8.3, seções 4 e 5 e Apêndice B.
- [Matriz de Rastreabilidade](../Matriz_de_Rastreabilidade.md), v0.6 — atualização posterior prevista.
- [Diagrama de Casos de Uso](../UML/Diagrama%20de%20Casos%20de%20Uso.puml) — associações vigentes.
- [Índice dos CDUs](README.md) — especificações relacionadas.
- Relatório de transferência de conhecimento técnico e acadêmico v1.5 — documento fornecido à revisão; não se presume que esteja arquivado no repositório.
