# Módulo de Produções Científicas

## 1. Objetivo

Este módulo é responsável pela coleta, tratamento, armazenamento e atualização de informações sobre as produções científicas dos pesquisadores vinculados à instituição.

O objetivo é substituir progressivamente os dados fictícios presentes no frontend do SerCiente por informações obtidas de fontes externas reais.

## 2. Requisitos relacionados

| Requisito | Descrição |
|---|---|
| RF-01 | Consultar informações curriculares. |
| RF-03 | Consultar publicações científicas e colaborações identificáveis. |
| RF-18 | Coletar e atualizar produções científicas automaticamente. |

O módulo também deverá contribuir para o atendimento dos requisitos relacionados à rastreabilidade dos dados, ao monitoramento das integrações e à periodicidade das atualizações.

Consultar o SRS do projeto para obter a especificação completa dos requisitos.

## 3. Tecnologias definidas

- Java 21 LTS.
- Java puro, sem frameworks.
- JSON para armazenamento dos dados.
- HTTP para comunicação com fontes externas.
- Git e GitHub para versionamento.
- Scripts de compilação e execução compartilhados pelo backend.

A utilização de bibliotecas externas deverá ser discutida entre os responsáveis pelo backend.

## 4. Possíveis fontes de dados

As seguintes plataformas poderão ser investigadas:

| Fonte | Finalidade |
|---|---|
| [OpenAlex](https://openalex.org/) | Publicações, autores, instituições e colaborações científicas. |
| [ORCID](https://orcid.org/) | Identificação de pesquisadores e informações sobre suas produções. |
| [Crossref](https://www.crossref.org/) | Metadados de publicações científicas e DOI. |
| [Currículo Lattes](https://lattes.cnpq.br/) | Informações curriculares de pesquisadores brasileiros. |

Recomenda-se priorizar fontes que disponibilizem APIs documentadas e permitam consultas automatizadas.

A escolha da fonte fica a critério do responsável pelo módulo, considerando a viabilidade técnica, as condições de acesso e os requisitos do sistema.

## 5. Estrutura sugerida

```text
producoes/
├── Main.java
├── client/
├── model/
├── parser/
├── service/
├── repository/
└── README.md
```

| Diretório | Responsabilidade |
|---|---|
| `client/` | Comunicação com APIs e fontes externas. |
| `model/` | Representação das entidades do módulo. |
| `parser/` | Interpretação e transformação dos dados coletados. |
| `service/` | Regras de negócio e processamento. |
| `repository/` | Leitura e armazenamento dos dados. |
| `Main.java` | Ponto de entrada para execução individual do módulo. |

Os diretórios e classes devem ser criados conforme a necessidade da implementação.

Todos os pacotes devem partir de `producoes`, por exemplo:

```java
package producoes.client;
```

## 6. Dados a serem coletados

Inicialmente, recomenda-se investigar a disponibilidade dos seguintes campos:

### Pesquisadores

- Nome completo.
- Identificador do pesquisador.
- Instituição.
- Área de atuação.
- ORCID, quando disponível.
- Link para o perfil original.

### Produções científicas

- Título da publicação.
- Autores.
- Ano de publicação.
- Tipo de produção.
- DOI, quando disponível.
- Periódico ou veículo de publicação.
- Instituições associadas.
- Países envolvidos.
- Link da publicação.
- Fonte dos dados.
- Data da coleta.

Os campos definitivos deverão considerar o SRS e as informações disponibilizadas pelas fontes escolhidas.

## 7. Armazenamento

Os dados coletados deverão ser armazenados em `Backend/data/producoes/`.

Estrutura inicialmente proposta:

```text
data/producoes/
├── producoes.json
└── metadata.json
```

O arquivo `producoes.json` deverá conter os registros coletados.

O arquivo `metadata.json` deverá conter informações sobre a atualização dos dados, seguindo um padrão compartilhado com o módulo de oportunidades.

Exemplo ilustrativo de uma produção:

```json
{
    "id": "exemplo-001",
    "titulo": "Título da publicação",
    "autores": [
        "Nome do pesquisador"
    ],
    "ano": 2026,
    "doi": null,
    "instituicoes": [],
    "paises": [],
    "fonte": "OpenAlex",
    "url": null,
    "dataColeta": "2026-11-29T07:00:00Z"
}
```

O formato apresentado é uma sugestão inicial e deverá ser validado antes da integração com o frontend.

## 8. Atualização dos dados

O módulo deverá permitir dois tipos de atualização:

- **Automática:** realizada a cada quatro dias.
- **Manual:** solicitada pelo administrador do SerCiente.

Ambos os tipos deverão utilizar a mesma lógica de coleta.

Regras propostas:

- Evitar registros duplicados.
- Preservar os últimos dados válidos em caso de falha.
- Registrar a origem das informações.
- Registrar a data e o resultado das coletas.
- Evitar atualizações simultâneas do mesmo módulo.
- Verificar atualizações pendentes ao iniciar o sistema.

O agendamento deverá ser integrado posteriormente à infraestrutura compartilhada do backend.

## 9. Integração com o frontend

O módulo deverá fornecer dados para as telas relacionadas às informações curriculares, publicações científicas e colaborações.

Endpoints inicialmente propostos:

| Método | Endpoint | Finalidade |
|---|---|---|
| GET | `/api/producoes` | Consultar produções científicas. |
| POST | `/api/producoes/atualizar` | Solicitar atualização manual. |

A implementação do servidor HTTP e a definição final dos contratos da API deverão ser alinhadas entre os responsáveis pelos módulos.

A autorização das operações administrativas deverá ser validada no backend.

## 10. Compilação e execução

Utilizar os scripts compartilhados disponíveis em `Backend/scripts/`.

### Windows

```bat
scripts\win\buildRun.bat producoes
```

### Linux

```bash
bash scripts/linux/buildRun.sh producoes
```

Os comandos deverão ser executados a partir do diretório `Backend/`.

A execução individual do módulo será realizada pela classe `producoes.Main`.

## 11. Convenções de desenvolvimento

- Utilizar Java 21.
- Utilizar indentação de quatro espaços.
- Utilizar codificação UTF-8.
- Utilizar PascalCase para classes.
- Utilizar camelCase para métodos e variáveis.
- Utilizar UPPER_SNAKE_CASE para constantes.
- Utilizar nomes descritivos.
- Separar responsabilidades entre classes.
- Evitar dependências desnecessárias.
- Não versionar arquivos compilados.
- Não versionar credenciais ou chaves de API.

## 12. Versionamento

Branch destinada ao desenvolvimento do módulo:

```text
feat/producoes-cientificas
```

Utilizar o padrão Conventional Commits, com descrições em português.

Exemplos:

```text
feat(producoes): implementa cliente HTTP
feat(producoes): adiciona modelo de publicacao
feat(producoes): implementa coleta de dados
fix(producoes): corrige identificacao de duplicidades
test(producoes): adiciona testes de coleta
docs(producoes): atualiza documentacao
```

Alterações nos arquivos compartilhados, como o `Main.java` principal e os scripts de execução, deverão ser alinhadas com o responsável pelo módulo de oportunidades.

## 13. Roteiro de implementação

### Etapa 1 — Investigação

- [ ] Investigar as fontes de dados disponíveis.
- [ ] Verificar a documentação das APIs.
- [ ] Verificar as condições de acesso e limites de requisições.
- [ ] Selecionar uma fonte inicial.

### Etapa 2 — Prova de conceito

- [ ] Implementar um cliente HTTP.
- [ ] Realizar uma consulta real.
- [ ] Obter produções de pelo menos um pesquisador.
- [ ] Identificar os campos disponíveis.

### Etapa 3 — Processamento

- [ ] Criar os modelos Java.
- [ ] Interpretar os dados recebidos.
- [ ] Padronizar as informações.
- [ ] Identificar possíveis duplicidades.
- [ ] Identificar colaborações internacionais.

### Etapa 4 — Persistência

- [ ] Gerar o arquivo `producoes.json`.
- [ ] Implementar leitura dos dados armazenados.
- [ ] Registrar metadados das atualizações.
- [ ] Implementar tratamento de falhas.

### Etapa 5 — Integração

- [ ] Integrar o módulo ao `Main.java` principal.
- [ ] Integrar a atualização automática.
- [ ] Integrar a atualização manual.
- [ ] Disponibilizar os dados através da API.
- [ ] Substituir os dados fictícios no frontend.

### Etapa 6 — Validação

- [ ] Testar a coleta.
- [ ] Testar o armazenamento.
- [ ] Testar situações de falha.
- [ ] Testar a execução individual.
- [ ] Testar a execução integrada.
- [ ] Atualizar a documentação.

## 14. Prioridade inicial

A prioridade é obter dados reais de produções científicas de pelo menos um pesquisador e armazená-los em JSON.

A implementação deverá evoluir incrementalmente, evitando desenvolver toda a infraestrutura antes de validar a viabilidade da coleta.

O módulo deverá permanecer independente do módulo de oportunidades internacionais, compartilhando apenas a infraestrutura necessária para o funcionamento integrado do SerCiente.