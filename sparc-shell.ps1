$nodePath = "c:\Users\Rental\Downloads\ignite-your-sparc\node_portable\node-v22.12.0-win-x64"
$env:PATH = "$nodePath;$env:PATH"
Write-Host "Portable Node.js environment activated." -ForegroundColor Cyan
Write-Host "Node version: $(node -v)"
Write-Host "npm version:  $(npm -v)"
