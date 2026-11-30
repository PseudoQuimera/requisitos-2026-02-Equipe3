# Diagramas UML — SerCiente

Esta pasta centraliza os diagramas UML do projeto em PlantUML. A referência normativa permanece o [SRS](../Especifica%C3%A7%C3%A3o%20de%20Requisito%20de%20Software.md), complementado pela [matriz de rastreabilidade](../Matriz_de_Rastreabilidade.md).

| Diagrama | Situação documental |
| --- | --- |
| [Diagrama de Casos de Uso](Diagrama%20de%20Casos%20de%20Uso.puml) | Atualizado conforme SRS v0.8; 12 CDUs ativos e 18 associações do sistema pretendido. |
| [Diagrama de Componentes](Diagrama%20de%20Componentes.puml) | Arquitetura implementada no protótipo v1.6. |
| [Diagrama de Implantação](Diagrama%20de%20Implanta%C3%A7%C3%A3o.puml) | Ambientes de execução e hospedagem do protótipo v1.6. |

O diagrama de casos de uso descreve o sistema pretendido. Os diagramas de componentes e implantação representam a arquitetura implementada no protótipo v1.6, distinguindo simulações locais, processamento curricular e coletor OpenAlex, e coletor EURAXESS independente. CDU-01 e CDU-03 compartilham a aba Currículo e produção científica, sem fusão formal. Nove entradas de navegação representam dez CDUs de interface; CDU-18 e CDU-19 são processos. OpenAlex: integração real pela API oficial, pesquisa de autores evidenciada; identidade inconclusiva para o docente real, três candidatos não vinculados. Recuperação paginada de produções implementada e testada com respostas simuladas, ainda sem validação real. O fluxo de publicação condicional pós-coleta está implementado, mas sua validação completa e a implantação final permanecem pendentes. Diagramas complementares poderão ser incluídos quando houver necessidade.

## Visualização e manutenção

Os arquivos `.puml` são as fontes editáveis dos diagramas. Para visualizar, abra o arquivo no VS Code com a extensão PlantUML e use `Alt + D`. Conforme o modo de renderização, podem ser necessários Java e Graphviz. Para gerar a versão vetorial, utilize o comando **PlantUML: Export Current Diagram**, selecionando SVG. Salve o arquivo ao lado da fonte com o mesmo nome-base e atualize o SVG sempre que alterar o PlantUML.

Os SVGs ainda não constam no snapshot revisado. Por isso, os links do índice apontam somente para os `.puml`; não se presume que a renderização final dos três diagramas tenha sido confirmada. Após exportar e verificar os arquivos, podem ser incorporados neste README com links relativos.

Referências: [CDUs v0.1/0.2](../CDUs/README.md), [documentação do protótipo v1.6](../../Prot%C3%B3tipo/SerCiente%20-%20Prot%C3%B3tipo%20naveg%C3%A1vel.md) e [relatórios técnicos](../Relatorios/README.md).
