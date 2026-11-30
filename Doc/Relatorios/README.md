# Relatórios de atividades — SerCiente

**Projeto:** Sistema de Gestão da Produção Científica e Internacionalização Docente (SerCiente)  
**Equipe:** 3 — Unifor — 2026.2  
**Referência técnica:** protótipo v1.5, 29/11/2026 (Sprint 3 / M3)  
**Revisão deste índice:** 30/11/2026

## Objetivo

Registrar a evolução do projeto, distinguindo levantamento preliminar, alternativas de planejamento, implementação demonstrativa, integração parcial real e evidências de verificação. Os relatórios são registros históricos das atividades nas respectivas datas; seu status original não comprova implementação posterior ou homologação institucional.

Para os requisitos pretendidos, consultar a [Visão da Demanda v1.8](../Vis%C3%A3o%20de%20Demanda.md) e o [SRS v0.7](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md). Para a arquitetura e os fluxos efetivos, consultar os [diagramas UML](../UML/README.md), os [CDUs](../CDUs/README.md) e a [documentação do protótipo](../../Prot%C3%B3tipo/SerCiente%20-%20Prot%C3%B3tipo%20naveg%C3%A1vel.md).

## Levantamento preliminar

O [Relatório Inicial de Levantamento de Informações do Projeto v0.1](Relat%C3%B3rio%20Inicial%20de%20Levantamento%20de%20Informa%C3%A7%C3%B5es%20do%20Projeto.md) preserva as hipóteses de investigação de fontes curriculares e a abordagem inicial de engenharia de requisitos. Não confirma viabilidade de acesso ao Lattes ou aos sistemas acadêmicos nem realização de entrevistas ou aprovação institucional.

## Relatórios detalhados

### 28/11/2026 — planejamento técnico (Sprint 3 / M3)

Registros consolidados em 29/11/2026. As alternativas abaixo devem ser interpretadas à luz das decisões posteriores.

| Atividade | Interpretação na v1.5 |
| --- | --- |
| [01 — Análise do projeto existente](2026-11-28/01-analise-projeto.md) | Diagnóstico histórico da concentração de responsabilidades e necessidade de fontes reais. |
| [02 — Definição da arquitetura do backend](2026-11-28/02-arquitetura-backend.md) | Planejamento Java 21 superado; não representa um backend implementado. |
| [03 — Organização do desenvolvimento em dupla](2026-11-28/03-organizacao-equipe.md) | Organização e convenções propostas; não comprova execução das branches ou atribuições planejadas. |
| [04 — Definição da persistência e atualização dos dados](2026-11-28/04-persistencia-dados.md) | Modelo de persistência e intervalo de quatro dias superados; não há agendamento real. |
| [05 — Planejamento da refatoração do frontend](2026-11-28/05-arquitetura-frontend.md) | Proposta de estrutura anterior, substituída por scripts clássicos organizados por CDU e recursos compartilhados. |
| [06 — Planejamento das integrações externas](2026-11-28/06-planejamento-integracoes.md) | Investigação inicial; somente EURAXESS possui coletor real identificado na v1.5. |
| [07 — Documentação técnica e preparação da implementação](2026-11-28/07-documentacao-tecnica.md) | Registro de preparação; não comprova a execução das atividades planejadas. |

### 29/11/2026 — integração, publicação e prototipação (Sprint 3 / M3)

| Atividade | Interpretação na v1.5 |
| --- | --- |
| [01 — Análise de viabilidade da integração com o EURAXESS](2026-11-29/01-viabilidade-integracao-euraxess.md) | Análise histórica de diretivas de rastreamento; viabilidade técnica parcial, reutilização sem confirmação formal. |
| [02 — Definição da arquitetura do coletor automatizado](2026-11-29/02-arquitetura-coletor-automatizado.md) | Registra o bloqueio CORS no navegador e a escolha Node.js/Cheerio/Actions. A execução real sob demanda foi posteriormente relatada como bem-sucedida; não há execução periódica configurada. |
| [03 — Publicação do protótipo navegável](2026-11-29/03-publicacao-prototipo-navegavel.md) | Publicação de versão anterior registrada como bem-sucedida; não confirma deploy da v1.5 nem publicação pós-coleta. |
| [04 — Organização por CDU e configuração demonstrativa das coletas](2026-11-29/04-organizacao-por-cdu-configuracao-coleta.md) | Modularização v1.4 e execução manual simulada v1.5; regressão offline aprovada conforme o relatório, teste visual pendente. |

## Decisões técnicas vigentes na v1.5

| Aspecto | Estado atual |
| --- | --- |
| Frontend | HTML, CSS e JavaScript; AVA/login fictícios, shell única e dez CDUs navegáveis; scripts por CDU, recursos compartilhados. |
| Backend | Não há servidor Java, API própria, banco de dados dedicado ou backend permanente. O coletor usa processamento em lote separado. |
| Dados | Dados acadêmicos fictícios; catálogo real EURAXESS em JSON versionado. |
| Coleta científica (RF-18 / CDU-18) | Simulação, sem acesso real ao Lattes ou às bases científicas. |
| Coleta de oportunidades (RF-19 / CDU-19) | Coletor real Node.js 24 e Cheerio 1.1.2 no Actions; disparo manual do workflow, sem agendamento. |
| Configuração (RF-20 / CDU-20) | Preferências independentes em horas/dias no LocalStorage, sem periodicidade predefinida. Seleção de fontes apenas demonstrativa. |
| Execução administrativa | Botão Coletar agora e controles do CDU-16 simulam resultados e falhas; carregamento de cerca de 1,8 s; sem comunicação com o coletor real. |
| Histórico (RF-15/16) | Estado demonstrativo em memória, perdido na recarga; não corresponde aos logs reais do GitHub. |
| Hospedagem | GitHub Pages, publicação de `Protótipo/Frontend/src` via Actions. |
| Versionamento | Git; Conventional Commits em português conforme convenção adotada. |

O planejamento anterior de atualização a cada quatro dias não foi incorporado. A interface administrativa não altera o Git, os workflows ou o catálogo. A escolha de Erasmus+ e DAAD é ilustrativa: somente EURAXESS possui coletor real identificado. O controle de acesso e a identidade são demonstrativos, não mecanismos efetivos de segurança institucional.

### Integração EURAXESS e publicação

O [coletor](../../Prot%C3%B3tipo/scripts/coletor.mjs) realiza uma requisição HTTPS à página pública `/jobs` em execução normal, extrai e valida os dados, rejeita chaves duplicadas e grava o JSON somente após validação. O [catálogo versionado](../../Prot%C3%B3tipo/Frontend/src/serciente/data/oportunidades.json), com data de referência de 29/11/2026, contém 120 programas (117 nacionais/regionais e 3 europeus), não 120 vagas abertas. O CDU-08 lê esse arquivo do próprio site; não acessa o EURAXESS para extração diretamente pelo navegador.

O [workflow de coleta](../../.github/workflows/coletor.yml) é acionado por `workflow_dispatch`, com `publicar=false` por padrão. O job `coletar` gera artifact para revisão. Com `publicar=true` na `main`, o job `publicar` pode efetuar commit e push do JSON alterado e solicitar o [workflow de deploy](../../.github/workflows/deploy.yml). Se não houver alteração, não há commit ou solicitação de deploy. A execução integral desse caminho ainda precisa de validação. O deploy também pode ser acionado por push na `main` ou manualmente. Não existe `schedule` ou cron no workflow de coleta.

Durante o desenvolvimento, as diretivas de rastreamento analisadas permitiam `/jobs`; os caminhos restritos, inclusive `/jobs/search`, não são utilizados. Não há navegação recursiva nem mecanismos de contorno de autenticação, restrições ou bloqueios. A fonte é identificada, com links para os programas originais. A finalidade é exclusivamente acadêmica, experimental e não comercial. A equipe optou por não solicitar autorização formal de reutilização nesta etapa. **Permissão de rastreamento não equivale a licença de reprodução ou reutilização.** A confirmação formal permanece pendente; novas publicações devem respeitar as condições de uso e reutilização aplicáveis. Não foi realizada nova auditoria jurídica ou das diretivas nesta revisão. Referências: [EURAXESS /jobs](https://euraxess.ec.europa.eu/jobs) e [robots.txt](https://euraxess.ec.europa.eu/robots.txt).

## Evidências disponíveis e pendências

| Evidência | Limite |
| --- | --- |
| Relatório 4 e código modularizado v1.5 | Implementação demonstrativa identificada; não comprova requisitos de produção. |
| Suíte [serciente.test.cjs](../../Prot%C3%B3tipo/tests/serciente.test.cjs) e resultados offline registrados | Regressão lógica com mocks; não substitui navegação visual, segurança ou integração real. |
| Catálogo JSON versionado | Evidência de dados armazenados; não comprova vigência, autorização legal de reutilização ou execução atual do coletor. |
| Relatos de coleta real sob demanda e publicação anterior | Não comprovam o deploy da v1.5 ou a cadeia de publicação pós-coleta. |

Pendências técnicas e de validação:

- Confirmar o deploy da v1.5, a URL efetiva e o conteúdo servido.
- Verificar navegação pelos três perfis, filtros, carregamento, persistência real, acessibilidade e responsividade.
- Confirmar condições de reutilização antes de nova publicação e validar o caminho completo de coleta, artifact, publicação e deploy.
- Definir, caso o sistema evolua além do protótipo, fontes autorizadas, autenticação real, persistência central, agendamento, histórico durável e monitoramento.
- Validar requisitos, regras, indicadores e permissões com as partes interessadas.

Nenhum novo teste foi executado nesta revisão do índice. A situação remota do GitHub, os logs de execução e a homologação institucional não foram verificados ao vivo.

## Organização e manutenção

```text
Relatorios/
├── README.md
├── Relatório Inicial de Levantamento de Informações do Projeto.md
├── 2026-11-28/  (relatórios 01 a 07)
└── 2026-11-29/  (relatórios 01 a 04)
```

### Convenção de nomes

Os relatórios de atividades devem ficar em subpastas com a data no formato `AAAA-MM-DD`, com arquivos no padrão `NN-descricao-resumida.md`:

- `NN`: sequência de dois dígitos (`01`, `02`, `03`...), reiniciada em cada pasta de data.
- `descricao-resumida`: palavras em minúsculas, sem acentos, separadas por hífens; sem espaços ou prefixo `Relatório`.
- Extensão `.md` em minúsculas.

Exemplos: `01-analise-projeto.md`, `01-viabilidade-integracao-euraxess.md` e `04-organizacao-por-cdu-configuracao-coleta.md`.

O README e o relatório inicial de levantamento, mantidos na raiz de `Relatorios/`, são exceções a essa convenção. A padronização altera somente os nomes dos relatórios datados, preservando seu conteúdo e sua sequência. Ao criar ou renomear arquivos, atualizar os links deste índice e as demais referências afetadas.

Preservar os registros nas respectivas datas. Novos relatórios devem identificar atividades realizadas, decisões, evidências, resultados, requisitos relacionados e pendências. Quando disponíveis, registrar commits e issues reais, sem inventar atribuições ou aprovações. Este índice é a síntese vigente dos relatórios, não um substituto do SRS, das especificações dos CDUs ou das evidências de teste.
