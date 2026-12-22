# Instala lo que falta dentro de esta carpeta. No necesita administrador.
# Origenes: npm (Remotion), winget (uv, de Astral), Astral (Python), PyPI (rembg), GitHub de rembg (modelo).
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

function Comprobar($paso) { if ($LASTEXITCODE -ne 0) { throw "Ha fallado: $paso" } }

foreach ($p in 'node', 'npm.cmd') {
  if (-not (Get-Command $p -ErrorAction SilentlyContinue)) { throw "Falta $p. Instala Node.js LTS desde https://nodejs.org" }
}

Write-Host '1/4 Remotion, transiciones, subtitulos y tipografias (npm)'
npm.cmd ci
Comprobar 'npm ci'

Write-Host '2/4 uv, el gestor de Python (winget)'
if (-not (Get-Command uv -ErrorAction SilentlyContinue)) {
  winget install --id astral-sh.uv --exact --source winget
  Comprobar 'instalar uv'
  $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
}

Write-Host '3/4 rembg (PyPI), aislado en la carpeta .venv'
if (-not (Test-Path .venv)) { uv venv .venv --python 3.13; Comprobar 'crear .venv' }
uv pip install --python .venv\Scripts\python.exe -r requirements.txt
Comprobar 'instalar rembg'

Write-Host '4/4 Prueba: recorte de logo (descarga el modelo, 170 MB) y video corto'
& .\quitar-fondo.ps1 public\logos\logo-original.png public\logos\logo-sin-fondo.png
npm.cmd run prueba
Comprobar 'render de prueba'
Write-Host 'Listo. Abre out\prueba.mp4'
