# Relatório de análise de viabilidade — EURAXESS

**Projeto:** SerCiente — Sistema de Apoio à Internacionalização  
**Equipe:** 3  
**Data:** 29/11/2026  
**Sprint:** 3 — Milestone M3

## 1. Objetivo

Investigar a viabilidade técnica da coleta automatizada de oportunidades internacionais disponibilizadas pelo portal EURAXESS, considerando suas restrições de acesso automatizado.

## 2. Atividades realizadas

- Análise das diretivas do arquivo robots.txt do EURAXESS.
- Identificação das páginas permitidas e restritas para rastreamento automatizado.
- Avaliação da possibilidade de extração de informações e links de redirecionamento.
- Inspeção do conteúdo disponível na página /jobs.
- Identificação de 117 iniciativas nacionais e regionais de financiamento à pesquisa na página consultada.

## 3. Resultados obtidos

Identificou-se que a página /jobs permite rastreamento automatizado, enquanto a página /jobs/search e as subpáginas de /jobs estão restritas pelas diretivas analisadas.

Como alternativa à coleta de vagas individuais, identificou-se a possibilidade de utilizar informações sobre programas de financiamento, bolsas de pesquisa e mobilidade acadêmica disponíveis na página permitida.

## 4. Decisões tomadas

- Respeitar as restrições estabelecidas pelo robots.txt.
- Não realizar coleta automatizada da página /jobs/search.
- Utilizar a página /jobs como potencial fonte de dados.
- Disponibilizar cards próprios no SerCiente, com links de redirecionamento para as fontes originais.
- Diferenciar programas de financiamento de oportunidades com inscrições efetivamente abertas.

## 5. Pendências

- Verificar os termos de utilização e reutilização dos dados.
- Validar a estrutura HTML e os seletores necessários à extração.
- Confirmar a disponibilidade e a vigência das iniciativas coletadas.

## 6. Conclusão

A integração com o EURAXESS apresenta viabilidade técnica condicionada ao respeito às restrições de rastreamento e às condições de reutilização dos dados. A estratégia proposta preserva a funcionalidade de divulgação de oportunidades internacionais sem depender da coleta de páginas restritas.

## 7. Referências

- https://euraxess.ec.europa.eu/robots.txt
- https://euraxess.ec.europa.eu/jobs
- https://www.rfc-editor.org/rfc/rfc9309.html