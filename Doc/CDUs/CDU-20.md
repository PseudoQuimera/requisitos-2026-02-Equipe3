# CDU-20 — Configurar periodicidade das coletas automáticas

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Versão:** 0.2  
**Módulo:** Automações — transversal a M02, M04 e M06  
**Prioridade:** Essencial (proposta) (RF-20)  
**Escopo:** Inicial  
**Situação:** Especificação preliminar; validação institucional pendente.  
**Referências de versão:** Visão da Demanda v1.9, SRS v0.8 e protótipo v1.6.

## Histórico de versões

| Data | Versão | Descrição | Responsável |
| --- | --- | --- | --- |
| 30/11/2026 | 0.1 | Elaboração da especificação detalhada com base nos requisitos existentes e na inspeção do protótipo v1.5. | Equipe 3 (minuta para revisão) |
| 30/11/2026 | 0.2 | Atualização de realização e verificação na evolução curricular/OpenAlex. | Minuta para revisão da Equipe 3 |

## 1. Objetivo

Permitir ao administrador configurar independentemente a periodicidade de RF-18 e RF-19, sem frequência fixa. A configuração do sistema pretendido deve produzir efeito real sobre a execução autorizada de cada processo. Unidades, limites operacionais, escolha de fontes e execução manual são detalhes a validar; as extensões demonstrativas não constituem requisitos homologados.

## 2. Atores e abrangência

| Ator / participante | Participação |
| --- | --- |
| AT-05 — Administrador do Sistema | configura periodicidades independentes. AT-01 e AT-02 não podem configurar; fontes externas não são participantes diretos deste CDU. |

As associações de atores do diagrama vigente são preservadas. Dependências técnicas ou responsabilidades internas não acrescentam novos atores ao modelo. INT-05 é dependência transversal dos acessos humanos, condicionada à disponibilização institucional.

## 3. Precondições

- Administrador identificado e autorizado.
- Mecanismo de persistência e execução programada disponível no sistema pretendido.
- Critérios de periodicidade e restrições operacionais das fontes definidos ou aprovados antes de aplicação real.

Estas condições descrevem o sistema pretendido, não garantias oferecidas pelo protótipo.

## 4. Fluxo principal

| Passo | Ator / sistema | Ação |
| --- | --- | --- |
| 1 | AT-05 | Acessa a configuração das coletas. |
| 2 | Sistema | Verifica autorização e apresenta as periodicidades registradas separadamente para RF-18 e RF-19, indicando ausência de configuração se aplicável. |
| 3 | AT-05 | Seleciona o processo cuja periodicidade pretende configurar. |
| 4 | AT-05 | Informa ou altera o intervalo conforme os valores e unidades autorizados. |
| 5 | Sistema | Valida a periodicidade em relação aos critérios e condições de acesso aplicáveis. |
| 6 | Sistema | Registra a configuração autorizada e aplica-a ao mecanismo de execução do processo selecionado, preservando a configuração do outro. |
| 7 | Sistema | Apresenta a situação resultante e confirma somente alterações efetivamente aplicadas. |
| 8 | AT-05 | Pode configurar o outro processo de forma independente ou encerrar. |

## 5. Fluxos alternativos e de exceção

Os tratamentos detalham os requisitos existentes como minuta para revisão. A política de tratamento, as mensagens e os detalhes operacionais não definidos no SRS permanecem sujeitos à validação; não constituem novos requisitos homologados.

### 5.1 Periodicidade inválida (passo 5)

Rejeitar a operação e indicar o problema; preservar a configuração válida anterior.

### 5.2 Configuração não definida (passo 2)

Informar que não há periodicidade registrada, sem inventar valor padrão.

### 5.3 Falha de persistência ou aplicação (passo 6)

Informar falha, sem declarar configuração efetiva; preservar ou recuperar estado consistente conforme política aprovada.

### 5.4 Acesso não autorizado (passo 2)

Impedir acesso ou alteração por AT-01, AT-02 e demais perfis não autorizados.

### 5.5 Encerramento sem salvar (passo 4)

Não aplicar alterações não confirmadas.

## 6. Pós-condições

- Em sucesso, a periodicidade autorizada do processo escolhido fica registrada e produz efeito real na sua execução; a outra permanece inalterada.
- Em falha ou rejeição, não declarar alteração bem-sucedida. Operações relevantes são registráveis conforme requisitos de auditoria.

## 7. Requisitos e regras relacionados

| Identificador | Relação com o caso de uso |
| --- | --- |
| NEC-07 / RF-20 | Não há F histórico associado. |
| RF-18, RF-19 | Processos independentes configuráveis. |
| RI-01, RI-04 | Acesso e feedback. |
| RN-08 | Permissões propostas. |
| RD-14, RD-15 | Histórico das alterações relevantes, quando aplicável. |
| RF-15, RF-16 / INT-06 a INT-08 | Consulta dos resultados dos processos, não comandos reais de execução neste CDU. |
| RPD-02, RPD-03 | Condições de acesso e integração. |

### 7.1 Requisitos não funcionais e segurança

RNF-01, RNF-03 a RNF-07, RNF-11, RNF-13, RNF-15 a RNF-19; RSP-01, RSP-02, RSP-04; RNP-04 para concorrência conforme critérios reais ainda a definir.

A seleção acima indica aplicabilidade proposta. Definições, critérios normativos e metas permanecem no SRS; não altera a matriz vigente.

## 8. Representação no protótipo v1.6

**Situação de realização:** demonstrativa.

### 8.1 Configuração local

A tela Configuração da coleta apresenta dois formulários independentes, primeiro CDU-19 e depois CDU-18. Quantidade inteira positiva e unidade horas/dias; sem valor inicial (placeholder Ex.: 7, unidade visual dias). O limite de JavaScript `9007199254740991` é técnico, não regra institucional. Não há conversão automática entre unidades. CDU-19 oferece fontes EURAXESS (único coletor real), Erasmus+ e DAAD (exemplos); escolha de uma, várias ou todas, checkbox geral indeterminado quando parcial, contador, IDs válidos sem duplicação. A periodicidade é comum às fontes selecionadas de CDU-19; não há periodicidade individual por fonte. CDU-18 não permite escolher bases. EURAXESS aparece marcado inicialmente, mas não há preferência até salvar.

`salvarColeta` usa `valueAsNumber` e `configValida`; `registrarConfiguracaoColeta` exige `cur===5`, processo válido e gravação bem-sucedida. A chave LocalStorage `serciente:configuracao-coletas:v1` contém as preferências 18 e 19, inicialmente nulas. A configuração salva é restaurada e validada na recarga; leitura inválida inicia sem configuração válida. Falha de escrita gera mensagem e preserva estado anterior. O formulário alterado é atualizado sem perder edições não salvas do outro. Preferências ficam na origem/navegador, podendo ser compartilhadas por contas fictícias na mesma origem; sem sincronização, identidade autenticada ou persistência central. Não há token, API, cron, gravação no Git ou efeito no coletor real.

### 8.2 Extensão demonstrativa — coleta manual

Após salvar a configuração do processo, AT-05 pode acionar Coletar agora. Sem configuração salva, botões ficam desabilitados; a regra é decisão de prototipação, não política institucional. A rotina `simularColeta` captura as fontes salvas no início, desabilita repetição por processo, exibe Coletando… e progresso indeterminado. O temporizador de 1800 ms é demonstrativo, não desempenho de coleta. CDU-18 e CDU-19 podem simular simultaneamente. Ao terminar, usa itens fictícios e conta possíveis duplicidades por título normalizado; CDU-16 oferece também falha simulada. A origem capturada não muda caso o administrador salve nova configuração durante a execução. A conclusão atualiza o histórico em memória exibido nos CDUs 15 e 16, sem redesenhar os formulários. Execução e histórico sobrevivem à navegação na página, mas não à recarga, diferentemente das preferências. Nenhuma fonte é acessada, nenhum dado é importado e nenhum workflow é iniciado. O botão não constitui novo RF/CDU.

### 8.3 Referências de implementação

- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-20-configuracao-coleta/script.js).
- [style.css](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-20-configuracao-coleta/style.css).
- [Recurso compartilhado — coletas-simuladas.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/coletas-simuladas.js).
- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-16-integracoes/script.js).
- [coletor.yml](../../.github/workflows/coletor.yml).
- [Suíte de regressão offline](../../Prot%C3%B3tipo/tests/serciente.test.cjs).

Não há nova captura de tela anexada. A documentação visual será tratada na etapa própria; os CDUs de processo não possuem telas independentes.

## 9. Critérios de aceitação e verificação

O critério normativo permanece no RF-20 do SRS. Os cenários seguintes detalham sua verificação e distinguem inspeção, asserções offline e lacunas.

| Cenário | Resultado esperado | Evidência e situação na v1.6 |
| --- | --- | --- |
| Periodicidades independentes | Alterar uma sem alterar a outra; efeito real sobre o agendamento. | Suíte verifica preferências independentes e restauração simulada; efeito real não implementado. |
| Autorização | Impedir alteração por AT-01 e AT-02. | Suíte rejeita configuração por perfis não administradores; autorização real pendente. |
| Validação e persistência | Rejeitar intervalo inválido e preservar configuração válida. | Suíte verifica 0, -1, 1.5, Infinity, NaN, fontes inválidas/repetidas e JSON corrompido; falha de escrita não testada. |
| Seleção demonstrativa | Uma, múltiplas ou todas as fontes; nenhuma inválida. | Suíte verifica seleção geral, indeterminação, contagem, ausência e persistência em mocks. |
| Coleta manual simulada | Feedback, bloqueio por processo, conclusão e origem capturada. | Suíte verifica progresso, rejeição repetida, navegação, concorrência, conclusão e histórico; cliques reais pendentes. |

A suíte offline utiliza VM, mocks de DOM, armazenamento e fetch, e temporizadores controlados. O relatório de transferência registra execução bem-sucedida; as asserções citadas são as existentes no código. Nenhum novo teste foi executado para esta especificação. Testes offline não comprovam navegação visual, segurança ou integração institucional real.

## 10. Pendências e validação

- PQ-04: valores, unidades e limites operacionais autorizados, sem frequência padrão.
- PQ-08: permissões reais. PQ-12: fontes autorizadas e condições de reutilização.
- Validar se seleção de fontes e execução manual integrarão o sistema definitivo; não criar novos RF/RN sem decisão.
- Definir persistência central, scheduler, auditoria e política de falhas para produção.
- Testar formulário em navegador real, armazenamento indisponível, acessibilidade e efetividade futura do agendamento.
- Submeter a minuta à revisão da equipe e validação institucional.

## 11. Referências documentais

- [Visão da Demanda](../Vis%C3%A3o%20de%20Demanda.md), v1.9 — necessidades e escopo.
- [Especificação de Requisito de Software](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), v0.8 — 3.2.8, 3.2.9 e 3.8, seções 4 e 5 e Apêndice B.
- [Matriz de Rastreabilidade](../Matriz_de_Rastreabilidade.md), v0.8 — realização e evidências atualizadas.
- [Diagrama de Casos de Uso](../UML/Diagrama%20de%20Casos%20de%20Uso.puml) — associações vigentes.
- [Índice dos CDUs](README.md) — especificações relacionadas.
- Relatório de transferência de conhecimento técnico e acadêmico v1.5 — documento fornecido à revisão; não se presume que esteja arquivado no repositório.
