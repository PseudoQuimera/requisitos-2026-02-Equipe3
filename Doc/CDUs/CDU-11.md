# CDU-11 — Gerar relatórios

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Versão:** 0.2  
**Módulo:** M05 — Indicadores e Relatórios  
**Prioridade:** Essencial (RF-11)  
**Escopo:** Inicial  
**Situação:** Especificação preliminar; validação institucional pendente.  
**Referências de versão:** Visão da Demanda v1.9, SRS v0.8 e protótipo v1.6.

## Histórico de versões

| Data | Versão | Descrição | Responsável |
| --- | --- | --- | --- |
| 30/11/2026 | 0.1 | Elaboração da especificação detalhada com base nos requisitos existentes e na inspeção do protótipo v1.5. | Equipe 3 (minuta para revisão) |
| 30/11/2026 | 0.2 | Atualização de realização e verificação na evolução curricular/OpenAlex. | Minuta para revisão da Equipe 3 |

## 1. Objetivo

Gerar relatórios consolidados de produção científica e internacionalização com filtros disponíveis e exportação em formatos previamente definidos. Os formatos e o conteúdo definitivo dependem de validação.

## 2. Atores e abrangência

| Ator / participante | Participação |
| --- | --- |
| AT-02 — Gestor de Internacionalização | gera relatórios e exporta informações autorizadas; sem manutenção de dados ou definições metodológicas. |

As associações de atores do diagrama vigente são preservadas. Dependências técnicas ou responsabilidades internas não acrescentam novos atores ao modelo. INT-05 é dependência transversal dos acessos humanos, condicionada à disponibilização institucional.

## 3. Precondições

- Gestor identificado e autorizado.
- Dados e critérios de relatório disponíveis; formato de exportação aprovado para o fluxo de exportação.

Estas condições descrevem o sistema pretendido, não garantias oferecidas pelo protótipo.

## 4. Fluxo principal

| Passo | Ator / sistema | Ação |
| --- | --- | --- |
| 1 | AT-02 | Acessa a funcionalidade de relatórios. |
| 2 | Sistema | Verifica a autorização e disponibiliza os filtros e opções permitidos. |
| 3 | AT-02 | Seleciona os critérios de consulta. |
| 4 | Sistema | Recupera os registros autorizados e gera o relatório consolidado correspondente. |
| 5 | AT-02 | Consulta o relatório e solicita exportação, se desejar. |
| 6 | Sistema | Gera o arquivo no formato definido, mantendo somente informações autorizadas. |
| 7 | AT-02 | Obtém o arquivo ou ajusta os filtros para uma nova consulta. |

## 5. Fluxos alternativos e de exceção

Os tratamentos detalham os requisitos existentes como minuta para revisão. A política de tratamento, as mensagens e os detalhes operacionais não definidos no SRS permanecem sujeitos à validação; não constituem novos requisitos homologados.

### 5.1 Sem dados (passo 4)

Informar ausência de registros para os filtros; permitir revisão dos critérios.

### 5.2 Campos indisponíveis (passo 4)

Indicar lacunas e não inventar dados.

### 5.3 Consulta sem exportação (passo 5)

Encerrar ou ajustar os critérios sem gerar arquivo.

### 5.4 Falha de geração/exportação (passos 4 ou 6)

Informar falha, sem declarar arquivo gerado; permitir nova tentativa.

### 5.5 Acesso não autorizado (passo 2 ou 6)

Bloquear consulta ou exportação de informações restritas.

## 6. Pós-condições

- Relatório disponível para consulta e, se solicitado com sucesso, arquivo efetivamente gerado.
- Dados de origem e definições permanecem inalterados; exportação respeita autorização.

## 7. Requisitos e regras relacionados

| Identificador | Relação com o caso de uso |
| --- | --- |
| NEC-06 / F-11 / RF-11 | Geração e exportação. |
| RI-01 a RI-04 | Acesso, filtros e mensagens. |
| RD-04 a RD-05, RD-08 a RD-10, RD-12 | Dados de produção, internacionalização e indicadores conforme relatório aprovado. |
| RN-03 a RN-08 | Critérios de dados e indicadores quando aplicáveis; permissões. |
| RSP-08 | Proteção na exportação. |
| RF-10 | Consulta de indicadores relacionada, sem exigir chamada a outro CDU para todo relatório. |

### 7.1 Requisitos não funcionais e segurança

RNF-01 a RNF-06, RNF-08 a RNF-11, RNF-13, RNF-14 (quando houver indicadores), RNF-15, RNF-16, RNF-18 e RNF-19.

A seleção acima indica aplicabilidade proposta. Definições, critérios normativos e metas permanecem no SRS; não altera a matriz vigente.

## 8. Representação no protótipo v1.6

**Situação de realização:** demonstrativa.
A tela usa `P`, filtro `fl.rt` por tipo de produção e tabela de docente, título, tipo, ano e periódico/editora. O cabeçalho contém ainda Instituições e países identificados, mas as linhas têm cinco valores para seis colunas; a coluna não é preenchida. O botão Exportar CSV apenas mostra toast de exportação simulada com a quantidade de linhas. Não gera, baixa ou inspeciona arquivo CSV. Não há relatórios consolidados de todas as dimensões de internacionalização. Os registros são fictícios.

**Impacto da evolução curricular:** Os relatórios continuam utilizando dados de exemplo; não integram o catálogo OpenAlex ou a base curricular processada. CSV permanece simulado.

### 8.1 Referências de implementação

- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-11-relatorios/script.js).
- [Recurso compartilhado — dados-demonstrativos.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/dados-demonstrativos.js).
- [Recurso compartilhado — navegacao.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/navegacao.js).
- [Suíte de regressão offline](../../Prot%C3%B3tipo/tests/serciente.test.cjs).

Não há nova captura de tela anexada. A documentação visual será tratada na etapa própria; os CDUs de processo não possuem telas independentes.

## 9. Critérios de aceitação e verificação

O critério normativo permanece no RF-11 do SRS. Os cenários seguintes detalham sua verificação e distinguem inspeção, asserções offline e lacunas.

| Cenário | Resultado esperado | Evidência e situação na v1.6 |
| --- | --- | --- |
| Geração filtrada | Relatório corresponde aos filtros e dados autorizados. | Tabela e filtro de tipo inspecionados; suíte verifica menu/cabeçalho apenas. |
| Exportação | Gerar e obter arquivo no formato aprovado, com conteúdo correto. | Não implementada; toast não comprova geração. |
| Consistência de colunas | Campos e linhas correspondem ao relatório. | Divergência de seis cabeçalhos para cinco valores identificada. |
| Restrição de dados | Somente dados autorizados são consultados e exportados. | Menu demonstrativo; teste real de controle de acesso e arquivo pendente. |

A suíte offline utiliza VM, mocks de DOM, armazenamento e fetch, e temporizadores controlados. O relatório de transferência registra execução bem-sucedida; as asserções citadas são as existentes no código. Nenhum novo teste foi executado para esta especificação. Testes offline não comprovam navegação visual, segurança ou integração institucional real.

## 10. Pendências e validação

- Validar formatos, campos, filtros e regras de exportação com a equipe e DRI.
- PQ-07, PQ-08 e PQ-09: indicadores, permissões e privacidade.
- Registrar divergência da tabela para futura correção autorizada.
- Testar arquivos efetivamente gerados quando a funcionalidade real existir.
- Submeter a minuta à revisão da equipe e validação institucional.

## 11. Referências documentais

- [Visão da Demanda](../Vis%C3%A3o%20de%20Demanda.md), v1.9 — necessidades e escopo.
- [Especificação de Requisito de Software](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), v0.8 — 3.2.5, 3.3 e 3.7, seções 4 e 5 e Apêndice B.
- [Matriz de Rastreabilidade](../Matriz_de_Rastreabilidade.md), v0.8 — realização e evidências atualizadas.
- [Diagrama de Casos de Uso](../UML/Diagrama%20de%20Casos%20de%20Uso.puml) — associações vigentes.
- [Índice dos CDUs](README.md) — especificações relacionadas.
- Relatório de transferência de conhecimento técnico e acadêmico v1.5 — documento fornecido à revisão; não se presume que esteja arquivado no repositório.
