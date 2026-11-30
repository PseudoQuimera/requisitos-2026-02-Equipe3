# CDU-03 — Consultar publicações científicas e colaborações identificáveis

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Versão:** 0.2  
**Módulo:** M02 — Produção Científica (interface com M03)  
**Prioridade:** Essencial (RF-03)  
**Escopo:** Inicial  
**Situação:** Especificação preliminar; validação institucional pendente.  
**Referências de versão:** Visão da Demanda v1.9, SRS v0.8 e protótipo v1.6.

## Histórico de versões

| Data | Versão | Descrição | Responsável |
| --- | --- | --- | --- |
| 30/11/2026 | 0.1 | Elaboração da especificação detalhada com base nos requisitos existentes e na inspeção do protótipo v1.5. | Equipe 3 (minuta para revisão) |
| 30/11/2026 | 0.2 | Atualização de realização e verificação na evolução curricular/OpenAlex; refinamento de consulta por fonte e links externos. | Minuta para revisão da Equipe 3 |

## 1. Objetivo

Consultar produções científicas e coautorias e afiliações identificáveis nos metadados, incluindo artigos, livros, capítulos, trabalhos em eventos e categorias aprovadas. RF-06, F-06 e CDU-06 foram incorporados ao RF-03, F-03 e CDU-03. Não contempla cadastro de colaborações, projetos ou parcerias sem produção registrada, nem classificação internacional do RF-04 excluído. Como refinamento proposto do RF-03, identificar fontes e possibilitar acesso por links externos às publicações e versões abertas quando disponíveis, sem hospedar conteúdo integral.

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
| 3 | Sistema | Apresenta fontes distintas, filtros disponíveis e registros previamente processados. |
| 4 | Ator | Seleciona filtros por docente (AT-02), tipo, ano, periódico ou editora, quando disponíveis. |
| 5 | Sistema | Recupera as produções correspondentes e apresenta título, tipo, ano, identificação de publicação e demais dados disponíveis. |
| 6 | Sistema | Apresenta coautorias e afiliações associadas a cada produção, quando identificáveis. |
| 7 | Ator | Consulta os resultados; pode alterar ou limpar os filtros e retornar ao passo 4. |
| 8 | Ator / sistema | Quando disponível, seleciona link para a publicação original, versão aberta ou registro externo; sistema direciona à fonte. |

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

### 5.5 Links e fonte externa (passos 5–8)

Sem endereço válido, não oferecer link; acesso integral depende da fonte. Se a coleta externa estiver indisponível, inconclusiva, não localizada, sem produções ou não habilitada, informar o estado disponível sem confundi-lo com inexistência de produção. Consulta curricular continua independente; não disparar consulta à API pelo navegador.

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

## 8. Representação no protótipo v1.6

**Situação de realização:** parcial. CDU-01 e CDU-03 compartilham a aba Currículo e produção científica, sem fusão formal. Nove entradas de navegação representam dez CDUs de interface; CDU-18 e CDU-19 são processos. Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. Fontes Lattes e OpenAlex apresentadas separadamente; sem deduplicação consolidada. Links externos para publicação original, versão aberta e registro OpenAlex quando disponíveis; sem hospedagem de textos integrais. Afiliação não equivale a nacionalidade ou parceria institucional. OpenAlex: integração real pela API oficial, pesquisa de autores evidenciada; identidade inconclusiva para o docente real, três candidatos não vinculados. Recuperação paginada de produções implementada e testada com respostas simuladas, ainda sem validação real.

O catálogo externo utiliza cards, pesquisa título/autor/veículo, seleção de docente pelo gestor, tipo/ano, limpeza, contagem e paginação de 12 registros. Pode exibir DOI, licença, afiliações, países, fonte e data; não garante texto integral. Não há filtro independente por editora/periódico estruturado, apenas pesquisa textual por veículo no catálogo externo. JSON curricular público v1.1 e científico OpenAlex v1.0 são gerados no runner; não estão versionados neste snapshot. Sem JSON curricular, há fallback explicitamente demonstrativo. Chave OPENALEX_API_KEY via Secrets; navegador não consulta a API. Dados públicos não são protegidos pelo login fictício. Evidência fornecida: revisao-openalex(2).json, 30/11/2026 09:03:28.070 UTC; IDs 1–4 nao_habilitado, ID 6 inconclusivo, três candidatos, buscaLimitada=false. Não comprova inexistência do autor, recuperação real de obras ou conclusão do deploy.

### 8.1 Referências de implementação

- [Processador curricular](../../Prot%C3%B3tipo/scripts/processar-curriculos.mjs).
- [Workflow de deploy](../../.github/workflows/deploy.yml).
- [Coletor OpenAlex](../../Prot%C3%B3tipo/scripts/coletar-openalex.mjs).
- [Integração OpenAlex](../../Prot%C3%B3tipo/scripts/INTEGRACAO-OPENALEX.md).

- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-03-publicacoes/script.js).
- [Recurso compartilhado — dados-demonstrativos.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/dados-demonstrativos.js).
- [Recurso compartilhado — navegacao.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/navegacao.js).
- [Suíte de regressão offline](../../Prot%C3%B3tipo/tests/serciente.test.cjs).

Não há nova captura de tela anexada. A documentação visual será tratada na etapa própria; os CDUs de processo não possuem telas independentes.

## 9. Critérios de aceitação e verificação

O critério normativo permanece no RF-03 do SRS. Os cenários seguintes detalham sua verificação e distinguem inspeção, asserções offline e lacunas.

| Cenário | Resultado esperado | Evidência e situação na v1.6 |
| --- | --- | --- |
| Consulta própria e institucional | Restrição real de registros por perfil. | Inspeção da lógica; suíte verifica menu e cabeçalho, não todos os registros. |
| Filtros e ausência de resultados | Aplicar filtros disponíveis, inclusive periódico/editora quando disponível. | Regressão com mocks de filtro e paginação; pesquisa por veículo no catálogo externo; filtro estruturado por editora pendente. |
| Coautorias e metadados | Exibir coautorias e afiliações, indicando ausência. | Contrato OpenAlex suporta autores e afiliações, com mocks; validação real pendente. |
| Acesso externo | Exibir links válidos disponíveis, sem hospedar texto integral. | Normalização testada com mocks; links reais pendentes. |
| Identidade inconclusiva | Não atribuir obras sem confirmação. | Artefato real conferido; três candidatos não associados. |
| Somente leitura | Nenhuma manutenção de produções ou colaborações. | Inspeção; autorização real pendente. |

**Evidência atual:** Testes locais nesta revisão (Node.js v22.16.0): 9/9 testes OpenAlex com mocks e regressão frontend (7 mensagens OK) aprovados; suíte curricular bloqueada por ausência de SAXES (ERR_MODULE_NOT_FOUND). Logs completos do Actions e teste visual não disponíveis. Evidência fornecida: revisao-openalex(2).json, 30/11/2026 09:03:28.070 UTC; IDs 1–4 nao_habilitado, ID 6 inconclusivo, três candidatos, buscaLimitada=false. Não comprova inexistência do autor, recuperação real de obras ou conclusão do deploy. Consulte [testes e evidências](../../Prot%C3%B3tipo/tests/README.md).

## 10. Pendências e validação

- PQ-02, PQ-03, PQ-05 e PQ-15: fontes, duplicidades e vínculo temporal.
- PQ-08 e PQ-09: autorização e privacidade.
- Validar categorias, filtros e metadados; testar consultas e integração autorizada.
- Submeter a minuta à revisão da equipe e validação institucional.

## 11. Referências documentais

- [Visão da Demanda](../Vis%C3%A3o%20de%20Demanda.md), v1.9 — necessidades e escopo.
- [Especificação de Requisito de Software](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), v0.8 — 3.2.2, 3.3.2 e 3.3.3, seções 4 e 5 e Apêndice B.
- [Matriz de Rastreabilidade](../Matriz_de_Rastreabilidade.md), v0.8 — realização e evidências atualizadas.
- [Diagrama de Casos de Uso](../UML/Diagrama%20de%20Casos%20de%20Uso.puml) — associações vigentes.
- [Índice dos CDUs](README.md) — especificações relacionadas.
- Relatório de transferência de conhecimento técnico e acadêmico v1.5 — documento fornecido à revisão; não se presume que esteja arquivado no repositório.
