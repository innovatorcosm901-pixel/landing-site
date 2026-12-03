$ErrorActionPreference = 'Stop'
$base  = 'https://cxd.lashnbrow.club'
$tok   = 'ed174489661c418cb920'
$root  = Split-Path -Parent $MyInvocation.MyCommand.Path
$dest  = Join-Path $root 'bronsun-images'
New-Item -ItemType Directory -Force -Path $dest | Out-Null

# 1. dirent list
$json = Join-Path $env:TEMP 'sf_dirents.json'
curl.exe -s -o $json --retry 5 --retry-delay 3 --max-time 60 "$base/api/v2.1/share-links/$tok/dirents/?path=%2Fimages%2F"
$list = (Get-Content $json -Raw -Encoding UTF8 | ConvertFrom-Json).dirent_list
$files = @($list | Where-Object { -not $_.is_dir })
Write-Output ("files in share: " + $files.Count + " | total bytes: " + (($files | Measure-Object -Property size -Sum).Sum))

function Get-SafeName([string]$name) { return ($name -replace '[<>:"/\\|?*]', '_').Trim() }

$ok = 0; $failed = @(); $i = 0; $t0 = Get-Date
foreach ($f in $files) {
  $i++
  $safe = Get-SafeName $f.file_name
  $out  = Join-Path $dest $safe
  $want = [int64]$f.size

  # already complete?
  if ((Test-Path -LiteralPath $out) -and ((Get-Item -LiteralPath $out).Length -eq $want)) {
    $ok++; Write-Output ("[$i/$($files.Count)] skip (done): " + $safe); continue
  }

  $enc = [uri]::EscapeDataString($f.file_path)
  $url = "$base/d/$tok/files/?p=$enc&dl=1"
  $done = $false
  foreach ($attempt in 1..5) {
    & curl.exe -s -L --fail -C - --connect-timeout 20 --max-time 900 -o $out $url
    $code = $LASTEXITCODE
    if ($code -eq 0 -and (Test-Path -LiteralPath $out) -and ((Get-Item -LiteralPath $out).Length -eq $want)) {
      $done = $true; break
    }
    $sleep = @(2,5,12,25,40)[$attempt-1]
    Write-Output ("[$i/$($files.Count)] retry $attempt (exit $code) in ${sleep}s: " + $safe)
    Start-Sleep -Seconds $sleep
  }
  if ($done) { $ok++ } else { $failed += $safe }
}

$el = [int]((Get-Date) - $t0).TotalSeconds
Write-Output ("=== DONE: $ok ok, $($failed.Count) failed, ${el}s ===")
if ($failed.Count) { $failed | ForEach-Object { Write-Output ("FAILED: " + $_) } }
