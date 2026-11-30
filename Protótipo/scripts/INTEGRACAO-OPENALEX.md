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
- Sem ORCID confirmado ou ID revisado, o coletor busca nome completo e variantes (até 100 resultados por busca, compara tokens normalizados). Um nome igual, mesmo único, não basta para identificar um autor. O relatório `revisao-openalex` do Actions lista candidatos exatos e indica se a busca foi limitada. Revise publicações, afiliações e identidade; só então registre o `openalexId` confirmado no cadastro. O relatório é um artefato do repositório (não é publicado no Pages, mas não é garantia de confidencialidade em repositório público). Não contém chave. Pode conter metadados públicos de candidatos. Reexecute o deploy após a confirmação.
- Um ORCID confirmado no cadastro permite vinculação automática quando a API retorna um único registro correspondente. O ID revisado manualmente tem prioridade; se também houver ORCID, deve coincidir.
- Para o segundo docente, não forçar falha: se houver identificação inconclusiva, ausência de resultados ou erro de coleta, o catálogo apresenta o estado correspondente; caso contrário, usar os testes simulados para demonstrar os fluxos alternativos.

## Dados e comportamento

`curriculos.json`: contrato curricular v1.1, retrocompatível nos campos existentes, permite distinguir dados sintéticos e autorizados. O JSON público omite os nomes bibliográficos e identificadores de busca. `openalex.json`: fonte, versão, lista de docentes (id institucional, estado, data UTC de coleta, identificador externo quando confirmado e produções). Cada produção contém ID OpenAlex, título, tipo, ano, veículo, DOI quando existente, idioma, links, status de acesso aberto e autores com afiliações estruturadas e originais. Campos ausentes permanecem nulos ou vazios. Não classifica internacionalização nem interpreta coautoria como parceria formal.

A consulta utiliza `authors` com `search` ou filtro ORCID, `authors/{id}` para ID revisado, e `works?filter=authorships.author.id:A...&corpus=all&per_page=100&cursor=*`, seguindo `next_cursor`. Sem filtro por tipo ou ano. O corpus ampliado inclui registros de qualidade desigual; partes não tradicionais e obras retiradas continuam excluídas pelas configurações padrão da API. A coleta abrange os registros que a API retorna para o autor confirmado, não uma garantia de cobertura total da carreira. Deduplicação por ID OpenAlex dentro do docente; na visão Todos, uma mesma produção pode aparecer para vários docentes. Não há deduplicação entre Lattes e OpenAlex: as fontes são apresentadas separadamente. A API pode limitar afiliações/autorias e desambiguar incorretamente. A busca por nomes não é exaustiva; se limitada ou inconclusiva, exige revisão. O coletor rejeita URLs inseguras, usa timeout e até 3 tentativas para erros de rede, HTTP 429 ou 5xx. Uma falha de paginação descarta o lote parcial; a publicação informa a falha, sem retenção automática do catálogo anterior. Não há coleta agendada nesta etapa, apenas deploy manual ou push.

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