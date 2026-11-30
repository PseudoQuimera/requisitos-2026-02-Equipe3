# Relatório 4 — Organização por CDU e configuração demonstrativa das coletas

## Escopo e rastreabilidade

- RF-20 / CDU-20 / AT-05: configuração independente dos processos CDU-18 (RF-18) e CDU-19 (RF-19), conforme SRS. Sem frequência fixa.
- CDU-19: seleção de uma ou mais fontes de oportunidades, incluindo opção de selecionar todas. Extensão demonstrativa do protótipo, não requisito institucional homologado.
- CDU-15 e CDU-16: histórico e controles de execução simulada utilizam a preferência registrada, sem executar tarefas reais.
- CDU-08: catálogo EURAXESS, HTML gerado, filtros e estilos existentes preservados. Nenhuma alteração no JSON ou coletor real.

## Organização implementada

`Protótipo/Frontend/src/serciente/` mantém uma única página de entrada, evitando duplicar navegação e layouts. Os scripts específicos foram extraídos do antigo `js/script.js` para os diretórios `casos-de-uso/cdu-XX-nome/` dos dez CDUs navegáveis. O CSS comum fica em `compartilhado/css/style.css`; o CSS específico do CDU-08 foi movido sem alterar suas regras; o CDU-20 tem CSS próprio. Dados demonstrativos, navegação e estado das simulações são compartilhados. Scripts clássicos, carregados na ordem indicada pelo HTML, mantêm compatibilidade com os eventos existentes, sem build ou framework adicional. CDU-18 e CDU-19 não ganham telas próprias: são processos automáticos representados nos CDUs 16 e 20.

## Decisões e limitações

- Quantidade inteira positiva em horas ou dias; nenhum intervalo inicial registrado. EURAXESS aparece pré-selecionado na primeira edição, sem efetivar configuração até salvar.
- Preferências em LocalStorage (`serciente:configuracao-coletas:v1`), por navegador e origem. Nenhum token ou credencial é armazenado pela nova função. O controle de perfil é demonstrativo, não autenticação/autorização real.
- EURAXESS é o único coletor identificado nesta versão. Erasmus+ e DAAD são opções ilustrativas de fontes futuras, sem integração, autorização ou disponibilidade técnica confirmadas.
- Os workflows, scripts de coleta, JSON de oportunidades e estrutura externa do frontend não foram alterados. A configuração não altera agendamento ou fontes reais. A publicação automática continua pendente de validação no GitHub.
- SRS e UML mantidos: descrevem o sistema pretendido, não a implementação demonstrativa. A extensão de seleção de fontes requer validação se for incorporada ao requisito definitivo.

## Verificação

- `node --check` em todos os scripts JavaScript do SerCiente: aprovado.
- `node "Protótipo/tests/serciente.test.cjs"`: aprovado. Verifica renderização lógica dos dez CDUs nos três perfis, disponibilidade dos arquivos referenciados, carregamento simulado do JSON existente, filtro do CDU-08, bloqueio lógico para não administradores, validação de intervalos e fontes, seleção de todas/nenhuma, persistência simulada e independência das configurações, histórico de simulação e recuperação de armazenamento inválido.
- Teste completo em Chromium não concluído: a navegação no ambiente de execução retornou `ERR_BLOCKED_BY_ADMINISTRATOR`. A validação visual, o fluxo completo do AVA e o armazenamento real no navegador permanecem pendentes. O teste offline não substitui essas verificações.


## Complemento — execução manual demonstrativa (versão 1.5)

O CDU-20 disponibiliza o botão **Coletar agora** para cada processo (CDU-18 e CDU-19), habilitado após salvar sua configuração. O CDU-16 reutiliza a mesma lógica de execução, incluindo simulação de falha. Durante 1,8 segundo, um indicador indeterminado representa o carregamento e impede nova execução simultânea do mesmo processo. O histórico da sessão recebe o resultado somente após a conclusão. As fontes são capturadas da preferência salva no início. A navegação entre CDUs não cancela a simulação; recarregar a página reinicia o histórico e as execuções em memória. Nenhuma fonte externa é acessada; o coletor, o catálogo e os workflows permanecem inalterados. Testes automatizados offline abrangem o estado de carregamento, bloqueio de duplicidade, permissões demonstrativas, troca de telas e conclusão. A validação visual no GitHub Pages permanece necessária.
