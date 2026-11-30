# CDU-17 — Administrar usuários e permissões

**Projeto:** SerCiente — Sistema de Gestão da Produção Científica e Internacionalização Docente  
**Equipe:** Grupo 3 — Requisitos e Modelagem de Sistemas — 2026.2  
**Versão:** 0.1  
**Módulo:** M07 — Identidade e Controle de Acesso  
**Prioridade:** Essencial (RF-17)  
**Escopo:** Inicial  
**Situação:** Especificação preliminar; validação institucional pendente.  
**Referências de versão:** Visão da Demanda v1.8, SRS v0.7 e protótipo v1.5.

## Histórico de versões

| Data | Versão | Descrição | Responsável |
| --- | --- | --- | --- |
| 30/11/2026 | 0.1 | Elaboração da especificação detalhada com base nos requisitos existentes e na inspeção do protótipo v1.5. | Equipe 3 (minuta para revisão) |

## 1. Objetivo

Administrar usuários e permissões de acordo com perfis institucionais definidos, incluindo cadastro ou habilitação, consulta, associação a perfil, alteração de permissões e ativação/desativação. Não confere governança científica ao administrador.

## 2. Atores e abrangência

| Ator / participante | Participação |
| --- | --- |
| AT-05 — Administrador do Sistema | consulta, habilita, associa perfis e administra acessos autorizados. AT-01 e AT-02 não administram permissões. |

As associações de atores do diagrama vigente são preservadas. Dependências técnicas ou responsabilidades internas não acrescentam novos atores ao modelo. INT-05 é dependência transversal dos acessos humanos, condicionada à disponibilização institucional.

## 3. Precondições

- Administrador identificado e autorizado por mecanismo efetivo.
- Perfis, regras de autorização e política de identificação institucional definidos.
- Usuário existente para consulta ou alteração; dados necessários disponíveis para habilitação.

Estas condições descrevem o sistema pretendido, não garantias oferecidas pelo protótipo.

## 4. Fluxo principal

| Passo | Ator / sistema | Ação |
| --- | --- | --- |
| 1 | AT-05 | Acessa usuários e permissões. |
| 2 | Sistema | Verifica autorização administrativa e apresenta usuários e situações permitidas. |
| 3 | AT-05 | Seleciona um usuário para consultar ou alterar. |
| 4 | Sistema | Apresenta os dados, perfil, permissões e situação disponíveis. |
| 5 | AT-05 | Solicita alteração autorizada de perfil, permissões ou situação. |
| 6 | Sistema | Valida a operação e as regras de autorização, aplica a alteração e registra a operação relevante. |
| 7 | Sistema | Apresenta confirmação e a situação resultante. |
| 8 | AT-05 | Consulta outro usuário ou encerra a operação. |

## 5. Fluxos alternativos e de exceção

Os tratamentos detalham os requisitos existentes como minuta para revisão. A política de tratamento, as mensagens e os detalhes operacionais não definidos no SRS permanecem sujeitos à validação; não constituem novos requisitos homologados.

### 5.1 Consulta sem alteração (passo 4)

Encerrar ou retornar à lista sem modificar registros.

### 5.2 Cadastro ou habilitação (alternativo ao passo 3)

AT-05 informa os dados necessários e perfil permitido conforme política institucional; sistema valida, cria/habilita, registra e retorna ao passo 7.

### 5.3 Ativar/desativar (passo 5)

Solicitar alteração de situação; sistema valida e aplica somente se autorizada.

### 5.4 Dados inválidos ou conflito com política (passo 6)

Rejeitar alteração, informar motivo aplicável e preservar estado anterior.

### 5.5 Falha de persistência ou acesso negado (passos 2 ou 6)

Não declarar sucesso sem persistência; impedir operação não autorizada e tratar falha conforme requisitos de segurança.

## 6. Pós-condições

- Em caso de sucesso, dados de acesso e permissões refletem a operação autorizada; alterações relevantes são auditáveis.
- Em caso de consulta, rejeição ou falha, não ocorre alteração indevida.

## 7. Requisitos e regras relacionados

| Identificador | Relação com o caso de uso |
| --- | --- |
| NEC-08 / F-16 / RF-17 | Administração de usuários; F-16 é a referência histórica. |
| RI-01, RI-04 | Acesso e mensagens. |
| RN-08 | Consulta conforme permissões. |
| RD-14, RD-15 | Histórico de alterações, operação, data e responsável. |
| INT-05 | Autenticação institucional, condicionada à disponibilização. |
| RSP-01 a RSP-07 | Identidade, autorização, credenciais, auditoria e privacidade conforme aplicabilidade. |

### 7.1 Requisitos não funcionais e segurança

RNF-01, RNF-03 a RNF-11, RNF-13, RNF-15, RNF-16, RNF-18 e RNF-19. Controle efetivo exige mecanismo além do frontend.

A seleção acima indica aplicabilidade proposta. Definições, critérios normativos e metas permanecem no SRS; não altera a matriz vigente.

## 8. Representação no protótipo v1.5

**Situação de realização:** demonstrativa.
A tela usa quatro usuários fictícios em `US`, permite selecionar AT-01, AT-02 ou AT-05, ativar/desativar e habilitar usuário com nome e perfil; `uc()` e `addUser()` exigem `cur===5`. Nome vazio gera mensagem. `LG` registra alterações na sessão, com data de exemplo e usuário afetado, sem identidade autenticada do responsável. Os arrays são voláteis; não alteram as contas fictícias do AVA, sessões, permissões efetivas ou diretório institucional. Não há edição granular de permissões nem proteção de servidor. O acesso direto por hash e credenciais fictícias públicas não constituem segurança real. Não utilizar credenciais ou dados pessoais reais.

### 8.1 Referências de implementação

- [script.js](../../Prot%C3%B3tipo/Frontend/src/serciente/casos-de-uso/cdu-17-usuarios/script.js).
- [Recurso compartilhado — navegacao.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/navegacao.js).
- [Recurso compartilhado — dados-demonstrativos.js](../../Prot%C3%B3tipo/Frontend/src/serciente/compartilhado/js/dados-demonstrativos.js).
- [index.html](../../Prot%C3%B3tipo/Frontend/src/index.html).
- [Suíte de regressão offline](../../Prot%C3%B3tipo/tests/serciente.test.cjs).

Não há nova captura de tela anexada. A documentação visual será tratada na etapa própria; os CDUs de processo não possuem telas independentes.

## 9. Critérios de aceitação e verificação

O critério normativo permanece no RF-17 do SRS. Os cenários seguintes detalham sua verificação e distinguem inspeção, asserções offline e lacunas.

| Cenário | Resultado esperado | Evidência e situação na v1.5 |
| --- | --- | --- |
| Consulta e associação a perfil | Administrador consulta usuários e altera perfil autorizado. | Controles e funções inspecionados; suíte verifica menu/cabeçalho. |
| Habilitação e situação | Habilitar, ativar e desativar acessos conforme política. | Simulação inspecionada; teste funcional específico e integração real pendentes. |
| Autorização e persistência | Impedir operação não autorizada e manter efeito real. | Checagem local de perfil; sem persistência central ou autorização efetiva. |
| Auditoria | Registrar operação, data e responsável. | Lista de sessão inspecionada; auditoria real pendente. |

A suíte offline utiliza VM, mocks de DOM, armazenamento e fetch, e temporizadores controlados. O relatório de transferência registra execução bem-sucedida; as asserções citadas são as existentes no código. Nenhum novo teste foi executado para esta especificação. Testes offline não comprovam navegação visual, segurança ou integração institucional real.

## 10. Pendências e validação

- PQ-08 e PQ-09: perfis, autorização e privacidade.
- PQ-14: integração institucional e mecanismo de identidade.
- Definir regras de habilitação, conflitos de permissões, auditoria e retenção.
- Validar controle de acesso efetivo e realizar testes específicos de administração.
- Submeter a minuta à revisão da equipe e validação institucional.

## 11. Referências documentais

- [Visão da Demanda](../Vis%C3%A3o%20de%20Demanda.md), v1.8 — necessidades e escopo.
- [Especificação de Requisito de Software](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), v0.7 — 3.2.7, 3.3.5 e 3.7, seções 4 e 5 e Apêndice B.
- [Matriz de Rastreabilidade](../Matriz_de_Rastreabilidade.md), v0.6 — atualização posterior prevista.
- [Diagrama de Casos de Uso](../UML/Diagrama%20de%20Casos%20de%20Uso.puml) — associações vigentes.
- [Índice dos CDUs](README.md) — especificações relacionadas.
- Relatório de transferência de conhecimento técnico e acadêmico v1.5 — documento fornecido à revisão; não se presume que esteja arquivado no repositório.
