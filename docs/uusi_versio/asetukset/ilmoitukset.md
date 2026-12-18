---
sidebar_position: 8
description: Uusi TaikaTilaus – Ilmoitusten asetukset — käytössä olevat kentät, ilmoitusvarauslomake, Ilmoitukset-lista, uuden asiakkaan oletusmyyjä, ilmoituspaikkojen rajat ja avoimuusilmoitukset (TTPA).
kayttoliittyma: uusi
---

# Ilmoitukset

:::note Uusi TaikaTilaus

Tämä ohje koskee uutta TaikaTilausta (kehitysversio). Nykyisen TaikaTilauksen vastaava ohje: [Ilmoitusten hallinta](../../ohjeet/asetukset/ilmoitusten-hallinta.md).

:::

**Ilmoitukset**-asetussivulla määritetään [Ilmoitukset-listan](../Ilmoitukset/ilmoitukset-lista.md) ja [ilmoitusvarauslomakkeen](../Ilmoitukset/ilmoitusvaraus.md) kentät ja toiminnot sekä ilmoituspaikkojen rajat ja avoimuusilmoitusten asetukset.

Avaa sivu valitsemalla **Asetukset → Ilmoitukset**.

Asetukset koskevat kaikkia käyttäjiä. Vain pääkäyttäjä voi muuttaa niitä. Muut käyttäjät näkevät asetukset, mutta eivät voi muuttaa niitä.

Sivulla on seitsemän välilehteä: **Käytössä olevat kentät**, **Ilmoitusvarauslomake**, **Ilmoitukset-lista**, **Asiakkaat**, **Myyjärajaukset**, **Ilmoituspaikat** ja **Avoimuusilmoitukset (TTPA)**. Viiden ensimmäisen välilehden asetukset tallennetaan sivun alareunan **Tallenna**-painikkeella yhdellä kertaa. Ilmoituspaikat- ja Avoimuusilmoitukset-välilehdillä on omat tallennuspainikkeensa.

## Käytössä olevat kentät

**Ilmoitusvarauksen kentät käytössä** on pääasetus: valitse varauksen kentät, joita käytetään. Kenttä voi näkyä lomakkeella, listalla tai molemmissa.

- Kenttä, joka ei ole käytössä, ei näy lomakkeella, listalla eikä kenenkään Sarakkeet-valikossa. Sitä ei myöskään tarjota [Ilmoitusvarauslomake](#ilmoitusvarauslomake)- ja [Ilmoitukset-lista](#ilmoitukset-lista)-välilehdillä.
- Kanava, tuote, julkaisu ja hinta sekä listan Varausnro ja Tila ovat aina käytössä.
- Kentän tallennetut arvot säilyvät, vaikka kenttä otetaan pois käytöstä.

**Kaikki käyttöön** ottaa kaikki kentät käyttöön. Siirretty Planneriin -kenttä on oletuksena pois käytöstä.

Kentän käyttöönotto vaikuttaa myös Ilmoitukset-listan hakuehtoihin: esimerkiksi *Vain poliittiset* -hakuehto näkyy vain, kun *Poliittinen mainos (avoimuusilmoitus)* on käytössä. *Varauksen tila* -kentän poistaminen käytöstä piilottaa listan Tila-sarakkeen, Varauksen tila -hakuehdon ja lomakkeen tilamerkin. Varausten tila päivittyy silti taustalla.

### Oletuksena pois olevat kentät

Nämä kentät on otettava erikseen käyttöön:

- **Mediatoimisto**: varauksen mediatoimisto. Lomakkeella Myyjän vieressä on *Hae mediatoimistoa* ja *Poista*, listalla on Mediatoimisto-sarake ja lisähakuehto. Tieto ei vaikuta laskutukseen.
- **Sopimushinta**: ks. [Sopimushinta ja Alennusprosentti 2](../Ilmoitukset/ilmoitusvaraus.md#sopimushinta-ja-alennusprosentti-2).
- **Alennusprosentti 2**: toinen alennus, joka lasketaan ensimmäisen alennuksen jälkeen.

### Toiminnot

**Toiminnot**-ryhmässä valitaan, mitkä toiminnot ovat käytössä. Kaikki ovat oletuksena käytössä, ja pois otettu toiminto piiloutuu käyttäjiltä.

| Toiminto | Mitä pois ottaminen piilottaa |
|---|---|
| **Kopioi valmis ilmoitus** | Valituille-valikon toiminto. |
| **Kopioi ilmoitusvaraus** | Valituille-valikon toiminto ja varauslomakkeen Kopioi-painike. |
| **Määrä per julkaisu** | Lisää uusi varaus -ikkunan määräkenttä. Ikkuna luo silloin aina yhden varauksen julkaisua kohden (jaksokanavalla yhden). |
| **Jaettu aineisto** | Kaikki jaetun aineiston toiminnot: Yhdistä jaetuksi aineistoksi, Irrota jaetusta aineistosta, listan sarake sekä valinta uusissa varauksissa ja kopioinnissa. |

Lisäksi **Laskutuspyynnöt ja laskut (lomakkeella)** -kentän voi ottaa pois käytöstä, jos ilmoituksia ei laskuteta TaikaTilauksessa. Silloin varauslomake ei näytä laskutuspyyntöjä ja laskuja. Valinta ei vaikuta laskutukseen eikä listaan.

## Ilmoitusvarauslomake

### Lomakkeella näkyvät kentät

Valitse lomakkeella näkyvät kentät. Luettelossa ovat vain käytössä olevat kentät, ryhmiteltyinä lomakkeen osioiden mukaan: **Julkaisu ja tuote**, **Hinta- ja laskutustiedot**, **Lisätiedot** ja **Aineistotiedot**. Piilotettavissa ovat esimerkiksi myyjä, palstat ja korkeus, ilmoitusosasto, värillisyys, pmm hinta, alennusprosentti, laskutustapa, laskun maksaja, julkiset ja sisäiset lisätiedot, aineiston toimittaja, ilmoituksen hyväksyjä ja tiedostot.

Kanava, tuote, julkaisu, Normaalihinta ja lopulliset hinnat ovat aina näkyvissä. Jos osion kaikki kentät piilotetaan, osio piiloutuu. Piilotetun kentän tallennettu arvo säilyy, ja uudella varauksella käytetään oletusarvoa. Lomakkeelta piilotettua kenttää ei myöskään tarjota Ilmoitukset-listan sarakevalinnoissa.

**Näytä kaikki** palauttaa kaikki kentät näkyviin.

### Julkaisuvalinta

**Näytä julkaisuvalinnoissa kalenteriviikko lehden numeron sijaan** -valinta muuttaa julkaisujen näyttötavan:

- valinta pois päältä (oletus): *TaikaNakka 46/2026 18.11.2026*
- valinta päällä: *TaikaNakka vk 47 18.11.2026*. Viikko on ilmestymispäivän kalenteriviikko.

Valinta koskee valikoita, joista julkaisu valitaan:

- [ilmoitusvarauslomake](../Ilmoitukset/ilmoitusvaraus.md)
- [**Kopioi**-ikkuna](../Ilmoitukset/uusi-varaus-ja-kopiointi.md#varauksen-kopiointi)
- [Ilmoitukset-listan **Julkaisu**-hakuehto](../Ilmoitukset/ilmoitukset-lista.md#kanava-ja-julkaisu)
- [alennussääntöjen julkaisuvalinta](../Asiakkaat/asiakaskortti/alennukset.md#ilmoitusten-alennussäännöt)
- [**Sijoittelu**-välilehti](../Ilmoitukset/ilmoitukset-lista.md#sijoittelu).

Listojen sarakkeissa, raporteissa ja laskuilla näkyy edelleen lehden numero.

### Toimintopainikkeet

Valitse, missä lomakkeen Tallenna-, Peruuta- ja muut painikkeet ovat: **Ylhäällä ja alhaalla** (oletus), **Vain ylhäällä** tai **Vain alhaalla**.

### Valmistuslisä

Anna **Valmistuslisän tuoteID**, niin lomakkeen hinta-osioon tulevat Valmistuslisä ja sen hinta. Tyhjä kenttä tarkoittaa, että valmistuslisä ei ole käytössä. Sama asetus on vanhassa TaikaTilauksessa.

### Myyjä

**Käyttäjä oletusmyyjänä**: uuden ilmoitusvarauksen myyjäksi valitaan kirjautunut käyttäjä, jos hänen roolinsa on myyjä. Muuten myyjä on [asiakaskortin](../Asiakkaat/asiakaskortti/yhteystiedot.md#lisätiedot) myyjä. Sama asetus on vanhassa TaikaTilauksessa.

### Laskutus

**Ilmoitusvaraukset luovat laskutuspyynnöt** on oletuksena päällä: tallennettu ja kopioitu varaus saa laskutuspyynnön, joka laskutetaan laskutusajossa. Pakettihintainen myynti ja laskutustapa *Ei laskutusta* eivät saa laskutuspyyntöä.

Ota asetus pois vain, jos ilmoituksia ei laskuteta TaikaTilauksessa. Silloin olemassa oleviin laskutuspyyntöihin ei kosketa.

## Ilmoitukset-lista {#ilmoitukset-lista}

### Käytettävissä olevat sarakkeet

Valitse sarakkeet, jotka ovat [Ilmoitukset-listan](../Ilmoitukset/ilmoitukset-lista.md) Sarakkeet-valikossa. Jokainen käyttäjä valitsee niistä itse, mitkä näkyvät. Sarakkeet ovat ryhmissä Varaus, Julkaisu, Myyntituote, Asiakas ja laskutus sekä Aineistot. Luettelossa ovat vain käytössä olevien kenttien sarakkeet, eikä niitä, joiden kenttä on piilotettu varauslomakkeelta.

### Hakuehdot

| Asetus | Kuvaus |
|---|---|
| **Ilman aikaa -valinta käytössä** | Hakuehtoihin tulee valintaruutu, joka näyttää vain varaukset ilman alkupäivää. |
| **Näytä maksajavaraukset -valinta käytössä** | Hakuehtoihin tulee valintaruutu, joka tuo listalle yhteisilmoitusten maksajavaraukset. Näkyy vain, jos maksajajako on käytössä. |
| **Näytä poistetut tuotteet tuotevalinnassa** | Oletuksena Tuote-valinnassa ei ole poistettuja tuotteita. Poistettujen tuotteiden varaukset näkyvät listalla silti muiden hakuehtojen mukaan. |

### Sijoittelu

**Sijoittelu-välilehti käytössä**: [Ilmoitukset-sivulle](../Ilmoitukset/ilmoitukset-lista.md) tulee Sijoittelu-välilehti, jossa valitaan julkaisu, ja sen sivurakenne avautuu Sisu-monijulkaisusta. Välilehdellä ovat julkaisut, joiden **Ulkoinen ID** -kenttään on [Julkaisut](./julkaisut.md)-sivulla tallennettu julkaisun Sisu-tunnus.

## Asiakkaat

**Uuden asiakkaan oletusmyyjä**: tämä käyttäjä valitaan [asiakaskortin](../Asiakkaat/asiakaskortti/index.md) Myyjä-kenttään, kun asiakas lisätään. Käyttäjä voi vaihtaa myyjän. Vaihtoehtoina ovat käyttäjät, joiden rooli on myyjä. Valinta *(ei oletusta)* jättää kentän tyhjäksi.

## Myyjärajaukset

Myyjärajauksilla rajataan, minkä myyjien ilmoitusvaraukset käyttäjä näkee ja ketä hän voi valita myyjäksi. Rajaukset ovat käytössä myös vanhassa TaikaTilauksessa. Pääkäyttäjä muokkaa rajauksia vain tällä välilehdellä. Ilman rajauksia kaikki näkevät kaiken.

Rajaukset ovat taulukossa. Jokainen rivi koskee käyttäjiä, joiden rajaukset ovat samat:

| Sarake | Kuvaus |
|---|---|
| **Käyttäjät** | Käyttäjät, joita rivi koskee. Käyttäjä voi kuulua vain yhteen riviin. Viimeinen rivi **Muut käyttäjät** koskee käyttäjiä, joilla ei ole omaa riviä. |
| **Näkee ilmoitusvaraukset** | *Kuten muut käyttäjät* (tai *Kaikkien myyjien*) tai *Vain näiden myyjien*. |
| **Voi valita myyjäksi** | *Kuten muut käyttäjät* (tai *Kaikki myyjät*) tai *Vain nämä myyjät*. Rajaa Myyjä-valikon varauslomakkeella, myynnissä ja tyhjissä varauksissa. Varauksen oma myyjä näkyy aina. |

Lisää rajaus painikkeella **Lisää rajaus**:

1. Valitse rasteilla käyttäjät, joita rajaus koskee. Jos käyttäjä on jo toisessa rajauksessa, hänet siirretään tähän.
2. Valitse **Näkee ilmoitusvaraukset** ja **Voi valita myyjäksi** -kohdissa *Vain …* ja merkitse rasteilla sallitut myyjät. Myyjiksi tarjotaan käyttäjät, joiden rooli on myyjä.
3. Napsauta **Valmis**. Rivin voi muokata kynäkuvakkeella ja poistaa roskakorikuvakkeella (Muut käyttäjät -riviä ei voi poistaa).
4. Tallenna muutokset sivun alareunan **Tallenna**-painikkeella.

Mitä rajaus tarkoittaa käyttäjälle, kerrotaan kohdassa [Myyjäkohtaiset rajaukset](../Ilmoitukset/ilmoitukset-lista.md#myyjäkohtaiset-rajaukset).

## Ilmoituspaikat

Ilmoituspaikkojen rajoilla estetään ilmoituspaikan ylivaraus. Esimerkiksi etusivulle mahtuu yksi ilmoitus, ja takasivun ilmoitukset saavat olla yhteensä enintään 2 160 palstamillimetriä. Raja koskee yhtä julkaisua eli lehden yhden päivän numeroa.

Jokaisella rivillä on:

| Sarake | Kuvaus |
|---|---|
| **Lehti** | *Kaikki lehdet* tai yksi lehti. Lehden oma rivi korvaa samaa paikkaa koskevan Kaikki lehdet -rivin. Jos lehden rivillä ei ole kumpaakaan rajaa, lehdellä ei ole rajaa. |
| **Paikka (ilmoitusosasto tai tuotteen ryhmä)** | Verrataan varauksen ilmoitusosastoon. Jos varauksella ei ole osastoa, verrataan myyntituotteen ryhmään. Kirjainkoolla ei ole väliä. |
| **Enintään kpl** | Varausten enimmäismäärä. Tyhjä = ei rajaa. |
| **Enintään pmm** | Varausten palstamillimetrit yhteensä. Tyhjä = ei rajaa. |
| **Osuu** | Montako tuotetta ja osastoa paikkaan osuu. *Ei osumia* tarkoittaa, että nimi on todennäköisesti kirjoitettu väärin. |

Raja saa täyttyä tasan: jos takasivulle mahtuu 2 160 pmm, 2 160 pmm on sallittu mutta 2 161 ei. Palstamillimetrit ovat palstat kerrottuna korkeudella. Varaus ilman kokoa lasketaan kappaleisiin, ja sen pmm on 0. Kaikki julkaisun poistamattomat varaukset lasketaan, myös tyhjät varaukset. Muokattavaa varausta ei lasketa mukaan.

Yhteisilmoitus vie tilaa kummankin lehden paikasta: varaus, jolla on valittuna **Julkaistaan myös** -pari, lasketaan oman julkaisunsa lisäksi myös parin julkaisuun, kun julkaisut ilmestyvät samana päivänä ja yhteislehdet ovat käytössä.

Voit lisätä rivin painikkeella **Lisää rivi** ja poistaa sen roskakorikuvakkeella. Paikka-kentän ehdotuslistassa ovat tuotteiden ryhmät ja ilmoitusosastot. Tallenna muutokset painikkeella **Tallenna ilmoituspaikat**. Rivit, joilla ei ole paikkaa, jätetään pois, ja saman lehden ja paikan toinen rivi ohitetaan.

**Mitä varaaja näkee:** [varauslomakkeen](../Ilmoitukset/ilmoitusvaraus.md), Lisää uusi varaus -ikkunan ja Kopioi-ikkunan julkaisulistassa näkyy paikan tilanne, esimerkiksi "Takasivu: varattu 1 800 / 2 160 pmm". Täysi julkaisu näkyy punaisena. Jos ilmoitus ei mahdu, näkyy varoitus, ja tallennettaessa kysytään *Varaa silti* / Peruuta. Raja ei siis estä varaamista, vaan varaaja päättää.

Raja koskee vain lehtikanavia, ei nettiä tai radiota. Vanha TaikaTilaus ei tarkista rajoja. Jos taulukossa ei ole rivejä, toiminto ei ole käytössä.

## Avoimuusilmoitukset (TTPA)

Välilehdellä määritetään poliittisten mainosten avoimuusilmoitusten asetukset. Asetukset ovat yhteiset vanhan TaikaTilauksen kanssa, joten ne koskevat kumpaakin sovellusta. Välilehdellä on myös linkki julkiseen avoimuusilmoitusten luetteloon.

| Asetus | Merkitys |
|---|---|
| **Ilmoitusmekanismin sähköposti** (pakollinen) | Osoite, johon vaatimustenvastaisista mainoksista ilmoitetaan. Osoite saa kopion julkaistuista ilmoituksista. Pakollinen ennen julkaisua. |
| **Julkaisijan nimi** | Näkyy ilmoituksella. Tyhjä = yrityksen nimi. |
| **Ilmoitusmekanismin sähköposti lehdittäin** | Yksi lehti riviä kohden muodossa `PortalID: osoite`, esim. `1: ilmoitus@lehti.fi`. Lehden osoite korvaa yleisen osoitteen lehden ilmoituksilla ja on myös lehden avoimuusilmoitusviestien lähettäjä. Lehti päätellään varauksen myyntituotteen mukaan. Yleinen osoite on pakollinen, ja sitä käytetään muille lehdille. |
| **Ilmoitusmekanismin teksti** | Tyhjä = oletusteksti. |
| **Laskentamenetelmä (kohta 8)** | Tyhjä = oletusteksti. |
| **Vaalilista** | Yksi vaali riville muodossa `avain\|nimi\|taso\|vvvv-kk-pp`, esim. `EDUSKUNTA2027\|Eduskuntavaalit\|kansallinen\|2027-04-18`. |
| **Virallisten vaalitietojen osoite (kohta 10)** | Tyhjä = `https://vaalit.fi`. |
| **Brändiväri** | Muodossa `#rrggbb`. Tyhjä = `#1a1a1a`. |
| **Logo** | Verkko-osoite, sivuston polku tai tiedostonimi. Tyhjä = yrityksen logo. |
| **Lisä-CSS julkisille sivuille** | Vapaa CSS. Style- ja script-tagit poistetaan. |
| **Julkaisu vaatii hyväksynnän** | Asiakkaan vahvistus odottaa julkaisijan hyväksyntää. Muuten ilmoitus julkaistaan heti. |
| **Julkinen luettelo** | Avoimuusilmoitusten julkinen luettelo on käytössä (oletuksena päällä). |

Tallenna muutokset napsauttamalla **Tallenna TTPA-asetukset**.

## Muut ilmoitusten asetukset

- [**Euroalennus (Alennus EUR)**](../Ilmoitukset/ilmoitusvaraus.md#alennus-eur) ja [**varausvahvistus**](../Ilmoitukset/ilmoitusvaraus.md#varausvahvistuksen-lähettäminen) otetaan käyttöön ylläpidon asetuksista. Jos et näe niitä lomakkeella, ota yhteyttä ylläpitoon.
- Ilmoitusten alennussäännöt ylläpidetään [asiakaskortin](../Asiakkaat/asiakaskortti/index.md) [Alennukset](../Asiakkaat/asiakaskortti/alennukset.md)-välilehdellä.
- [Microsoft 365 -aineistotuotanto](./muut-asetukset/microsoft-365.md) määritetään sivulla [Asetukset → Muut asetukset → Microsoft 365](./muut-asetukset/microsoft-365.md).
- Yhteislehdet määritetään sivulla [Julkaisut](./julkaisut.md) → Lyhenteet ja asetukset → [Yhteislehdet](./julkaisut.md#yhteislehdet).