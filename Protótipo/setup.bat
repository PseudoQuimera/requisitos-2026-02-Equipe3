@echo off
setlocal EnableExtensions DisableDelayedExpansion
cd /d "%~dp0" || exit /b 1

for %%D in (
    "Backend\src\oportunidades\client"
    "Backend\src\oportunidades\model"
    "Backend\src\oportunidades\parser"
    "Backend\src\oportunidades\service"
    "Backend\src\oportunidades\repository"
    "Backend\src\producoes"
    "Backend\scripts\win"
    "Backend\scripts\linux"
    "Backend\test\oportunidades"
    "Backend\test\producoes"
    "Backend\data\oportunidades"
    "Backend\data\producoes"
    "Backend\out"
) do (
    if not exist "%%~D\." mkdir "%%~D" || exit /b 1
)

for %%F in (
    "Backend\src\Main.java"
    "Backend\src\oportunidades\Main.java"
    "Backend\src\producoes\Main.java"
    "Backend\scripts\win\build.bat"
    "Backend\scripts\win\run.bat"
    "Backend\scripts\win\buildRun.bat"
    "Backend\scripts\linux\build.sh"
    "Backend\scripts\linux\run.sh"
    "Backend\scripts\linux\buildRun.sh"
) do (
    if not exist "%%~F" type nul > "%%~F"
    if not exist "%%~F" exit /b 1
)

if not exist "Backend\.gitignore" (
    > "Backend\.gitignore" (
        echo /out/
        echo *.class
        echo *.log
        echo .env
        echo .idea/
        echo .vscode/
        echo *.iml
    )
)
if not exist "Backend\README.md" (
    > "Backend\README.md" (
        echo # SerCiente - Backend
        echo.
        echo Backend em Java puro, organizado em dois modulos.
        echo.
        echo - oportunidades: oportunidades internacionais.
        echo - producoes: producoes cientificas.
        echo.
        echo Os arquivos Java e scripts iniciais aguardam implementacao.
    )
)
if not exist "Backend\.gitignore" exit /b 1
if not exist "Backend\README.md" exit /b 1

echo Estrutura criada em "%CD%\Backend".
exit /b 0
