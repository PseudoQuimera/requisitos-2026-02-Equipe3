# Relatórios de atividades — SerCiente

## Objetivo

Registrar a evolução do projeto SerCiente, documentando as atividades de análise, planejamento, organização, implementação e validação.

Nesta etapa, o objetivo é evoluir o protótipo navegável para um protótipo funcional com integrações reais, demonstrando a viabilidade técnica da solução e validando os requisitos especificados.

Os relatórios são organizados por data e assunto, independentemente da divisão das sprints, que será definida posteriormente conforme a evolução do projeto.

## Relatórios detalhados

### 28/11/2026

**Data de consolidação:** 29/11/2026.

| Atividade | Situação |
|---|---|
| [Análise do projeto existente](2026-11-28/01-analise-projeto.md) | Concluído |
| [Definição da arquitetura do backend](2026-11-28/02-arquitetura-backend.md) | Planejamento concluído |
| [Organização do desenvolvimento em dupla](2026-11-28/03-organizacao-equipe.md) | Organização inicial definida |
| [Definição da persistência e atualização dos dados](2026-11-28/04-persistencia-dados.md) | Planejamento concluído |
| [Planejamento da refatoração do frontend](2026-11-28/05-arquitetura-frontend.md) | Planejamento concluído |
| [Planejamento das integrações externas](2026-11-28/06-planejamento-integracoes.md) | Planejamento inicial concluído |
| [Documentação técnica e preparação da implementação](2026-11-28/07-documentacao-tecnica.md) | Elaboração inicial concluída |

## Principais decisões técnicas

- Utilização do Java 21 LTS.
- Desenvolvimento em Java puro, sem frameworks.
- Separação do backend em módulos independentes.
- Persistência de dados em arquivos JSON.
- Atualização automática a cada quatro dias.
- Atualização manual mediante acionamento administrativo.
- Scripts de compilação e execução para Windows e Linux.
- Utilização de Conventional Commits com descrições em português.
- Manutenção do frontend em HTML, CSS e JavaScript puro.
- Desenvolvimento incremental do protótipo funcional.
- Registro das atividades por data e assunto.

## Riscos e impedimentos identificados

- Possíveis restrições de acesso às fontes externas.
- Ausência de uma API padrão completa para manipulação de JSON no Java.
- Possíveis conflitos em arquivos compartilhados.
- Incompatibilidade entre os módulos.
- Possíveis regressões durante a refatoração do frontend.
- Indisponibilidade das fontes externas de dados.

## Próximas atividades

- [ ] Validar a estrutura atualizada do repositório.
- [ ] Validar os scripts de compilação e execução.
- [ ] Investigar a integração com o EURAXESS.
- [ ] Selecionar uma fonte de dados para produções científicas.
- [ ] Implementar provas de conceito.
- [ ] Implementar a coleta e persistência dos dados.
- [ ] Implementar os mecanismos de atualização automática e manual.
- [ ] Integrar frontend e backend.
- [ ] Realizar testes e registrar evidências.
- [ ] Documentar as limitações do protótipo funcional.

## Organização dos relatórios

Os relatórios seguem a seguinte estrutura:

```text
Relatorios/
├── AAAA-MM-DD/
│   ├── 01-assunto.md
│   ├── 02-assunto.md
│   └── ...
└── README.md
```

Cada relatório deverá identificar as atividades realizadas, as decisões tomadas, os resultados obtidos e as pendências existentes.

Sempre que possível, deverão ser registrados os requisitos, commits e issues relacionados.

## Considerações finais

Os relatórios representam o histórico de evolução do SerCiente, distinguindo atividades planejadas, implementadas e validadas.

O desenvolvimento atual está direcionado à construção de um protótipo funcional, não de uma versão definitiva destinada à utilização em produção.

A divisão das sprints será definida posteriormente, considerando as atividades efetivamente realizadas e os ciclos reais de desenvolvimento do projeto.

As atividades de 28/11/2026 foram consolidadas em 29/11/2026. Os registros de planejamento e documentação não constituem, isoladamente, evidências de implementação ou testes.