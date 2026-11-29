# Relatório de Sprint — Definição da arquitetura do backend

**Data da atividade:** 28/11/2026
**Data de consolidação:** 29/11/2026
**Sprint:** 03  
**Milestone:** M3  
**Projeto:** SerCiente  
**Assunto:** Definição da arquitetura do backend  
**Status:** Planejamento concluído

## Objetivo

Definir uma arquitetura que permita o desenvolvimento independente dos módulos.

## Atividades realizadas

- Definição de Java 21 LTS e Java puro, sem frameworks ou gerenciadores de dependências.
- Separação de código-fonte, testes, dados e compilados.
- Planejamento de pontos de entrada individuais e compartilhado.
- Planejamento de scripts Windows e Linux.
- Elaboração de script auxiliar para criação da estrutura inicial.

## Resultados

Arquitetura modular planejada: `src/Main.java`, `src/oportunidades/`, `src/producoes/`, `scripts/win/`, `scripts/linux/`, `test/`, `data/`, `out/`, `.gitignore` e `README.md`.

## Próximos passos

- Implementar e validar scripts e pontos de entrada.
- Definir contrato de inicialização.
- Validar compilação e execução integrada.
