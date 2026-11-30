# SerCiente — Protótipo v1.6

Protótipo acadêmico estático (HTML, CSS e JavaScript), referência de 30/11/2026. Base: [VD v1.9](../../../Doc/Vis%C3%A3o%20de%20Demanda.md), [SRS v0.8](../../../Doc/Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), [CDUs v0.1/0.2](../../../Doc/CDUs/README.md) e [matriz v0.8](../../../Doc/Matriz_de_Rastreabilidade.md). A validação institucional permanece pendente.

## Acesso local

Use um servidor HTTP para carregar os JSONs via `fetch`. JSON curricular público v1.1 e científico OpenAlex v1.0 são gerados no runner; não estão versionados neste snapshot. Sem JSON curricular, há fallback explicitamente demonstrativo. Chave OPENALEX_API_KEY via Secrets; navegador não consulta a API. Dados públicos não são protegidos pelo login fictício. No VS Code, com Live Server instalado, abra `index.html` desta pasta com **Open with Live Server**. Alternativamente, na raiz do repositório, com Node.js/npm:

```bash
npx http-server "Protótipo/Frontend/src" -p 8000
```

O pacote `http-server` pode ser baixado na primeira execução. Acesse `http://localhost:8000/` (ou a URL exibida pelo servidor), faça login fictício e selecione SerCiente. Não use `file://` para consultar o catálogo.

| Perfil | Usuário fictício | Senha fictícia | CDUs navegáveis |
| --- | --- | --- | --- |
| AT-01 — Docente | `docente` | `doc123` | 01 (inclui interface 03), 07, 08 |
| AT-02 — Gestor | `gestor.dri` | `dri123` | 01 (inclui interface 03), 07, 08, 10, 11, 15 |
| AT-05 — Administrador | `admin` | `adm123` | 15, 16, 17, 20 |

Acesso direto demonstrativo: `/serciente/index.html#perfil=1`, `#perfil=2` ou `#perfil=5`, na mesma origem HTTP. Não testa o login do AVA. Credenciais e controle de perfil são fictícios; não inserir dados ou credenciais reais. O AVA possui dependências externas e não foi validado de ponta a ponta.

## Organização

- `index.html`, `login-ava/` e `assets/`: AVA/login demonstrativos e recursos.
- `serciente/index.html`: shell única, menu e renderização dinâmica; não há uma página HTML por CDU.
- `serciente/casos-de-uso/`: dez módulos de interface.
- `serciente/compartilhado/`: dados demonstrativos, navegação, inicialização, lógica das coletas simuladas e CSS.
- [serciente/data/oportunidades.json](serciente/data/oportunidades.json): catálogo EURAXESS versionado.

## Demonstração e limitações

CDU-01 e CDU-03 compartilham a aba Currículo e produção científica, sem fusão formal. Nove entradas de navegação representam dez CDUs de interface; CDU-18 e CDU-19 são processos. Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. OpenAlex: integração real pela API oficial, pesquisa de autores evidenciada; identidade inconclusiva para o docente real, três candidatos não vinculados. Recuperação paginada de produções implementada e testada com respostas simuladas, ainda sem validação real. Fontes Lattes e OpenAlex apresentadas separadamente; sem deduplicação consolidada. Links externos para publicação original, versão aberta e registro OpenAlex quando disponíveis; sem hospedagem de textos integrais. Afiliação não equivale a nacionalidade ou parceria institucional. Missões, indicadores e relatórios continuam fictícios; CSV simulado.

O CDU-08 usa o JSON real do EURAXESS (120 programas no snapshot de 29/11/2026, não vagas abertas). Busca por título, descrição e país, filtros por país/região e grupo e paginação de 12 itens. Não dispõe de campos estruturados de área, modalidade ou prazo. A leitura é do próprio site, não uma coleta externa no navegador.

No CDU-20, configure separadamente CDU-18 (produções) e CDU-19 (oportunidades), com quantidade inteira positiva em horas ou dias. Não existe frequência inicial definida. Para CDU-19, escolha uma, várias ou todas as fontes demonstrativas; Erasmus+ e DAAD não possuem coletores implementados. Salve antes de usar **Coletar agora**. O CDU-16 também permite simular execução e falha. O carregamento é indeterminado, dura aproximadamente 1,8 s e bloqueia repetição por processo, mas permite coexistência dos dois processos. Os resultados e possíveis duplicidades são simulados; o histórico nos CDUs 15/16 perde-se na recarga. Preferências persistem no LocalStorage da mesma origem/navegador, sem sincronização. Não há alteração de workflow, catálogo ou agendamento pelos controles locais. Os workflows são independentes quanto às coletas; deploy.yml executa processamento curricular e coleta OpenAlex a cada push na main ou disparo manual, sem agendamento. Os controles administrativos continuam simulados e não acionam workflows.

## Coleta real e hospedagem

JSON curricular público v1.1 e científico OpenAlex v1.0 são gerados no runner; não estão versionados neste snapshot. Sem JSON curricular, há fallback explicitamente demonstrativo. Chave OPENALEX_API_KEY via Secrets; navegador não consulta a API. Dados públicos não são protegidos pelo login fictício. Evidência fornecida: revisao-openalex(2).json, 30/11/2026 09:03:28.070 UTC; IDs 1–4 nao_habilitado, ID 6 inconclusivo, três candidatos, buscaLimitada=false. Não comprova inexistência do autor, recuperação real de obras ou conclusão do deploy. Consulte [integração OpenAlex](../../scripts/INTEGRACAO-OPENALEX.md).

O [coletor Node.js/Cheerio](../../scripts/coletor.mjs) é independente do frontend. O [workflow de coleta](../../../.github/workflows/coletor.yml) é disparado manualmente e gera artifact. Publicação condicional na main e acionamento do deploy são previstos no código, mas a cadeia completa ainda não foi validada. Não há cron. O [workflow de deploy](../../../.github/workflows/deploy.yml) publica esta pasta no GitHub Pages; a implantação final v1.6 precisa de confirmação.

A coleta limita-se a `/jobs`, conforme as diretivas analisadas durante o desenvolvimento, sem contorno de restrições. O projeto é acadêmico, experimental e não comercial; autorização formal de reutilização não foi solicitada por decisão da equipe e permanece sem confirmação. A permissão de rastreamento não equivale a autorização de reutilização. Consulte o SRS, seção 3.8, e os [relatórios técnicos](../../../Doc/Relatorios/README.md).

## Testes e referências

Na raiz do repositório, com Node.js:

```bash
node "Protótipo/tests/serciente.test.cjs"
```

A regressão frontend não exige dependências npm. Testes locais nesta revisão (Node.js v22.16.0): 9/9 testes OpenAlex com mocks e regressão frontend (7 mensagens OK) aprovados; suíte curricular bloqueada por ausência de SAXES (ERR_MODULE_NOT_FOUND). Logs completos do Actions e teste visual não disponíveis. Consulte [testes e evidências](../../tests/README.md).

Consulte a [documentação do protótipo](../../SerCiente%20-%20Prot%C3%B3tipo%20naveg%C3%A1vel.md), os [wireframes de referência](../../Wireframes%20-%20SerCiente%20v1.5.svg) (reconstruções esquemáticas, não capturas reais) e os [diagramas UML](../../../Doc/UML/README.md).
