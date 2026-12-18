---
sidebar_position: 4
title: Suoritukset
description: Uusi TaikaTilaus – Suoritukset uuden version Laskut-valikossa.
kayttoliittyma: uusi
---

# Suoritukset

:::note Uusi TaikaTilaus

Tämä ohje koskee uutta TaikaTilausta (kehitysversio). Nykyisen TaikaTilauksen vastaava ohje: [Suoritukset](../../ohjeet/yleiset_ominaisuudet/suoritukset.md).

:::

**Suoritukset**-sivulla haet ja tarkastelet asiakkaiden maksuja eli suorituksia ja kohdistat suorituksen laskuun. Avaa sivu yläreunan päävalikosta valitsemalla **Laskut → Suoritukset**.

Suoritus on pankkiin tai kassaan tullut maksu. Yleensä suoritukset tulevat pankkiaineistosta ([**Laskut → Pankki**](./pankki.md)) ja kohdistuvat laskuihin viitenumeron perusteella automaattisesti. Tällä sivulla voit tarkistaa, mitkä suoritukset ovat kohdistuneet ja käsitellä ne, jotka eivät ole.

Suoritusten käsittelytoiminnot ovat käytettävissä, kun ylläpitäjä on ottanut ne käyttöön. Harmaan painikkeen vieressä näkyy syy, miksi toimintoa ei voi käyttää.

## Suoritusten hakeminen

1. Valitse hakupäivän tyyppi ja aikaväli.
2. Täytä tarvittaessa muita rajauksia.
3. Napsauta **Hae** tai paina **Enter**.

Napsauta **Tyhjennä**, kun haluat palauttaa rajaukset oletusarvoihin. Rajaukset säilyvät, kun siirryt sivulta toiselle ja palaat takaisin.

| Rajaus | Kuvaus |
|---|---|
| **Hakupäivä** | Kirjauspäivä tai Maksupäivä. Valinta määrää, kumman päivän mukaan aikaväli tulkitaan. |
| **Alkaen / Päättyen** | Aikaväli. Oletuksena viikko taaksepäin tähän päivään. Jos Päättyen-päivä on menneisyydessä, kentän alla on huomautus. Alkupäivä ei saa olla loppupäivän jälkeen. |
| **Maksajan nimi** | Osa nimestä. Voit kirjoittaa ääkköset tai jättää ne pois, koska pankki lähettää nimet omalla tavallaan (esimerkiksi RÄISÄNEN muodossa R[IS[NEN). |
| **Viitenumero** | Suorituksen viitenumero. |
| **Laskun numero** | Laskun numero, johon suoritus on kohdistettu. |

Napsauta **Lisää ehtoja**, niin saat näkyviin lisärajaukset:

| Rajaus | Kuvaus |
|---|---|
| **SuoritusID** | Suorituksen yksilöivä numero. Kun annat sen, muut ehdot ohitetaan. |
| **AineistoID** | Pankkiaineiston tunniste. Sama aineisto voi sisältää useita suorituksia. |
| **Pankkitilin numero** | Tilinumero, jolle maksu on tullut. |
| **Yritysnumero** | Näkyy vain TaikaTilauksen asiakkailla, joilla on useita yrityksiä. Rajaa laskun yrityksen mukaan. |
| **Kirjauspäivä / Maksupäivä** | Tarkka päivä. |
| **Arkistointitunnus** | Pankin arkistointitunnus. |
| **Info / Käsitelty info** | Teksti suorituksen info-kentissä. |

Voit lisäksi valita:

| Valinta | Merkitys |
|---|---|
| **Hae vain käsittelyä vaativat** | Hakee suoritukset, joiden Info ei ala OK:lla ja joiden Käsitelty info on tyhjä. Näin löydät suoritukset, joita ei ole kohdistettu. Kun ylläpitäjä ottaa käyttöön asetuksen **Paytrail-suoritukset pois käsiteltävistä**, Paytrail-tilitykset ja verkkomaksut jäävät pois hausta **Hae vain käsittelyä vaativat**. Tavallisessa haussa ne näkyvät edelleen.|
| **Näytä enintään 500** | Näyttää enintään 500 suoritusta. Oletuksena valittuna. Jos poistat valinnan, haku näyttää enintään 20 000 suoritusta, ja haku voi kestää kauemmin. |

## Hakutulokset

Listan yläreunassa näkyy suoritusten yhteissumma. Jos suorituksia löytyi enemmän kuin näytetään, sivu varoittaa punaisella: **näytetään ensimmäiset, ja löydettyjen määrä on kaikkiaan N**. Rajaa hakua tai poista valinta **Näytä enintään 500**.

Voit lajitella listan napsauttamalla sarakeotsikkoa. Tiliöinnit-saraketta ei voi lajitella. Listassa on oletuksena seuraavat sarakkeet:  

| Sarake | Sisältö |
|---|---|
| **SuoritusID** | Suorituksen yksilöivä numero. |
| **Pankkitili** | Tili, jolle suoritus on tiliöity, sekä pankki ja saajan tilinumero. |
| **Lasku** | Laskun numero. Napsauta numeroa, niin lasku avautuu uuteen välilehteen. Punainen numero ja kysymysmerkki tarkoittaa, että laskua ei löydy. |
| **Laskun tiedot** | Laskun päivä, eräpäivä, summa, maksamatta oleva summa ja tila. |
| **Tiliöinnit** | Suorituksen tiliöinnit. Punainen EI TILIÖINTEJÄ tarkoittaa, että suoritusta ei ole kohdistettu. |
| **Rahamäärä** | Suorituksen summa. |
| **Kirjauspäivä** | Minä päivänä suoritus on kirjattu. |
| **Maksupäivä** | Päivä, jolloin suoritus on maksettu. |
| **Arkistointitunnus** | Pankin arkistointitunnus.|
| **Viitenumero** | Viitenumero ilman etunollia. |
| **Maksajan nimi** | Suorituksen maksajan nimi. |
| **Info** |Kohdistuksen tulos ja mahdolliset huomautukset. Teksti OK tarkoittaa, että suoritus on kohdistunut oikein. |
| **Käsitelty info** | Suorituksen manuaalisen käsittelyn yhteydessä kirjoitettava teksti. |

Napsauta riviä, niin suoritus avautuu.

Valitse näytettävät sarakkeet **Sarakkeet**-painikkeella ja selaa sivuja listan yläreunasta. **Export**-valikosta voit viedä listan esimerkiksi Exceliin.

## Suorituksen tiedot

Kun napsautat suoritusta, sen tiedot näkyvät omassa osiossaan. Osiossa on:

- pankki- tai kassatili,
- rahamäärä,
- kirjaus- ja maksupäivä, 
- arkistointitunnus, 
- viitenumero, 
- maksajan nimi, 
- pankkitili, 
- Poikkeamamerkki + Info ja 
- Käsitelty info.

**Lasku.** Jos suoritus on kohdistettu laskuun, näet laskun numeron linkkinä ja laskun tiedot ja maksajan. Jos suoritusta ei ole kohdistettu, tekstinä on **Ei kohdistettu laskuun**. Jos lasku puuttuu, näkyy punainen teksti: **Laskua … ei löydy, se on todennäköisesti poistettu.**

**Tiliöinnit.** Taulukossa on suorituksen tiliöinnit: TiliöintiID, Lasku, Tili, Summa, Kirjauspäivä, Tapa, Asiakasnro ja Lisätiedot. Jos tiliöintejä ei ole, näkyy punainen **EI SUORITUSTILIÖINTEJÄ**.

**Täsmäytys.** Taulukon alla on täsmäytys, jossa verrataan suorituksen rahamäärää suoritustiliöintien summaan. Teksti on vihreä, kun summat täsmäävät, ja punainen, kun ne eivät täsmää.

Napsauta **Takaisin listaan**, kun haluat palata hakulistaan.


### Poikkeamamerkit

Info-sarakkeen edessä on värillinen merkki, kun suorituksella ei ole tiliöintejä:

| Merkki | Merkitys |
|---|---|
| **Alisuoritus** | Suorituksen rahamäärä on pienempi kuin laskun maksamaton summa. |
| **Ylisuoritus** | Suorituksen rahamäärä on suurempi kuin laskun maksamaton summa. |
| **Tuplasuoritus** | Maksu on tullut jo maksetulle laskulle, eli laskulla ei ole enää maksamatonta summaa. |
| **Väärä viitenumero** | Viitenumerolla ei löydy laskua tai lasku on poistettu. |
| **Maksu hyvitetylle laskulle** | Lasku on hyvitetty. |

## Tiedot Exceliin

Napsauta **Tiedot Exceliin**, niin haun suoritukset latautuvat Excel-tiedostona.

## Kohdistusraportti

**Kohdistusraportti** kokoaa haun suoritukset yhteen raporttiin. Napsauta painiketta, niin raportti latautuu PDF-tiedostona. Viereisestä Excel-painikkeesta saat raportin Exceliin.

Raportissa on kaikki haun suoritukset tileittäin ja päivittäin. Kohdistumattomat suoritukset ovat omana ryhmänään. Raportissa on summat ja kunkin tilin kokonaissumma.

## Hae Paytrail-viitteellä

Verkkomaksun yhteydessä Paytrailin tilausnumero on laskun tunnus (**LaskuID**). 

1. Napsauta **Hae Paytrail-viitteellä**
2. Kirjoita Paytrailin tilausnumero ja napsauta **Hae lasku.** 
3. Sivu näyttää laskun, sen tiedot, maksupäivän ja maksajan. Napsauta laskun numeroa, niin lasku avautuu uuteen välilehteen. Jos laskua ei löydy, sivu kertoo siitä.

## Suorituksen käsittely

Avaa suoritus rivin **kynäkuvakkeella**. Nuolipainike avaa sen uuteen välilehteen.

Suorituksen käsittelypainikkeet ovat käytössä vain, jos ylläpitäjä on ottanut suoritusten käsittelyn käyttöön. Painikkeet ovat avatun suorituksen tiliöintien alla tässä järjestyksessä. Mitä painikkeita näet, riippuu suorituksen tilasta:

| Painike | Milloin näkyy |
|---|---|
| **Takaisin listaan** (uudessa välilehdessä **Sulje välilehti**) | Aina. |
| **Tuo suoritus sisään** | Suorituksella ei ole vielä tiliöintejä. Etsii laskun viitenumerolla, tekee tiliöinnit ja kuittaa laskun maksetuksi, jos summa täsmää. |
| **Liitä suoritus laskulle N** | Suorituksella ei ole tiliöintejä, se ei ole hyvitys eikä sen rahamäärä ole 0, ja suoritukselle löytyi lasku viitenumerolla. N on laskun numero. Ei näy, jos suorituksella on *Tuplasuoritus*- tai *Maksu hyvitetylle laskulle* -merkki. |
| **Maksajan avoimet laskut** | Samoilla ehdoilla kuin edellinen. Näkyy myös *Tuplasuoritus*- ja *Maksu hyvitetylle laskulle* -merkkisillä suorituksilla, joilla lasku ei voi ottaa rahaa vastaan. Ks. [Maksajan avoimet laskut](#maksajan-avoimet-laskut). |
| **Kopioi lasku ja käynnistä tilaus uudelleen** | Suorituksella on *Maksu hyvitetylle laskulle* -merkki, ja hyvitetty lasku kuuluu katkaistuun tilaukseen. Kopioi hyvitetyn laskun, liittää suorituksen kopioon ja poistaa tilauksen katkaisupäivän. |
| **Etsi asiakas** | Suorituksella ei ole tiliöintejä eikä laskua (esimerkiksi väärä viitenumero). Hakee viitenumeron ja maksajan nimen perusteella asiakkaita, joiden suoritus voi olla. |
| **Laskun numero** -kenttä ja **Liitä suoritus laskulle** | Samalla ehdolla kuin Etsi asiakas. Kirjoita laskun numero kenttään ja liitä suoritus laskulle. Kentän vieressä on myös **Maksajan avoimet laskut** kyseisen laskun maksajalle. |
| **Lähetä sähköposti** | Maksunpalautus on otettu käyttöön. Lähettää maksajalle viestin, esimerkiksi kysyy tilinumeroa palautusta varten. |
| **Liikasuoritus ennakkomaksuksi** | Saldo (ennakkomaksu) on otettu käyttöön. Kirjaa suorituksen ylimenevän osan asiakkaan saldoksi, jota laskutus käyttää. |
| **Liikasuorituksen palautus** | Maksunpalautus on otettu käyttöön. Kirjaa suorituksen ylimenevän osan asiakkaalle takaisin maksettavaksi. |
| **Hyvitä suoritus** (oikealla) | Aina, mutta harmaana, jos suoritukseen liittyy tiliöintejä (poista ne ensin), suoritus on jo hyvitetty tai suoritus on itse hyvitys. |

Liikasuorituksen painikkeet ovat harmaina, jos suorituksessa ei ole kohdistamatonta osaa eli koko rahamäärä on jo tiliöity. Ne ovat käytössä, kun suoritus on suurempi kuin sen suoritustiliöinnit (S).

Jos painike on harmaana, syy näkyy painikkeiden alla harmaalla tekstillä (*i*-kuvake) ja kun viet hiiren painikkeen päälle.

**Lisää suoritus** kirjaa maksun käsin. Laskulta voit myös [lisätä uuden suorituksen tai liittää olemassa olevan](./lasku.md#suorituksen-lisääminen-ja-liittäminen).

### Maksajan avoimet laskut

**Maksajan avoimet laskut** näyttää laskun maksajan muut avoimet laskut. Mukana ovat laskut, joilla on maksamatonta summaa. Poistetut, hyvitys- ja hyvitetyt laskut jäävät pois, ja vanhin eräpäivä on ensin. Painiketta käytetään, kun viitteen lasku on jo maksettu tai hyvitetty tai kun suorituksen haluaa jakaa usealle laskulle.

- **Liitä** avaa valitun laskun Liitä suoritus -ikkunan, jossa suoritus on valmiiksi haettu. Jos suoritus ylittää laskun maksamattoman summan ja saldo on käytössä, ylimenevä osa on oletuksena menossa saldoksi, jos saldo ominaisuus on käytössä.
- **Suorituksen jako usealle laskulle:** anna kullekin avoimelle laskulle summa. Ikkuna täyttää summat valmiiksi vanhimmasta eräpäivästä alkaen. Summa on enintään laskun maksamaton summa, ja summat yhteensä enintään suoritus. Jos summa jää alle laskun maksamattoman summan, lasku jää osasuoritetuksi. Käyttämättä jäävä osa jää kohdistamatta, ja sen voi kirjata saldoksi tai palautettavaksi liikasuorituksen painikkeilla, jos ne ominaisuudet ovat käytössä.
- Koko suorituksen voi siirtää saldoksi tai kirjata palautettavaksi myös silloin, kun avoimia laskuja on.