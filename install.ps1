$ErrorActionPreference = "Stop"
$Project = Join-Path $env:USERPROFILE "Documents\GitHub\Leon"
$Source = Join-Path $PSScriptRoot "index.html"
if (!(Test-Path -LiteralPath $Source)) { throw "index.html package file is missing." }
if (!(Test-Path -LiteralPath $Project)) { throw "LEON project folder not found: $Project" }

$BackupRoot = Join-Path $Project ".leon-backups"
New-Item -ItemType Directory -Force -Path $BackupRoot | Out-Null
$Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$Backup = Join-Path $BackupRoot "ranks-decorated-$Stamp"
New-Item -ItemType Directory -Force -Path $Backup | Out-Null

$Target = Join-Path $Project "index.html"
if (Test-Path -LiteralPath $Target) {
    Copy-Item -LiteralPath $Target -Destination (Join-Path $Backup "index.html") -Force
}
Copy-Item -LiteralPath $Source -Destination $Target -Force

$RemovedAssets = @()
Get-ChildItem -LiteralPath $Project -File | Where-Object { $_.Name -ieq "Mamad.webp" } | ForEach-Object {
    Copy-Item -LiteralPath $_.FullName -Destination (Join-Path $Backup $_.Name) -Force
    Remove-Item -LiteralPath $_.FullName -Force
    $RemovedAssets += $_.Name
}

$Report = @"
LEON ranks and profile decorations installed successfully
Project: $Project
Updated: index.html
Backup: $Backup
Changes:
- Applied requested rank order: OWNER, CO OWNER, CO OWNER/site creator, MANAGER, ADMIN: HEAD, H MODERATOR
- Removed Rubika IDs from all six member cards
- Updated member role labels and profile descriptions
- Added individual profile-color halo, luminous frame, and rotating ornaments
- Preserved the existing unique Arzda and Pedro profile artwork
- Removed unused Mamad avatar asset if present (backup retained)
No Git commit, push, or deploy was performed.
"@
Write-Host $Report -ForegroundColor Cyan
Set-Clipboard -Value $Report
Write-Host "`nThe report was copied to the clipboard." -ForegroundColor Green
