# SerCiente — roteiro preliminar de fala
Equipe 03 · 2026.2 · duração sugerida: 9min45s (incluindo transições)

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

## 05 — Abrangência, funcionalidades e automações (cerca de 4min30s, incluindo demonstração)

### 05 — Da produção científica à atuação internacional (15s)
Introduzir os três eixos: currículos e produção científica, oportunidades internacionais e relatórios. As automações sustentam essas consultas; o administrador é um apêndice.

### 05 — Proposta de integração ao AVA (15s)
Fala sugerida: “A ideia é que o SerCiente fique dentro do próprio AVA, num ambiente que os professores já usam. A gente pensou em colocar uma aba ali pra facilitar o acesso. No protótipo, a gente simulou como seria isso.” A autenticação e a integração institucionais reais não estão implementadas.

### 05 — Acesso ao AVA / SerCiente no AVA (20s, dois slides)
[Mostrar o login simulado e os acessos de teste. Avançar para o ambiente Minhas Disciplinas, já autenticado como Gestor. Apontar a aba SerCiente na navegação. Avançar para a aba já aberta.] O pitch automatiza as transições da demonstração; a simulação original continua interativa. Não utilizar credenciais reais.

### 05 — Tratamento do XML (15s)
[Apontar o fluxo XML → extração e normalização → curriculos.json → SerCiente.] No projeto, o processamento é feito em Node.js com SAXES. Relembrar que a integração institucional para obtenção dos XMLs não foi implementada.

### 05 — Currículo e produção científica (20s)
[O slide abre o CDU-01/03 no perfil Gestor, com Marcelo Bezerra de Alcântara selecionado. Mostrar formação e produção bibliográfica; rolar se necessário.] “Aqui a gente já consegue ver as informações que foram tratadas a partir do XML, separadas por docente.”

### 05 — Coleta OpenAlex (20s)
[Apontar o fluxo identificação → API REST → JSON → SerCiente.] Identificação por evidências curriculares (nome, obras, títulos/anos ou DOI), coleta de metadados e links. O navegador lê o JSON; não consulta diretamente a API. A cobertura pode ser incompleta; afiliação não comprova convênio. As fontes permanecem separadas.

### 05 — Produção científica — fonte externa (30s, dois slides)
[Primeiro Átila Girão de Oliveira; depois Marcelo Dias Ponte. O pitch seleciona os docentes e posiciona a tela na seção OpenAlex.] Mostrar uma publicação, filtros, afiliações ou link original quando o catálogo carregar. “Além do que vem do currículo, a gente tem uma fonte externa, o OpenAlex.” Os exemplos foram indicados pelo apresentador; o ZIP contém os XMLs autorizados e a habilitação das consultas. A presença das obras publicadas não foi confirmada nesta revisão. Se o catálogo não carregar, utilizar o botão Importar openalex.json com o arquivo real publicado pelo projeto ou explicar o fluxo sem inventar resultados.

### 05 — Coleta EURAXESS (15s)
[Apontar o fluxo /jobs → extração do HTML → oportunidades.json → SerCiente.] Web scraping com Node.js e Cheerio na página permitida, respeitando restrições. Catálogo de programas não equivale a vagas abertas.

### 05 — Oportunidades internacionais (20s)
[CDU-08 abre automaticamente no perfil Gestor. Mostrar busca, filtros e um programa.] Também disponível ao docente.

### 05 — Geração de relatórios (parte dos 35s)
[Apontar o fluxo dados → filtros e consolidação → CSV.] Realização parcial, conforme Relatório 6. A geração no frontend não é coleta externa.

### 05 — Relatórios (restante dos 35s)
[CDU-11 abre automaticamente no perfil Gestor; mostrar um filtro e, se oportuno, exportação CSV.]

### 05 — Suporte administrativo (parte dos 25s)
[O pitch passa automaticamente ao perfil Administrador, CDU-17.] Retomar a fala do momento 03: “...eu botei mais como apêndice...” Mostrar usuários. Controles demonstrativos; não acionam os workflows reais.

### 05 — Execução das automações (20s)
[Apontar GitHub Actions → arquivos JSON → GitHub Pages.] Workflows independentes; a interface não configura a periodicidade real. O deploy ocorre em push na main ou disparo manual.

### 05 — Configuração das coletas (restante dos 25s)
[O pitch abre automaticamente o CDU-20.] Mostrar periodicidade. Controles demonstrativos; não acionam os workflows reais.

**Operação da demonstração:** usar as setas do pitch para avançar; o iframe compartilhado utiliza as telas originais do frontend do ZIP, incorporadas ao HTML com uma ponte de navegação específica do pitch. Não exige alterar nem publicar JS no repositório. Os currículos são normalizados a partir dos XMLs do ZIP usando as regras do processador adaptadas ao DOMParser do navegador; o catálogo EURAXESS é o do ZIP. O OpenAlex tenta carregar o JSON público do GitHub Pages e permite importar manualmente um JSON real se necessário. Não foram fabricados dados externos. O link “Abrir AVA publicado” abre a versão remota para comparação. O teste visual no ambiente de trabalho foi impedido pelo bloqueio do navegador; conferir a navegação e as obras externas no navegador da apresentação. Os outros tópicos continuam com sua numeração original.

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
O benefício principal é conseguir acompanhar a produção científica e oportunidades internacionais mais facilmente. O protótipo já demonstra como seria o acesso pela aba SerCiente no AVA simulado. Uma integração real ao AVA poderia tornar o acesso ainda mais conveniente, por estar mais próximo da rotina dos docentes. Não declarar benefícios medidos ou integração institucional realizada.

## 08 — Encerramento (15s)
Agradecer e deixar o repositório acessível.

## Referências de trabalho e pendências
- ZIP requisitos-2026-02-Equipe3: README, Visão da Demanda v1.9, SRS v0.8, relatórios de 29 e 30/11 (especialmente 06-ajuste-navegacao-implementacao-relatorios.md), workflow deploy.yml e configuração remota .git/config.
- Descrição das Entregas: pitch de 8–10 minutos; PDF obrigatório; demonstrar repositório, issues e evolução.
- Guia de Branding Unifor: paleta da p. 28 e tipografia da p. 31.
- URL do protótipo inferida pelo padrão GitHub Pages e caminho serciente/ confirmado no código; acesso remoto não verificável nesta revisão. Nomes dos integrantes e publicação da última atualização a confirmar. Premissas e narrativa ainda podem ser refinadas.

- Atualização de 30/11: fontes curriculares REAL-07 e REAL-08, docentes.json, INTEGRACAO-OPENALEX.md (ampliação da base e identificação por evidências), código de navegação e CDU-01/03. A documentação mais antiga ainda menciona somente REAL-06; não usar essa contagem como estado atual.
