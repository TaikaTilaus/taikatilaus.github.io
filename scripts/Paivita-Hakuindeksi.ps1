#Requires -Version 7
# Päivittää tukichatin hakuindeksin vektorit (static/ohjeindeksi-vektorit.json) vastaamaan ohjeita.
#   .\scripts\Paivita-Hakuindeksi.ps1                 # rakentaa indeksin ja laskee vektorit, jos ohjeet ovat muuttuneet
#   .\scripts\Paivita-Hakuindeksi.ps1 -TestaaAvain    # hakee avaimen ja kokeilee sitä OpenRouteriin, ei laske mitään
#
# OpenRouter-avain haetaan Bitwardenin jaetusta kansiosta (tietue "OpenRouter-ApiKey", salasanakenttä). bw kysyy
# työtilin pääsalasanan vain, kun vektorit pitää laskea. Uusi avain vaihdetaan Bitwardeniin, ei tänne.
# Avainta ei tulosteta, ja se on ympäristömuuttujana vain laskennan ajan. Holvi lukitaan heti haun jälkeen.
# Työtilin bw-tiedot ovat kansiossa %USERPROFILE%\.bitwarden-cli\tyo (erillään omasta tilistä).
# Skripti ei commitoi: tarkista muutos ja commitoi vektorit samassa muutoksessa ohjeiden kanssa.
param([switch]$TestaaAvain)

$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
$salaisuus = 'OpenRouter-ApiKey'

function Get-OpenRouterAvain {
    # Juuri asennettu bw ei näy vielä tässä ikkunassa avoinna olevassa PATHissa
    if (-not (Get-Command bw -ErrorAction Ignore)) { $env:Path += ';' + [Environment]::GetEnvironmentVariable('Path', 'User') }
    if (-not (Get-Command bw -ErrorAction Ignore)) { throw 'bw puuttuu: winget install Bitwarden.CLI' }

    $vanhaKansio = $env:BITWARDENCLI_APPDATA_DIR
    $vanhaKoodaus = [Console]::OutputEncoding
    try {
        [Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
        $env:BITWARDENCLI_APPDATA_DIR = Join-Path $HOME '.bitwarden-cli\tyo'
        $null = New-Item -ItemType Directory -Force $env:BITWARDENCLI_APPDATA_DIR

        $tila = (& bw status | ConvertFrom-Json).status
        $env:BW_SESSION = if ($tila -eq 'unauthenticated') {
            Write-Host 'Kirjaudu Bitwardenin työtilille, ei yksityiselle tilille.'
            & bw login --raw
        } else { & bw unlock --raw }
        if (-not $env:BW_SESSION) { throw 'Bitwarden ei avautunut.' }
        $null = & bw sync
        if ($LASTEXITCODE -ne 0) { throw 'bw sync epäonnistui.' }

        $vastaus = & bw list items --search $salaisuus
        if ($LASTEXITCODE -ne 0) { throw 'bw list items epäonnistui.' }
        # Vain jaettu tietue kelpaa: samanniminen oma tietue voisi olla vanhentunut.
        $osumat = @(($vastaus -join "`n") | ConvertFrom-Json | Where-Object { $_.name -ceq $salaisuus -and $_.organizationId })
        if ($osumat.Count -ne 1) { throw "Bitwardenissa pitää olla yksi jaettu tietue $salaisuus, löytyi $($osumat.Count)." }
        $avain = "$($osumat[0].login.password)".Trim()
        if (-not $avain) { throw "Bitwardenin tietueen $salaisuus salasanakenttä on tyhjä." }
        return $avain
    } finally {
        if ($env:BW_SESSION) { $null = & bw lock }
        Remove-Item Env:BW_SESSION -ErrorAction Ignore
        if ($vanhaKansio) { $env:BITWARDENCLI_APPDATA_DIR = $vanhaKansio } else { Remove-Item Env:BITWARDENCLI_APPDATA_DIR -ErrorAction Ignore }
        [Console]::OutputEncoding = $vanhaKoodaus
    }
}

if ($TestaaAvain) {
    $avain = ConvertTo-SecureString (Get-OpenRouterAvain) -AsPlainText -Force
    try { $null = Invoke-RestMethod -Uri 'https://openrouter.ai/api/v1/key' -Authentication Bearer -Token $avain }
    catch { throw "OpenRouter ei hyväksynyt avainta tai ei vastannut: $($_.Exception.Message)" }
    Write-Host 'OK: avain löytyi Bitwardenista, ja OpenRouter hyväksyi sen.'
    return
}

node "$PSScriptRoot/rakenna-ohjeindeksi.mjs"
if ($LASTEXITCODE -ne 0) { throw 'Ohjeindeksin rakentaminen epäonnistui.' }

# Pakotetaan virhekoodi, jotta vanhentuneet vektorit tunnistetaan samoin joka ympäristössä.
$vanhaTarkistus = $env:VEKTORIT_TARKISTUS
$env:VEKTORIT_TARKISTUS = 'virhe'
try {
    node "$PSScriptRoot/tarkista-vektorit.mjs" 2>$null
    if ($LASTEXITCODE -eq 0) { return }

    Write-Host 'Ohjeet ovat muuttuneet, lasketaan vektorit uudelleen.'
    $omaAvain = -not $env:OPENROUTER_API_KEY
    try {
        if ($omaAvain) { $env:OPENROUTER_API_KEY = Get-OpenRouterAvain }
        node "$PSScriptRoot/rakenna-embeddingit.mjs"
        if ($LASTEXITCODE -ne 0) { throw 'Vektorien laskenta epäonnistui.' }
    } finally {
        if ($omaAvain) { Remove-Item Env:OPENROUTER_API_KEY -ErrorAction Ignore }
    }

    node "$PSScriptRoot/tarkista-vektorit.mjs"
    if ($LASTEXITCODE -ne 0) { throw 'Vektorit eivät vastaa ohjeita laskennan jälkeenkään.' }
    Write-Host 'Valmis. Commitoi static/ohjeindeksi-vektorit.json samassa muutoksessa ohjeiden kanssa.'
} finally {
    $env:VEKTORIT_TARKISTUS = $vanhaTarkistus
}
