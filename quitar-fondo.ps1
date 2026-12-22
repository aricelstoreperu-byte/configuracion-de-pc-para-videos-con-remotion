# Uso: .\quitar-fondo.ps1 foto.jpg foto-sin-fondo.png
param([Parameter(Mandatory)][string]$Entrada, [Parameter(Mandatory)][string]$Salida)
$env:U2NET_HOME = Join-Path $PSScriptRoot '.models'
& (Join-Path $PSScriptRoot '.venv\Scripts\rembg.exe') i -m isnet-general-use $Entrada $Salida
if ($LASTEXITCODE -ne 0) { throw 'rembg ha fallado. Si menciona una DLL, instala Microsoft Visual C++ Redistributable x64.' }
