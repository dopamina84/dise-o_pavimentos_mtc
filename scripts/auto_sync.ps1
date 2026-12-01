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

$gitExe = if (Get-Command git -ErrorAction SilentlyContinue) { "git" } elseif (Test-Path "C:\Program Files\Git\cmd\git.exe") { "C:\Program Files\Git\cmd\git.exe" } else { $null }
if (-not $gitExe) {
  Write-Error "Git no está instalado."
  exit 1
}

if (-not (Test-Path ".git")) {
  Write-Error "Esta carpeta aún no está inicializada con Git."
  exit 1
}

# 1. Verificar si hay cambios pendientes
$changes = & $gitExe status --porcelain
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
& $gitExe add -A
& $gitExe commit -m "auto: actualizacion $ts"
& $gitExe push origin $Branch
Write-Output "[auto_sync] Sincronizado con GitHub ($Branch) correctamente."
