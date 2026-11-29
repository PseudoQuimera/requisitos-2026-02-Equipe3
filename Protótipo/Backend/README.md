# SerCiente - Backend

Backend em Java puro, organizado em dois modulos.

- oportunidades: oportunidades internacionais.
- producoes: producoes cientificas.

Os arquivos Java e scripts iniciais aguardam implementacao.


## Scripts de compilação e execução

O diretório `scripts/` contém scripts para automatizar a compilação
e a execução do backend, com suporte a Windows e Linux.

### Estrutura

```text
scripts/
├── win/
│   ├── build.bat
│   ├── run.bat
│   └── buildRun.bat
└── linux/
    ├── build.sh
    ├── run.sh
    └── buildRun.sh
```

### Funcionalidades

| Script | Descrição |
|---|---|
| `build` | Limpa o diretório `out/` e compila os arquivos Java de `src/`. |
| `run` | Executa o código compilado em `out/`. |
| `buildRun` | Compila e, caso não ocorram erros, executa o programa. |

### Modos de execução

Os scripts `run` e `buildRun` aceitam um argumento opcional
para selecionar o módulo a ser executado.

| Argumento | Descrição |
|---|---|
| `all` | Executa todos os módulos (comportamento padrão). |
| `oportunidades` | Executa apenas o módulo de oportunidades internacionais. |
| `producoes` | Executa apenas o módulo de produções científicas. |

### Windows

Execute os comandos a partir do diretório `Backend/`.

```bat
:: Compilar
scripts\win\build.bat

:: Executar
scripts\win\run.bat

:: Compilar e executar
scripts\win\buildRun.bat

:: Compilar e executar um módulo específico
scripts\win\buildRun.bat oportunidades
scripts\win\buildRun.bat producoes
```

### Linux

Execute os comandos a partir do diretório `Backend/`.

```bash
# Compilar
bash scripts/linux/build.sh

# Executar
bash scripts/linux/run.sh

# Compilar e executar
bash scripts/linux/buildRun.sh

# Compilar e executar um módulo específico
bash scripts/linux/buildRun.sh oportunidades
bash scripts/linux/buildRun.sh producoes
```

### Observações

- É necessário possuir o JDK instalado e configurado no PATH.
- Os scripts utilizam exclusivamente ferramentas nativas do Java.
- Não é necessário instalar Maven, Gradle ou dependências externas.
- Os arquivos compilados são armazenados em `out/` e não são
  versionados no Git.
- A execução individual de um módulo permite testá-lo separadamente.
- A compilação contempla todos os módulos do backend.