# SerCiente — roteiro preliminar de fala
Equipe 03 · 2026.2 · duração sugerida: 9min30s (incluindo transições)

As falas entre aspas identificadas como originais foram fornecidas pelo apresentador. As demais são sugestões provisórias. O roteiro acompanha os oito tópicos do HTML.

## 01 — Apresentação do grupo (20s)
Apresentar os integrantes oralmente (nomes a inserir após confirmação), a disciplina e o SerCiente. Não inventar nomes.

## 02 — Problema a investigar (35s)
“Como apoiar o acompanhamento da produção científica e das oportunidades de atuação internacional dos docentes?”
É a formulação da Visão da Demanda. Contextualizar a possível dispersão de informações, sem afirmar que a situação institucional já foi validada.

## 03 — Proposta e público-alvo (50s)
Fala original: “E assim surgiu a ideia da aplicação... voltado para...”
Completar: uma aplicação voltada para docentes e gestores de internacionalização, apoiando consultas à produção científica e às oportunidades de atuação internacional.
Fala original: “E o Administrador... que seria a TI, provavelmente. Eu botei mais como apêndice, tem uma abazinha pra ele comandar algumas coisas”.
A atribuição à TI é uma hipótese, não uma confirmação institucional.

## 04 — Premissas (50s)
Fala original: “Antes de explicar oq tem no sistema vamos assumir algumas coisas...”
Fala sugerida: “Um dos requisitos é obter os currículos por meio de uma integração com o sistema Lattes da Unifor. Essa integração não foi implementada no protótipo. Além dos currículos, precisamos de fontes externas para a produção científica e para as oportunidades internacionais. Nessas duas, conseguimos avançar com o OpenAlex e o EURAXESS. No próximo slide, vou mostrar o que fizemos no lugar da integração curricular.” Acesso ao Extrator Lattes e autorização institucional ainda não comprovados.

### 04 — Fonte do currículo (complemento das premissas)
[Mostrar a página institucional no iframe. Se não carregar, clicar em Abrir página original.] Fala sugerida: “Usamos páginas curriculares institucionais como referência para construir uma representação em XML. A partir dela, conseguimos trabalhar o processamento dos dados.” Apresentar a consulta como exemplo da fonte institucional de dados, sem afirmar que é o currículo específico do XML seguinte: os identificadores das duas consultas são diferentes. A integração para obtenção automática dos arquivos continua sendo uma premissa.

### 04 — XML (complemento das premissas)
[Avançar para o slide XML e, se necessário, rolar até os blocos de formação e produção bibliográfica.] Mostrar o formato de referência usado no protótipo. Trata-se de representação derivada do currículo institucional, não de exportação oficial do Lattes. Explicar brevemente que o tratamento do XML será abordado no tópico 05. Usar parte dos 50s previstos para as premissas.

## 05 — Abrangência, funcionalidades e automações (4min10s, incluindo demonstração)
[Slide introdutório — cerca de 20s.] Introduzir o que a aplicação abrange: currículo e produção científica, oportunidades internacionais e apoio à gestão. As automações sustentam essas consultas. O administrador é um apêndice.

### 05 — Currículo e produção científica (40s)
[No iframe, perfil Gestor, selecionar Marcelo Dias Ponte ou Átila Girão de Oliveira. Mostrar formação e produção bibliográfica oriunda do XML.]
Fala sugerida: “Aqui a gente já consegue ver as informações que foram tratadas a partir do XML, separadas por docente.” Não afirmar que a integração institucional para obtenção do XML existe.

### 05 — Produção científica — fonte externa (50s)
[No iframe, selecionar Átila Girão de Oliveira; rolar até “Produção científica — fonte externa”. Mostrar uma publicação, filtros, afiliações ou link original. Se houver tempo, alternar para Marcelo Dias Ponte.]
Fala sugerida: “Além do que vem do currículo, a gente tem uma fonte externa, o OpenAlex. A gente consegue buscar as produções e exibir os dados de cada publicação.”
Os dois docentes foram indicados pelo apresentador como exemplos com produções externas. O ZIP contém os respectivos XMLs autorizados e habilitação de consulta. O JSON publicado não foi acessível nesta revisão; conferir a presença das obras e o estado da coleta antes do pitch. Não inventar contagens nem afirmar que a identificação de todos os docentes funciona. Afiliação não comprova convênio; acesso ao texto depende da fonte original. As duas fontes são exibidas separadamente, sem deduplicação consolidada.

### 05 — Oportunidades internacionais (35s)
[No iframe, perfil Docente, clicar em Oportunidades internacionais no menu lateral. Mostrar a busca ou um filtro e um programa.] Explicar que o catálogo é coletado do EURAXESS. Os programas não são necessariamente vagas abertas.

### 05 — Relatórios (35s)
[No iframe, perfil Gestor, clicar em Relatórios. Demonstrar um filtro e, se oportuno, a exportação CSV.] Realização parcial do CDU-11, conforme Relatório 6. Não prometer funcionalidades ausentes.

### 05 — Suporte administrativo (25s)
[No iframe, perfil Administrador, mostrar brevemente Usuários e permissões ou Periodicidade das coletas.] Retomar a fala original do momento 03: é um apêndice. Controles demonstrativos, sem acionamento dos workflows reais e sem autenticação institucional implementada.

### 05 — Fontes de dados e automações (45s)
[Apontar as três linhas e o fluxo para JSON.] Fala sugerida: “A gente trabalhou essas três fontes de formas diferentes. No currículo, a gente trata o XML e converte os dados em JSON. No OpenAlex, a gente usa a própria API pra identificar o autor e recuperar as publicações. Já no EURAXESS, a gente faz web scraping da página permitida, extraindo as informações do HTML. Esses processos rodam pelo GitHub Actions, e o frontend lê os arquivos JSON.”
Detalhes de apoio: currículo com Node.js e SAXES; OpenAlex com identificação por evidências curriculares (nome e obras, títulos/anos ou DOI) e coleta paginada; EURAXESS com Node.js e Cheerio, apenas /jobs. Workflows sem periodicidade configurada; deploy em push na main ou disparo manual. Não declarar integração institucional nem validação de todos os casos reais.

**Operação da demonstração:** as telas são iframes da aplicação publicada. O perfil é selecionado pela URL; os casos de uso e o docente são selecionados manualmente, pois o código atual não oferece navegação direta por URL para eles. Se a página não carregar, tentar “Abrir protótipo” e conferir a conexão/publicação. Depois de interagir no iframe, clicar nas setas do rodapé do pitch para avançar. Não depender de teclas capturadas pelo iframe. Se os novos dados externos estiverem indisponíveis, explicar o fluxo e não substituir por dados fictícios.

## 06 — Engenharia de requisitos, evolução e GitHub (1min35s)
[Mostrar o repositório; navegar por Doc, CDUs, UML, issues e milestones, conforme o tempo.]
Falas originais encadeadas:
“Sobre o github, tá tudo bem documentadinho.”
“só o acompanhamento das sprints no começo ficou meio prejudicado, mas as mais recentes tão bem documentadas em Relatórios/”
[Apontar para Doc/Relatorios no GitHub.]
“E qqr coisa dá pra pegar o histórico do Github tmb que tem todo o andamento do projeto.”
“O app inclusive tá rodando nele, pelo Actions(ou Pages, sla)”
Ajuste técnico para a última frase: o GitHub Pages hospeda o protótipo e o GitHub Actions executa workflows de processamento, testes, coleta e publicação. A publicação de 29/11 foi registrada; a publicação da revisão atual precisa ser conferida antes do pitch.
Evitar afirmar que todas as issues estão fechadas ou que todo o backlog está documentado: README registra ausência de backlog em documento separado.

## 07 — Benefícios e impacto (55s)
O benefício principal é conseguir acompanhar a produção científica e oportunidades internacionais mais facilmente. A integração futura ao AVA poderia tornar o acesso ainda mais conveniente, por estar mais próximo da rotina dos docentes. Não declarar benefícios medidos ou integração realizada.

## 08 — Encerramento (15s)
Agradecer e deixar o repositório acessível.

## Referências de trabalho e pendências
- ZIP requisitos-2026-02-Equipe3: README, Visão da Demanda v1.9, SRS v0.8, relatórios de 29 e 30/11 (especialmente 06-ajuste-navegacao-implementacao-relatorios.md), workflow deploy.yml e configuração remota .git/config.
- Descrição das Entregas: pitch de 8–10 minutos; PDF obrigatório; demonstrar repositório, issues e evolução.
- Guia de Branding Unifor: paleta da p. 28 e tipografia da p. 31.
- URL do protótipo inferida pelo padrão GitHub Pages e caminho serciente/ confirmado no código; acesso remoto não verificável nesta revisão. Nomes dos integrantes e publicação da última atualização a confirmar. Premissas e narrativa ainda podem ser refinadas.

- Atualização de 30/11: fontes curriculares REAL-07 e REAL-08, docentes.json, INTEGRACAO-OPENALEX.md (ampliação da base e identificação por evidências), código de navegação e CDU-01/03. A documentação mais antiga ainda menciona somente REAL-06; não usar essa contagem como estado atual.
