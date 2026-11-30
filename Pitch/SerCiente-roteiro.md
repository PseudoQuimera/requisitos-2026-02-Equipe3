# SerCiente — roteiro preliminar de fala
Equipe 03 · 2026.2 · duração sugerida: 9min10s (mais até 50s de margem)

As falas entre aspas identificadas como originais foram fornecidas pelo apresentador. As demais são sugestões provisórias. O roteiro acompanha os nove tópicos do HTML.

## 01 — Apresentação do grupo (20s)
Apresentar os integrantes oralmente (nomes a inserir após confirmação), a disciplina e o SerCiente. Não inventar nomes.

## 02 — Problema a investigar (35s)
“Como apoiar o acompanhamento da produção científica e das oportunidades de atuação internacional dos docentes?”
É a formulação da Visão da Demanda. Contextualizar a possível dispersão de informações, sem afirmar que a situação institucional já foi validada.

## 03 — Proposta e público-alvo (50s)
Fala original: “E assim surgiu a ideia da aplicação... voltado para, ...”
Completar: uma aplicação voltada para docentes e gestores de internacionalização, apoiando consultas à produção científica e às oportunidades de atuação internacional.
Fala original: “E o Administrador... que seria a TI, provavelmente. Eu botei mais como apêndice, tem uma abazinha pra ele comandar algumas coisas”.
A atribuição à TI é uma hipótese, não uma confirmação institucional.

## 04 — Premissas (40s)
Fala original: “Antes de explicar oq tem no sistema vamos assumir algumas coisas...”
Explicar a possibilidade de obter XMLs por integração com a estrutura Lattes da Unifor. Acesso ao Extrator Lattes e autorização institucional ainda não comprovados. Não confundir essa premissa com o processamento XML, que é uma funcionalidade implementada parcialmente.

## 05 — Abrangência, funcionalidades e automações (1min20s)
Explicar os três blocos: tratamento do XML curricular, formação/titulação e publicações; catálogo de oportunidades; relatórios gerenciais.
[Abrir a aba Automações.] XML → JSON; OpenAlex via API, com pesquisa de autores evidenciada, recuperação de obras testada com mocks e identidade do docente real ainda inconclusiva; EURAXESS com catálogo parcial em JSON (120 programas no snapshot, não vagas abertas). Coletas independentes, sem agendamento periódico configurado. A configuração administrativa é demonstrativa e não dispara os workflows.
[Abrir a aba Suporte administrativo se houver tempo.] Gerenciamento de usuários e configuração das coletas. Não apresentar como autenticação real.

## 06 — Demonstração (2min40s)
[Abrir protótipo em nova aba; conferir a versão antes da apresentação.]
- Docente: currículo e produção científica (CDU-01/03); oportunidades (CDU-08).
- Gestor: as mesmas consultas e relatórios (CDU-11); demonstrar filtros e CSV se a versão do Relatório 6 estiver publicada. Se não estiver, usar a versão local atualizada ou explicar a diferença.
- Administrador: usuários (CDU-17) e configuração de coletas (CDU-20), brevemente.
O Relatório 6 de 30/11 oculta CDU-07, 10, 15, 16 da navegação sem retirar requisitos; CDU-18/19 são processos sem telas próprias. Relatórios CSV estão implementados parcialmente, mas a verificação visual e o deploy dessa revisão não foram confirmados no relatório.

## 07 — Engenharia de requisitos, evolução e GitHub (1min35s)
[Mostrar o repositório; navegar por Doc, CDUs, UML, issues e milestones, conforme o tempo.]
Falas originais encadeadas:
“Sobre o github, tá tudo bem documentadinho.”
“só o acompanhamento das sprints no começo ficou meio prejudicado, mas as mais recentes tão bem documentadas em Relatórios/”
[Apontar para Doc/Relatorios no GitHub.]
“E qqr coisa dá pra pegar o histórico do Github tmb que tem todo o andamento do projeto.”
“O app inclusive tá rodando nele, pelo Actions(ou Pages, sla)”
Ajuste técnico para a última frase: o GitHub Pages hospeda o protótipo e o GitHub Actions executa workflows de processamento, testes, coleta e publicação. A publicação de 29/11 foi registrada; a revisão de 30/11 ainda precisa de confirmação.
Evitar afirmar que todas as issues estão fechadas ou que todo o backlog está documentado: README registra ausência de backlog em documento separado.

## 08 — Benefícios e impacto (55s)
O benefício principal é conseguir acompanhar a produção científica e oportunidades internacionais mais facilmente. A integração futura ao AVA poderia tornar o acesso ainda mais conveniente, por estar mais próximo da rotina dos docentes. Não declarar benefícios medidos ou integração realizada.

## 09 — Encerramento (15s)
Agradecer e deixar o repositório acessível.

## Referências de trabalho e pendências
- ZIP requisitos-2026-02-Equipe3: README, Visão da Demanda v1.9, SRS v0.8, relatórios de 29 e 30/11 (especialmente 06-ajuste-navegacao-implementacao-relatorios.md), workflow deploy.yml e configuração remota .git/config.
- Descrição das Entregas: pitch de 8–10 minutos; PDF obrigatório; demonstrar repositório, issues e evolução.
- Guia de Branding Unifor: paleta da p. 28 e tipografia da p. 31.
- URL do protótipo inferida pelo padrão GitHub Pages a partir do repositório, não verificada ao vivo. Nomes dos integrantes e publicação da última atualização a confirmar. Premissas e narrativa ainda podem ser refinadas.
