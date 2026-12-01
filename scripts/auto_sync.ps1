<#
.SYNOPSIS
  Sincronización automática con GitHub (test -> commit -> push).
  Si las pruebas fallan, aborta para no romper GitHub Pages.
#>
param(
  [string]$Branch = "main"
)

$ErrorActionPreference = "Stop"
Set-Location (Split-Path -Parent $PSScriptRoot)

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Error "Git no está instalado. Instálalo una vez con: winget install --id Git.Git -e"
  exit 1
}

if (-not (Test-Path ".git")) {
  Write-Error "Esta carpeta aún no está inicializada con Git. Ejecuta: git init && git remote add origin <URL_DE_TU_REPO>"
  exit 1
}

# 1. Verificar si hay cambios pendientes
$changes = git status --porcelain
if (-not $changes) {
  Write-Output "[auto_sync] Sin cambios pendientes."
  exit 0
}

# 2. Ejecutar suite de pruebas antes de subir
Write-Output "[auto_sync] Ejecutando pruebas automatizadas..."
node --test tests/pavement_engine.test.js
if ($LASTEXITCODE -ne 0) {
  Write-Error "[auto_sync] Pruebas fallidas. Commit cancelado."
  exit 1
}

# 3. Commit y push automático
$ts = Get-Date -Format "yyyy-MM-dd HH:mm"
git add -A
git commit -m "auto: actualizacion $ts"
git push origin $Branch
Write-Output "[auto_sync] Sincronizado con GitHub ($Branch) correctamente."
