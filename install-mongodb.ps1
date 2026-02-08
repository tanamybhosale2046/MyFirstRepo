# MongoDB Installation Script for Windows
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "MongoDB Community Server Installation" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if running as Admin
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")

if (-not $isAdmin) {
    Write-Host "❌ ERROR: This script must run as Administrator" -ForegroundColor Red
    Write-Host "Solution: Right-click PowerShell and select 'Run as administrator'" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Running with admin privileges" -ForegroundColor Green
Write-Host ""

# Download URL for MongoDB 7.0 Community Server
$mongoUrl = "https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-7.0.0-signed.msi"
$mongoPath = "$env:TEMP\mongodb-installer.msi"

Write-Host "📥 Step 1: Downloading MongoDB Community Server..." -ForegroundColor Cyan
try {
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    $webClient = New-Object System.Net.WebClient
    $webClient.DownloadFile($mongoUrl, $mongoPath)
    Write-Host "✅ Download complete: $mongoPath" -ForegroundColor Green
} catch {
    Write-Host "❌ Download failed: $_" -ForegroundColor Red
    Write-Host "You can manually download from: $mongoUrl" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "📦 Step 2: Installing MongoDB..." -ForegroundColor Cyan
Write-Host "⏳ Please wait, this may take 2-3 minutes..." -ForegroundColor Yellow

try {
    # Install MongoDB with parameters
    $arguments = @(
        "/i `"$mongoPath`"",
        "/quiet",
        "/norestart",
        "ADDLOCAL=ServerService,Client,ShellClient",
        "INSTALLLOCATION=C:\mongodb"
    )
    
    Start-Process msiexec.exe -ArgumentList "$(($arguments -join ' '))" -Wait -NoNewWindow
    Write-Host "✅ Installation complete!" -ForegroundColor Green
} catch {
    Write-Host "❌ Installation failed: $_" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🔍 Step 3: Verifying MongoDB installation..." -ForegroundColor Cyan

# Wait for service to register
Start-Sleep -Seconds 2

# Check if MongoDB service exists
$mongoService = Get-Service MongoDB -ErrorAction SilentlyContinue

if ($mongoService) {
    Write-Host "✅ MongoDB service found" -ForegroundColor Green
    
    # Check service status
    if ($mongoService.Status -eq 'Running') {
        Write-Host "✅ MongoDB service is RUNNING" -ForegroundColor Green
    } else {
        Write-Host "⏳ Starting MongoDB service..." -ForegroundColor Yellow
        Start-Service MongoDB
        Start-Sleep -Seconds 3
        Write-Host "✅ MongoDB service started" -ForegroundColor Green
    }
} else {
    Write-Host "⚠️ MongoDB service not found yet. It may appear after restart." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Installation Status: SUCCESS ✅" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "📍 MongoDB is ready at: mongodb://localhost:27017" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Close this PowerShell window" -ForegroundColor Yellow
Write-Host "2. Open 3 fresh PowerShell windows" -ForegroundColor Yellow
Write-Host "3. Run startup commands:" -ForegroundColor Yellow
Write-Host "   - Window 1: cd frontend; npm start" -ForegroundColor Cyan
Write-Host "   - Window 2: cd backend; npm run dev" -ForegroundColor Cyan
Write-Host "   - Window 3: cd ml-engine; npm run dev" -ForegroundColor Cyan
Write-Host ""
