# Concatenate src/*.js in name order into mz.user.js.
# Usage: .\build.ps1 [-Watch]
param([switch]$Watch)

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$src = Join-Path $root 'src'
$out = Join-Path $root 'mz.user.js'

function Build {
    $files = Get-ChildItem $src -Filter *.js | Sort-Object Name
    $code = ($files | ForEach-Object { [IO.File]::ReadAllText($_.FullName) }) -join ''
    [IO.File]::WriteAllText("$($out).tmp", $code)
    Move-Item "$($out).tmp" $out -Force
    return $files
}

# 24-hour time, e.g. 23:59
function Stamp {
    (Get-Date).ToString('HH:mm')
}

# name, size and timestamp of each source
function Snapshot {
    Get-ChildItem $src -Filter *.js | Sort-Object Name |
        ForEach-Object { "$($_.Name)|$($_.Length)|$($_.LastWriteTimeUtc.Ticks)" }
}

try {
    $files = Build
    Write-Host "mz.user.js generated ($($files.Count) files)"
} catch {
    Write-Host "build failed: $_" -ForegroundColor Red
    exit 1
}

if ($Watch) {
    Write-Host 'Watching src/ for changes...'
    $old = @(Snapshot)
    # shortcut: 1s polling, use FileSystemWatcher if latency matters
    while ($true) {
        Start-Sleep -Seconds 1
        $new = @(Snapshot)
        if (($new -join "`n") -ne ($old -join "`n")) {
            try {
                $null = Build
                $new | Where-Object { $old -notcontains $_ } | ForEach-Object {
                    Write-Host "$(Stamp) $(($_ -split '\|')[0]) updated, mz.user.js regenerated"
                }
            } catch {
                Write-Host "build failed: $_" -ForegroundColor Red
            }
            $old = $new
        }
    }
}
