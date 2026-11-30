# Fontes curriculares — SerCiente

> As seções iniciais registram a preparação histórica da base sintética. A situação vigente é a base mista descrita na atualização ao final.

Simulação de documentos fornecidos por uma eventual integração institucional UNIFOR/Lattes. Não são exportações autênticas, não incluem dados pessoais reais e não comprovam acesso ao Extrator Lattes. Estrutura baseada na documentação XSD publicada pelo CNPq: https://memoria.cnpq.br/documents/313759/265384ab-853a-4959-bbeb-fccac2639a7e . A versão XSD indicada na página oficial de extração não pôde ser baixada diretamente; a conformidade integral com ela não foi validada.

Base: `Frontend/src/serciente/compartilhado/js/dados-demonstrativos.js` do ZIP da equipe. Os quatro docentes, quatro registros de formação e sete produções mantêm os nomes, títulos, anos e veículos já definidos no protótipo. Os cursos e períodos de formação foram reaproveitados das amostras HTML anteriores; nacionalidade, forma de citação e grande área foram preenchimentos sintéticos. Identificadores DEMO-01 a DEMO-04 são internos, não são identificadores Lattes reais. Sequências das produções preservam os IDs demonstrativos. Não foram inventados DOIs, CPF, contatos, nomes de orientadores ou coautores. Os indicadores de internacionalização e classificação do CDU-03 não são transpostos como atributos do Lattes; permanecem dados próprios do SerCiente.

`instituicoes.json` é um catálogo complementar com os quatro nomes de instituições e países já presentes no protótipo; não é parte do XML Lattes. Não usar a nacionalidade do docente como país da formação.

Rafael Ponte tem titulação institucional demonstrativa de Doutor, mas formação indisponível na fonte curricular. Por isso o bloco de formação é omitido no XML. O processamento futuro deve preservar essa distinção e não inventar um doutorado.

Os arquivos devem ficar fora da pasta publicada pelo GitHub Pages. O processamento definitivo será implementado em Node.js no GitHub Actions. Esta entrega contém somente as entradas de teste, não o coletor ou o workflow.

## Complementação das fontes para a aba unificada CDU-01/03

`docentes.json` simula o cadastro institucional (INT-03), preservando os IDs, nomes, áreas e titulações do protótipo e vinculando cada registro ao identificador sintético do XML. A titulação cadastral não deve ser apresentada como formação confirmada pelo Lattes quando esta estiver ausente.

Os países e idiomas adicionados aos três artigos e os dados do Congresso LGPD são valores inteiramente fictícios para testar a extração. Não são afirmações verificadas sobre os periódicos, autores ou eventos mencionados. Não foram derivados de uma classificação automática. O livro, o capítulo e o trabalho de Rafael mantêm metadados adicionais ausentes para testar tratamento de lacunas. A abrangência NACIONAL é um atributo sintético do evento, não uma classificação produzida pelo SerCiente. RF-04 permanece excluído. As afiliações demonstrativas existentes no frontend não foram atribuídas aos XMLs, pois sua origem não está comprovada na estrutura simulada.

A unificação de interface não implica, por si só, alteração formal dos casos de uso. Este pacote não modifica o frontend, os documentos de requisitos, o workflow ou o repositório remoto.

## Atualização: base mista (30/11/2026)

Processamento curricular XML/JSON com base mista (quatro docentes sintéticos e um real autorizado); a integração institucional com Lattes e sistemas acadêmicos não foi realizada. O XML REAL-06 é representação derivada autorizada, não exportação oficial. Cadastro distingue dados sintéticos, autorização e habilitação para OpenAlex; os quatro DEMO não são consultados. Base esperada: 5 docentes, 6 formações e 16 produções curriculares. Não inventar DOI, ORCID ou instituição ausente. Não incluir o segundo docente antes de autorização. Os XMLs permanecem fora da pasta Pages; o JSON público pode ser acessível sem login real. Consulte [integração OpenAlex](../../INTEGRACAO-OPENALEX.md) e [processamento curricular](../../PROCESSAMENTO-CURRICULAR.md).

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