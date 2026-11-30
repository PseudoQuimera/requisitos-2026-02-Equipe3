# Integração OpenAlex — implementação parcial e evidências

Registro técnico histórico da implementação de 30/11/2026. RF-04 permanece excluído. A revisão acadêmica posterior está na VD 1.9, SRS 0.8 e UML atualizado. Os demais CDUs continuam com seus dados demonstrativos; os indicadores e relatórios ainda não usam o novo catálogo.

## Publicação

1. Copie as alterações do ZIP para o repositório existente, mantendo a pasta `.git` local. Não substitua a configuração do GitHub. Os nomes com acentos foram restaurados conforme os caminhos dos workflows.
2. Confira se `OPENALEX_API_KEY` existe em Settings → Secrets and variables → Actions. Não inclua a chave em arquivos, URLs públicas ou logs.
3. Envie as alterações à branch `main`. O workflow **Publicar protótipo SerCiente** roda no push ou por `workflow_dispatch`. Ele instala as dependências, executa as suítes curricular, OpenAlex e frontend, gera os dois JSONs, disponibiliza o relatório de revisão e publica o GitHub Pages. Os JSONs são gerados no runner, não precisam ser commitados.
4. Após o primeiro deploy, acesse a aba Currículo e produção científica no perfil gestor. Os quatro docentes fictícios devem permanecer sem consulta externa. Marcelo (REAL-06), autorizado, tem consulta habilitada; sem ID ou ORCID confirmado, a primeira execução pesquisa candidatos e gera relatório para revisão.

## Inclusão de cada docente real — próxima etapa

Somente após autorização explícita para publicação **em repositório e site potencialmente públicos**. O login/perfis do protótipo são simulados; não constituem controle de acesso real. Não comitar o currículo integral original ou informações privadas. Use uma representação XML derivada, com apenas dados aprovados. O XML é compatível com o subconjunto já suportado pelo processador, não uma exportação oficial do CNPq. Não use DTD/DOCTYPE.

- Alterar `dadosSinteticos` na raiz de `fontes/curriculos/docentes.json` para `false` (base mista).
- Adicionar um registro com `id` numérico único (por exemplo, 5 ou 6), `idCurriculo` no padrão `REAL-05`, `nome`, `area`, `titulacao`, `dadosSinteticos: false`, `publicacaoAutorizada: true`, `consultaOpenAlex: true`. Os quatro registros DEMO permanecem como estão. Não inventar dados. O campo `openalexId` é opcional; `orcid` é opcional e somente deve ser preenchido quando verificado.
- Adicionar XML com raiz `CURRICULO-VITAE`, `SISTEMA-ORIGEM-XML="SERCIENTE-DERIVADO-AUTORIZADO"`, `NUMERO-IDENTIFICADOR="REAL-05"`; `DADOS-GERAIS` com nome exato do cadastro e `NOME-EM-CITACOES-BIBLIOGRAFICAS` (variações separadas por ponto e vírgula). Os demais elementos seguem os exemplos existentes. Sequências de produção devem ser únicas dentro do currículo.
- Sem ORCID confirmado ou ID revisado, o coletor cruza nomes, variantes, obras e afiliações com o currículo. A associação pode ser automática se cumprir as regras descritas na atualização final deste documento. O artefato `revisao-openalex` registra candidatos, evidências, motivos e consultas limitadas; não é publicado no Pages, mas não é garantia de confidencialidade em repositório público. Não contém a chave.
- Um ORCID confirmado no cadastro permite vinculação automática quando a API retorna um único registro correspondente. O ID revisado manualmente tem prioridade; se também houver ORCID, deve coincidir.
- Para o segundo docente, não forçar falha: se houver identificação inconclusiva, ausência de resultados ou erro de coleta, o catálogo apresenta o estado correspondente; caso contrário, usar os testes simulados para demonstrar os fluxos alternativos.

## Dados e comportamento

`curriculos.json`: contrato curricular v1.1, retrocompatível nos campos existentes, permite distinguir dados sintéticos e autorizados. O JSON público omite os nomes bibliográficos e identificadores de busca. `openalex.json`: fonte, versão, lista de docentes (id institucional, estado, data UTC de coleta, identificador externo quando confirmado e produções). Cada produção contém ID OpenAlex, título, tipo, ano, veículo, DOI quando existente, idioma, links, status de acesso aberto e autores com afiliações estruturadas e originais. Campos ausentes permanecem nulos ou vazios. Não classifica internacionalização nem interpreta coautoria como parceria formal.

A consulta utiliza `authors` com `search` ou filtro ORCID, `authors/{id}` para ID revisado, e `works?filter=authorships.author.id:A...&corpus=all&per_page=100&cursor=*`, seguindo `next_cursor`. Sem filtro por tipo ou ano. O corpus ampliado inclui registros de qualidade desigual; partes não tradicionais e obras retiradas continuam excluídas pelas configurações padrão da API. A coleta abrange os registros que a API retorna para o autor confirmado, não uma garantia de cobertura total da carreira. Deduplicação por ID OpenAlex dentro do docente; na visão Todos, uma mesma produção pode aparecer para vários docentes. Não há deduplicação entre Lattes e OpenAlex: as fontes são apresentadas separadamente. A API pode limitar afiliações/autorias e desambiguar incorretamente. A busca por nomes e obras não é exaustiva; consultas decisivas limitadas ou evidências inconclusivas exigem revisão. O coletor rejeita URLs inseguras, usa timeout e até 3 tentativas para erros de rede, HTTP 429 ou 5xx. Uma falha de paginação descarta o lote parcial; a publicação informa a falha, sem retenção automática do catálogo anterior. Não há coleta agendada nesta etapa, apenas deploy manual ou push.

A interface reutiliza as classes dos cards do EURAXESS, permite buscar título/autor/veículo, filtrar por tipo e ano e paginar 12 registros. O catálogo distingue `nao_habilitado`, `nao_localizado`, `inconclusivo`, `sem_producoes`, `falha` e `sucesso`. O currículo segue disponível mesmo quando a coleta externa falha. Sem JSON curricular, a tela indica explicitamente que está exibindo os dados demonstrativos locais. Os perfis simulados de docente e gestor permanecem; novos docentes aparecem na seleção do gestor. Não são criadas contas de login reais. Não são baixados ou hospedados textos integrais: apenas links externos. Licenças dos textos são independentes das licenças dos metadados.

## Testes

Na raiz, com Node.js:

```bash
npm install --prefix "Protótipo/scripts" --ignore-scripts --no-audit --no-fund
node --test "Protótipo/scripts/processar-curriculos.test.mjs"
node --test "Protótipo/scripts/coletar-openalex.test.mjs"
node "Protótipo/tests/serciente.test.cjs"
```

Resultado desta preparação: 9 testes do coletor passaram com respostas simuladas, e a suíte de regressão de frontend passou, incluindo leitura dos JSONs, cards, paginação e cenário inconclusivo. A suíte curricular não pôde ser executada localmente porque o registry npm não resolveu DNS (EAI_AGAIN); a verificação sintática foi realizada e o workflow exige os testes curriculares antes de publicar. Na preparação inicial, a conexão real autenticada e a aparência em navegador ainda não haviam sido validadas; aquela base era sintética. A inclusão autorizada e a execução posterior estão registradas abaixo.

Referências: [API](https://help.openalex.org/api/), [paginação](https://help.openalex.org/api/paging/), [corpus](https://help.openalex.org/data/works/corpus/), [filtros](https://help.openalex.org/api/filtering/).

## Atualização: primeiro currículo autorizado (30/11/2026)

Marcelo Bezerra de Alcântara (REAL-06) foi incorporado após confirmação de autorização pelo responsável pelo protótipo. Gabriel permanece fora da base. Esperam-se 5 currículos, 6 formações e 16 produções curriculares (9 do docente real). O XML deriva da página curricular institucional, não de exportação oficial. A instituição de graduação, ORCID e DOI permanecem ausentes; não há ID OpenAlex confirmado. O atributo opcional natureza da produção é preservado no JSON; os três artigos com natureza RESUMO são rotulados como Artigo (resumo). Os demais CDUs permanecem demonstrativos.

Execute o deploy e baixe o artefato revisao-openalex. Para Marcelo (idDocente 6), examine candidatos, ou estado nao_localizado/inconclusivo/falha; não atribua ID sem evidências suficientes. Se uma identidade for confirmada, adicione openalexId ao registro REAL-06 e execute novamente. Nenhuma falha foi induzida para demonstração.

## Evidência recebida após a primeira execução (30/11/2026)

Evidência fornecida: revisao-openalex(2).json, 30/11/2026 09:03:28.070 UTC; IDs 1–4 nao_habilitado, ID 6 inconclusivo, três candidatos, buscaLimitada=false. Não comprova inexistência do autor, recuperação real de obras ou conclusão do deploy. Testes locais nesta revisão (Node.js v22.16.0): 9/9 testes OpenAlex com mocks e regressão frontend (7 mensagens OK) aprovados; suíte curricular bloqueada por ausência de SAXES (ERR_MODULE_NOT_FOUND). Logs completos do Actions e teste visual não disponíveis. O artefato tem retenção de três dias conforme deploy.yml. O resultado não exige alterar o mecanismo ou forçar associação nesta etapa. O fluxo principal ainda aguarda validação real. Consulte [relatório de identificação](../../Doc/Relatorios/2026-11-30/03-identificacao-pesquisadores.md). As seções de preparação acima são históricas, não a situação vigente de integração.

## Atualização: ampliação da base curricular

Inclusão autorizada dos docentes Marcelo Dias Ponte
(REAL-07) e Átila Girão de Oliveira (REAL-08).

A base passa a conter sete docentes, sendo quatro
sintéticos e três reais autorizados, com 14 registros
de formação e 23 produções curriculares.

Os novos XMLs são representações parciais derivadas
dos currículos institucionais, não exportações
oficiais da Plataforma Lattes.

O processamento contempla registros de pós-doutorado,
sem confundi-los com titulação acadêmica.

A consulta ao OpenAlex está habilitada para os três
docentes reais, condicionada à identificação segura
dos respectivos autores.

Os workflows existentes permanecem inalterados.

## Atualização: identificação automática por evidências curriculares

O coletor utiliza os campos já gerados pelo processador (`nome`, `nomesBibliograficos`, `formacao`, `producoes`, `area`). Não é necessário inserir ORCID ou ID OpenAlex manualmente, nem modificar os XMLs, o cadastro ou o workflow. Os docentes sintéticos continuam sem consultas. Identificadores previamente revisados continuam prioritários; ORCID cadastrado e não confirmado impede associação alternativa por nome.

### Estratégia de identificação

1. Busca autores por nome e variantes; compara nome principal, `full_name`, `display_name_alternatives` e `raw_author_names`. A comparação remove acentos, pontuação e partículas comuns de sobrenomes e não depende da ordem dos componentes. Iniciais não bastam para confirmar nome completo.
2. Busca obras curriculares por DOI ou frase de título; para títulos com ano conhecido, filtra pelo ano da publicação. Se um DOI não retorna obra, tenta o título. Compara os resultados localmente, sem usar a pontuação de relevância da API como prova. Verifica a autoria individual (`authorships` e `raw_author_name`), o ano, os coautores e as instituições. A busca inversa pode descobrir um perfil ausente da busca por nome.
3. Exige correspondência de nome completo e pelo menos uma das seguintes evidências: DOI coincidente com título ou ano compatível; dois títulos distintos coincidentes com seus anos; ou um título e ano coincidentes, com título distintivo (mínimo de 35 caracteres e seis palavras) ou corroboração por coautor/instituição. Um DOI explicitamente diferente invalida a coincidência. Títulos muito curtos sem DOI são ignorados. A área curricular e os tópicos OpenAlex ficam disponíveis para revisão, sem pontuação automática (idiomas e taxonomias diferentes). Instituições são comparadas por nomes normalizados ou siglas correspondentes; não se presume que formação seja vínculo empregatício.
4. Não confirma nome isolado, iniciais isoladas, dois perfis concorrentes com obras correspondentes ou buscas decisivas limitadas. Cada busca analisa até 100 resultados; uma busca ampla por iniciais é registrada, mas não bloqueia uma confirmação baseada em nome completo e obras. Obras com autoria truncada impedem a confirmação. IDs de obras e títulos curriculares repetidos não contam como evidências independentes. Não se mesclam perfis distintos.
5. Uma vez identificado, coleta as obras pelo ID descoberto, utilizando a paginação já existente. O relatório `revisao-openalex` inclui `motivo`, `candidatos[].evidencias` e `consultasLimitadas` também nas identificações bem-sucedidas. Esses diagnósticos não entram no JSON público, que conserva o contrato anterior.

### Validação

24 testes automatizados do coletor executados com respostas simuladas, incluindo títulos e DOI extraídos dos XMLs REAL-07 e REAL-08 (IDs de teste fictícios), nome invertido, nomes observados, homônimos, perfis divididos, DOI contraditório, deduplicação e limites de busca. Os nove grupos de regressão do frontend passaram. A suíte curricular não foi executada por ausência de SAXES no ambiente; o workflow instala a dependência e exige essa suíte. Não houve consulta autenticada à API real nem validação do deploy. A identificação dos três docentes reais continua sujeita à presença e qualidade das evidências reais retornadas pelo OpenAlex.
