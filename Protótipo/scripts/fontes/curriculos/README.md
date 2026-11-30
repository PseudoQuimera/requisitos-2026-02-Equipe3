# Fonte curricular sintética — SerCiente

Simulação de documentos fornecidos por uma eventual integração institucional UNIFOR/Lattes. Não são exportações autênticas, não incluem dados pessoais reais e não comprovam acesso ao Extrator Lattes. Estrutura baseada na documentação XSD publicada pelo CNPq: https://memoria.cnpq.br/documents/313759/265384ab-853a-4959-bbeb-fccac2639a7e . A versão XSD indicada na página oficial de extração não pôde ser baixada diretamente; a conformidade integral com ela não foi validada.

Base: `Frontend/src/serciente/compartilhado/js/dados-demonstrativos.js` do ZIP da equipe. Os quatro docentes, quatro registros de formação e sete produções mantêm os nomes, títulos, anos e veículos já definidos no protótipo. Os cursos e períodos de formação foram reaproveitados das amostras HTML anteriores; nacionalidade, forma de citação e grande área foram preenchimentos sintéticos. Identificadores DEMO-01 a DEMO-04 são internos, não são identificadores Lattes reais. Sequências das produções preservam os IDs demonstrativos. Não foram inventados DOIs, CPF, contatos, nomes de orientadores ou coautores. Os indicadores de internacionalização e classificação do CDU-03 não são transpostos como atributos do Lattes; permanecem dados próprios do SerCiente.

`instituicoes.json` é um catálogo complementar com os quatro nomes de instituições e países já presentes no protótipo; não é parte do XML Lattes. Não usar a nacionalidade do docente como país da formação.

Rafael Ponte tem titulação institucional demonstrativa de Doutor, mas formação indisponível na fonte curricular. Por isso o bloco de formação é omitido no XML. O processamento futuro deve preservar essa distinção e não inventar um doutorado.

Os arquivos devem ficar fora da pasta publicada pelo GitHub Pages. O processamento definitivo será implementado em Node.js no GitHub Actions. Esta entrega contém somente as entradas de teste, não o coletor ou o workflow.
