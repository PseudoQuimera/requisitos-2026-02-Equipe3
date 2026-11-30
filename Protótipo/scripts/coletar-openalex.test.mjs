import test from 'node:test';
import assert from 'node:assert/strict';
import {coletar, identificar, obras, cliente, normalizarObra} from './coletar-openalex.mjs';
const autor={id:'https://openalex.org/A1',display_name:'Pesquisador Teste',display_name_alternatives:['Teste, P.'],orcid:'https://orcid.org/0000-0000-0000-0000'};
const d={id:5,nome:'Pesquisador Teste',nomesBibliograficos:['Teste, P.'],dadosSinteticos:false,consultaOpenAlex:true};
const obra={id:'https://openalex.org/W1',title:'Publicação de teste',type:'article',publication_year:2025,primary_location:{landing_page_url:'https://example.org/artigo',source:{display_name:'Revista teste'}},best_oa_location:{is_oa:true,pdf_url:'https://example.org/texto.pdf'},open_access:{is_oa:true},authorships:[{author:autor,institutions:[{display_name:'Instituição teste',country_code:'PT'}]}]};
test('docentes fictícios nunca consultados',async()=>{const r=await coletar([{...d,dadosSinteticos:true}],()=>assert.fail());assert.equal(r.docentes[0].estado,'nao_habilitado');});
test('nome e variantes são pesquisados, mas não vinculados automaticamente',async()=>{const nomes=[];const r=await identificar(d,async(e,p)=>{nomes.push(p.search);return {meta:{count:1},results:[autor]}});assert.deepEqual(nomes,[d.nome,...d.nomesBibliograficos]);assert.equal(r.estado,'inconclusivo');assert.equal(r.candidatos.length,1);});
test('identificação confirmada por ORCID',async()=>{const r=await identificar({...d,orcid:autor.orcid},async()=>({meta:{count:1},results:[autor]}));assert.equal(r.estado,'identificado');});
test('ID revisado, cursor, deduplicação, normalização sem DOI',async()=>{let chamadas=0;const r=await coletar([{...d,openalexId:'A1'}],async(e,p)=>{if(e==='authors/A1')return autor;assert.equal(p.filter,'authorships.author.id:A1');chamadas++;return {meta:{count:2,next_cursor:p.cursor==='*'?'segundo':null},results:p.cursor==='*'?[obra]:[obra,{...obra,id:'https://openalex.org/W2'}]}});assert.equal(chamadas,2);assert.equal(r.docentes[0].estado,'sucesso');assert.equal(r.docentes[0].producoes.length,2);assert.equal(r.docentes[0].producoes[0].doi,null);assert.equal(r.docentes[0].producoes[0].autores[0].instituicoes[0].pais,'PT');});
test('ausência, vazio e falha não se confundem',async()=>{assert.equal((await coletar([d],async()=>({meta:{count:0},results:[]}))).docentes[0].estado,'nao_localizado');assert.equal((await coletar([{...d,openalexId:'A1'}],async(e)=>e.startsWith('authors/')?autor:{meta:{count:0,next_cursor:null},results:[]})).docentes[0].estado,'sem_producoes');assert.equal((await coletar([d],async()=>{throw Error('falha')})).docentes[0].estado,'falha');});
test('falha na segunda página não publica resultados parciais',async()=>{const r=await coletar([{...d,openalexId:'A1'}],async(e,p)=>{if(e.startsWith('authors/'))return autor;if(p.cursor!=='*')throw Error('HTTP 429');return {meta:{count:2,next_cursor:'next'},results:[obra]}});assert.equal(r.docentes[0].estado,'falha');assert.deepEqual(r.docentes[0].producoes,[]);});
test('cursor repetido rejeitado',async()=>{await assert.rejects(obras('A1',async()=>({meta:{count:1,next_cursor:'*'},results:[obra]})),/Cursor repetido/);});
test('links perigosos ou com credenciais descartados',()=>{const w=normalizarObra({...obra,primary_location:{landing_page_url:'javascript:alert(1)'},best_oa_location:{is_oa:true,pdf_url:'https://example.org/?api_key=x'}});assert.equal(w.linkOriginal,null);assert.equal(w.linkAberto,null);});
test('cliente usa secret, repete HTTP 429 e não expõe chave na mensagem',async()=>{let n=0;const api=cliente('teste',{sleep:async()=>{},fetchImpl:async u=>{assert.equal(u.searchParams.get('api_key'),'teste');return ++n===1?{ok:false,status:429,headers:{get:()=>null}}:{ok:true,json:async()=>autor}}});assert.deepEqual(await api('authors/A1'),autor);assert.equal(n,2);await assert.rejects(cliente('')('authors'),/não configurada/);});

// As respostas abaixo são simuladas. Os títulos e nomes dos casos REAL-07 e
// REAL-08 reproduzem dados dos XMLs; os IDs A.../W... são fictícios para teste.
const resposta = (results,count=results.length) => ({meta:{count},results});
const atila={id:8,nome:'Átila Girão de Oliveira',nomesBibliograficos:['OLIVEIRA, Á. G.','OLIVEIRA, ATILA GIRAO DE'],dadosSinteticos:false,consultaOpenAlex:true,area:'Engenharia Elétrica',formacao:[{instituicao:'UFC'}],producoes:[{
    titulo:'Neural Network Used to Stator Winding Interturn Short-Circuit Fault Detection in an Induction Motor Driven by Frequency Converter',ano:2013,autores:[{nome:'OLIVEIRA, ATILA GIRAO DE'},{nome:'PONTES, RICARDO SILVA THE'},{nome:'MEDEIROS, CLAUDIO MARQUES DE SA'}]
}]};
const atilaOA={id:'https://openalex.org/A800',display_name:'Atila Girao de Oliveira',raw_author_names:['Oliveira, Átila Girão de']};
const obraAtila={id:'https://openalex.org/W800',title:atila.producoes[0].titulo,publication_year:2013,authorships:[{author:atilaOA,raw_author_name:'Oliveira, Átila Girão de'},{author:{id:'https://openalex.org/A801',display_name:'Claudio Marques de Sa Medeiros'}}]};
test('REAL-08: nome invertido observado e título curricular real identificam candidato sem ID cadastrado',async()=>{
    const r=await identificar(atila,async(e,p)=>e==='authors'?resposta([atilaOA]):resposta([obraAtila]));
    assert.equal(r.estado,'identificado');assert.equal(r.autor.id,'A800');assert.equal(r.motivo,'evidencias_curriculares');
    const ev=r.candidatos[0].evidencias;assert.equal(ev.nomeCompletoCoincidente,true);
    assert.equal(ev.publicacoes[0].tituloCoincidente,true);assert.equal(ev.publicacoes[0].anoCoincidente,true);
    assert.deepEqual(ev.publicacoes[0].coautoresCoincidentes,['MEDEIROS, CLAUDIO MARQUES DE SA']);
});
test('busca inversa descobre autor ausente da busca nominal e verifica perfil',async()=>{
    const r=await identificar(atila,async(e,p)=>{
        if(e==='authors') return resposta([]);
        if(e==='authors/A800') return atilaOA;
        assert.equal(e,'works');assert.equal(p.filter,'publication_year:2013');assert.equal(p.corpus,'all');
        return resposta([obraAtila]);
    });assert.equal(r.estado,'identificado');assert.deepEqual(r.candidatos[0].evidencias.origens,['publicacao']);
});
test('REAL-07: DOI do XML é confrontado com a autoria e o título',async()=>{
    const marcelo={nome:'Marcelo Dias Ponte',producoes:[{titulo:'CULTURA E FEDERALISMO NA TRAJETÓRIA CONSTITUCIONAL BRASILEIRA',ano:2017,doi:'10.5902/1981369425661'}]};
    const a={id:'https://openalex.org/A700',display_name:'Marcelo Dias Ponte'};
    const w={id:'https://openalex.org/W700',title:marcelo.producoes[0].titulo,publication_year:2017,doi:'https://doi.org/10.5902/1981369425661',authorships:[{author:a}]};
    const r=await identificar(marcelo,async(e,p)=>{if(e==='authors')return resposta([a]);assert.equal(p.filter,'doi:10.5902/1981369425661');return resposta([w]);});
    assert.equal(r.estado,'identificado');assert.ok(r.candidatos[0].evidencias.motivos.includes('doi_coincidente'));
});
test('homônimo sem produção correspondente não é selecionado',async()=>{
    const outro={...atilaOA,id:'https://openalex.org/A900'};
    const r=await identificar(atila,async(e)=>e==='authors'?resposta([atilaOA,outro]):resposta([obraAtila]));
    assert.equal(r.estado,'identificado');assert.equal(r.autor.id,'A800');assert.equal(r.candidatos.length,2);
    assert.equal(r.candidatos.find(c=>c.id==='A900').evidencias.suficiente,false);
});
test('perfis concorrentes com obras correspondentes permanecem inconclusivos',async()=>{
    const outro={...atilaOA,id:'https://openalex.org/A900'};
    const w={...obraAtila,id:'https://openalex.org/W900',authorships:[{author:outro}]};
    const r=await identificar(atila,async(e)=>e==='authors'?resposta([atilaOA,outro]):resposta([obraAtila,w]));
    assert.equal(r.estado,'inconclusivo');assert.equal(r.motivo,'autorias_concorrentes');
});
test('nome completo e instituição sem obra não bastam',async()=>{
    const r=await identificar(atila,async(e)=>e==='authors'?resposta([{...atilaOA,last_known_institutions:[{display_name:'UFC'}]}]):resposta([]));
    assert.equal(r.estado,'inconclusivo');assert.deepEqual(r.candidatos[0].evidencias.instituicoesCoincidentes,['UFC']);
});
test('ano divergente, título só parecido ou DOI contraditório não confirmam',async()=>{
    for(const w of [{...obraAtila,publication_year:2014},{...obraAtila,title:obraAtila.title+' revised'}]) {
        const r=await identificar(atila,async(e)=>e==='authors'?resposta([atilaOA]):resposta([w]));assert.equal(r.estado,'inconclusivo');
    }
    const docente={...atila,producoes:[{...atila.producoes[0],doi:'10.1234/esperado'}]};
    const r=await identificar(docente,async(e)=>e==='authors'?resposta([atilaOA]):resposta([{...obraAtila,doi:'https://doi.org/10.1234/outro'}]));
    assert.equal(r.estado,'inconclusivo');
});
test('iniciais sem evidência de nome completo não identificam mesmo com título',async()=>{
    const abreviado={id:atilaOA.id,display_name:'Oliveira, A. G.'};
    const w={...obraAtila,authorships:[{author:abreviado}]};
    const r=await identificar(atila,async(e)=>e==='authors'?resposta([abreviado]):resposta([w]));
    assert.equal(r.estado,'inconclusivo');assert.equal(r.candidatos[0].evidencias.nomeCompletoCoincidente,false);
});
test('busca de obras truncada impede confirmação; busca ampla por iniciais não impede evidência completa',async()=>{
    const r=await identificar(atila,async(e)=>e==='authors'?resposta([atilaOA]):resposta([obraAtila],101));
    assert.equal(r.estado,'inconclusivo');assert.equal(r.motivo,'busca_limitada');
    const s=await identificar(atila,async(e,p)=>e==='authors'?resposta([atilaOA],p.search==='OLIVEIRA, Á. G.'?101:1):resposta([obraAtila]));
    assert.equal(s.estado,'identificado');assert.equal(s.buscaLimitada,true);
});
test('duplicatas da mesma obra curricular não contam como duas publicações',async()=>{
    const local={...d,producoes:[{titulo:'Estudo de motores',ano:2020}]};
    const w={...obra,title:'Estudo de motores',publication_year:2020};
    const r=await identificar(local,async(e)=>e==='authors'?resposta([autor]):resposta([w,{...w,id:'https://openalex.org/W2'}]));
    assert.equal(r.estado,'inconclusivo');assert.equal(r.candidatos[0].evidencias.suficiente,false);
});
test('ORCID cadastrado divergente não é substituído por inferência nominal',async()=>{
    const r=await identificar({...atila,orcid:autor.orcid},async(e,p)=>{assert.equal(e,'authors');assert.ok(p.filter.startsWith('orcid:'));return resposta([]);});
    assert.equal(r.estado,'inconclusivo');assert.equal(r.motivo,'orcid_nao_confirmado');
});
test('coleta usa autor descoberto e conserva diagnóstico para revisão',async()=>{
    const r=await coletar([atila],async(e,p)=>{
        if(e==='authors')return resposta([atilaOA]);
        if(p.cursor){assert.equal(p.filter,'authorships.author.id:A800');return {meta:{count:1,next_cursor:null},results:[obraAtila]};}
        return resposta([obraAtila]);
    });assert.equal(r.docentes[0].estado,'sucesso');assert.equal(r.docentes[0].autor.id,'A800');assert.equal(r.docentes[0].motivo,'evidencias_curriculares');assert.equal(r.docentes[0].producoes.length,1);assert.equal(r.docentes[0].candidatos.length,1);
});
test('duas obras curtas distintas com mesmo autor e ano permitem confirmação',async()=>{
    const p1={titulo:'Estudo de motores',ano:2020},p2={titulo:'Ensaio de bombas',ano:2021};
    const w1={...obra,title:p1.titulo,publication_year:p1.ano},w2={...obra,id:'https://openalex.org/W2',title:p2.titulo,publication_year:p2.ano};
    const r=await identificar({...d,producoes:[p1,p2]},async(e,p)=>e==='authors'?resposta([autor]):resposta(p.search.includes(p1.titulo)?[w1]:[w2]));
    assert.equal(r.estado,'identificado');assert.ok(r.candidatos[0].evidencias.motivos.includes('duas_publicacoes_coincidentes'));
});
test('nome observado completo pode confirmar perfil cujo nome principal é abreviado',async()=>{
    const a={id:atilaOA.id,display_name:'Oliveira, A. G.',raw_author_names:['Oliveira, Átila Girão de']};
    const w={...obraAtila,authorships:[{author:a,raw_author_name:'Oliveira, A. G.'}]};
    const r=await identificar(atila,async(e)=>e==='authors'?resposta([a]):resposta([w]));
    assert.equal(r.estado,'identificado');assert.ok(r.candidatos[0].evidencias.nomeCompletoCoincidente);
});
test('autoria truncada impede confirmação automática',async()=>{
    const r=await identificar(atila,async(e)=>e==='authors'?resposta([atilaOA]):resposta([{...obraAtila,is_authors_truncated:true}]));
    assert.equal(r.estado,'inconclusivo');assert.equal(r.motivo,'busca_limitada');
});
