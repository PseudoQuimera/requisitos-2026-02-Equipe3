# Relatório 1 — Ajuste da navegação e implementação parcial do CDU-11

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Data:** 30/11/2026

## Escopo e rastreabilidade

- RF-11 / CDU-11 / AT-02: implementação parcial da consulta e exportação de relatórios de produção científica e afiliações identificadas.
- CDU-01 e CDU-03: reaproveitamento da consulta curricular e da produção científica, reunidas em uma única entrada de navegação.
- CDU-08: manutenção do catálogo de oportunidades internacionais.
- CDU-17 e CDU-20 / AT-05: manutenção das funcionalidades administrativas demonstrativas.
- CDUs 07, 10, 15 e 16: ocultação das respectivas entradas de navegação, sem exclusão dos módulos ou alteração do escopo de requisitos pretendido.
- CDUs 18 e 19: preservação dos processos e scripts existentes, sem criação de telas próprias.

## Ajuste da navegação

As entradas dos CDUs 07, 10, 15 e 16 foram comentadas em `compartilhado/js/navegacao.js`. A alteração concentra a demonstração nas funcionalidades selecionadas e permite reativar os módulos ocultados sem reconstruí-los. Os CDUs 17 e 20 foram mantidos por decisão de escopo, embora seus mecanismos administrativos permaneçam demonstrativos.

| Perfil | CDUs disponíveis |
| --- | --- |
| AT-01 — Docente | 01/03 e 08 |
| AT-02 — Gestor de Internacionalização | 01/03, 08 e 11 |
| AT-05 — Administrador do sistema | 17 e 20 |

A ocultação não equivale à remoção de requisitos nem constitui mecanismo de segurança. Os módulos ocultados continuam no código e são reativados apenas no ambiente de teste isolado para preservar a cobertura de regressão.

## Implementação do CDU-11

A tela anteriormente demonstrativa, cujo botão de exportação apenas emitia uma mensagem, passou a gerar relatórios consultáveis e arquivos CSV no navegador. A implementação reutiliza os carregadores e estruturas de dados científicos existentes, sem novo backend ou dependências externas.

- Seleção da fonte (currículo Lattes ou OpenAlex), com filtros por docente, tipo de produção e ano, além de opção de limpar os filtros.
- Tabela com docente, título, tipo, ano, periódico/editora, instituições e países identificados e fonte.
- Exibição da quantidade de registros filtrados, do total de registros da fonte e do número de docentes encontrados.
- Exportação efetiva dos registros filtrados por meio de `Blob` e URL temporária, com CSV delimitado por ponto e vírgula, BOM UTF-8 e tratamento de aspas e conteúdo potencialmente interpretado como fórmula por planilhas.
- Mensagens de carregamento, lacunas de metadados, indisponibilidade de dados e ausência de resultados; possibilidade de nova tentativa de carregamento. Exportação desabilitada quando não há registros.
- Restrição lógica de consulta e exportação ao perfil AT-02, no contexto do controle demonstrativo de perfis.

## Decisões e limitações

- As fontes são consultadas separadamente para não somar automaticamente registros potencialmente duplicados entre Lattes e OpenAlex. Não foi implementada deduplicação de obras únicas: as contagens representam registros por docente e fonte.
- A consulta utiliza os arquivos JSON disponíveis no protótipo, não requisições diretas às plataformas externas. Na ausência de JSON curricular, a tela identifica os dados locais como fictícios; a consulta OpenAlex não apresenta registros externos se os catálogos necessários estiverem indisponíveis. A cobertura depende dos dados coletados e dos vínculos curriculares identificados.
- Os JSONs curriculares e OpenAlex não constam no ZIP original analisado. Os testes de integração lógica utilizam dados de teste controlados; não comprovam obtenção de dados reais nesta execução.
- Afiliações identificadas não comprovam convênios, colaboração internacional efetiva ou ausência de colaboração. O relatório não abrange todas as dimensões de internacionalização previstas no RF-11.
- CSV é o formato adotado nesta implementação parcial, sujeito à validação dos formatos, critérios e permissões definitivos. Não há autorização institucional real, auditoria de exportação ou persistência central introduzidas nesta alteração.
- A configuração e a execução manual das coletas no CDU-20 continuam demonstrativas; não alteram o agendamento ou a execução real dos coletores.

## Arquivos alterados

Caminhos relativos à raiz do repositório, incluídos no pacote `SerCiente-CDU11-relatorios.zip`:

- `Protótipo/Frontend/src/serciente/compartilhado/js/navegacao.js`: ajuste das entradas visíveis por perfil.
- `Protótipo/Frontend/src/serciente/casos-de-uso/cdu-11-relatorios/script.js`: consulta, filtros, totalização, tratamento de lacunas e exportação CSV.
- `Protótipo/Frontend/src/serciente/casos-de-uso/cdu-03-publicacoes/openalex.js`: atualização da tela de relatórios após carregamento dos dados científicos.
- `Protótipo/tests/serciente.test.cjs`: atualização e ampliação da cobertura de regressão.

O pacote incorpora os ajustes anteriores de visibilidade. Não altera os scripts de coleta, workflows, catálogos, SRS ou diagramas UML.

## Verificação

- `node --check` em todos os scripts JavaScript do SerCiente: aprovado.
- `node "Protótipo/tests/serciente.test.cjs"`: aprovado, em nova execução offline sobre o ZIP original com a atualização aplicada, em 30/11/2026. A suíte verifica a navegação dos três perfis, preservação dos módulos ocultados, consulta curricular e OpenAlex com dados de teste, filtros, lacunas, conteúdo do CSV gerado, escape de células, restrições demonstrativas e regressão da configuração e execução simulada de coletas.
- O download foi verificado por meio de `Blob` e APIs de navegador simuladas. A navegação visual e o download efetivo em navegador não foram confirmados nesta verificação; a tentativa anterior de teste visual foi inconclusiva por falha de acesso ao servidor local.

## Pendências

- Atualizar a documentação do protótipo, o SRS, as especificações dos CDUs e a matriz de rastreabilidade quanto à realização parcial e à visibilidade, sem excluir os requisitos previstos.
- Validar a interface e a abertura do CSV em navegador e aplicativo de planilhas, incluindo a versão publicada no GitHub Pages.
- Confirmar disponibilidade, cobertura e autorização de uso dos dados científicos; validar critérios, dimensões, formatos e permissões dos relatórios com as partes interessadas.
- Efetuar o commit e confirmar o deploy da atualização. Não há hash de commit ou issue concluída confirmado neste registro.

**Resultado:** atualização local do protótipo preparada, com regressão offline aprovada. O CDU-11 deixa de ser exclusivamente demonstrativo quanto à geração e exportação, permanecendo parcialmente realizado em relação ao sistema pretendido. Não há confirmação de homologação institucional ou publicação remota desta atualização.

**Sugestão de commit:** `feat: implementar CDU-11 e ocultar funcionalidades não implementadas`
