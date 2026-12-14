$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Repo = Join-Path $env:USERPROFILE "Documents\GitHub\Leon"
if (-not (Test-Path (Join-Path $Repo "index.html"))) { throw "index.html در مسیر مخزن پیدا نشد: $Repo" }
Write-Host "مخزن: $Repo"
Write-Host "بسته: $Root"
$Confirm = Read-Host "برای بکاپ و جایگزینی فایل‌های بسته، YES بنویس"
if ($Confirm -cne "YES") { Write-Host "لغو شد؛ هیچ فایلی تغییر نکرد."; exit 0 }
$Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$Backup = Join-Path $Repo "_LEON_BACKUP_$Stamp"
New-Item -ItemType Directory -Path $Backup | Out-Null
$Targets = @("index.html","home.html","fast.html","manifest.webmanifest","sw.js","assets")
foreach ($Name in $Targets) {
  $Dest = Join-Path $Repo $Name
  if (Test-Path $Dest) {
    $BackupDest = Join-Path $Backup $Name
    $Parent = Split-Path -Parent $BackupDest
    if (-not (Test-Path $Parent)) { New-Item -ItemType Directory -Path $Parent -Force | Out-Null }
    Copy-Item $Dest $BackupDest -Recurse -Force
  }
}
Copy-Item (Join-Path $Root "index.html") (Join-Path $Repo "index.html") -Force
foreach ($Name in @("home.html","fast.html","manifest.webmanifest","sw.js")) {
  Copy-Item (Join-Path $Root $Name) (Join-Path $Repo $Name) -Force
}
Copy-Item (Join-Path $Root "assets") (Join-Path $Repo "assets") -Recurse -Force
Write-Host "نصب محلی کامل شد."
Write-Host "بکاپ: $Backup"
Write-Host "هیچ Commit، Push، Deploy، Worker یا D1 اجرا نشد."
