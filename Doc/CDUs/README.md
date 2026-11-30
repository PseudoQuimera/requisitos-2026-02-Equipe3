# Casos de uso — SerCiente

Esta pasta reúne as especificações detalhadas dos casos de uso do sistema pretendido. O [SRS](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md) permanece como referência central dos requisitos funcionais, não funcionais, regras de negócio e restrições. A [matriz de rastreabilidade](../Matriz_de_Rastreabilidade.md) registra as correspondências existentes.

## Índice das especificações

Os identificadores e títulos abaixo seguem o diagrama de casos de uso e o SRS v0.8. O estado indicado refere-se à elaboração do documento detalhado, não à implementação ou à aprovação do requisito.

| Caso de uso | Título | Requisitos relacionados | Especificação detalhada |
| --- | --- | --- | --- |
| CDU-01 | Consultar informações curriculares, formação e titulação | RF-01, RF-02 | [v0.2 — Revisado](CDU-01.md) |
| CDU-03 | Consultar publicações científicas e colaborações identificáveis | RF-03 | [v0.2 — Revisado](CDU-03.md) |
| CDU-07 | Consultar missões internacionais | RF-07 | [v0.1 — Elaborado](CDU-07.md) |
| CDU-08 | Consultar oportunidades internacionais | RF-08 | [v0.1 — Elaborado](CDU-08.md) |
| CDU-10 | Consultar indicadores | RF-10 | [v0.2 — Revisado](CDU-10.md) |
| CDU-11 | Gerar relatórios | RF-11 | [v0.2 — Revisado](CDU-11.md) |
| CDU-15 | Consultar origem e histórico de atualização dos dados | RF-15 | [v0.2 — Revisado](CDU-15.md) |
| CDU-16 | Consultar situação das integrações | RF-16 | [v0.2 — Revisado](CDU-16.md) |
| CDU-17 | Administrar usuários e permissões | RF-17 | [v0.1 — Elaborado](CDU-17.md) |
| CDU-18 | Coletar e atualizar produções científicas automaticamente | RF-18 | [v0.2 — Revisado](CDU-18.md) |
| CDU-19 | Atualizar oportunidades internacionais automaticamente | RF-19 | [v0.1 — Elaborado](CDU-19.md) |
| CDU-20 | Configurar periodicidade das coletas automáticas | RF-20 | [v0.2 — Revisado](CDU-20.md) |

Os 12 CDUs ativos estão especificados em minutas; CDU-01, 03, 10, 11, 15, 16, 18 e 20 estão na v0.2; os demais permanecem na v0.1, com a linha de base anterior preservada. CDU-01 e CDU-03 compartilham a aba Currículo e produção científica, sem fusão formal. Nove entradas de navegação representam dez CDUs de interface; CDU-18 e CDU-19 são processos. CDU-02 e CDU-06 permanecem incorporados a CDU-01 e CDU-03, respectivamente. Validação institucional pendente.

Os fluxos pretendidos, os comportamentos demonstrativos e a integração parcial real são tratados separadamente. A [matriz v0.8](../Matriz_de_Rastreabilidade.md) consolida as relações entre requisitos, CDUs, código e evidências. A regressão frontend e os testes OpenAlex com mocks passaram em 30/11/2026; consultar [testes e evidências](../../Prot%C3%B3tipo/tests/README.md). A verificação em navegador, a validação institucional e as verificações de produção permanecem pendentes. Consulte também os [diagramas UML](../UML/README.md) e a [documentação do protótipo](../../Prot%C3%B3tipo/SerCiente%20-%20Prot%C3%B3tipo%20naveg%C3%A1vel.md).
