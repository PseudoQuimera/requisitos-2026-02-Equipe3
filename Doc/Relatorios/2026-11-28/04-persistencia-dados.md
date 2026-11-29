# Relatório de Sprint — Definição da persistência e atualização dos dados

**Data da atividade:** 28/11/2026
**Data de consolidação:** 29/11/2026
**Sprint:** 03  
**Milestone:** M3  
**Projeto:** SerCiente  
**Assunto:** Definição da persistência e atualização dos dados  
**Status:** Planejamento concluído

## Objetivo

Definir armazenamento e atualização das informações.

## Atividades realizadas

- Definição de JSON.
- Separação dos dados por módulo.
- Definição de atualização automática a cada quatro dias e manual pelo administrador.
- Proposição de metadados e histórico.
- Planejamento de tratamento de falhas.

## Resultados

Estrutura proposta: `data/oportunidades/` com `oportunidades.json`, `metadata.json`, `historico.json`; `data/producoes/` com `pesquisadores.json`, `producoes.json`, `metadata.json`, `historico.json`. Regras propostas: preservar dados válidos, evitar duplicidades e atualizações simultâneas, registrar origem e resultados, verificar pendências na inicialização e validar autorização administrativa.

## Próximos passos

- Definir esquemas JSON.
- Implementar persistência, periodicidade e histórico.
- Definir manipulação de JSON em Java puro.
- Validar regras complementares.
