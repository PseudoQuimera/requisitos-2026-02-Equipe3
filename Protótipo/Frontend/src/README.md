# SerCiente — Protótipo v1.5

Protótipo acadêmico estático (HTML, CSS e JavaScript), referência de 29/11/2026. Base: [VD v1.8](../../../Doc/Vis%C3%A3o%20de%20Demanda.md), [SRS v0.7](../../../Doc/Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), [CDUs v0.1](../../../Doc/CDUs/README.md) e [matriz v0.7](../../../Doc/Matriz_de_Rastreabilidade.md). A validação institucional permanece pendente.

## Acesso local

Use um servidor HTTP para que o CDU-08 consiga carregar o JSON via `fetch`. No VS Code, com Live Server instalado, abra `index.html` desta pasta com **Open with Live Server**. Alternativamente, na raiz do repositório, com Node.js/npm:

```bash
npx http-server "Protótipo/Frontend/src" -p 8000
```

O pacote `http-server` pode ser baixado na primeira execução. Acesse `http://localhost:8000/` (ou a URL exibida pelo servidor), faça login fictício e selecione SerCiente. Não use `file://` para consultar o catálogo.

| Perfil | Usuário fictício | Senha fictícia | CDUs navegáveis |
| --- | --- | --- | --- |
| AT-01 — Docente | `docente` | `doc123` | 01, 03, 07, 08 |
| AT-02 — Gestor | `gestor.dri` | `dri123` | 01, 03, 07, 08, 10, 11, 15 |
| AT-05 — Administrador | `admin` | `adm123` | 15, 16, 17, 20 |

Acesso direto demonstrativo: `/serciente/index.html#perfil=1`, `#perfil=2` ou `#perfil=5`, na mesma origem HTTP. Não testa o login do AVA. Credenciais e controle de perfil são fictícios; não inserir dados ou credenciais reais. O AVA possui dependências externas e não foi validado de ponta a ponta.

## Organização

- `index.html`, `login-ava/` e `assets/`: AVA/login demonstrativos e recursos.
- `serciente/index.html`: shell única, menu e renderização dinâmica; não há uma página HTML por CDU.
- `serciente/casos-de-uso/`: dez módulos de interface.
- `serciente/compartilhado/`: dados demonstrativos, navegação, inicialização, lógica das coletas simuladas e CSS.
- [serciente/data/oportunidades.json](serciente/data/oportunidades.json): catálogo EURAXESS versionado.

## Demonstração e limitações

Currículos, publicações, missões, indicadores e relatórios usam dados fictícios. Colaborações limitam-se a coautorias e afiliações identificáveis nos metadados; a tela apresenta instituições e países, mas não nomes de coautores. Não há cadastro manual de colaborações nem exportação CSV efetiva. Ausência de registro não implica inexistência de colaboração.

O CDU-08 usa o JSON real do EURAXESS (120 programas no snapshot de 29/11/2026, não vagas abertas). Busca por título, descrição e país, filtros por país/região e grupo e paginação de 12 itens. Não dispõe de campos estruturados de área, modalidade ou prazo. A leitura é do próprio site, não uma coleta externa no navegador.

No CDU-20, configure separadamente CDU-18 (produções) e CDU-19 (oportunidades), com quantidade inteira positiva em horas ou dias. Não existe frequência inicial definida. Para CDU-19, escolha uma, várias ou todas as fontes demonstrativas; Erasmus+ e DAAD não possuem coletores implementados. Salve antes de usar **Coletar agora**. O CDU-16 também permite simular execução e falha. O carregamento é indeterminado, dura aproximadamente 1,8 s e bloqueia repetição por processo, mas permite coexistência dos dois processos. Os resultados e possíveis duplicidades são simulados; o histórico nos CDUs 15/16 perde-se na recarga. Preferências persistem no LocalStorage da mesma origem/navegador, sem sincronização. Não há alteração de workflow, catálogo ou agendamento.

## Coleta real e hospedagem

O [coletor Node.js/Cheerio](../../scripts/coletor.mjs) é independente do frontend. O [workflow de coleta](../../../.github/workflows/coletor.yml) é disparado manualmente e gera artifact. Publicação condicional na main e acionamento do deploy são previstos no código, mas a cadeia completa ainda não foi validada. Não há cron. O [workflow de deploy](../../../.github/workflows/deploy.yml) publica esta pasta no GitHub Pages; a implantação final v1.5 precisa de confirmação.

A coleta limita-se a `/jobs`, conforme as diretivas analisadas durante o desenvolvimento, sem contorno de restrições. O projeto é acadêmico, experimental e não comercial; autorização formal de reutilização não foi solicitada por decisão da equipe e permanece sem confirmação. A permissão de rastreamento não equivale a autorização de reutilização. Consulte o SRS, seção 3.8, e os [relatórios técnicos](../../../Doc/Relatorios/README.md).

## Testes e referências

Na raiz do repositório, com Node.js:

```bash
node "Protótipo/tests/serciente.test.cjs"
```

A suíte offline não exige dependências npm. A execução de 30/11/2026 passou com Node.js v22.16.0; consulte [testes e evidências](../../tests/README.md). Testes visuais, acessibilidade, compatibilidade, segurança, deploy final e publicação pós-coleta permanecem pendentes.

Consulte a [documentação do protótipo](../../SerCiente%20-%20Prot%C3%B3tipo%20naveg%C3%A1vel.md), os [wireframes de referência](../../Wireframes%20-%20SerCiente%20v1.5.svg) (reconstruções esquemáticas, não capturas reais) e os [diagramas UML](../../../Doc/UML/README.md).
