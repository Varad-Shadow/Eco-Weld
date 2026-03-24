# ECO-WELD Build & Zip Script
# This script builds the project and creates a distributable ZIP file

Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "  ECO-WELD Website - Build & Package Script" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check if node_modules exists, if not install dependencies
Write-Host "[1/5] Checking dependencies..." -ForegroundColor Yellow
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing npm dependencies..." -ForegroundColor White
    npm install
} else {
    Write-Host "Dependencies already installed ✓" -ForegroundColor Green
}

# Step 2: Run linting (optional)
Write-Host "[2/5] Running ESLint..." -ForegroundColor Yellow
npm run lint
Write-Host "Linting complete ✓" -ForegroundColor Green

# Step 3: Build the project
Write-Host "[3/5] Building production code..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -eq 0) {
    Write-Host "Build successful ✓" -ForegroundColor Green
} else {
    Write-Host "Build failed ✗" -ForegroundColor Red
    exit 1
}

# Step 4: Create ZIP file
Write-Host "[4/5] Creating ZIP package..." -ForegroundColor Yellow
$zipPath = "eco-weld-website.zip"
$distFolder = "dist"
$publicFolder = "public"

# Remove old zip if exists
if (Test-Path $zipPath) {
    Remove-Item $zipPath
}

# Create archive with required files
$compress = @{
  Path = $distFolder, $publicFolder, "package.json", "README.md", "vite.config.js", "index.html"
  DestinationPath = $zipPath
  CompressionLevel = "Optimal"
}

Compress-Archive @compress -Force
Write-Host "ZIP package created: $zipPath ✓" -ForegroundColor Green

# Step 5: Display package info
Write-Host "[5/5] Package Information..." -ForegroundColor Yellow
$zipSize = (Get-Item $zipPath).Length / 1MB
Write-Host "File Name: $zipPath" -ForegroundColor Cyan
Write-Host "File Size: $([Math]::Round($zipSize, 2)) MB" -ForegroundColor Cyan
Write-Host "Location: $(Get-Location)\$zipPath" -ForegroundColor Cyan

Write-Host ""
Write-Host "===============================================" -ForegroundColor Green
Write-Host "  ✓ Build & Package Complete!" -ForegroundColor Green
Write-Host "===============================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Share the ZIP file: $zipPath"
Write-Host "2. Extract it on destination server"
Write-Host "3. Run: npm install"
Write-Host "4. Run: npm run preview (for quick test)"
Write-Host ""
Write-Host "For deployment, copy the 'dist' folder to your web server" -ForegroundColor Cyan
Write-Host ""
