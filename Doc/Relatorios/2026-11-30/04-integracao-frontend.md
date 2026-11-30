# Relatório 04 — Interface curricular e produção científica

**Data:** 30/11/2026 · **Projeto:** SerCiente · **Natureza:** implementação parcial e inspeção documental.

## Alterações
A aba **Currículo e produção científica** reúne as interfaces de CDU-01 e CDU-03, que permanecem formalmente separados. O perfil gestor seleciona docente; perfil docente consulta o exemplo próprio. A seção curricular consome `curriculos.json`; a externa consome `openalex.json` separadamente. Sem JSON curricular, os dados demonstrativos são identificados como fallback. A seção externa reaproveita a linguagem visual dos cards EURAXESS (CDU-08), não sua funcionalidade.

Pesquisa título/autor/veículo, tipo/ano, limpeza, contagem, paginação de 12 itens, fonte e data de coleta. Cards podem apresentar DOI, licença, acesso aberto, autores e afiliações, países e links externos para original, versão aberta e registro OpenAlex. Sem visualizador, download automatizado ou armazenamento de textos integrais. Afiliação não indica nacionalidade ou parceria formal; não há classificação de internacionalização. Não se presume acesso integral ao conteúdo.

## Esquema atualizado da aba (não captura de tela)

```text
Currículo e produção científica
  [Docente — seleção conforme perfil]
  Identificação / titulação / origem
  Formação acadêmica (tabela ou indicação de lacunas)
  Produções curriculares — fonte Lattes / XML
  Produção científica externa — OpenAlex
    [Pesquisa] [Tipo] [Ano] [Limpar]
    Estado da coleta / fonte / data / total
    Cards de obras quando disponíveis
    [Publicação original] [Acesso aberto] [OpenAlex]
    Paginação de 12 itens
```

O esquema é uma representação conceitual da interface observada no código; não substitui evidência visual. Os wireframes SVG v1.5 permanecem históricos. Indicadores, relatórios e demais módulos demonstrativos não foram migrados automaticamente para os novos dados. Os controles de configuração e histórico não executam a coleta real.

## Verificação
Testes locais nesta revisão (Node.js v22.16.0): 9/9 testes OpenAlex com mocks e regressão frontend (7 mensagens OK) aprovados; suíte curricular bloqueada por ausência de SAXES (ERR_MODULE_NOT_FOUND). Logs completos do Actions e teste visual não disponíveis. Evidência fornecida: revisao-openalex(2).json, 30/11/2026 09:03:28.070 UTC; IDs 1–4 nao_habilitado, ID 6 inconclusivo, três candidatos, buscaLimitada=false. Não comprova inexistência do autor, recuperação real de obras ou conclusão do deploy.

[Documentação do protótipo](../../../Prot%C3%B3tipo/SerCiente%20-%20Prot%C3%B3tipo%20naveg%C3%A1vel.md) · [CDU-01](../../CDUs/CDU-01.md) · [CDU-03](../../CDUs/CDU-03.md). Teste visual, links reais e segurança de produção pendentes.
