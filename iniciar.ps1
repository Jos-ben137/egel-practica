# Iniciar la app EGEL Plus COMPU

Set-Location -LiteralPath $PSScriptRoot
$env:PYTHONIOENCODING = "utf-8"

Write-Host "EGEL Plus COMPU | Práctica y tutor local" -ForegroundColor Cyan

# Python
$pythonCmd = Get-Command python -ErrorAction SilentlyContinue
if (-not $pythonCmd) {
    Write-Host "Python no está en PATH. Instala Python 3.10 o posterior." -ForegroundColor Red
    Read-Host "Presiona Enter para cerrar"
    exit 1
}

# Base de datos
if (-not (Test-Path (Join-Path $PSScriptRoot "egel_estudio.db"))) {
    Write-Host "Inicializando la base de datos..." -ForegroundColor Yellow
    python (Join-Path $PSScriptRoot "init_database.py")
    if ($LASTEXITCODE -ne 0) {
        Write-Host "No se pudo inicializar la base de datos." -ForegroundColor Red
        Read-Host "Presiona Enter para cerrar"
        exit 1
    }
}

# Ollama
$ollamaExe = (Get-Command ollama -ErrorAction SilentlyContinue).Source
if (-not $ollamaExe) {
    $installedOllama = Join-Path $env:LOCALAPPDATA "Programs\Ollama\ollama.exe"
    if (Test-Path $installedOllama) { $ollamaExe = $installedOllama }
}
$ollamaListener = Get-NetTCPConnection -LocalPort 11434 -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
if ($ollamaListener) {
    $serverLog = Join-Path $env:LOCALAPPDATA "Ollama\server.log"
    $lastConfig = if (Test-Path $serverLog) {
        Select-String -Path $serverLog -Pattern 'server config' | Select-Object -Last 1
    }
    $cudaAfterStart = $false
    if ($lastConfig) {
        $cudaAfterStart = [bool](Select-String -Path $serverLog -Pattern 'inference compute .*library=CUDA' |
            Where-Object { $_.LineNumber -gt $lastConfig.LineNumber } | Select-Object -First 1)
    }
    if (-not $cudaAfterStart) {
        Write-Host "Reiniciando Ollama para aplicar CUDA a la RTX 5070..." -ForegroundColor Yellow
        Stop-Process -Id $ollamaListener.OwningProcess -Force -ErrorAction SilentlyContinue
        Start-Sleep -Seconds 2
        $ollamaListener = $null
    }
}
if ($ollamaListener) {
    Write-Host "Ollama está activo." -ForegroundColor Green
} elseif ($ollamaExe) {
    Write-Host "Iniciando Ollama..." -ForegroundColor Yellow
    Start-Process -FilePath $ollamaExe -ArgumentList "serve" -WindowStyle Hidden
    for ($i = 0; $i -lt 20; $i++) {
        Start-Sleep -Seconds 1
        $ollamaListener = Get-NetTCPConnection -LocalPort 11434 -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
        if ($ollamaListener) { break }
    }
    if (-not $ollamaListener) {
        Write-Host "Ollama no respondió. La app abrirá sin el tutor local." -ForegroundColor Yellow
    }
} else {
    Write-Host "Ollama no está instalado. La app abrirá con las lecciones locales." -ForegroundColor Yellow
}

# Reutilizar la app si ya está activa.
$webListener = Get-NetTCPConnection -LocalPort 8000 -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
if ($webListener) {
    Write-Host "La app ya está activa. Abriendo el navegador..." -ForegroundColor Green
    Start-Process -FilePath "http://localhost:8000/"
    exit 0
}

# Abrir el navegador cuando el servidor esté listo.
Start-Job -ScriptBlock {
    for ($i = 0; $i -lt 30; $i++) {
        $listener = Get-NetTCPConnection -LocalPort 8000 -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
        if ($listener) {
            Start-Process -FilePath "http://localhost:8000/"
            break
        }
        Start-Sleep -Seconds 1
    }
} | Out-Null

Write-Host "Iniciando servidor en http://localhost:8000/" -ForegroundColor Green
Write-Host "Para detenerlo, presiona Ctrl+C." -ForegroundColor Gray
python (Join-Path $PSScriptRoot "app_server.py")
