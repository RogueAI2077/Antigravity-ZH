# uninstall.ps1 — Windows uninstaller for Antigravity-ZH
[Console]::InputEncoding  = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

$ErrorActionPreference = "SilentlyContinue"
$ScriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

$candidates = @()
$cmd = Get-Command node -ErrorAction SilentlyContinue
if ($cmd) { $candidates += $cmd.Source }
if ($env:ProgramFiles) { $candidates += (Join-Path $env:ProgramFiles "nodejs\node.exe") }
if ($env:LOCALAPPDATA) { $candidates += (Join-Path $env:LOCALAPPDATA "Programs\nodejs\node.exe") }
$candidates += (Join-Path $ScriptRoot ".runtime\node\node.exe")

foreach ($bin in $candidates) {
  if ($bin -and (Test-Path -LiteralPath $bin)) {
    & $bin --disable-warning=ExperimentalWarning (Join-Path $ScriptRoot "bin\agzh.mjs") uninstall
    exit 0
  }
}

$startupDir = [Environment]::GetFolderPath("Startup")
foreach ($name in @("Antigravity-ZH.vbs", "Antigravity-ZH.lnk")) {
  $p = Join-Path $startupDir $name
  if (Test-Path -LiteralPath $p) { Remove-Item -LiteralPath $p -Force }
}
Write-Host "Removed Antigravity-ZH startup entry." -ForegroundColor Green
