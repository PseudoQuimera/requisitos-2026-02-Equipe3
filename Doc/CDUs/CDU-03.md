# CDU-03 — Consultar publicações científicas e colaborações identificáveis

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Versão:** 0.1  
**Módulo:** M02 — Produção Científica (interface com M03)  
**Prioridade:** Essencial (RF-03)  
**Escopo:** Inicial  
**Situação:** Especificação preliminar; validação institucional pendente.  
**Referências de versão:** Visão da Demanda v1.8, SRS v0.7 e protótipo v1.5.

## Histórico de versões

| Data | Versão | Descrição | Responsável |
| --- | --- | --- | --- |
| 30/11/2026 | 0.1 | Elaboração da especificação detalhada com base nos requisitos existentes e na inspeção do protótipo v1.5. | Equipe 3 (minuta para revisão) |

## 1. Objetivo

Consultar produções científicas e coautorias e afiliações identificáveis nos metadados, incluindo artigos, livros, capítulos, trabalhos em eventos e categorias aprovadas. RF-06, F-06 e CDU-06 foram incorporados ao RF-03, F-03 e CDU-03. Não contempla cadastro de colaborações, projetos ou parcerias sem produção registrada, nem classificação internacional do RF-04 excluído.

## 2. Atores e abrangência

| Ator / participante | Participação |
| --- | --- |
| AT-01 — Docente | consulta apenas suas produções. |
| AT-02 — Gestor de Internacionalização | consulta institucional, sem escrita. |

As associações de atores do diagrama vigente são preservadas. Dependências técnicas ou responsabilidades internas não acrescentam novos atores ao modelo. INT-05 é dependência transversal dos acessos humanos, condicionada à disponibilização institucional.

## 3. Precondições

- O usuário está identificado e autorizado.
- Existem registros acessíveis de produção para o fluxo principal; a disponibilidade de metadados depende da fonte.

Estas condições descrevem o sistema pretendido, não garantias oferecidas pelo protótipo.

## 4. Fluxo principal

| Passo | Ator / sistema | Ação |
| --- | --- | --- |
| 1 | Ator | Acessa a consulta de publicações. |
| 2 | Sistema | Verifica o perfil e delimita o conjunto de registros autorizados. |
| 3 | Sistema | Apresenta os filtros disponíveis e a lista inicial. |
| 4 | Ator | Seleciona filtros por docente (AT-02), tipo, ano, periódico ou editora, quando disponíveis. |
| 5 | Sistema | Recupera as produções correspondentes e apresenta título, tipo, ano, identificação de publicação e demais dados disponíveis. |
| 6 | Sistema | Apresenta coautorias e afiliações associadas a cada produção, quando identificáveis. |
| 7 | Ator | Consulta os resultados; pode alterar ou limpar os filtros e retornar ao passo 4. |

## 5. Fluxos alternativos e de exceção

Os tratamentos detalham os requisitos existentes como minuta para revisão. A política de tratamento, as mensagens e os detalhes operacionais não definidos no SRS permanecem sujeitos à validação; não constituem novos requisitos homologados.

### 5.1 Consulta própria (passos 2–4)

AT-01 tem o conjunto restrito ao próprio docente; a seleção de outro docente não é permitida.

### 5.2 Metadados ausentes (passos 5–6)

Exibir os campos disponíveis e sinalizar as lacunas; não inferir inexistência de colaboração nem preencher autores ou afiliações.

### 5.3 Sem resultados (passo 5)

Informar que nenhum registro corresponde aos filtros; permitir ajustar os critérios.

### 5.4 Acesso negado ou recuperação indisponível (passos 2 ou 5)

Impedir divulgação não autorizada ou comunicar a falha; permitir nova consulta autorizada.

## 6. Pós-condições

- Os registros são apresentados conforme a autorização e os filtros, sem alteração das produções.
- A ausência de metadados permanece identificada; não implica inexistência de colaboração.

## 7. Requisitos e regras relacionados

| Identificador | Relação com o caso de uso |
| --- | --- |
| NEC-02, NEC-04 | Produção científica e colaborações. |
| F-03 / RF-03; F-06 / RF-06 | Consulta e incorporação histórica. |
| RI-01 a RI-04, RI-07 | Acesso, filtros, mensagens e fontes científicas. |
| RD-04 a RD-06, RD-09 | Atributos, múltiplos docentes, duplicidades e metadados. |
| RN-03, RN-07, RN-08 | Deduplicação e vínculo temporal ainda a definir; permissões propostas. |
| RF-18, INT-01, INT-02 | Dependências de alimentação; fontes autorizadas, não atores diretos deste CDU. |

### 7.1 Requisitos não funcionais e segurança

RNF-01 a RNF-04, RNF-08 a RNF-13, RNF-15 a RNF-19; RSP-02, RSP-05. RNF-12 aplica-se à obtenção dos dados, não a uma deduplicação durante a consulta.

A seleção acima indica aplicabilidade proposta. Definições, critérios normativos e metas permanecem no SRS; não altera a matriz vigente.

## 8. Representação no protótipo v1.5

**Situação de realização:** demonstrativa.
A tela Publicações científicas utiliza os arrays `P`, `C` e `D`; `ps()` delimita as produções por perfil. O gestor possui filtro por docente; ambos possuem tipo e ano (2022–2025), além de Limpar filtros. A tabela exibe título, docente, tipo, ano, periódico/editora e instituições e países relacionados. A associação de `C` usa o identificador da produção e o docente. Periódico/editora é exibido, mas não filtrável. Nomes de coautores não são apresentados. Metadados indisponíveis e ausência de resultados têm mensagens próprias. Não há integração científica real, prova de titularidade ou deduplicação homologada.

### 8.1 Referências de implementação

- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-03-publicacoes/script.js).
- [Recurso compartilhado — dados-demonstrativos.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/dados-demonstrativos.js).
- [Recurso compartilhado — navegacao.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/navegacao.js).
- [Suíte de regressão offline](../../Prot%C3%B3tipo/tests/serciente.test.cjs).

Não há nova captura de tela anexada. A documentação visual será tratada na etapa própria; os CDUs de processo não possuem telas independentes.

## 9. Critérios de aceitação e verificação

O critério normativo permanece no RF-03 do SRS. Os cenários seguintes detalham sua verificação e distinguem inspeção, asserções offline e lacunas.

| Cenário | Resultado esperado | Evidência e situação na v1.5 |
| --- | --- | --- |
| Consulta própria e institucional | Restrição real de registros por perfil. | Inspeção da lógica; suíte verifica menu e cabeçalho, não todos os registros. |
| Filtros e ausência de resultados | Aplicar filtros disponíveis, inclusive periódico/editora quando disponível. | Tipo, ano e docente inspecionados; outros filtros ausentes; teste detalhado pendente. |
| Coautorias e metadados | Exibir coautorias e afiliações, indicando ausência. | Instituições/países e mensagem inspecionados; nomes de coautores ausentes. |
| Somente leitura | Nenhuma manutenção de produções ou colaborações. | Inspeção; autorização real pendente. |

A suíte offline utiliza VM, mocks de DOM, armazenamento e fetch, e temporizadores controlados. O relatório de transferência registra execução bem-sucedida; as asserções citadas são as existentes no código. Nenhum novo teste foi executado para esta especificação. Testes offline não comprovam navegação visual, segurança ou integração institucional real.

## 10. Pendências e validação

- PQ-02, PQ-03, PQ-05 e PQ-15: fontes, duplicidades e vínculo temporal.
- PQ-08 e PQ-09: autorização e privacidade.
- Validar categorias, filtros e metadados; testar consultas e integração autorizada.
- Submeter a minuta à revisão da equipe e validação institucional.

## 11. Referências documentais

- [Visão da Demanda](../Vis%C3%A3o%20de%20Demanda.md), v1.8 — necessidades e escopo.
- [Especificação de Requisito de Software](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), v0.7 — 3.2.2, 3.3.2 e 3.3.3, seções 4 e 5 e Apêndice B.
- [Matriz de Rastreabilidade](../Matriz_de_Rastreabilidade.md), v0.6 — atualização posterior prevista.
- [Diagrama de Casos de Uso](../UML/Diagrama%20de%20Casos%20de%20Uso.puml) — associações vigentes.
- [Índice dos CDUs](README.md) — especificações relacionadas.
- Relatório de transferência de conhecimento técnico e acadêmico v1.5 — documento fornecido à revisão; não se presume que esteja arquivado no repositório.
