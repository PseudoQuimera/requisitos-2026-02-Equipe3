# Relatório de definição da arquitetura do coletor automatizado

**Projeto:** SerCiente — Sistema de Apoio à Internacionalização  
**Equipe:** 3  
**Data:** 29/11/2026  
**Sprint:** 3 — Milestone M3

## 1. Objetivo

Definir uma arquitetura simplificada para a coleta automatizada de oportunidades internacionais, adequada ao protótipo navegável do SerCiente.

## 2. Atividades realizadas

- Avaliação da coleta direta pelo front-end utilizando JavaScript.
- Realização de teste de requisição HTTP à página /jobs do EURAXESS.
- Identificação de restrições relacionadas à política CORS.
- Avaliação de uma arquitetura baseada em servidor Java.
- Avaliação da utilização do GitHub Actions para execução periódica do coletor.
- Elaboração de uma implementação preliminar do coletor e de seu workflow.

## 3. Problema identificado

A tentativa de coleta diretamente pelo navegador retornou uma resposta HTTP 200, porém o acesso ao conteúdo foi bloqueado pela política CORS, devido à ausência do cabeçalho Access-Control-Allow-Origin.

O teste demonstrou a inviabilidade da leitura direta da resposta no contexto utilizado.

## 4. Alternativas avaliadas

| Alternativa | Avaliação |
|---|---|
| HTML e JavaScript no navegador | Restrição de acesso por CORS identificada. |
| Servidor Java | Tecnicamente viável, porém acrescenta complexidade de infraestrutura. |
| GitHub Actions | Permite execução automatizada sem servidor dedicado. |

## 5. Arquitetura definida

Para o protótipo, decidiu-se utilizar:

- Node.js para execução do coletor.
- Cheerio para processamento do HTML.
- GitHub Actions para automação.
- JSON para armazenamento dos dados coletados.
- HTML, CSS e JavaScript para apresentação.
- GitHub Pages para hospedagem.

O fluxo proposto consiste na coleta dos dados, processamento das informações, atualização do arquivo JSON e disponibilização dos registros no front-end.

## 6. Benefícios esperados

- Redução da complexidade de infraestrutura.
- Ausência de servidor back-end dedicado para esse módulo.
- Atualização periódica das informações.
- Preservação dos últimos dados válidos em caso de falha.
- Facilidade de manutenção e versionamento.

## 7. Situação da implementação

Foi preparada uma implementação preliminar do coletor, do workflow e da adaptação do front-end.

A integração ainda não foi incorporada ao repositório remoto nem validada mediante uma coleta real.

## 8. Conclusão

A utilização do GitHub Actions foi selecionada como solução para a coleta automatizada no protótipo, considerando sua simplicidade e adequação à infraestrutura existente.

A ativação da coleta permanece condicionada à validação técnica e à verificação das condições de reutilização dos dados.