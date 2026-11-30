# Testes e evidências — SerCiente v1.5

Este diretório contém a suíte de regressão offline do protótipo. Os critérios formais de aceitação do sistema pretendido permanecem no [SRS v0.8](../../Doc/Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), seção 4, e nas [especificações dos CDUs](../../Doc/CDUs/README.md).

## 1. Execução

Requisito: Node.js. A suíte usa apenas módulos nativos do Node.js; não é necessário instalar dependências npm, iniciar servidor ou acessar a Internet para executá-la.

Na raiz do repositório:

```bash
node "Protótipo/tests/serciente.test.cjs"
```

O arquivo [serciente.test.cjs](serciente.test.cjs) carrega os scripts reais do SerCiente na ordem definida pelo HTML, usando `node:vm`, asserções e simulações (mocks) de DOM, LocalStorage, fetch e temporizadores. Verifica também a existência das folhas de estilo locais referenciadas pela shell. O JSON de oportunidades é lido do arquivo local; nenhuma consulta ao EURAXESS é efetuada.

## 2. Evidência de execução

| Campo | Registro |
| --- | --- |
| Data | 30/11/2026 |
| Versão do protótipo | 1.5 |
| Ambiente | Node.js v22.16.0, execução local offline sobre o ZIP `requisitos-2026-02-Equipe3.zip` disponibilizado para revisão |
| Resultado da suíte | Sucesso — código de saída 0 |
| Verificação sintática | `node --check`: 14 arquivos `.js` da área SerCiente, `coletor.mjs` e `serciente.test.cjs`, sem erros |

Saída efetivamente obtida:

```text
OK: perfil 1 e CDUs 1, 3, 7, 8
OK: perfil 2 e CDUs 1, 3, 7, 8, 10, 11, 15
OK: perfil 5 e CDUs 15, 16, 17, 20
OK: coleta manual simulada, carregamento, bloqueio de duplicidade, navegação e conclusão.
OK: validação, seleção de fontes, persistência simulada, independência e histórico.
```

Identificação do arquivo de teste nesta execução (SHA-256): `82abd389a1abcda85ccc01bdc4ba8dd03e8fc66280c6d22c71a44e28623211f6`. O hash identifica o script, não toda a árvore do repositório. O resultado refere-se ao snapshot local, não ao ambiente publicado. A checagem de sintaxe não executa o coletor.

## 3. Cobertura efetivamente verificada

Todas as asserções da suíte passaram na execução registrada acima. A cobertura é parcial e não equivale à aceitação dos RFs de produção.

| RF / CDU | Cenário verificado | Limite da evidência |
| --- | --- | --- |
| RF-01/02, RF-03, RF-07, RF-10, RF-11, RF-17 — CDU-01, 03, 07, 10, 11, 17 | Correspondência de menus aos perfis AT-01, AT-02 e AT-05; geração de cabeçalho das telas permitidas. | Não verifica todas as consultas, cálculos, filtros, operações de administração ou exportação. |
| RF-08 — CDU-08 | Carregamento do JSON local via fetch simulado, geração de cards nos perfis docente e gestor, busca sem resultados e recuperação após limpar busca. | Não testa conexão real, aparência, paginação, links externos ou todos os filtros. |
| RF-15/16 — CDU-15, 16 | Histórico simulado, origem preservada e falha simulada na tela de integrações; carregamento mantido ao mudar de tela. | Não consulta logs reais nem comprova auditoria persistente. |
| RF-18/19 — CDU-18, 19 (processos demonstrados nos CDU-16/20) | Execução simulada, bloqueio de repetição por processo, simultaneidade entre processos, carregamento, conclusão, falha, captura da origem e histórico. | Não comprova importação, deduplicação real, execução periódica nem publicação do catálogo. A contagem de duplicidades não possui asserção específica. |
| RF-20 — CDU-20 | Rejeição de configuração por AT-01/02; rejeição de 0, -1, 1.5, Infinity e NaN; fontes vazias, desconhecidas ou duplicadas; seleção geral e parcial; independência e recuperação das preferências via armazenamento simulado; tratamento de JSON corrompido; botão de coleta e rejeição de execução sem configuração ou por gestor. | Não testa falha de escrita no armazenamento, todos os limites possíveis, cliques reais ou aplicação a um scheduler. |
| RNF-16 | Regressão lógica sobre os scripts modularizados e verificação de sintaxe. | Evidência parcial de manutenibilidade; não comprova todas as propriedades de qualidade. |

## 4. Verificações pendentes

| Verificação | Evidência a obter |
| --- | --- |
| Navegação real | Login fictício e telas dos três perfis em navegador; capturas e conferência do console. |
| Consultas e relatórios | Conferir filtros, dados, paginação, indicadores e limitações já registradas no SRS. CSV é apenas simulado; não há arquivo efetivamente exportado. |
| Configuração e simulação | Exercitar os formulários, seleção, salvamento, recarga, armazenamento indisponível, execução simultânea, bloqueio e histórico. |
| Qualidade | Responsividade, teclado, acessibilidade, compatibilidade e desempenho; não usar tempo do temporizador simulado como medida de coleta. |
| Coletor EURAXESS | Conferir artifact de execução autorizada; validar publicação condicional e deploy somente após avaliação das condições de reutilização. Não há agendamento periódico real. |
| Publicação do protótipo | Conferir URL, execução de deploy da v1.5 e conteúdo efetivamente servido. |
| Sistema pretendido | Validar requisitos, fontes, autorização, segurança e metodologia com os interessados; não considerar a suíte offline uma homologação institucional. |

Não há workflow automatizado de testes no snapshot. Os workflows de coleta e deploy têm outras responsabilidades. A integração real de produção científica, a aplicação de periodicidades reais e a autenticação institucional não estão implementadas; não são tratadas como testes aprovados.

## 5. Referências

- [SRS v0.8](../../Doc/Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md) — seções 3.2.9, 3.6.9 e 4.
- [Documentação do protótipo](../SerCiente%20-%20Prot%C3%B3tipo%20naveg%C3%A1vel.md) — roteiro de demonstração e limitações.
- [Relatório de organização por CDU e configuração das coletas](../../Doc/Relatorios/2026-11-29/04-organizacao-por-cdu-configuracao-coleta.md) — evolução das versões 1.4 e 1.5 e testes históricos.
- [Matriz de rastreabilidade](../../Doc/Matriz_de_Rastreabilidade.md) — relacionamentos entre requisitos e casos de uso; v0.8.

## Ampliação OpenAlex (30/11/2026) — protótipo v1.6

A suíte foi ampliada para verificar o carregamento dos dois JSONs, cards, filtros, paginação e identificação inconclusiva. Consulte [integração OpenAlex](../scripts/INTEGRACAO-OPENALEX.md) para evidências e limitações da nova execução. Os registros históricos acima referem-se à versão anterior.

### Reexecução local nesta revisão

Ambiente Node.js v22.16.0; snapshot `requisitos-2026-02-Equipe3.zip`, sem chamadas externas ou alteração de código.

| Comando | Resultado |
| --- | --- |
| `node --test "Protótipo/scripts/coletar-openalex.test.mjs"` | 9 testes, 9 aprovados, 0 falhas, saída 0; respostas simuladas. |
| `node "Protótipo/tests/serciente.test.cjs"` | Saída 0; sete mensagens OK. |
| `node --test "Protótipo/scripts/processar-curriculos.test.mjs"` | Saída 1; bloqueado por ERR_MODULE_NOT_FOUND (SAXES); não avalia as asserções. |
| `node --check` nos scripts SerCiente e scripts de processamento/testes | Aprovado. |

Saída da regressão frontend:

```text
OK: perfil 1 e CDUs 1, 7, 8
OK: perfil 2 e CDUs 1, 7, 8, 10, 11, 15
OK: perfil 5 e CDUs 15, 16, 17, 20
OK: consulta unificada, seleção, filtros, dados ausentes e restrição demonstrativa.
OK: catálogo OpenAlex, JSON curricular, paginação, filtros, identificação inconclusiva e perfis.
OK: coleta manual simulada, carregamento, bloqueio de duplicidade, navegação e conclusão.
OK: validação, seleção de fontes, persistência simulada, independência e histórico.
```

O coletor verifica bloqueio de sintéticos, pesquisa sem associação automática, ORCID confirmado, ID revisado, cursor/deduplicação, campos ausentes, distinção de estados, descarte de lote parcial, cursor repetido, links inseguros e retry HTTP 429 com mocks. Não prova comunicação ou recuperação real. O workflow exige testes curriculares e OpenAlex antes do relatório de revisão; não inferir número de testes curriculares nem sucesso do deploy sem logs.

Evidência fornecida: revisao-openalex(2).json, 30/11/2026 09:03:28.070 UTC; IDs 1–4 nao_habilitado, ID 6 inconclusivo, três candidatos, buscaLimitada=false. Não comprova inexistência do autor, recuperação real de obras ou conclusão do deploy. Consulte [registro de evidência](../../Doc/Relatorios/2026-11-30/03-identificacao-pesquisadores.md). Teste de identidade real confirmada, obras e links reais, acesso aberto, afiliações, interface visual, segurança e homologação continuam pendentes.
