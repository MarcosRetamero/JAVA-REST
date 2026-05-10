# ============================================================
#  start-backend.ps1 (v4 - Version Simplificada)
# ============================================================

$ErrorActionPreference = "Stop"

# Version de Maven que tienes en la carpeta
$MavenVersion  = "3.9.15"
$MavenDir      = "$PSScriptRoot\.maven\apache-maven-$MavenVersion"
$MvnExe        = "$MavenDir\bin\mvn.cmd"

# 1. Verificar que Maven existe
if (-Not (Test-Path $MvnExe)) {
    Write-Host "Error: No se encontro Maven en: $MvnExe" -ForegroundColor Red
    Write-Host "Por favor, verifica que la carpeta sea: .maven\apache-maven-3.9.15" -ForegroundColor Yellow
    return
}

# 2. Verificar Java
Write-Host "Verificando Java..." -ForegroundColor Cyan
java -version

# 3. Arrancar Spring Boot
Write-Host ""
Write-Host "Arrancando Spring Boot..." -ForegroundColor Cyan
Write-Host "Ubicacion: $PSScriptRoot"

Set-Location $PSScriptRoot
& $MvnExe spring-boot:run
