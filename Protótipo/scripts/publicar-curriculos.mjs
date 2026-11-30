import {readFile,writeFile} from 'node:fs/promises';
const [entrada,saida]=process.argv.slice(2);
if(!entrada||!saida) throw Error('Informe origem e destino do JSON');
const dados=JSON.parse(await readFile(entrada,'utf8'));
// Publicar apenas os dados curriculares necessários à consulta; identificadores de busca ficam no processamento.
const publico={...dados,curriculos:dados.curriculos.map(({openalexId,orcid,nomesBibliograficos,consultaOpenAlex,...c})=>c)};
await writeFile(saida,JSON.stringify(publico,null,2)+'\n');
