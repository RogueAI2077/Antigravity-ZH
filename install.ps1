# install.ps1 — Windows one-click installer for Antigravity-ZH v2.0 (21 Global Languages + RTL)
param(
  [string]$Lang = "auto",
  [switch]$DevTerms
)

[Console]::InputEncoding  = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

$ErrorActionPreference = "Stop"
$ScriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

function Resolve-NodeBinary {
  $candidates = @()
  $cmd = Get-Command node -ErrorAction SilentlyContinue
  if ($cmd) { $candidates += $cmd.Source }
  if ($env:ProgramFiles) { $candidates += (Join-Path $env:ProgramFiles "nodejs\node.exe") }
  if ($env:LOCALAPPDATA) { $candidates += (Join-Path $env:LOCALAPPDATA "Programs\nodejs\node.exe") }
  $candidates += (Join-Path $ScriptRoot ".runtime\node\node.exe")

  foreach ($bin in $candidates) {
    if ($bin -and (Test-Path -LiteralPath $bin)) {
      try {
        $maj = [int](& $bin -p "process.versions.node.split('.')[0]" 2>$null)
        if ($maj -ge 22) { return $bin }
      } catch {}
    }
  }
  return $null
}

function Install-PortableNode {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $ver = "v22.14.0"
  $arch = if ($env:PROCESSOR_ARCHITECTURE -match "ARM64" -or $env:PROCESSOR_ARCHITEW6432 -match "ARM64") { "arm64" } else { "x64" }
  $pkg = "node-$ver-win-$arch"
  $rtDir = Join-Path $ScriptRoot ".runtime"
  New-Item -ItemType Directory -Force -Path $rtDir | Out-Null
  $zipFile = Join-Path $rtDir "node.zip"

  Write-Host "-> Downloading official portable Node.js runtime ($pkg)..." -ForegroundColor Cyan
  $ProgressPreference = "SilentlyContinue"
  Invoke-WebRequest -Uri "https://nodejs.org/dist/$ver/$pkg.zip" -OutFile $zipFile -UseBasicParsing
  Expand-Archive -LiteralPath $zipFile -DestinationPath $rtDir -Force
  Remove-Item -LiteralPath $zipFile -Force
  $dest = Join-Path $rtDir "node"
  if (Test-Path -LiteralPath $dest) { Remove-Item -LiteralPath $dest -Recurse -Force }
  Rename-Item -LiteralPath (Join-Path $rtDir $pkg) -NewName "node"
  return (Join-Path $dest "node.exe")
}

$NodeExe = Resolve-NodeBinary
if (-not $NodeExe) {
  $NodeExe = Install-PortableNode
}

$cliArgs = @("--disable-warning=ExperimentalWarning", (Join-Path $ScriptRoot "bin\agzh.mjs"), "install", "--lang", $Lang)
if ($DevTerms) { $cliArgs += "--dev-terms" }

& $NodeExe @cliArgs
