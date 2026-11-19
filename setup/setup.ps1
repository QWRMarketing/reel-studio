# reel-studio one-time setup for Windows.
# Run from the repo root:   powershell -ExecutionPolicy Bypass -File setup\setup.ps1
# Safe to run again: it skips what is already done.

$ErrorActionPreference = 'Stop'
$Repo = Split-Path -Parent $PSScriptRoot
Set-Location $Repo
function Say($m) { Write-Host "`n== $m" -ForegroundColor Cyan }
function Have($cmd) { return [bool](Get-Command $cmd -ErrorAction SilentlyContinue) }

Say 'Checking tools'
$missing = @()
if (-not (Have 'node'))    { $missing += 'Node.js 24  ->  winget install OpenJS.NodeJS' }
if (-not (Have 'ffmpeg'))  { $missing += 'FFmpeg      ->  winget install Gyan.FFmpeg' }
if (-not (Have 'yt-dlp'))  { $missing += 'yt-dlp      ->  winget install yt-dlp.yt-dlp' }
if (-not (Have 'gh'))      { $missing += 'GitHub CLI  ->  winget install GitHub.cli' }
$py = $null
foreach ($c in @('py -3.12', 'python3.12')) { try { $v = & cmd /c "$c --version" 2>$null; if ($v -match '3\.12') { $py = $c; break } } catch {} }
if (-not $py) { $missing += 'Python 3.12 ->  winget install Python.Python.3.12' }
$chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $chrome) { $missing += 'Google Chrome -> https://www.google.com/chrome/' }
if ($missing.Count) {
  Write-Host "Install these, open a NEW PowerShell window, then run this script again:" -ForegroundColor Yellow
  $missing | ForEach-Object { Write-Host "  $_" }
  exit 1
}
Write-Host "node $(node --version), $(ffmpeg -version | Select-Object -First 1)"

Say 'Chrome for motion-graphics renders'
if ($env:CHROME_PATH -ne $chrome) { setx CHROME_PATH "$chrome" | Out-Null; $env:CHROME_PATH = $chrome }
Write-Host "CHROME_PATH = $chrome"

Say 'Engine packages (Remotion)'
Push-Location engine; npm ci --no-audit --no-fund; Pop-Location
if (Test-Path engine\kino-render\package.json) { Push-Location engine\kino-render; npm ci --no-audit --no-fund; Pop-Location }
Push-Location engine\tools\artlist-mcp; npm ci --no-audit --no-fund; Pop-Location

Say 'Python environment (.venv) - the first run downloads a few GB'
if (-not (Test-Path .venv\Scripts\python.exe)) { & cmd /c "$py -m venv .venv" }
$vpy = Join-Path $Repo '.venv\Scripts\python.exe'
& $vpy -m pip install --upgrade pip --quiet
$gpu = Have 'nvidia-smi'
if ($gpu) { & $vpy -m pip install torch==2.8.0 torchaudio==2.8.0 --index-url https://download.pytorch.org/whl/cu126 }
else      { Write-Host 'No NVIDIA GPU found: installing CPU torch (transcription and cut-outs will be slower).'; & $vpy -m pip install torch==2.8.0 torchaudio==2.8.0 }
& $vpy -m pip install -r setup\requirements.txt
if (-not $gpu) { & $vpy -m pip uninstall -y onnxruntime-gpu; & $vpy -m pip install onnxruntime }
& $vpy -m playwright install chromium

Say 'Check'
& $vpy -c "import whisperx, librosa, cv2, fitz; print('python ok')"
Push-Location engine; npx tsc --noEmit; if ($LASTEXITCODE -eq 0) { Write-Host 'engine typecheck ok' }; Pop-Location

Say 'Done. Next: open this folder in Claude Code and follow ONBOARDING.md step 4 (connect your accounts).'
