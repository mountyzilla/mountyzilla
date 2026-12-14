# script d'agregation des */js

# surveille les changement dans $Path (qui peut être passé en argument)
# en cas de changement, trie les fichiers par nom, concatène dans ..\Tout_MZ.user.js

param(
    # Resolved next to this script, so the watcher gets an absolute path from any cwd.
    [string]$Path = (Join-Path $PSScriptRoot "src")
)

# Vérification du répertoire
if (!(Test-Path $Path -PathType Container)) {
    Write-Error "Le répertoire n'existe pas : $Path"
    exit 1
}

# Création du watcher
$watcher = New-Object System.IO.FileSystemWatcher
$watcher.Path = $Path
$watcher.IncludeSubdirectories = $true
$watcher.NotifyFilter = [System.IO.NotifyFilters]::FileName `
                      -bor [System.IO.NotifyFilters]::DirectoryName `
                      -bor [System.IO.NotifyFilters]::LastWrite `
                      -bor [System.IO.NotifyFilters]::Size

# Activation des événements
$watcher.EnableRaisingEvents = $true

# Action à exécuter
$action = {
    $eventType = $Event.SourceEventArgs.ChangeType
    $filePath = $Event.SourceEventArgs.FullPath
    $Path = $Event.MessageData

    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] $eventType : $filePath"

    # ==================================
    # COMMANDE À EXÉCUTER LORS DU CHANGEMENT
    # ==================================

    Get-ChildItem $Path\*.js | Sort-Object Name | ForEach-Object {
        Get-Content $_.FullName
        ""
    } | Set-Content "$Path\..\Tout_MZ.user.js"
    Write-Host "copy done into $Path\..\Tout_MZ.user.js"
    Write-Host "pwd = $pwd"
    Write-Host $Path

}

# Abonnement aux événements
Register-ObjectEvent -MessageData $Path $watcher Created -Action $action
Register-ObjectEvent -MessageData $Path $watcher Changed -Action $action
Register-ObjectEvent -MessageData $Path $watcher Deleted -Action $action
Register-ObjectEvent -MessageData $Path $watcher Renamed -Action $action

Write-Host "Surveillance active : $Path"
Write-Host "Sous-répertoires inclus."
Write-Host "Appuyez sur CTRL+C pour arrêter."

try {
    while ($true) {
        Start-Sleep -Seconds 1
    }
}
finally {
    $watcher.EnableRaisingEvents = $false
    Get-EventSubscriber | Unregister-Event
    $watcher.Dispose()
}
