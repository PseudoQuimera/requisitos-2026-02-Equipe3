# CDU-01 — Consultar informações curriculares, formação e titulação

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Versão:** 0.2  
**Módulo:** M01 — Docentes e Currículos  
**Prioridade:** Essencial (RF-01 e RF-02)  
**Escopo:** Inicial  
**Situação:** Especificação preliminar; validação institucional pendente.  
**Referências de versão:** Visão da Demanda v1.9, SRS v0.8 e protótipo v1.6.

## Histórico de versões

| Data | Versão | Descrição | Responsável |
| --- | --- | --- | --- |
| 30/11/2026 | 0.1 | Elaboração da especificação detalhada com base nos requisitos existentes e na inspeção do protótipo v1.5. | Equipe 3 (minuta para revisão) |
| 30/11/2026 | 0.2 | Atualização de realização e verificação na evolução curricular/OpenAlex. | Minuta para revisão da Equipe 3 |

## 1. Objetivo

Permitir que docentes e gestores de internacionalização consultem informações curriculares, formação acadêmica e titulação, incluindo instituições e países relacionados à trajetória acadêmica, respeitando as permissões do perfil e a disponibilidade dos dados nas fontes autorizadas.

O CDU-01 consolida RF-01 e RF-02. O antigo CDU-02 foi incorporado ao CDU-01 e permanece como referência histórica, não como caso de uso independente. A consulta é exclusivamente de leitura no escopo inicial.

## 2. Atores e abrangência

| Ator | Participação |
| --- | --- |
| AT-01 — Docente | Inicia a consulta de suas próprias informações curriculares. |
| AT-02 — Gestor de Internacionalização | Inicia a consulta institucional, podendo selecionar qualquer docente da instituição, respeitadas as permissões aplicáveis. |

Não há associação direta de AT-05 ou de atores externos a este CDU no diagrama vigente. AT-07 e AT-09 são dependências de obtenção de dados, por meio de INT-01 e INT-03 (indireta), e não participantes de uma interação direta neste fluxo de consulta. A autenticação institucional prevista em INT-05 é uma dependência transversal, condicionada à sua disponibilização.

## 3. Precondições

- O usuário está identificado e possui autorização para consultar informações curriculares conforme seu perfil.
- O sistema dispõe de mecanismo autorizado para consultar ou recuperar os registros curriculares disponíveis.
- Para o fluxo principal, existem dados curriculares acessíveis do docente consultado. A indisponibilidade total ou parcial é tratada na seção 5.

As precondições descrevem o sistema pretendido, não a autenticação fictícia do protótipo.

## 4. Fluxo principal — Consulta curricular

| Passo | Ator / sistema | Ação |
| --- | --- | --- |
| 1 | Ator | Acessa a funcionalidade de consulta curricular. |
| 2 | Sistema | Verifica a autorização e delimita os docentes consultáveis conforme o perfil (RN-08). |
| 3 | AT-02 | Seleciona o docente cujas informações deseja consultar. Para AT-01, aplica-se o fluxo alternativo 5.1. |
| 4 | Sistema | Verifica a autorização sobre o docente selecionado e recupera os dados curriculares disponíveis. |
| 5 | Sistema | Apresenta identificação, formação, titulação, instituições e países relacionados à trajetória acadêmica, bem como demais informações curriculares disponíveis e permitidas. |
| 6 | Ator | Consulta as informações apresentadas. |
| 7 | Ator | Encerra a consulta ou, se AT-02, seleciona outro docente (retorna ao passo 3). |

O fluxo não exige uma nova coleta externa a cada consulta. A estratégia de obtenção, armazenamento e atualização dos dados depende das integrações e das decisões técnicas ainda pendentes.

## 5. Fluxos alternativos e de exceção

Os tratamentos abaixo detalham os requisitos existentes para fins de especificação e teste. A apresentação exata das mensagens e os detalhes de interação do sistema definitivo permanecem sujeitos à validação.

### 5.1 Consulta pelo próprio docente (alternativo ao passo 3)

1. O sistema associa a consulta ao docente identificado (AT-01), sem permitir a seleção de outros docentes.
2. O fluxo retorna ao passo 4, utilizando exclusivamente o registro próprio autorizado.

### 5.2 Informações de formação ou outros campos indisponíveis (passo 5)

1. O sistema apresenta as informações permitidas que estiverem disponíveis.
2. O sistema informa a indisponibilidade dos dados ausentes, sem criar ou preencher informações fictícias no sistema definitivo.
3. O fluxo segue para o passo 6.

### 5.3 Nenhum registro curricular disponível (passo 4)

1. O sistema informa que não há informações curriculares disponíveis para a consulta autorizada.
2. AT-02 pode retornar ao passo 3 e selecionar outro docente; AT-01 pode encerrar a consulta.

### 5.4 Acesso não autorizado (passos 2 ou 4)

1. O sistema impede a consulta à funcionalidade ou ao registro não autorizado, sem divulgar dados restritos.
2. O sistema informa a impossibilidade de acesso.
3. O fluxo é encerrado.

### 5.5 Falha na recuperação das informações (passo 4)

1. O sistema informa que não foi possível recuperar os dados solicitados.
2. O sistema não apresenta informações inventadas como resultado da consulta.
3. O ator pode iniciar uma nova consulta ou encerrá-la. O tratamento técnico de indisponibilidade de fonte e eventual uso de dados previamente armazenados depende da arquitetura definitiva.

## 6. Pós-condições

- Em caso de sucesso, o ator visualiza exclusivamente as informações curriculares autorizadas e disponíveis.
- Os registros curriculares consultados não são alterados, incluídos ou excluídos pela operação.
- As operações relevantes devem observar os requisitos de auditoria do SRS (RNF-06 e RSP-04), conforme critérios institucionais ainda a definir.
- Em caso de falha ou acesso negado, não ocorre divulgação de informações restritas nem alteração dos registros consultados.

## 7. Requisitos e regras relacionados

| Identificador | Relação com o caso de uso |
| --- | --- |
| NEC-01 | Necessidade de consultar informações curriculares e trajetória dos docentes. |
| F-01 / RF-01 | Consulta das informações curriculares. |
| F-02 / RF-02 | Consulta de formação e titulação, instituições e países. |
| RI-01 a RI-04 | Acesso, apresentação das informações, mecanismos de consulta compatíveis e mensagens de retorno. |
| RI-06 | Obtenção de informações curriculares por mecanismos autorizados. |
| RD-01 a RD-03 | Dados curriculares, formação, titulação, instituições e identificação da origem. |
| RN-08 | Consulta conforme as permissões atribuídas; regra proposta. |
| RN-09 | Responsabilidade da fonte oficial sobre atualização curricular; regra a definir. Não implica atualização neste CDU. |
| INT-01 | Integração institucional com Lattes/CNPq, condicionada à autorização e viabilidade. |
| INT-03 | Dados cadastrais e vínculos docentes; dependência indireta de RF-01. |
| INT-05 | Autenticação institucional, caso disponibilizada; dependência transversal. |
| RPD-01 a RPD-03, RPD-06 e RPD-07 | Respeito às fontes oficiais, acesso autorizado, condições de integração, proteção de dados e diretrizes tecnológicas institucionais. |

### 7.1 Requisitos não funcionais e segurança

Aplicam-se especialmente RNF-01 a RNF-03 (usabilidade e mensagens), RNF-04 a RNF-07 (segurança e auditoria), RNF-08 a RNF-10 (privacidade e origem dos dados pessoais), RNF-11 e RNF-13 (integridade e rastreabilidade), RNF-15 a RNF-19 (disponibilidade, manutenção, documentação de integrações, compatibilidade e acessibilidade). RSP-01, RSP-02 e RSP-04 a RSP-07 complementam a identificação, autorização, auditoria, proteção, origem e retenção dos dados.

As definições, metas e critérios de verificação permanecem no SRS; esta seleção indica aplicabilidade ao CDU, sem criar requisitos ou alterar a matriz vigente.

## 8. Representação no protótipo v1.6

**Situação de realização:** parcial. Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. CDU-01 e CDU-03 compartilham a aba Currículo e produção científica, sem fusão formal. Nove entradas de navegação representam dez CDUs de interface; CDU-18 e CDU-19 são processos.

| Elemento | Implementação observada |
| --- | --- |
| Menu e tela | Currículo e produção científica; seção curricular compartilhada com CDU-03. |
| Seleção | AT-01: docente de exemplo próprio; AT-02: seleção compartilhada dos docentes disponíveis. |
| Dados | JSON curricular v1.1; base esperada 5 docentes, 6 formações e 16 produções curriculares. |
| Formação e titulação | Nível, curso, instituição, país, anos e situação conforme disponibilidade; titulação curricular ou cadastral identificada. |
| Ausência de dados | Preserva lacunas e origem; fallback demonstrativo se JSON indisponível. |
| Permissões | Simulação no navegador; dados publicados não são protegidos por autorização real. |

JSON curricular público v1.1 e científico OpenAlex v1.0 são gerados no runner; não estão versionados neste snapshot. Sem JSON curricular, há fallback explicitamente demonstrativo. Chave OPENALEX_API_KEY via Secrets; navegador não consulta a API. Dados públicos não são protegidos pelo login fictício.

### 8.1 Referências de implementação

- [Processador curricular](../../Prot%C3%B3tipo/scripts/processar-curriculos.mjs).
- [Workflow de deploy](../../.github/workflows/deploy.yml).

- [Script do CDU-01](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-01-curriculo/script.js).
- [Dados demonstrativos](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/dados-demonstrativos.js).
- [Navegação e funções compartilhadas](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/navegacao.js).
- [Suíte de regressão offline](../../Prot%C3%B3tipo/tests/serciente.test.cjs).

A documentação visual e os wireframes serão tratados na etapa de documentação do protótipo. Não há captura de tela nova anexada a este documento.

## 9. Critérios de aceitação e verificação

Os critérios normativos de RF-01 e RF-02 permanecem no SRS: AT-02 deve consultar as informações curriculares, formação e titulação disponíveis de qualquer docente autorizado, sem comandos de inclusão, edição ou exclusão. AT-01 consulta apenas dados próprios. Os cenários abaixo operacionalizam esses critérios e os requisitos relacionados; não são novos requisitos nem resultados de testes executados nesta etapa.

| Cenário | Resultado esperado | Evidência / situação |
| --- | --- | --- |
| Consulta própria por AT-01 | Apenas os dados próprios autorizados são apresentados. | Filtragem por perfil constatada no código; teste específico de conteúdo e autorização real pendente. |
| Consulta por AT-02 | Permite selecionar docentes e exibe as respectivas informações disponíveis. | Seletor e renderização constatados no código; teste de todas as seleções em navegador pendente. |
| Formação disponível | Nível, instituição, país e titulação são apresentados conforme os registros disponíveis. | Estrutura da tela e dados de exemplo inspecionados; verificação detalhada pendente. |
| Formação indisponível | Preserva dados disponíveis e sinaliza ausência de formação. | Ramo de tabela vazia e exemplo correspondente constatados no código; teste específico pendente. |
| Consulta sem registros ou falha de recuperação | Informa a indisponibilidade sem preencher dados inexistentes. | Tratamento pretendido; fallback demonstrativo explicitado; falhas de integração institucional ainda pendentes. |
| Operações de manutenção | Nenhum comando de inclusão, edição ou exclusão é disponibilizado na consulta. | Inspeção da tela gerada pelo código; verificação de autorização real pendente. |
| Perfil sem autorização | Impede acesso à funcionalidade e aos dados restritos. | Restrição de menu demonstrativa; autorização efetiva pendente. |
| Origem dos dados | É possível identificar a fonte curricular autorizada, conforme RD-03 e RNF-13. | Origem curricular registrada no contrato; integração Lattes oficial e validação de produção pendentes. |

**Evidência atual:** Testes locais nesta revisão (Node.js v22.16.0): 9/9 testes OpenAlex com mocks e regressão frontend (7 mensagens OK) aprovados; suíte curricular bloqueada por ausência de SAXES (ERR_MODULE_NOT_FOUND). Logs completos do Actions e teste visual não disponíveis. A suíte frontend inclui asserções de seleção, consulta unificada, formação ausente e restrição demonstrativa. A origem do XML autorizado é institucional, mas não se trata de exportação oficial do CNPq.

## 10. Pendências e validação

- Confirmar acesso autorizado ao Lattes e aos sistemas acadêmicos (SRS PQ-02 e PQ-14).
- Confirmar permissões, políticas de privacidade e tratamento de dados curriculares (SRS PQ-08 e PQ-09).
- Definir eventual atualização de informações pelo docente (SRS PQ-10), sem incorporar operações de escrita ao CDU-01 no escopo inicial.
- Validar conteúdo, granularidade, origem e disponibilidade das informações com as partes interessadas.
- Realizar verificação funcional e visual dos cenários, incluindo acessibilidade e compatibilidade.
- Submeter os fluxos detalhados à revisão da equipe e à validação institucional. A elaboração desta minuta não constitui homologação.

## 11. Referências documentais

- [Visão da Demanda](../Vis%C3%A3o%20de%20Demanda.md), v1.9 — NEC-01 e escopo inicial.
- [Especificação de Requisito de Software](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), v0.8 — seções 3.1, 3.2.1, 3.2.9, 3.3.1, 3.5 a 3.9, 4, 5 e Apêndice B.
- [Matriz de Rastreabilidade](../Matriz_de_Rastreabilidade.md), v0.8 — relações e evidências atualizadas.
- [Diagrama de Casos de Uso](../UML/Diagrama%20de%20Casos%20de%20Uso.puml) — associações de AT-01 e AT-02 ao CDU-01.
- Relatório de transferência de conhecimento técnico e acadêmico v1.5 — evidências e limitações do protótipo, documento fornecido à revisão.
