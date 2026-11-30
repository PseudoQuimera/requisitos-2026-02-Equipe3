# Relatório 01 — Processamento curricular e fontes de dados

**Data:** 30/11/2026 · **Projeto:** SerCiente · **Natureza:** registro de implementação parcial.

## Objetivo
Substituir a dependência exclusiva de arrays demonstrativos nas consultas de currículo, formação e produção científica por um pipeline curricular em XML/JSON. RF-01, RF-02 e RF-03 permanecem; RF-04 excluído.

## Investigação e decisões
A estrutura utilizada toma como referência um subconjunto do Currículo Lattes (DADOS-GERAIS, FORMACAO-ACADEMICA-TITULACAO e PRODUCAO-BIBLIOGRAFICA). O Extrator Lattes é mecanismo institucional oficial, mas não há acesso comprovado para o SerCiente. Não foi implementado scraping do Lattes ou dos sistemas acadêmicos. A conformidade integral com XSD não foi validada; o parser rejeita DOCTYPE e XML malformado.

O cadastro local vincula IDs internos a XMLs; o catálogo complementar identifica instituições e países, sem inferir país da formação a partir da nacionalidade. O processamento preserva lacunas, origem da titulação, natureza da produção e vínculos. A base inicial sintética tinha quatro docentes, quatro formações e sete produções. Foi incorporado um currículo real autorizado, representado em XML derivado de página curricular institucional, não exportação CNPq. A base esperada é de cinco docentes, seis formações e 16 produções curriculares (9 do docente real, incluindo 3 registros de natureza RESUMO). Segundo docente em avaliação não integra a base. Autorização individual relatada não equivale a homologação institucional ou conformidade integral com LGPD.

## Implementação
Node.js 24 / SAXES 6.0.0. O processador normaliza os dados em contrato curricular v1.1. O workflow `curriculos.yml` gera artefato `curriculos-revisao` (7 dias); `deploy.yml` usa o JSON intermediário e publica `curriculos.json` removendo nomes bibliográficos, openalexId, orcid e consultaOpenAlex. A autenticação demonstrativa não protege arquivos estáticos. Os quantitativos atuais são esperados a partir das fontes e do relato, não contagens de um JSON gerado nesta revisão.

## Referências e pendências
- [Processador curricular](../../../Prot%C3%B3tipo/scripts/processar-curriculos.mjs), [documentação histórica](../../../Prot%C3%B3tipo/scripts/PROCESSAMENTO-CURRICULAR.md), [fontes](../../../Prot%C3%B3tipo/scripts/fontes/curriculos/README.md).
- [Workflow curricular](../../../.github/workflows/curriculos.yml), [CDU-01](../../CDUs/CDU-01.md), [SRS](../../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md).
- Validar XSD, integração institucional e regras de titularidade, temporalidade e proteção dos dados. A revisão local da suíte curricular foi impedida pela ausência da dependência SAXES; não declarar aprovação local dessa suíte.
