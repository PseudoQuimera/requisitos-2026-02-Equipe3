# Relatório 03 — Identificação de pesquisadores e evidência de execução

**Data:** 30/11/2026 · **Projeto:** SerCiente · **Natureza:** registro de evidência.

## Regra técnica
ID OpenAlex revisado tem prioridade; ORCID previamente confirmado deve coincidir se informado. ORCID confirmado sozinho permite associação somente quando há correspondência única. Nome completo e variantes bibliográficas geram candidatos (até 100 por busca, comparação por tokens normalizados); mesmo candidato único não comprova identidade. Sem confirmação, nenhuma recuperação de obras é iniciada. Docentes sintéticos não são consultados.

## Evidência recebida e conferida
Arquivo fornecido à revisão: `revisao-openalex(2).json` (artefato `revisao-openalex` do Actions, segundo relatório de transferência). SHA-256: `37237aba7f1848351123f9d912917efe54ffac07c7c58b4bd37bc2221916f359`. Data da execução registrada para ID 6: `2026-11-30T09:03:28.070Z` (06:03:28, Brasília).

| Identificador interno | Estado | Resultado |
| --- | --- | --- |
| 1, 2, 3, 4 | nao_habilitado | coletadoEm nulo; sem consulta externa |
| 6 | inconclusivo | 3 candidatos, buscaLimitada=false; identidade não confirmada |

Os três IDs retornados foram A5013772407, A5018925173 e A5010443834. Nenhum foi vinculado ao docente. Não se reproduzem nomes alternativos, ORCID ou outras informações de terceiros desnecessárias ao registro acadêmico. O JSON original permanece como evidência fornecida, fora do ZIP documental, para evitar publicação desnecessária de dados de candidatos.

O resultado comprova, nos limites do artefato e do relato de origem, o fluxo alternativo de pesquisa e prevenção de associação indevida. Não significa que o docente inexista no OpenAlex, nem erro técnico da API. O fluxo principal de recuperação real ainda não foi validado. Não é necessário forçar correspondência. O segundo docente permanece fora da base, aguardando autorização e futura validação.

## Estados e verificação
`nao_habilitado`, `nao_localizado`, `inconclusivo`, `sem_producoes`, `falha`, `sucesso` são distintos. A ausência de resultados não significa ausência de produção. O relatório de revisão é gerado após testes e processamento no workflow entregue, antes da regressão frontend e publicação; portanto é evidência indireta das etapas anteriores, não prova do deploy completo. Logs completos não foram disponibilizados.

[Integração OpenAlex](../../../Prot%C3%B3tipo/scripts/INTEGRACAO-OPENALEX.md) · [Testes e evidências](../../../Prot%C3%B3tipo/tests/README.md) · [CDU-03](../../CDUs/CDU-03.md) · [CDU-18](../../CDUs/CDU-18.md).
