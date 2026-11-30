# SerCiente — Protótipo navegável

**Sistema de Gestão da Produção Científica e Internacionalização Docente** — Universidade de Fortaleza (Unifor) · Equipe 3 · 2026.2

| Campo | Informação |
| --- | --- |
| Protótipo de referência | v1.6 — evolução de 30/11/2026 |
| Revisão documental | 30/11/2026 |
| Base de requisitos | Visão da Demanda v1.9; SRS v0.8; CDUs v0.1/0.2 |
| Situação | Demonstração acadêmica; validação institucional pendente |

**Versionamento:** v1.6 é a referência documental atribuída à evolução curricular/OpenAlex de 30/11. O comentário de versão do HTML permanece v1.5 no snapshot; não foi alterado para evitar sobrescrever código no pacote documental.

## 1. Finalidade e escopo

O protótipo demonstra as interfaces e os fluxos de interação do sistema pretendido para a Diretoria de Relações Internacionais (DRI). São 12 CDUs ativos, sendo dez de interface em nove entradas de navegação e dois processos de coleta (CDU-18 e CDU-19), sem telas próprias. RF-01 e RF-02 estão consolidados no CDU-01. O protótipo não constitui uma solução institucional homologada.

Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. OpenAlex: integração real pela API oficial, pesquisa de autores evidenciada; identidade inconclusiva para o docente real, três candidatos não vinculados. Recuperação paginada de produções implementada e testada com respostas simuladas, ainda sem validação real. CDU-01 e CDU-03 compartilham a aba Currículo e produção científica, sem fusão formal. Nove entradas de navegação representam dez CDUs de interface; CDU-18 e CDU-19 são processos. JSON curricular público v1.1 e científico OpenAlex v1.0 são gerados no runner; não estão versionados neste snapshot. Sem JSON curricular, há fallback explicitamente demonstrativo. Chave OPENALEX_API_KEY via Secrets; navegador não consulta a API. Dados públicos não são protegidos pelo login fictício. Missões, indicadores, relatórios, login e administração mantêm simulações; EURAXESS permanece catálogo parcial real independente.

## 2. Acesso e execução

A versão do protótipo encontra-se em [Frontend/src/](Frontend/src/). O workflow [deploy.yml](../.github/workflows/deploy.yml) publica essa pasta no GitHub Pages. A URL de publicação deve ser conferida no ambiente `github-pages` ou nas configurações Pages do repositório; a implantação da v1.6 não foi confirmada nesta revisão.

Para execução local, a partir da raiz do repositório, utilize um servidor HTTP (o CDU-08 usa `fetch` e pode falhar ao abrir diretamente por `file://`):

```bash
npx http-server "Protótipo/Frontend/src" -p 8000
```

Acesse `http://localhost:8000/`. Utilize apenas as contas fictícias preexistentes no AVA demonstrativo e selecione SerCiente no menu.

| Perfil | Usuário fictício | Senha fictícia | CDUs disponíveis |
| --- | --- | --- | --- |
| AT-01 — Docente | `docente` | `doc123` | 01 (interface 03 compartilhada), 07, 08 |
| AT-02 — Gestor de Internacionalização | `gestor.dri` | `dri123` | 01 (interface 03 compartilhada), 07, 08, 10, 11, 15 |
| AT-05 — Administrador do Sistema | `admin` | `adm123` | 15, 16, 17, 20 |

Acesso direto de demonstração: `http://localhost:8000/serciente/index.html#perfil=1` (docente), `#perfil=2` (gestor) ou `#perfil=5` (administrador). Esse modo não exercita o fluxo AVA/login. A seleção de perfil e a autorização em JavaScript não equivalem a autenticação institucional ou controle de acesso real; não inserir dados ou credenciais institucionais.

## 3. Interfaces e rastreabilidade

A interface principal possui cabeçalho, aviso de prototipação, menu condicionado ao perfil e área de conteúdo renderizada dinamicamente. Os scripts específicos ficam em `Frontend/src/serciente/casos-de-uso/`; os recursos comuns em `Frontend/src/serciente/compartilhado/`. Não há uma página HTML independente para cada CDU.

| CDU / RF | Perfis | Interface e cobertura efetiva |
| --- | --- | --- |
| [CDU-01](../Doc/CDUs/CDU-01.md) / RF-01, RF-02 | 01, 02 | Currículo: identificação, titulação, formação e lacunas; JSON curricular v1.1, base mista; fallback demonstrativo. |
| [CDU-03](../Doc/CDUs/CDU-03.md) / RF-03 | 01, 02 | Aba compartilhada: produções curriculares e catálogo OpenAlex separado, busca título/autor/veículo, filtros, cards, paginação e links externos quando disponíveis. |
| [CDU-07](../Doc/CDUs/CDU-07.md) / RF-07 | 01, 02 | Missões internacionais de exemplo, somente consulta; origem e campos definitivos a validar. |
| [CDU-08](../Doc/CDUs/CDU-08.md) / RF-08 | 01, 02 | Catálogo EURAXESS real estático; busca, país/região, grupo, cards e paginação; sem área, modalidade ou prazo estruturados. |
| [CDU-10](../Doc/CDUs/CDU-10.md) / RF-10 | 02 | Indicadores IND-01, 02, 05, 06, 07 e 09 provisórios; limitações de filtro temporal e divergência do IND-09 registradas no SRS. |
| [CDU-11](../Doc/CDUs/CDU-11.md) / RF-11 | 02 | Relatórios de exemplo por tipo de produção; exportação CSV apenas simulada. Seis cabeçalhos e cinco valores por linha. |
| [CDU-15](../Doc/CDUs/CDU-15.md) / RF-15 | 02, 05 | Origem e histórico demonstrativos em memória; sem consulta ao histórico real do coletor. |
| [CDU-16](../Doc/CDUs/CDU-16.md) / RF-16 | 05 | Situação fictícia das integrações institucionais, simulações de execução e falha, histórico volátil. |
| [CDU-17](../Doc/CDUs/CDU-17.md) / RF-17 | 05 | Usuários fictícios: alteração de perfil e acesso, habilitação e registro local à sessão; sem IAM real. |
| [CDU-20](../Doc/CDUs/CDU-20.md) / RF-20 | 05 | Dois formulários de periodicidade independentes, preferência LocalStorage, seleção de fontes do CDU-19 e coleta manual simulada. |

Os perfis estão expressos pelos sufixos de AT-01, AT-02 e AT-05. [CDU-18](../Doc/CDUs/CDU-18.md) e [CDU-19](../Doc/CDUs/CDU-19.md) são processos representados nos controles dos CDUs 16 e 20. O CDU-18 tem processamento e coleta científica parcial via Actions; o CDU-19 permanece independente, sob demanda.

## 4. Demonstração das coletas e do catálogo

### 4.1 Configuração e execução simuladas (CDU-16/20)

No perfil administrador, configure os intervalos dos dois processos independentemente: quantidade inteira positiva e unidade horas/dias. Não há frequência institucional predefinida. Para oportunidades (CDU-19), selecione uma, várias ou todas as fontes apresentadas. Somente EURAXESS dispõe de coletor real; Erasmus+ e DAAD são exemplos. O CDU-18 não permite selecionar bases individuais.

Salve a configuração para habilitar **Coletar agora** no CDU-20 ou **Simular execução** no CDU-16. O CDU-16 também permite **Simular falha**. A simulação exibe carregamento indeterminado por aproximadamente 1,8 s, impede repetição do mesmo processo e permite coexistência de processos distintos. Ao concluir, informa resultado e possíveis duplicidades por título, registra a origem capturada no início e atualiza o histórico nos CDUs 15/16. Preferências permanecem no LocalStorage da mesma origem/navegador; execuções e histórico se perdem ao recarregar. Nenhum desses controles dispara o coletor real ou modifica o catálogo publicado.

### 4.2 Integração parcial EURAXESS (CDU-08/19)

O [catálogo JSON](Frontend/src/serciente/data/oportunidades.json) de 29/11/2026 contém 120 programas (117 nacionais/regionais e 3 europeus), não vagas individuais abertas. A interface exibe fonte, data de referência, descrição no idioma original e links dos programas; elegibilidade, prazo e inscrição devem ser confirmados na fonte. Existem estados de carregamento, erro e ausência de resultados.

O [coletor Node.js/Cheerio](scripts/coletor.mjs) acessa a página pública [EURAXESS /jobs](https://euraxess.ec.europa.eu/jobs) e valida os registros. O [workflow de coleta](../.github/workflows/coletor.yml) é acionado manualmente (`workflow_dispatch`), com geração de artifact e publicação condicional na `main`. Não existe `schedule` nem vínculo com o LocalStorage. A coleta anterior bem-sucedida foi relatada; a cadeia completa pós-coleta permanece sem validação.

Durante o desenvolvimento, a análise de [robots.txt](https://euraxess.ec.europa.eu/robots.txt) indicou permissão de rastreamento de `/jobs`. O coletor não utiliza `/jobs/search`, não navega recursivamente nem contorna autenticação ou bloqueios. O uso é acadêmico, experimental e não comercial, com fonte e links identificados. A equipe optou por não solicitar autorização formal de reutilização nesta etapa. Permissão de rastreamento não equivale a autorização legal de reprodução/reutilização, ainda não confirmada; revisar essas condições antes de habilitar nova publicação. Não houve nova auditoria externa nesta revisão.

### 4.3 Processamento curricular e integração OpenAlex

Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. OpenAlex: integração real pela API oficial, pesquisa de autores evidenciada; identidade inconclusiva para o docente real, três candidatos não vinculados. Recuperação paginada de produções implementada e testada com respostas simuladas, ainda sem validação real. Os workflows são independentes quanto às coletas; deploy.yml executa processamento curricular e coleta OpenAlex a cada push na main ou disparo manual, sem agendamento. Os controles administrativos continuam simulados e não acionam workflows. Fontes Lattes e OpenAlex apresentadas separadamente; sem deduplicação consolidada. Links externos para publicação original, versão aberta e registro OpenAlex quando disponíveis; sem hospedagem de textos integrais. Afiliação não equivale a nacionalidade ou parceria institucional. JSON curricular público v1.1 e científico OpenAlex v1.0 são gerados no runner; não estão versionados neste snapshot. Sem JSON curricular, há fallback explicitamente demonstrativo. Chave OPENALEX_API_KEY via Secrets; navegador não consulta a API. Dados públicos não são protegidos pelo login fictício. Evidência fornecida: revisao-openalex(2).json, 30/11/2026 09:03:28.070 UTC; IDs 1–4 nao_habilitado, ID 6 inconclusivo, três candidatos, buscaLimitada=false. Não comprova inexistência do autor, recuperação real de obras ou conclusão do deploy.

## 5. Wireframes de referência (histórico v1.5)

![Wireframes esquemáticos do SerCiente v1.5](Wireframes%20-%20SerCiente%20v1.5.svg)

[Visualizar o arquivo vetorial em tamanho integral](Wireframes%20-%20SerCiente%20v1.5.svg).

Os 12 quadros históricos (login, AVA e dez CDUs então separados) da v1.5 foram reconstruídos em 30/11/2026 a partir do HTML e JavaScript da linha de base anterior. Não representam a aba curricular unificada nem os novos cards OpenAlex. São esquemas de baixa fidelidade, com dimensões, textos e quantidades de linhas/cartões condensados; não são capturas de tela, protótipos interativos ou evidências de wireframes elaborados na Sprint 2. Não foram localizados wireframes originais no snapshot. Se houver arquivos Figma ou registros anteriores, preservá-los e referenciá-los como evidência histórica. CDU-18/19 aparecem nos controles dos CDUs 16/20, não como telas adicionais.

## 6. Roteiro de demonstração e verificação

| Etapa | Ação | Evidência a registrar |
| --- | --- | --- |
| 1 | Abrir a entrada do AVA e acessar cada perfil de teste. | Login fictício, navegação e menus correspondentes. |
| 2 | Docente: consultar currículo, publicações, missões e oportunidades. | Restrição lógica ao perfil, filtros e consulta do catálogo. |
| 3 | Gestor: consultar docentes, indicadores e relatórios; acionar exportação. | Base curricular mista, indicadores/relatórios ainda fictícios, mensagem CSV simulado. |
| 4 | Administrador: consultar integrações, usuários e origem; configurar os dois intervalos. | Independência, validação e preferências salvas no navegador. |
| 5 | Simular coleta manual, repetir clique, navegar para CDU-16 e simular falha. | Progresso, bloqueio por processo, resultados, histórico compartilhado e distinção de processos. |
| 6 | Recarregar a página. | Preferências mantidas; histórico simulado perdido. |
| 7 | Consultar EURAXESS pelo CDU-08 e conferir a referência do snapshot. | Cards, busca, filtros, paginação e links; não declarar inscrições abertas. |

Teste lógico offline a partir da raiz:

```bash
node "Protótipo/tests/serciente.test.cjs"
```

A suíte existente utiliza mocks e verifica associações de perfis, cabeçalhos, catálogo local, preferências, seleção de fontes e coletas simuladas. O relatório de transferência v1.5 registra execução bem-sucedida da suíte ampliada e checagem de sintaxe. Esses resultados não substituem testes em navegador, validação de acessibilidade, segurança ou integração institucional.

Na revisão histórica v1.5, tentou-se abrir o protótipo por HTTP local no Chromium; o ambiente retornou `ERR_BLOCKED_BY_ADMINISTRATOR`. Não foi possível produzir capturas reais ou validar visualmente o comportamento. Os wireframes foram elaborados por inspeção do código. O roteiro acima contém ações propostas, não resultados de novos testes. Permanecem pendentes a conferência visual em navegador, os prints, a evidência do deploy v1.6 e a validação completa do fluxo de publicação real, além das avaliações de produção previstas no SRS.

## 7. Referências

- [Visão da Demanda v1.9](../Doc/Vis%C3%A3o%20de%20Demanda.md) e [SRS v0.8](../Doc/Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md).
- [CDUs detalhados](../Doc/CDUs/README.md), [UML](../Doc/UML/README.md) e [matriz de rastreabilidade](../Doc/Matriz_de_Rastreabilidade.md).
- [Código do protótipo](Frontend/src/), [instruções técnicas locais](Frontend/src/README.md) e [testes](tests/serciente.test.cjs).
- [Relatórios técnicos do projeto](../Doc/Relatorios/README.md); relatório de transferência de conhecimento técnico e acadêmico v1.5, fornecido à revisão.

O SRS e os CDUs permanecem como referência do comportamento pretendido. Este documento caracteriza a realização demonstrativa e parcial do protótipo, sem alterar requisitos ou código-fonte.

## 8. Evidências da evolução v1.6

Testes locais nesta revisão (Node.js v22.16.0): 9/9 testes OpenAlex com mocks e regressão frontend (7 mensagens OK) aprovados; suíte curricular bloqueada por ausência de SAXES (ERR_MODULE_NOT_FOUND). Logs completos do Actions e teste visual não disponíveis. Evidência fornecida: revisao-openalex(2).json, 30/11/2026 09:03:28.070 UTC; IDs 1–4 nao_habilitado, ID 6 inconclusivo, três candidatos, buscaLimitada=false. Não comprova inexistência do autor, recuperação real de obras ou conclusão do deploy. Consulte [testes e evidências](tests/README.md) e [relatórios diários](../Doc/Relatorios/README.md). Os wireframes v1.5 são históricos; nova representação esquemática da aba compartilhada é fornecida no relatório de frontend, sem alegar captura real.
