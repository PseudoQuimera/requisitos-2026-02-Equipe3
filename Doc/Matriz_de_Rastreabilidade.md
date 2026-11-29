# SerCiente — Matriz de rastreabilidade v0.6

Base: SRS v0.6, seções 3.8 e 5.1, e PlantUML v0.6. Visão de Demanda v1.7 disponível e utilizada nesta revisão.

## 1. Matriz consolidada

| NEC | F histórico | RF | CDU | Atores | INT direto ou indireto | Situação |
|---|---|---|---|---|---|---|
| NEC-01 | F-01 | RF-01 | CDU-01 | AT-01, AT-02 | INT-01, INT-03 (indireto) | Inicial |
| NEC-01 | F-02 | RF-02 | CDU-01 | AT-01, AT-02 | INT-01 | Inicial |
| NEC-02, NEC-04 | F-03 | RF-03 | CDU-03 | AT-01, AT-02 | — | Inicial |
| NEC-03 | F-04 | RF-04 | CDU-04 | — | — | Excluído |
| NEC-02 | F-05 | RF-05 | CDU-05 | AT-01, AT-02 | — | Evolução futura |
| NEC-04 | F-06 → F-03 | RF-06 → RF-03 | CDU-06 → CDU-03 | — | — | Incorporado |
| NEC-05 | F-07 | RF-07 | CDU-07 | AT-01, AT-02 | — | Inicial |
| NEC-09 | F-08 | RF-08 | CDU-08 | AT-01, AT-02 | — | Inicial |
| NEC-09 | F-09 | RF-09 | CDU-09 | — | — | Excluído |
| NEC-06 | F-10 | RF-10 | CDU-10 | AT-02 | — | Inicial |
| NEC-06 | F-11 | RF-11 | CDU-11 | AT-02 | — | Inicial |
| NEC-06 | F-12 | RF-12 | CDU-12 | — | — | Governança pendente |
| NEC-06 | F-13 | RF-13 | CDU-13 | — | — | Governança pendente |
| NEC-07 | F-14 | RF-14 | CDU-14 | — | — | Suspenso |
| NEC-07 | F-15 | RF-15 | CDU-15 | AT-02, AT-05 (consulta) | INT-06, INT-08 | Inicial |
| NEC-07 | F-17 | RF-16 | CDU-16 | AT-05 | INT-06, INT-07, INT-08 | Inicial |
| NEC-08 | F-16 | RF-17 | CDU-17 | AT-05 | — | Inicial |
| NEC-02, NEC-04, NEC-07 | — | RF-18 | CDU-18 | AT-07, AT-08 | INT-01, INT-02, INT-06, INT-07, INT-08 | Inicial |
| NEC-09, NEC-07 | — | RF-19 | CDU-19 | AT-10 | INT-04, INT-06, INT-07, INT-08 | Inicial |
| NEC-07 | — | RF-20 | CDU-20 | AT-05 | — | Inicial |

INT-05 é transversal, condicionado à disponibilidade da autenticação institucional. Ausência de INT específico não implica ausência de dependências indiretas entre RF. Não foram criados identificadores F para RF-18 a RF-20.

## 2. Integrações — rastreabilidade reversa

| INT | Finalidade | Referências do SRS |
|---|---|---|
| INT-01 | Obter dados curriculares e científicos via integração institucional com Lattes/CNPq. | AT-07; RF-01, RF-02, RF-18 |
| INT-02 | Obter publicações nacionais e internacionais de bases autorizadas. | AT-08; RF-18 |
| INT-03 | Obter dados cadastrais e vínculos docentes dos sistemas acadêmicos. | AT-09; RF-01 (indireta) |
| INT-04 | Obter e atualizar oportunidades internacionais de fontes autorizadas. | AT-10; RF-19 |
| INT-05 | Possibilitar autenticação institucional, caso disponibilizada. | Transversal |
| INT-06 | Registrar resultados das integrações. | RF-15, RF-16, RF-18, RF-19 |
| INT-07 | Identificar e registrar falhas para consulta administrativa. | RF-16, RF-18, RF-19 |
| INT-08 | Registrar a data da última atualização dos dados externos. | RF-15, RF-16, RF-18, RF-19 |

## 3. Verificação e pendências

- 20 RF catalogados; 13 iniciais; 12 CDU ativos; 18 associações AT × CDU previstas no PlantUML.
- CDU-02 incorporado ao CDU-01; F-16 → RF-17 e F-17 → RF-16 preservados.
- AT-09 vinculado ao INT-03, sem CDU direto.
- RF-05 futuro; RF-12 e RF-13 governança pendente; RF-04 e RF-09 excluídos; RF-14 suspenso.
- Origem das missões e permissões de escrita docente pendentes.
- Integrações reais, renderização UML e testes de navegador do protótipo ainda pendentes.
- Os arquivos de origem não foram alterados.

Na versão inicial, colaborações científicas limitam-se às coautorias e afiliações institucionais identificáveis nos metadados das produções coletadas. Projetos conjuntos, grupos de pesquisa e outras parcerias sem produção registrada ficam fora do escopo inicial e poderão ser avaliados futuramente. A ausência de registros não implica inexistência de colaboração; a cobertura depende da disponibilidade, completude e qualidade dos metadados. Não haverá cadastro manual de colaborações.
