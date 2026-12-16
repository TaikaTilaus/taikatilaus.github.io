#Requires -Version 7
# Päivittää tukichatin hakuindeksin vektorit (static/ohjeindeksi-vektorit.json) vastaamaan ohjeita.
#   .\scripts\Paivita-Hakuindeksi.ps1                  # rakentaa indeksin ja laskee vektorit, jos ohjeet ovat muuttuneet
#   .\scripts\Paivita-Hakuindeksi.ps1 -TallennaAvain   # kysyy OpenRouter-avaimen ja tallentaa sen holviin (kerran / uusi avain)
#
# Avain on samassa salatussa PowerShell-holvissa kuin Lemonsoft-tunnukset (SecretManagement + SecretStore, holvi
# "LemonsoftHolvi", salaisuus "OpenRouter-ApiKey"). Holvi on Windows-käyttäjäkohtainen, ja SecretStore kysyy holvin
# salasanan, kun holvi on lukossa. Avainta ei tulosteta, ja se on ympäristömuuttujana vain laskennan ajan.
# Skripti ei commitoi: tarkista muutos ja commitoi vektorit samassa muutoksessa ohjeiden kanssa.
param([switch]$TallennaAvain)

$ErrorActionPreference = 'Stop'
$holvi = 'LemonsoftHolvi'
$salaisuus = 'OpenRouter-ApiKey'

function Test-Holvi {
    if (-not (Get-Module -ListAvailable Microsoft.PowerShell.SecretManagement) -or
        -not (Get-Module -ListAvailable Microsoft.PowerShell.SecretStore)) {
        throw 'Asenna ensin: Install-Module Microsoft.PowerShell.SecretManagement, Microsoft.PowerShell.SecretStore -Scope CurrentUser'
    }
    if (-not (Get-SecretVault | Where-Object Name -eq $holvi)) {
        Register-SecretVault -Name $holvi -ModuleName Microsoft.PowerShell.SecretStore
        Write-Host "Holvi $holvi rekisteröity. SecretStore pyytää holvin salasanan (luodaan ensimmäisellä kerralla)."
    }
}

function Save-Avain {
    $avain = Read-Host 'OpenRouter-avain' -AsSecureString
    if ($avain.Length -eq 0) { throw 'Avain on tyhjä, mitään ei tallennettu.' }
    # Tarkistetaan ennen tallennusta, ettei holviin jää väärin liitettyä avainta.
    try {
        $null = Invoke-RestMethod -Uri 'https://openrouter.ai/api/v1/key' -Authentication Bearer -Token $avain
    } catch {
        throw "OpenRouter ei hyväksynyt avainta tai ei vastannut, mitään ei tallennettu: $($_.Exception.Message)"
    }
    Set-Secret -Vault $holvi -Name $salaisuus -SecureStringSecret $avain
    Write-Host "Avain tallennettu holviin $holvi nimellä $salaisuus."
}

if ($TallennaAvain) {
    Test-Holvi
    Save-Avain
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
        if ($omaAvain) {
            Test-Holvi
            # Haetaan lista eikä nimeä, jotta puuttuva avain erottuu holvin virheestä (esim. väärä salasana).
            if (-not (Get-SecretInfo -Vault $holvi | Where-Object Name -eq $salaisuus)) { Save-Avain }
            $env:OPENROUTER_API_KEY = Get-Secret -Vault $holvi -Name $salaisuus -AsPlainText
        }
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
