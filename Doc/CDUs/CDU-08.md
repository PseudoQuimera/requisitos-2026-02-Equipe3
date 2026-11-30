# CDU-08 — Consultar oportunidades internacionais

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Versão:** 0.1  
**Módulo:** M04 — Oportunidades Científicas  
**Prioridade:** Essencial (RF-08)  
**Escopo:** Inicial  
**Situação:** Especificação preliminar; validação institucional pendente.  
**Referências de versão:** Visão da Demanda v1.8, SRS v0.7 e protótipo v1.5.

## Histórico de versões

| Data | Versão | Descrição | Responsável |
| --- | --- | --- | --- |
| 30/11/2026 | 0.1 | Elaboração da especificação detalhada com base nos requisitos existentes e na inspeção do protótipo v1.5. | Equipe 3 (minuta para revisão) |

## 1. Objetivo

Consultar editais, chamadas, programas de mobilidade, prazos e disponibilidade obtidos por RF-19, com filtros por área, país, modalidade e prazo conforme os dados fornecidos. RF-09 e CDU-09 permanecem excluídos; não há cadastro manual.

## 2. Atores e abrangência

| Ator / participante | Participação |
| --- | --- |
| AT-01 — Docente | consulta oportunidades. |
| AT-02 — Gestor de Internacionalização | consulta oportunidades, sem manutenção. |

As associações de atores do diagrama vigente são preservadas. Dependências técnicas ou responsabilidades internas não acrescentam novos atores ao modelo. INT-05 é dependência transversal dos acessos humanos, condicionada à disponibilização institucional.

## 3. Precondições

- Usuário identificado e autorizado.
- Dados de oportunidades disponíveis a partir de fonte autorizada, por meio do processo RF-19; consulta não implica nova coleta.

Estas condições descrevem o sistema pretendido, não garantias oferecidas pelo protótipo.

## 4. Fluxo principal

| Passo | Ator / sistema | Ação |
| --- | --- | --- |
| 1 | Ator | Acessa a funcionalidade de oportunidades. |
| 2 | Sistema | Verifica autorização e recupera os registros disponíveis. |
| 3 | Sistema | Apresenta as oportunidades e os filtros suportados pelos dados. |
| 4 | Ator | Seleciona critérios de consulta, se desejar. |
| 5 | Sistema | Apresenta os resultados com as informações disponíveis, origem e referência externa quando existente. |
| 6 | Ator | Consulta os detalhes e, se disponível, acessa a fonte original para conferir condições. |
| 7 | Ator | Ajusta os filtros ou encerra a consulta. |

## 5. Fluxos alternativos e de exceção

Os tratamentos detalham os requisitos existentes como minuta para revisão. A política de tratamento, as mensagens e os detalhes operacionais não definidos no SRS permanecem sujeitos à validação; não constituem novos requisitos homologados.

### 5.1 Sem correspondências (passo 5)

Informar ausência de resultados e permitir ajustar/limpar filtros.

### 5.2 Dados incompletos (passo 3 ou 5)

Indicar campos indisponíveis; não presumir prazo, elegibilidade ou vigência.

### 5.3 Falha de recuperação (passo 2)

Informar erro e permitir nova tentativa.

### 5.4 Acesso não autorizado (passo 2)

Impedir o acesso conforme as permissões.

### 5.5 Fonte externa indisponível (passo 6)

A consulta à origem pode falhar; não confirmar inscrições ou disponibilidade sem informação da fonte.

## 6. Pós-condições

- O ator consulta os registros disponíveis sem os modificar.
- A apresentação não garante elegibilidade, vaga aberta ou inscrição.

## 7. Requisitos e regras relacionados

| Identificador | Relação com o caso de uso |
| --- | --- |
| NEC-09 / F-08 / RF-08 | Consulta de oportunidades. |
| RF-19 / CDU-19 / INT-04 | Alimentação externa autorizada; AT-10 não tem associação direta ao CDU-08. |
| RI-01 a RI-04, RI-09 | Acesso, consulta, filtros e fontes. |
| RF-15, RD-13, RNF-13 | Identificação de origem e atualização. |
| RN-08 | Permissões. |
| RPD-01 a RPD-03 | Respeito às fontes e às condições de acesso/reutilização. |

### 7.1 Requisitos não funcionais e segurança

RNF-01 a RNF-05, RNF-11, RNF-13, RNF-15 a RNF-19. Segurança de links, apresentação de texto e usabilidade não equivalem a uma auditoria integral.

A seleção acima indica aplicabilidade proposta. Definições, critérios normativos e metas permanecem no SRS; não altera a matriz vigente.

## 8. Representação no protótipo v1.5

**Situação de realização:** parcial, com dados reais de programas EURAXESS.
O script carrega `data/oportunidades.json` por HTTP do próprio site, com `cache: no-cache`, não diretamente do EURAXESS. Valida resposta, registros não vazios, tipos, grupos e URLs HTTP(S) sem credenciais. Exibe carregamento, erro com Tentar novamente, contagem, cards e paginação de 12 itens. Busca livre por título, descrição e país (normalização de caixa e acentos), filtro país/região e grupo, limpeza e links externos. Os textos e atributos são escapados; links abrem com `noopener noreferrer`. Descrições no idioma original.
O snapshot de 29/11/2026 contém 120 programas (117 nacionais/regionais e 3 europeus), não 120 vagas abertas. Área, modalidade e prazo não são campos estruturados; a busca livre não substitui esses filtros. A interface mostra fonte e data de referência, e recomenda verificar a origem.
A alimentação real está descrita no CDU-19. As diretivas de rastreamento foram verificadas durante o desenvolvimento; a autorização formal de reutilização não foi solicitada por decisão da equipe e permanece sem confirmação. Finalidade exclusivamente acadêmica, experimental e não comercial.

### 8.1 Referências de implementação

- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-08-oportunidades/script.js).
- [style.css](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-08-oportunidades/style.css).
- [oportunidades.json](../../Prot%C3%B3tipo/Frontend/src/serciente/data/oportunidades.json).
- [Recurso compartilhado — navegacao.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/navegacao.js).
- [Suíte de regressão offline](../../Prot%C3%B3tipo/tests/serciente.test.cjs).

Não há nova captura de tela anexada. A documentação visual será tratada na etapa própria; os CDUs de processo não possuem telas independentes.

## 9. Critérios de aceitação e verificação

O critério normativo permanece no RF-08 do SRS. Os cenários seguintes detalham sua verificação e distinguem inspeção, asserções offline e lacunas.

| Cenário | Resultado esperado | Evidência e situação na v1.5 |
| --- | --- | --- |
| Consulta AT-01 e AT-02 | Consultar oportunidades sem manutenção. | Suíte offline verifica ambos os perfis e cards com fetch simulado. |
| Busca e ausência de resultados | Filtrar e informar vazio; limpar recupera a lista. | Suíte verifica busca sem correspondência e recuperação; demais filtros/paginação inspecionados. |
| Campos e fonte | Exibir os campos disponíveis e não inferir prazos/vigência. | Inspeção do JSON e da interface; cobertura parcial de RF-08. |
| Falha de carregamento | Informar erro e permitir nova tentativa. | Ramo implementado, teste específico de falha pendente. |
| Links e acesso | Links válidos e consulta somente leitura. | Validação no código; teste de links reais e autorização institucional pendentes. |

A suíte offline utiliza VM, mocks de DOM, armazenamento e fetch, e temporizadores controlados. O relatório de transferência registra execução bem-sucedida; as asserções citadas são as existentes no código. Nenhum novo teste foi executado para esta especificação. Testes offline não comprovam navegação visual, segurança ou integração institucional real.

## 10. Pendências e validação

- PQ-12: fontes autorizadas e condições de reutilização.
- PQ-08: permissões definitivas.
- Validar filtros, paginação, responsividade e links no Pages v1.5; não declarar deploy confirmado.
- Confirmar cobertura de campos e vigência para o sistema pretendido.
- Submeter a minuta à revisão da equipe e validação institucional.

## 11. Referências documentais

- [Visão da Demanda](../Vis%C3%A3o%20de%20Demanda.md), v1.8 — necessidades e escopo.
- [Especificação de Requisito de Software](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), v0.7 — 3.2.4, 3.2.9 e 3.8.2–3.8.3, seções 4 e 5 e Apêndice B.
- [Matriz de Rastreabilidade](../Matriz_de_Rastreabilidade.md), v0.6 — atualização posterior prevista.
- [Diagrama de Casos de Uso](../UML/Diagrama%20de%20Casos%20de%20Uso.puml) — associações vigentes.
- [Índice dos CDUs](README.md) — especificações relacionadas.
- Relatório de transferência de conhecimento técnico e acadêmico v1.5 — documento fornecido à revisão; não se presume que esteja arquivado no repositório.
