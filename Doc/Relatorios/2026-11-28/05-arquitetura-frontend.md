# Relatório de Sprint — Planejamento da refatoração do frontend

**Data da atividade:** 28/11/2026
**Data de consolidação:** 29/11/2026
**Sprint:** 03  
**Milestone:** M3  
**Projeto:** SerCiente  
**Assunto:** Planejamento da refatoração do frontend  
**Status:** Planejamento concluído

## Objetivo

Preparar o frontend para dados reais, preservando aparência e funcionalidades.

## Atividades realizadas

- Análise do JavaScript principal e dados fictícios.
- Proposição de módulos nativos JavaScript.
- Planejamento de serviços HTTP.
- Identificação de problemas com eventos globais e autenticação simulada.

## Resultados

Estrutura proposta em `serciente/js/`: `main.js`, `core/`, `components/`, `services/`, `pages/`, `mocks/`, `utils/`. Manter HTML, CSS e JavaScript puro. Comunicação HTTP/JSON e possibilidade de servidor HTTP nativo do Java para API e arquivos estáticos.

## Próximos passos

- Executar refatoração.
- Adaptar eventos HTML.
- Validar navegação.
- Definir contratos API.
- Substituir dados fictícios e realizar testes de regressão.
