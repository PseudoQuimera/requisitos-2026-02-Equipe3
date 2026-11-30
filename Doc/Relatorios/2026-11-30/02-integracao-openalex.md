# Relatório 02 — Integração científica com OpenAlex

**Data:** 30/11/2026 · **Projeto:** SerCiente · **Natureza:** investigação e implementação parcial.

## Objetivo e escolha
Ampliar RF-03 para acessar publicações por links externos, recuperar metadados, autores e afiliações identificáveis. Foram investigadas OpenAlex, Crossref, CORE, SciELO, Portal de Periódicos UNIFOR, Europe PMC e Unpaywall, conforme relatório de transferência. OpenAlex foi selecionado como única fonte externa nesta etapa pela estrutura de autores, obras, instituições e localizações de acesso. As demais permanecem alternativas futuras; não se atribui integração ou avaliação comparativa quantitativa não evidenciada.

## Arquitetura e estratégia
Em vez de buscar exclusivamente cada publicação do Lattes por DOI, a coleta é centrada em autor confirmado. Consulta REST a `/authors` (nome/ORCID), `/authors/{id}` e `/works` com `authorships.author.id`, `corpus=all`, `per_page=100` e cursor até o final. Não há filtro prévio por ano ou tipo; cobertura depende da fonte. A deduplicação por ID OpenAlex vale apenas dentro do docente; não consolida fontes ou diferentes docentes. Campos ausentes permanecem nulos/listas vazias. Timeout, até três tentativas em determinadas falhas, validação de links e descarte de lote parcial em falha de paginação; não há retenção automática do catálogo anterior.

O runner utiliza `OPENALEX_API_KEY` em Secrets, não no frontend. O workflow `deploy.yml` testa e gera dados antes de publicar; `curriculos.yml` é revisão isolada. A coleta EURAXESS permanece independente. Não existe agendamento configurável; push documental na main também dispara consulta. O navegador lê JSON do próprio site. Contratos: curricular v1.1, científico v1.0. Não há servidor dedicado, API própria, banco externo ou redistribuição de textos integrais.

## Evidências e limites
OpenAlex: integração real pela API oficial, pesquisa de autores evidenciada; identidade inconclusiva para o docente real, três candidatos não vinculados. Recuperação paginada de produções implementada e testada com respostas simuladas, ainda sem validação real. Testes locais nesta revisão (Node.js v22.16.0): 9/9 testes OpenAlex com mocks e regressão frontend (7 mensagens OK) aprovados; suíte curricular bloqueada por ausência de SAXES (ERR_MODULE_NOT_FOUND). Logs completos do Actions e teste visual não disponíveis.

## Referências
[Coletor](../../../Prot%C3%B3tipo/scripts/coletar-openalex.mjs), [testes](../../../Prot%C3%B3tipo/scripts/coletar-openalex.test.mjs), [documentação da integração](../../../Prot%C3%B3tipo/scripts/INTEGRACAO-OPENALEX.md), [deploy](../../../.github/workflows/deploy.yml), [CDU-18](../../CDUs/CDU-18.md). Não declarar recuperação real bem-sucedida nem conformidade institucional.
