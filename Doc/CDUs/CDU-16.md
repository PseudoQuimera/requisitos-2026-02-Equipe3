# CDU-16 — Consultar situação das integrações

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Versão:** 0.2  
**Módulo:** M06 — Qualidade e Integrações  
**Prioridade:** Importante (RF-16)  
**Escopo:** Inicial  
**Situação:** Especificação preliminar; validação institucional pendente.  
**Referências de versão:** Visão da Demanda v1.9, SRS v0.8 e protótipo v1.6.

## Histórico de versões

| Data | Versão | Descrição | Responsável |
| --- | --- | --- | --- |
| 30/11/2026 | 0.1 | Elaboração da especificação detalhada com base nos requisitos existentes e na inspeção do protótipo v1.5. | Equipe 3 (minuta para revisão) |
| 30/11/2026 | 0.2 | Atualização de realização e verificação na evolução curricular/OpenAlex. | Minuta para revisão da Equipe 3 |

## 1. Objetivo

Consultar a situação das integrações externas, atualizações realizadas e falhas identificadas. O sistema pretendido deve permitir distinguir operações concluídas e com falha; não exige que a consulta dispare uma coleta real.

## 2. Atores e abrangência

| Ator / participante | Participação |
| --- | --- |
| AT-05 — Administrador do Sistema | consulta situação e histórico técnico das integrações. Não exerce governança metodológica. |

As associações de atores do diagrama vigente são preservadas. Dependências técnicas ou responsabilidades internas não acrescentam novos atores ao modelo. INT-05 é dependência transversal dos acessos humanos, condicionada à disponibilização institucional.

## 3. Precondições

- Administrador identificado e autorizado.
- Mecanismo de acompanhamento de integrações previsto; registros de processamento disponíveis para o fluxo principal.

Estas condições descrevem o sistema pretendido, não garantias oferecidas pelo protótipo.

## 4. Fluxo principal

| Passo | Ator / sistema | Ação |
| --- | --- | --- |
| 1 | AT-05 | Acessa a situação das integrações. |
| 2 | Sistema | Verifica autorização administrativa. |
| 3 | Sistema | Recupera a situação das integrações e registros de processamento disponíveis. |
| 4 | Sistema | Apresenta identificação da integração, situação, última execução e resultados/falhas registrados. |
| 5 | AT-05 | Consulta o histórico e identifica as operações concluídas ou com falha. |
| 6 | AT-05 | Encerra ou consulta novamente quando necessário. |

## 5. Fluxos alternativos e de exceção

Os tratamentos detalham os requisitos existentes como minuta para revisão. A política de tratamento, as mensagens e os detalhes operacionais não definidos no SRS permanecem sujeitos à validação; não constituem novos requisitos homologados.

### 5.1 Integração não configurada (passo 4)

Informar situação não configurada, sem apresentar execução inexistente.

### 5.2 Sem histórico ou dados parciais (passo 3)

Indicar ausência de informações disponíveis; não presumir sucesso ou falha.

### 5.3 Falha registrada (passos 4–5)

Exibir situação e informações de erro permitidas, sem expor credenciais ou detalhes sensíveis.

### 5.4 Falha na consulta ou acesso negado (passos 2–3)

Comunicar impossibilidade de acesso ou recuperação, sem divulgar informações restritas.

## 6. Pós-condições

- Administrador visualiza informações técnicas autorizadas; consulta não altera integrações ou dados.
- Acompanhamento real depende da produção e persistência dos registros.

## 7. Requisitos e regras relacionados

| Identificador | Relação com o caso de uso |
| --- | --- |
| NEC-07 / F-17 / RF-16 | Consulta da situação das integrações; F-17 é a correspondência histórica. |
| RI-01, RI-02, RI-04 | Acesso, apresentação e mensagens. |
| RD-13 a RD-15 | Origem, histórico e auditoria. |
| INT-06 a INT-08 | Resultados, falhas e última atualização. |
| RF-15, RF-18, RF-19 | Metadados e processos acompanhados. |
| RF-20 / CDU-20 | Configuração independente; não transforma consulta em execução real. |
| RN-08 | Permissões. |

### 7.1 Requisitos não funcionais e segurança

RNF-01, RNF-03 a RNF-07, RNF-11, RNF-13, RNF-15 a RNF-19; RSP-02, RSP-04 e RSP-07.

A seleção acima indica aplicabilidade proposta. Definições, critérios normativos e metas permanecem no SRS; não altera a matriz vigente.

## 8. Representação no protótipo v1.6

**Situação de realização:** demonstrativa.
A tabela lista Lattes/CNPq, bases científicas, sistemas acadêmicos e autenticação institucional como Não configurada, com última execução ausente. A frase da interface “Nenhuma integração foi implementada neste protótipo” é imprecisa para o projeto completo: existe o coletor externo EURAXESS, mas não há integração real com os controles desta tela. A referência legada P-05 não identifica premissa numerada no SRS atual.
Os controles compartilhados permitem Simular execução e Simular falha para CDU-18/19 após salvar a configuração local no CDU-20. São extensões demonstrativas: não acessam fontes nem logs reais. Durante aproximadamente 1,8 s exibem progresso indeterminado e bloqueiam repetição do mesmo processo; processos distintos podem coexistir. A origem é capturada no início; o histórico `runs` é atualizado ao final, compartilhado com CDU-15, e perdido na recarga. Uma falha simulada não prova uma falha de rede. O estado técnico real de Actions não é consultado.

**Impacto da evolução curricular:** O processamento curricular e o coletor OpenAlex executam no Actions; o artefato de revisão não é acessível pela tela CDU-16. Monitoramento persistente não implementado.

### 8.1 Referências de implementação

- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-16-integracoes/script.js).
- [Recurso compartilhado — coletas-simuladas.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/coletas-simuladas.js).
- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-20-configuracao-coleta/script.js).
- [coletor.yml](../../.github/workflows/coletor.yml).
- [Suíte de regressão offline](../../Prot%C3%B3tipo/tests/serciente.test.cjs).

Não há nova captura de tela anexada. A documentação visual será tratada na etapa própria; os CDUs de processo não possuem telas independentes.

## 9. Critérios de aceitação e verificação

O critério normativo permanece no RF-16 do SRS. Os cenários seguintes detalham sua verificação e distinguem inspeção, asserções offline e lacunas.

| Cenário | Resultado esperado | Evidência e situação na v1.6 |
| --- | --- | --- |
| Acesso administrativo | Somente AT-05 consulta situação técnica. | Suíte verifica menu/cabeçalho; autenticação e autorização reais pendentes. |
| Identificação de situação e falhas | Consultar histórico real e distinguir resultados. | Tabela e histórico simulados; suíte verifica falha simulada no CDU-16. |
| Estado de execução | Acompanhar processamento conforme registro real. | Suíte verifica continuidade de carregamento entre CDU-20 e CDU-16; sem integração real. |
| Ausência de configuração | Informar indisponibilidade sem inventar execução. | Código inspecionado; teste de monitoramento real pendente. |

A suíte offline utiliza VM, mocks de DOM, armazenamento e fetch, e temporizadores controlados. O relatório de transferência registra execução bem-sucedida; as asserções citadas são as existentes no código. Nenhum novo teste foi executado para esta especificação. Testes offline não comprovam navegação visual, segurança ou integração institucional real.

## 10. Pendências e validação

- PQ-02, PQ-03, PQ-12 e PQ-14: integrações e fontes autorizadas.
- PQ-08 e PQ-09: acesso técnico e proteção dos registros.
- Definir acompanhamento real, retenção e dados de falhas.
- Avaliar correção da mensagem genérica e referência P-05 somente em etapa de código autorizada.
- Submeter a minuta à revisão da equipe e validação institucional.

## 11. Referências documentais

- [Visão da Demanda](../Vis%C3%A3o%20de%20Demanda.md), v1.9 — necessidades e escopo.
- [Especificação de Requisito de Software](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), v0.8 — 3.2.6, 3.3.5 e 3.8, seções 4 e 5 e Apêndice B.
- [Matriz de Rastreabilidade](../Matriz_de_Rastreabilidade.md), v0.8 — realização e evidências atualizadas.
- [Diagrama de Casos de Uso](../UML/Diagrama%20de%20Casos%20de%20Uso.puml) — associações vigentes.
- [Índice dos CDUs](README.md) — especificações relacionadas.
- Relatório de transferência de conhecimento técnico e acadêmico v1.5 — documento fornecido à revisão; não se presume que esteja arquivado no repositório.
