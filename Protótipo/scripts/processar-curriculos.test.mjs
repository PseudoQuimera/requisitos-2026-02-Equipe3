import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { processar, normalizarCurriculo } from './processar-curriculos.mjs';
const pasta = fileURLToPath(new URL('./fontes/curriculos/',import.meta.url));
const dados = await processar(pasta);
const [ana,carlos,beatriz,rafael] = dados.curriculos;
const ficticios = dados.curriculos.filter(c=>c.dadosSinteticos);
const cadastro = JSON.parse(await readFile(new URL('./fontes/curriculos/docentes.json',import.meta.url),'utf8'));
const xml = await readFile(new URL('./fontes/curriculos/01-ana-beatriz-lima.xml',import.meta.url),'utf8');
test('quatro currículos fictícios, quatro formações e sete produções preservados',()=>{
    assert.equal(dados.dadosSinteticos,false); assert.deepEqual(ficticios.map(c=>c.id),[1,2,3,4]);
    assert.equal(ficticios.flatMap(c=>c.formacao).length,4);
    assert.deepEqual(ficticios.flatMap(c=>c.producoes.map(p=>p.id)).sort((a,b)=>a-b),[1,2,3,4,5,6,7]);
    assert.deepEqual(ana.formacao.map(f=>[f.nivel,f.pais]),[['Doutorado','Portugal'],['Mestrado','Brasil']]);
    assert.equal(carlos.formacao[0].instituicao,'TU München'); assert.equal(beatriz.titulacao,'Mestra');
});
test('Rafael: titulação cadastral e metadados ausentes sem invenções',()=>{
    assert.deepEqual(rafael.formacao,[]); assert.equal(rafael.titulacao,'Doutor');
    assert.equal(rafael.origemTitulacao,'Cadastro institucional simulado');
    assert.equal(rafael.producoes[0].veiculo,null); assert.equal(rafael.producoes[0].paisEvento,null);
});
test('país, idioma e abrangência da fonte; sem classificação própria ou afiliações inventadas',()=>{
    const [artigo,livro,evento] = ana.producoes;
    assert.equal(artigo.paisPublicacao,'Alemanha'); assert.equal(artigo.idioma,'Inglês');
    assert.equal(evento.abrangenciaEvento,'NACIONAL'); assert.equal(evento.paisEvento,'Brasil');
    assert.equal(livro.paisPublicacao,null); assert.equal(evento.titulo,artigo.titulo);
    for(const p of dados.curriculos.flatMap(c=>c.producoes)) { assert.deepEqual(p.afiliacoesIdentificadas,[]); assert.ok(!('classificacao' in p)); }
});
test('catálogo ausente não vira nacionalidade; formação em andamento não confirma título',()=>{
    const c = normalizarCurriculo(xml.replaceAll('STATUS-DO-CURSO="CONCLUIDO"','STATUS-DO-CURSO="EM_ANDAMENTO"'),cadastro.docentes[0],{});
    assert.equal(c.formacao[0].pais,null); assert.equal(c.origemTitulacao,'Cadastro institucional simulado');
});
test('rejeita XML inválido, DOCTYPE e vínculo divergente',()=>{
    for (const x of [xml.replace('</CURRICULO-VITAE>',''),xml.replace('<?xml version="1.0" encoding="UTF-8"?>','<!DOCTYPE CURRICULO-VITAE>'),xml.replace('DEMO-01','DEMO-99'),xml.replace('SERCIENTE-SIMULADO','LATTES')]) {
        assert.throws(()=>normalizarCurriculo(x,cadastro.docentes[0],{}));
    }
});
test('representação real exige autorização e origem distinta; extrai nomes bibliográficos',()=>{
    const x=xml.replace('SERCIENTE-SIMULADO','SERCIENTE-DERIVADO-AUTORIZADO').replace('DEMO-01','REAL-05');
    const d={...cadastro.docentes[0],id:5,idCurriculo:'REAL-05',dadosSinteticos:false,consultaOpenAlex:true};
    assert.throws(()=>normalizarCurriculo(x,d,{}));
    const c=normalizarCurriculo(x,{...d,publicacaoAutorizada:true},{});
    assert.equal(c.dadosSinteticos,false);assert.equal(c.consultaOpenAlex,true);assert.deepEqual(c.nomesBibliograficos,['LIMA, A. B.']);
    assert.equal(c.producoes[0].fonte,'Lattes (representação autorizada)');
});

test('currículo real autorizado de Marcelo: vínculo, formação, produções e ausência de identificadores verificados',()=>{
    const c=dados.curriculos.find(c=>c.id===6);
    assert.equal(c.nome,'Marcelo Bezerra de Alcântara');
    assert.equal(c.dadosSinteticos,false); assert.equal(c.consultaOpenAlex,true);
    assert.deepEqual(c.nomesBibliograficos,['ALCANTARA, M. B.']);
    assert.equal(c.orcid,null); assert.equal(c.openalexId,null);
    assert.equal(c.titulacao,'Mestre'); assert.equal(c.formacao.length,2);
    assert.equal(c.formacao[0].instituicao,'UFC'); assert.equal(c.formacao[0].pais,'Brasil');
    assert.equal(c.formacao[1].instituicao,null);
    assert.equal(c.producoes.length,9);
    assert.equal(c.producoes.filter(p=>p.tipo==='Artigo'&&p.natureza==='RESUMO').length,3);
    assert.equal(c.producoes.filter(p=>p.tipo==='Trabalho em evento').length,6);
    assert.ok(c.producoes.every(p=>p.doi===null));
    assert.equal(dados.curriculos.flatMap(c=>c.formacao).length,14);
    assert.equal(dados.curriculos.flatMap(c=>c.producoes).length,23);
});

test('currículo real autorizado de Marcelo Dias Ponte',()=>{
    const c = dados.curriculos.find(c=>c.id===7);

    assert.equal(c.nome,'Marcelo Dias Ponte');
    assert.equal(c.dadosSinteticos,false);
    assert.equal(c.consultaOpenAlex,true);
    assert.equal(c.titulacao,'Doutor');
    assert.equal(c.formacao.length,6);
    assert.equal(c.producoes.length,4);

    assert.ok(c.formacao.some(f=>
        f.nivel==='Pós-doutorado' &&
        f.instituicao==='University of Antwerp' &&
        f.pais==='Bélgica'
    ));
});

test('currículo real autorizado de Átila Girão de Oliveira',()=>{
    const c = dados.curriculos.find(c=>c.id===8);

    assert.equal(c.nome,'Átila Girão de Oliveira');
    assert.equal(c.dadosSinteticos,false);
    assert.equal(c.consultaOpenAlex,true);
    assert.equal(c.titulacao,'Mestre');
    assert.equal(c.formacao.length,2);
    assert.equal(c.producoes.length,3);
});

test('base mista com sete docentes',()=>{
    assert.equal(dados.curriculos.length,7);
    assert.equal(dados.curriculos.filter(c=>c.dadosSinteticos).length,4);
    assert.equal(dados.curriculos.filter(c=>!c.dadosSinteticos).length,3);
    assert.deepEqual(dados.curriculos.map(c=>c.id),[1,2,3,4,6,7,8]);
});