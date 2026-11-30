# Processamento curricular — implementação parcial

> Registro histórico da primeira versão sintética. Para a execução atual, consulte INTEGRACAO-OPENALEX.md (contrato v1.1, base mista, 5 currículos, 6 formações e 16 produções). O workflow atual de revisão chama-se Processar currículos e produz curriculos-revisao; o deploy publica os JSONs após os testes.

O workflow `curriculos.yml` executa em Node.js 24 pelo GitHub Actions. As entradas são os XMLs e os dois JSONs sintéticos já versionados em `scripts/fontes/curriculos/`. Não há acesso ao CNPq, scraping ou coleta de dados reais. O parser SAXES 6.0.0 verifica a boa formação XML e rejeita DOCTYPE. Não valida o XSD oficial do Lattes.

## Execução no GitHub

1. Adicionar os arquivos desta atualização ao repositório e fazer commit na branch principal.
2. Em **Actions → Processar currículos sintéticos → Run workflow**, executar o workflow.
3. Conferir as etapas de testes e geração. Para a base atual, são esperados 4 currículos, 4 formações e 7 produções.
4. Baixar o artefato `curriculos-sinteticos` ao fim da execução e conferir `curriculos.json`.

Nenhum commit automático ou deploy é feito nesta etapa; o JSON permanece no artefato por sete dias. O coletor EURAXESS e o workflow de deploy não são alterados. O `package.json` compartilhado recebe apenas a dependência SAXES, preservando a versão existente de Cheerio.

## Contrato v1.0

Raiz: `versaoEsquema`, `dadosSinteticos`, `curriculos`. Cada currículo contém `id` institucional, `nome`, `area`, `titulacao`, `origemTitulacao`, `fonte`, `formacao` e `producoes`.

- Formação: `nivel`, `curso`, `instituicao`, `pais`, `anoInicio`, `anoConclusao`, `situacao`. O país é consultado no catálogo, não na nacionalidade do docente. A titulação é confirmada pelo maior nível concluído reconhecido; na ausência deste, usa-se o cadastro com origem explícita. O rótulo de gênero, quando compatível com o nível, é preservado do cadastro.
- Produção: `id` (sequência **local ao currículo**), `titulo`, `tipo`, `ano`, `veiculo`, `paisPublicacao`, `paisEvento`, `abrangenciaEvento`, `idioma`, `doi`, `autores`, `afiliacoesIdentificadas`, `fonte`. Para identificação global futura, usar o par (id do docente, sequência). Não há deduplicação entre currículos. Os tipos tratados são os quatro presentes no protótipo: artigo, livro, capítulo e trabalho em evento.
- Valores indisponíveis são `null` ou arrays vazios. Nenhuma classificação nacional/internacional é gerada (RF-04 excluído); a abrangência do evento é reproduzida da fonte. Não há inferência de afiliações. O campo nacionalidade não é exportado.
- Vínculos entre cadastro e XML são obrigatórios neste lote sintético. A ausência de formação em XML válido é aceita. Falha de processamento impede a geração do artefato. A integração com a interface unificada ocorrerá após a conferência do JSON, preservando os dados demonstrativos dos demais CDUs até sua revisão.

## Limites e testes

A suíte `processar-curriculos.test.mjs` é executada antes da geração. Verifica os registros existentes, os campos ausentes, a origem da titulação, o catálogo, o vínculo e a rejeição de XML inválido e DOCTYPE. O ambiente de preparação não conseguiu acessar o npm; a nova suíte e a geração ainda precisam ser executadas no Actions. A sintaxe dos dois scripts foi verificada e a suíte de regressão existente do frontend passou sem alterações. Não é uma implementação completa do esquema Lattes nem da integração institucional.

## Ampliação OpenAlex

Consulte [INTEGRACAO-OPENALEX.md](INTEGRACAO-OPENALEX.md) para o contrato v1.1, a publicação do JSON e a preparação dos currículos reais autorizados. Esta ampliação não modifica o SRS nem o RF-04.

## Situação documental de 30/11/2026

Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. JSON curricular público v1.1 e científico OpenAlex v1.0 são gerados no runner; não estão versionados neste snapshot. Sem JSON curricular, há fallback explicitamente demonstrativo. Chave OPENALEX_API_KEY via Secrets; navegador não consulta a API. Dados públicos não são protegidos pelo login fictício. Consulte [relatório curricular](../../Doc/Relatorios/2026-11-30/01-processamento-curricular.md) para quantitativos e limitações. Testes locais nesta revisão (Node.js v22.16.0): 9/9 testes OpenAlex com mocks e regressão frontend (7 mensagens OK) aprovados; suíte curricular bloqueada por ausência de SAXES (ERR_MODULE_NOT_FOUND). Logs completos do Actions e teste visual não disponíveis. O contrato v1.0 e instruções originais acima são históricos; o workflow vigente é **Processar currículos**, artefato `curriculos-revisao`.

## Atualização: ampliação da base curricular

Inclusão autorizada dos docentes Marcelo Dias Ponte
(REAL-07) e Átila Girão de Oliveira (REAL-08).

A base passa a conter sete docentes, sendo quatro
sintéticos e três reais autorizados, com 14 registros
de formação e 23 produções curriculares.

Os novos XMLs são representações parciais derivadas
dos currículos institucionais, não exportações
oficiais da Plataforma Lattes.

O processamento contempla registros de pós-doutorado,
sem confundi-los com titulação acadêmica.

A consulta ao OpenAlex está habilitada para os três
docentes reais, condicionada à identificação segura
dos respectivos autores.

Os workflows existentes permanecem inalterados.