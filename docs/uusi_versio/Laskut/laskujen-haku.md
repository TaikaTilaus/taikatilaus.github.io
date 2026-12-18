---
sidebar_position: 1
title: Laskujen haku
description: Uusi TaikaTilaus – Laskujen haku — Laskujen hakeminen, Hakuhistoria, Laskujen rajaaminen.
kayttoliittyma: uusi
---

# Laskujen haku

:::note Uusi TaikaTilaus

Tämä ohje koskee uutta TaikaTilausta (kehitysversio). Nykyisen TaikaTilauksen vastaava ohje: [Laskut ja laskutus](../../ohjeet/yleiset_ominaisuudet/lasku.md).

:::

**Laskujen haku** -sivulla voit hakea ja tarkastella laskuja, avata laskun muokattavaksi, tulostaa laskun sekä hakea maksumuistutettavia laskuja ja luoda maksumuistutuksia. Avaa sivu yläreunan päävalikosta valitsemalla **Laskut**.

![Laskujen haku -sivun yleisnäkymä](/img/versio2/laskujen-haku.png)

## Laskujen hakeminen

Hakukenttä hakee laskunumerolla, viitenumerolla, asiakasnumerolla ja maksajan nimellä.

Luettelo päivittyy jo kirjoittaessasi, joten **Hae**-painiketta ei tarvitse napsauttaa. **Hae**-painike ja **Enter** tallentavat hakusanan lisäksi hakuhistoriaan. 

**Tyhjennä**-painike tyhjentää hakukentän ja päivittää luettelon. Se ei tyhjennä lisäehtoja.

![Laskujen hakukenttä ja hakutoiminnot](/img/versio2/laskujen-haku2.png)

### Hakuhistoria

Hakukentän vieressä olevasta **kellokuvakkeesta** voit avata aiemmin tekemäsi haut.

Valitse hakuhistoriasta haluamasi hakusana toistaaksesi haun. Hakukenttä täytetään valitulla hakusanalla ja haku suoritetaan automaattisesti.

Historiassa on enintään 15 uusinta hakua. Poista yksittäinen hakusana napsauttamalla sen oikealla puolella olevaa rastia. Tyhjennä koko historia valitsemalla valikon alareunasta **Tyhjennä historia.**

![Laskujen hakuhistoria](/img/versio2/laskujen-haku4.png)

### Laskujen rajaaminen

Rajaukset ovat **Lisähakuehdot**-laatikossa. Avaa ja sulje laatikko hakurivin **Lisähakuehdot**-painikkeella. Painike on korostettu, kun laatikko on auki tai jokin rajaus on käytössä. Laatikko avautuu itsestään, kun jokin rajaus on valittu. Jos et tarvitse rajauksia, sulje laatikko, niin luettelolle jää enemmän tilaa.

Laatikon otsikkorivin oikeassa reunassa on säädinkuvake. Se avaa ikkunan, jossa valitset, mitkä lisähakuehdot näkyvät sinulle.

Voit rajata laskuluetteloa laskun tilan, päivämäärän, toimitustavan ja tyypin perusteella.

| Rajaus | Kuvaus |
|---|---|
| **Tila** | Valitse yksi tai useampi tila: Avoin, Lähetetty, Erääntynyt, Maksettu, Hyvitys tai Luonnos. |
| **Päiväkenttä** | Valitse, mitä päivämäärää aikavälirajaus koskee: Laskun päivä, Eräpäivä, Maksettu päivä tai Lähetetty päivä. |
| **Alkaen** | Anna aikavälin alkupäivä. |
| **Päättyen** | Anna aikavälin päättymispäivä. |
| **Lehti** | Kanava tai kanavat, joihin lasku liittyy |
| **Toimitustapa** | Valitse yksi tai useampi laskun toimitustapa, esimerkiksi Kirje. |
| **Tyyppi** | Valitse yksi tai useampi laskun tyyppi, esimerkiksi Ilmoitus. |
| **Laskun muoto** | Valitse yksi tai useampi muoto: Lasku, Hyvityslasku, Maksumuistutus 1, Maksumuistutus 2, Loppulasku tai Luonnos. |
| **Asiakas (maksaja)** | Napsauta Valitse asiakas ja valitse asiakas. Luettelossa näkyvät vain kyseisen maksajan laskut. Poista rajaus napsauttamalla Poista valinta. |

Hakutulokset päivittyvät automaattisesti aina, kun valitset tai muutat rajausta. Hae-painiketta ei tarvitse napsauttaa.

**Päiväväli** on oletuksena 12 kuukautta. Kun haet lasku-, asiakas- tai viitenumerolla, **Alkaen**- ja **Päättyen**-päivärajausta ei käytetä. Tästä on vihje lisähakuehdoissa. 

Voit käyttää useita rajauksia samanaikaisesti. Tällöin hakutuloksiin tulevat laskut, jotka täyttävät kaikki valitut ehdot.

#### Esimerkki

Seuraavilla rajauksilla haetaan erääntyneet ilmoituslaskut, joiden toimitustapa on kirje ja joiden eräpäivä on 1.8.–30.9.2026:

- **Tila:** Erääntynyt
- **Päiväkenttä:** Eräpäivä
- **Alkaen:** 01.08.2026
- **Päättyen:** 30.09.2026
- **Toimitustapa:** Kirje
- **Tyyppi:** Ilmoitus

Poista kaikki rajaukset napsauttamalla **Tyhjennä lisäehdot**.

![Laskujen tila-, päivämäärä-, toimitustapa- ja tyyppirajaukset](/img/versio2/laskujen-haku3.png)

### Tallennetut haut

Tallennetut haut ovat **Lisähakuehdot**-laatikossa rajausten alla. Avaa laatikko hakurivin **Lisähakuehdot**-painikkeella, jos haluat tallentaa haun tai valita **Omat haut** -valikosta aiemmin tallennetun.

Voit tallentaa usein käyttämäsi rajaukset. Tallennetut haut ovat henkilökohtaisia, eivätkä muut käyttäjät näe niitä. 

1. Määritä haluamasi rajaukset.
2. Kirjoita haulle nimi **Tallenna nykyiset ehdot nimellä** -kenttään.
3. Valitse halutessasi **Sarakkeet mukaan**, jos haluat tallentaa myös valitut sarakkeet.
4. Napsauta **Tallenna**.

Tallennukseen sisältyvät tila, päiväkenttä ja päivämäärärajat, toimitustapa, tyyppi, laskun muoto ja valittu maksaja. Samalla nimellä tallentaminen korvaa aiemman haun.

Valitse haku **Omat haut** -valikosta, niin ehdot asetetaan ja haku suoritetaan heti. Poista haku valitsemalla se valikosta ja napsauttamalla **Poista haku**. Poisto kysyy vahvistuksen.

### Maksumuistutettavat laskut

Luettelon yläpuolella olevalla rivillä voit hakea laskuja, jotka on tarkoitus muistuttaa, ja käsitellä niitä.

- **Hae maksumuistutettavat #1** ja **Hae maksumuistutettavat #2:** hakevat maksumuistutettavat laskut. Vie hiiri painikkeen päälle, niin näet haun säännöt. Haun tulos näkyy merkkinä luettelon yläpuolella. Palaa tavalliseen hakuun napsauttamalla merkin rastia.
- **Valittu N:** luettelossa on jokaisen rivin alussa valintaruutu, ja otsikkorivin ruutu valitsee kaikki näkyvät laskut. Tyhjennä valinta poistaa valinnat.
- **Luo maksumuistutus #1** ja **Luo maksumuistutus #2:** luovat valituille laskuille maksumuistutuksen.
- **Siirrä perintään:** siirtää valitut laskut perintään.

Luonti- ja perintätoiminnot eivät ole käytössä kaikilla asiakkailla.

Lemonsoftiin vietyjä laskuja ei oteta maksumuistutuksiin eikä perintään, koska niiden reskontra on Lemonsoftissa.

Maksumuistutus- ja perintäpainikkeet ovat painettavissa, kun toiminnot on otettu käyttöön. Jos maksumuistutusasetus ei salli niitä, painikkeet ovat piilossa.

## Laskuhaun yhteenveto

Yhteenveto on yhdessä laatikossa, jossa ovat osiot **Muodon mukaan** ja **Tilan mukaan**. Sarakkeet ovat **Kpl**, **ALV 0 %**, **Sis. ALV** ja **Maksamatta**. Yhteenveto näyttää myös erääntyneiden laskujen maksamattoman summan, **Hyvitetty**-tilan ja linkit hyvityslaskuihin. Yhteenvedon voi viedä tiedostoksi.

**Piilota yhteenveto** / **Näytä yhteenveto** säilyttää valinnan istunnon ajan. **Hyvitykset aiemmille laskuille** kertoo hyvityslaskuista, joiden alkuperäinen lasku ei kuulu hakutulokseen.

## Laskuluettelo

Laskuluettelossa näet laskujen perustiedot ja maksutilanteen.

| Sarake | Sisältö |
| --- | --- |
| **Laskunro** | Laskun numero ja linkki laskun tietoihin. |
| **Muoto** | Laskun muoto: Lasku, Hyvityslasku, Maksumuistutus 1, Maksumuistutus 2, Loppulasku tai Luonnos. |
| **Tila** | Laskun tämänhetkinen tila, esimerkiksi **Lähetetty**, **Maksettu** tai **Erääntynyt**. |
| **Päivä** | Laskun päivämäärä. |
| **Eräpäivä** | Laskun eräpäivä. |
| **Viitenumero** | Laskun viitenumero. |
| **Summa** | Laskun kokonaissumma. |
| **Maksamatta** | Laskusta avoinna oleva summa. |
| **Maksettu** | Laskun maksupäivä. |
| **Maksaja** | Laskun maksajan asiakasnumero ja nimi. |
| **Toimitustapa** | Laskun toimitustapa, esimerkiksi kirje tai sähköposti. |
| **Tyyppi** | Laskun tyyppi, tilaus-, erillis- tai ilmoituslasku. |

![Laskuluettelo ja laskujen perustiedot](/img/versio2/laskujen-haku5.png)

Tilausnumeron napsautus avaa tilauksen muokkaussivun.

### Laskun avaaminen ja tulostaminen

Avaa [laskun esikatselu](/docs/uusi_versio/Laskut/lasku) napsauttamalla laskuriviä. Esikatselu avautuu laskuluettelon oikealle puolelle. Siinä näkyvät laskun perustiedot, maksajan tiedot ja laskun tuoterivit.

Esikatselussa voit:

- muokata laskun tietoja samassa välilehdessä napsauttamalla **kynäkuvaketta**
- avata laskun uuteen välilehteen napsauttamalla **nuolella varustettua laatikkokuvaketta**
- avata maksajan [asiakaskortin](/docs/uusi_versio/Asiakkaat/asiakaskortti) uuteen välilehteen napsauttamalla maksajan vieressä olevaa **nuolella varustettua laatikkokuvaketta**.
- lisätä laskulle uuden tuoterivin napsauttamalla [**Tuoterivit**](/docs/uusi_versio/Laskut/lasku#tuoterivit)-osion **Lisää**-painiketta.
- lisätä laskulle uuden luontivaiheen tiliöinnin napsauttamalla [**Tiliöinnit**](/docs/uusi_versio/Laskut/lasku#tiliöinnit)-osion **Lisää tiliöinti laskulle** -painiketta. 
- lisätä laskuun liittyvälle suoritukselle uuden tiliöinnin napsauttamalla [**Tiliöinnit**](/docs/uusi_versio/Laskut/lasku#tiliöinnit)-osion **Lisää tiliöinti suoritukselle** -painiketta. 

![Laskun esikatselu laskuluettelossa](/img/versio2/laskujen-haku10.png)

Laskurivin vasemmassa reunassa ovat seuraavat toimintopainikkeet:

- **Kynäkuvake:** avaa laskun tiedot muokattavaksi.
- **Tulostinkuvake:** tulostaa laskun PDF-muodossa.

Rivin alussa oleva **Avaa uuteen välilehteen** -painike avaa laskun omalle välilehdelleen.

Tilausten **Maksettu**-päivä päivittyy heti, kun laskun maksu kuitataan.

<!-- Avaa maksajan asiakaskortti napsauttamalla **Maksaja**-sarakkeessa näkyvää asiakasnumeroa. -->

![Laskuluettelon muokkaus- ja tulostustoiminnot](/img/versio2/laskujen-haku9.png)

### Luettelon selaaminen ja järjestäminen

Luettelon yläreunassa näet nykyisellä sivulla näytettävien laskujen määrän ja hakutulosten kokonaismäärän. Esimerkiksi **100 / 1860** tarkoittaa, että sivulla näytetään 100 laskua yhteensä 1 860 hakutuloksesta.

- Valitse **Näytä kerrallaan** -valikosta, kuinka monta laskua yhdellä sivulla näytetään.
- Siirry edelliselle tai seuraavalle sivulle nuolipainikkeilla.
- Järjestä luettelo napsauttamalla sarakeotsikkoa. Otsikon vieressä oleva nuoli näyttää lajittelusuunnan.

![Laskuluettelon sivutus ja järjestäminen](/img/versio2/laskujen-haku8.png)

### Näytettävien sarakkeiden valitseminen

Voit valita, mitkä sarakkeet laskuluettelossa näytetään.

1. Napsauta laskuluettelon oikeassa yläkulmassa **Sarakkeet**-painiketta.
2. Valitse näytettävät sarakkeet valintaruuduista.
3. Poista valinta sarakkeista, jotka haluat piilottaa.

Valittavissa ovat seuraavat sarakkeet:

- **Laskunro, Muoto, Tila, Päivä, Eräpäivä, Viitenumero, Summa, Maksamatta, Maksettu, Maksaja, Toimitustapa ja Tyyppi.** Nämä näkyvät oletuksena.
- **Lähetetty** ja **Lähetysinfo**
- **Muistutus 1: päivä, eräpäivä, lähetetty ja toimitustapa**
- **Muistutus 2: päivä, eräpäivä, lähetetty ja toimitustapa**

Sarakkeen piilottaminen ei poista laskun tietoja, vaan muuttaa ainoastaan luettelon näkymää.

Palauta alkuperäiset sarakevalinnat napsauttamalla **Palauta oletukset**.

![Laskuluettelon sarakevalinnat](/img/versio2/laskujen-haku6.png)

**Sarakkeet**-valikon **Tallenna sarakkeet oletukseksi** tallentaa näkyvät sarakkeet ja niiden järjestyksen henkilökohtaiseksi oletukseksesi. Lista avautuu jatkossa tallennetuilla sarakkeilla, vaikka muuttaisit niitä välillä. Uusi tallennus korvaa edellisen. **Palauta oletukset** poistaa oman oletuksesi ja palauttaa yrityksen oletussarakkeet.

## Tietojen vienti ja keräilylistalle lisääminen

Avaa vientivalikko napsauttamalla laskuluettelon oikeassa yläkulmassa olevaa **Vie**-painiketta.

Valikossa näytetään käsiteltävien rivien määrä, esimerkiksi **100 riviä**. 

| Toiminto | Kuvaus |
| --- | --- |
| **Lisää maksajat** | Lisää kaikkien hakuehtoihin osuvien laskujen maksajat [keräilylistalle](/docs/uusi_versio/Etusivu/kerailylista). Valikko ilmoittaa, montako maksajaa lisättiin ja montako oli jo listalla. |
| **Tulosta** | Avaa laskuluettelon tulostettavaksi. |
| **Kopioi** | Kopioi luettelon tiedot leikepöydälle. |
| **PDF** | Vie tiedot PDF-tiedostoon. |
| **Excel** | Vie tiedot Excel-tiedostoon. |
| **CSV** | Vie tiedot CSV-tiedostoon. |
| **JSON** | Vie tiedot JSON-tiedostoon. |
| **HTML** | Vie tiedot HTML-tiedostoon. |
| **Parquet** | Vie tiedot Parquet-tiedostoon, joka on tyypitetty sarakemuoto analytiikkaan, esimerkiksi Power BI:hin tai Pythoniin. |

![Laskuluettelon vienti- ja keräilylistavalikko](/img/versio2/laskujen-haku7.png)

<!-- ## Uuden laskun lisääminen

Aloita uuden laskun lisääminen napsauttamalla luettelon yläreunassa **+ Lisää lasku**. -->