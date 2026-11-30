# CDU-07 — Consultar missões internacionais

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Versão:** 0.1  
**Módulo:** M03 — Internacionalização  
**Prioridade:** Essencial (RF-07)  
**Escopo:** Inicial  
**Situação:** Especificação preliminar; validação institucional pendente.  
**Referências de versão:** Visão da Demanda v1.8, SRS v0.7 e protótipo v1.5.

## Histórico de versões

| Data | Versão | Descrição | Responsável |
| --- | --- | --- | --- |
| 30/11/2026 | 0.1 | Elaboração da especificação detalhada com base nos requisitos existentes e na inspeção do protótipo v1.5. | Equipe 3 (minuta para revisão) |

## 1. Objetivo

Consultar missões internacionais disponíveis, sem cadastro, edição ou exclusão. A origem, o responsável e os campos definitivos do registro dependem das áreas responsáveis (RN-10).

## 2. Atores e abrangência

| Ator / participante | Participação |
| --- | --- |
| AT-01 — Docente | consulta apenas missões próprias. |
| AT-02 — Gestor de Internacionalização | consulta institucional. |

As associações de atores do diagrama vigente são preservadas. Dependências técnicas ou responsabilidades internas não acrescentam novos atores ao modelo. INT-05 é dependência transversal dos acessos humanos, condicionada à disponibilização institucional.

## 3. Precondições

- Usuário identificado e autorizado.
- Registros de missões disponíveis por mecanismo aprovado para o fluxo principal.

Estas condições descrevem o sistema pretendido, não garantias oferecidas pelo protótipo.

## 4. Fluxo principal

| Passo | Ator / sistema | Ação |
| --- | --- | --- |
| 1 | Ator | Acessa a consulta de missões. |
| 2 | Sistema | Verifica o perfil e delimita os registros permitidos. |
| 3 | Sistema | Recupera as missões disponíveis no escopo autorizado. |
| 4 | Sistema | Apresenta os campos aprovados e disponíveis, sem oferecer manutenção. |
| 5 | Ator | Consulta as informações e encerra a operação. |

## 5. Fluxos alternativos e de exceção

Os tratamentos detalham os requisitos existentes como minuta para revisão. A política de tratamento, as mensagens e os detalhes operacionais não definidos no SRS permanecem sujeitos à validação; não constituem novos requisitos homologados.

### 5.1 Consulta própria (passo 2)

Restringir o conjunto a AT-01; AT-02 consulta institucionalmente.

### 5.2 Nenhuma missão disponível (passo 3)

Informar ausência de registros, sem afirmar que não houve missões.

### 5.3 Campos indisponíveis (passo 4)

Indicar lacunas sem preencher informações fictícias.

### 5.4 Falha ou acesso negado (passos 2–3)

Comunicar a impossibilidade da consulta e não divulgar registros restritos.

## 6. Pós-condições

- A consulta não modifica os registros.
- Somente informações autorizadas são apresentadas.

## 7. Requisitos e regras relacionados

| Identificador | Relação com o caso de uso |
| --- | --- |
| NEC-05 / F-07 / RF-07 | Consulta de missões internacionais. |
| RI-01, RI-02, RI-04 | Acesso, apresentação e retorno. |
| RD-08 | Dados de missões conforme campos aprovados. |
| RN-08, RN-10 | Permissões e definição dos campos e critérios de registro. |
| RF-15 | Rastreabilidade de origem, quando disponível. |

### 7.1 Requisitos não funcionais e segurança

RNF-01, RNF-03 a RNF-05, RNF-08 a RNF-11, RNF-13, RNF-15, RNF-16, RNF-18 e RNF-19.

A seleção acima indica aplicabilidade proposta. Definições, critérios normativos e metas permanecem no SRS; não altera a matriz vigente.

## 8. Representação no protótipo v1.5

**Situação de realização:** demonstrativa.
A tela utiliza `MS` e `dn()` e apresenta docente, destino, país, período e finalidade. O perfil docente é restrito ao docente de exemplo de ID 1 (`m.d===1`); o gestor vê todas as missões de exemplo. Não há formulário de manutenção nem filtros específicos. Os dados são fictícios; não existe fonte institucional de missões confirmada. Os campos da tabela são exemplos de interface e não definições homologadas.

### 8.1 Referências de implementação

- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-07-missoes/script.js).
- [Recurso compartilhado — dados-demonstrativos.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/dados-demonstrativos.js).
- [Recurso compartilhado — navegacao.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/navegacao.js).
- [Suíte de regressão offline](../../Prot%C3%B3tipo/tests/serciente.test.cjs).

Não há nova captura de tela anexada. A documentação visual será tratada na etapa própria; os CDUs de processo não possuem telas independentes.

## 9. Critérios de aceitação e verificação

O critério normativo permanece no RF-07 do SRS. Os cenários seguintes detalham sua verificação e distinguem inspeção, asserções offline e lacunas.

| Cenário | Resultado esperado | Evidência e situação na v1.5 |
| --- | --- | --- |
| Consulta por perfil | AT-01 vê apenas registros próprios; AT-02 consulta institucionalmente. | Lógica inspecionada; suíte verifica menu e cabeçalho. |
| Consulta somente leitura | Não há comandos de registro. | Tela inspecionada. |
| Campos e origem | Apresentar dados aprovados e sua disponibilidade. | Exemplos fictícios; origem e campos definitivos pendentes. |
| Ausência/falha | Informar indisponibilidade sem inferências. | Teste com dados reais e falhas pendente. |

A suíte offline utiliza VM, mocks de DOM, armazenamento e fetch, e temporizadores controlados. O relatório de transferência registra execução bem-sucedida; as asserções citadas são as existentes no código. Nenhum novo teste foi executado para esta especificação. Testes offline não comprovam navegação visual, segurança ou integração institucional real.

## 10. Pendências e validação

- PQ-11: informações exigidas para missões, origem e responsável.
- PQ-08 e PQ-09: permissões e privacidade.
- Validar os campos e testar com registros autorizados.
- Submeter a minuta à revisão da equipe e validação institucional.

## 11. Referências documentais

- [Visão da Demanda](../Vis%C3%A3o%20de%20Demanda.md), v1.8 — necessidades e escopo.
- [Especificação de Requisito de Software](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), v0.7 — 3.2.3 e 3.3.3, seções 4 e 5 e Apêndice B.
- [Matriz de Rastreabilidade](../Matriz_de_Rastreabilidade.md), v0.6 — atualização posterior prevista.
- [Diagrama de Casos de Uso](../UML/Diagrama%20de%20Casos%20de%20Uso.puml) — associações vigentes.
- [Índice dos CDUs](README.md) — especificações relacionadas.
- Relatório de transferência de conhecimento técnico e acadêmico v1.5 — documento fornecido à revisão; não se presume que esteja arquivado no repositório.
