---
sidebar_position: 1
title: Ilmoitukset-lista ja haku
description: Uusi TaikaTilaus – Ilmoitukset — ilmoitusvarausten haku, hakuehdot, Kanava ja Julkaisu, lisähakuehdot, sarakkeet, valituille-toiminnot ja raportit.
kayttoliittyma: uusi
---

# Ilmoitukset-lista ja haku

:::note Uusi TaikaTilaus

Tämä ohje koskee uutta TaikaTilausta (kehitysversio). Nykyisen TaikaTilauksen vastaava ohje: [Ilmoitusasiakas ja -myynti](../../ohjeet/ilmoitustenhallinta/ilmoitusasiakas.md).

:::

**Ilmoitukset**-sivu on ilmoitusmyynnin työpöytä. Sivulla haet ilmoitusvarauksia, avaat varauksen muokattavaksi, lisäät uusia varauksia, käsittelet aineistoja ja teet raportteja. Avaa sivu yläreunan päävalikosta valitsemalla **Ilmoitukset**.

Vanhassa TaikaTilauksessa vastaava sivu on **IlmoitusStudio**. Uudessa versiossa sivun nimi on kaikilla asiakkailla Ilmoitukset. Vanhat IlmoitusStudion kirjanmerkit avaavat saman sivun.

:::tip
[Asiakaskortin](../Asiakkaat/asiakaskortti/index.md) [Ilmoitusvaraukset / myynnit](../Asiakkaat/asiakaskortti/ilmoitusvaraukset.md) -osiossa näet yhden asiakkaan varaukset. Ilmoitukset-listalla haet varauksia kaikilta asiakkailta.
:::

## Varausten hakeminen

Hakurivillä ovat useimmin käytetyt hakuehdot:

| Hakuehto | Kuvaus |
|---|---|
| **Aikaväli** | Alku- ja loppupäivä. Oletuksena aikaväli alkaa vuosi ja kuukausi taaksepäin ja päättyy vuoden päähän. Loppupäivä on mukana kokonaan. |
| **Varausnro** | Hakee yhden varauksen numerolla. Varausnumero haetaan kaikista varauksista muista hakuehdoista riippumatta. |
| **Vapaa haku** | Asiakasnumero, asiakkaan nimi tai yritys tai ilmoituksen koko. |
| **Kanava** | Yksi tai useampi kanava, esimerkiksi lehti, netti tai radio. |
| **Julkaisu** | Yksi tai useampi julkaisu eli lehden numero, esimerkiksi "TaikaNakka 12 18.3.2026". Jos ylläpito on ottanut käyttöön [kalenteriviikon näytön](../asetukset/ilmoitukset.md#julkaisuvalinta), julkaisu näkyy viikolla, esimerkiksi "TaikaNakka vk 12 18.3.2026". |

**Hae**-painike tai **Enter** hakee. Kanava- ja Julkaisu-valikko hakevat heti, kun suljet valikon muutoksen jälkeen.

**Tyhjennä** tyhjentää kaikki hakuehdot, myös valitun asiakkaan, ja hakee uudelleen.

### Miten aikaväli rajaa varauksia

Aikaväli rajaa varauksia kanavan mukaan:

- **Lehtikanavan** varaus on mukana, jos sen julkaisu ilmestyy aikavälillä. Jos varauksella ei ole julkaisua, käytetään varauksen alkupäivää.
- **Netti-, radio-, ilmoitustaulu-, uutiskirje-, display-, natiivi- ja somekanavan** varaus on jaksovaraus, jolla on alku- ja loppupäivä. Se on mukana, jos jakso osuu edes osittain aikavälille. Näin myös ennen aikaväliä alkanut ja yhä käynnissä oleva netti-ilmoitus löytyy.
- **Vaihtoilmoituksen** varaus on mukana, jos sen julkaisupäivä on aikavälillä.

Varaus, jolla on alkupäivä mutta ei loppupäivää, on mukana haussa.

Jos aikaväli on yli 2 vuotta ja 1 kuukausi, listan yläpuolelle tulee huomautus: *Haku on laaja … ja voi olla hidas – rajaa päivämäärillä.* Haku tehdään silti.

### Vapaa haku

Vapaan haun kentässä voit kirjoittaa:

- **asiakasnumeron**: listalle tulevat varaukset, joissa asiakas on varaajana tai maksajana
- **nimen tai yrityksen** tai sen osan: asiakkaan yritys, osasto, sukunimi, etunimi tai "Sukunimi Etunimi"
- **koon** muodossa leveys x korkeus, esimerkiksi `2x100` tai `2 x 100`: listalle tulevat varaukset, joiden koko on täsmälleen sama.

Vapaa haku toimii yhdessä muiden hakuehtojen kanssa. Kun haet asiakkaalla, tarkista siis myös aikaväli.

Vapaa haku löytää myös **ilmoitusmääräimen** tekstistä. Hakusana korostetaan listassa.

### Kanava ja Julkaisu

**Julkaisu**-valikossa ovat aikavälin julkaisut, ja kunkin kanavan seuraava julkaisu on ylimpänä. Julkaisu-valikossa ensimmäisenä oleva seuraava julkaisu vaihtuu julkaisun ilmestymispäivänä kello 00:00.

Netti-, radio-, ilmoitustaulu-, uutiskirje-, display-, natiivi-, some- ja vaihtoilmoituskanavien julkaisuja ei listata, koska niiden varaukset tehdään päivämäärillä. Hae niiden varauksia valitsemalla **Kanava**.

Yhteislehtiä käyttävillä asiakkailla listalle tulevat valitun lehden varausten lisäksi varaukset, jotka julkaistaan valitussa lehdessä myös yhteislehden kautta. Niiden Julkaisu-sarakkeessa on merkintä *Yhteislehti – varattu: …*.

### Valitut hakuehdot

Käytössä olevat hakuehdot näkyvät hakurivin alla siruina, esimerkiksi *Kanava: Esimerkkilehti*. Poista yksittäinen hakuehto napsauttamalla sirun rastia, niin lista haetaan heti uudelleen. Jos samasta hakuehdosta on valittu yli kolme arvoa, ne näytetään yhtenä siruna, esimerkiksi *Julkaisu: 8 valittu*.

Hakurivin **Tyhjennä** tyhjentää kaikki hakuehdot, myös valitun asiakkaan, ja hakee uudelleen.

Hakuehdot säilyvät, kun siirryt toiselle sivulle ja palaat listalle. Ne palautuvat myös, kun lataat sivun uudelleen, avaat sen uudessa välilehdessä tai kirjaudut uudelleen: varausnumero, kanava, julkaisu, vapaa haku, lisähakuehdot, valittu asiakas ja valinta **Näytä vain asiakkaan varaukset**. Aikaväli tallentuu vain, jos se poikkeaa oletuksesta, joten oletusaikaväli siirtyy edelleen päivän mukana. Myyntinumero ei tallennu. Lajittelu ja sarakevalinnat tallentuvat sinulle seuraavaa kertaa varten.

## Lisähakuehdot

Avaa lisähakuehdot napsauttamalla hakurivin **Lisähakuehdot**-painiketta. Painike on korostettu, kun lisähakuehdot ovat auki tai jokin niistä on käytössä. Sama painike sulkee laatikon. Laatikko on aina kiinni, kun sivu avautuu, ja käytössä olevat lisähakuehdot näkyvät hakurivin alla siruina. Poista ehto sirun rastilla.

Lisähakuehto näkyy vain, jos sitä vastaava kenttä on otettu käyttöön [Asetukset → Ilmoitukset → Käytössä olevat kentät](../asetukset/ilmoitukset.md) -välilehdellä. Jos kenttä on pois käytöstä, ehto ei rajaa hakua, vaikka se olisi tallennetussa haussa.

| Lisähakuehto | Kuvaus |
|---|---|
| **Myyjä** | Yksi tai useampi myyjä. |
| **Varauksen tila** | Yksi tai useampi [tila](./ilmoitusvaraus.md#varauksen-tila). |
| **Ryhmä** | Myyntituotteen ryhmä. |
| **Tuote** | Myyntituote. Valikossa ovat aikavälin varausten tuotteet. Poistetut tuotteet näkyvät valikossa vain, jos se on otettu käyttöön asetuksista. |
| **Ilmoitusosasto** | Ilmoitusosasto, esimerkiksi etusivu tai kuolinilmoitukset. |
| **Myynti** | Myynnin numero. Haetaan kaikista varauksista muista hakuehdoista riippumatta. |
| **Määräin** | Hakee ilmoitusmääräimen tekstistä. Kaikkien kirjoitettujen sanojen on löydyttävä, mutta järjestyksellä ei ole väliä. Haun aikana Määräin-sarake näyttää koko tekstin. |
| **Ilman aikaa** | Näyttää vain varaukset, joilla ei ole alkupäivää. Aikaväli ei silloin rajaa hakua. |
| **Mediatoimisto** | Yksi tai useampi mediatoimisto aikavälin varauksista. Näkyy vain, jos Mediatoimisto-kenttä on otettu käyttöön. |
| **Vain poliittiset** | Näyttää vain poliittisiksi mainoksiksi merkityt varaukset. Näkyy vain, jos *Poliittinen mainos (avoimuusilmoitus)* -kenttä on käytössä. |
| **Näytä maksajavaraukset** | Tuo listalle yhteisilmoitusten maksajavaraukset. Ne ovat oletuksena piilossa, mutta asiakkaalla ja numerolla haettaessa ne näkyvät aina. Valinta näkyy vain, jos maksajajako on käytössä. |

Valikot hakevat heti, kun suljet ne, ja valintaruudut heti, kun napsautat niitä. Ryhmä-, Tuote- ja Ilmoitusosasto-valikoissa ovat aikavälin varausten vaihtoehdot. Vaihtoehdot päivittyvät joka haulla, ja valinta, jota ei enää tarjota, poistuu.

**Ilman aikaa**-, **Näytä maksajavaraukset**- ja poistettujen tuotteiden valinnan käyttöönotto määritetään [Asetukset → Ilmoitukset](../asetukset/ilmoitukset.md#ilmoitukset-lista) -sivulla.

### Asiakkaan valitseminen

Lisähakuehtojen alaosassa voit valita asiakkaan:

1. Napsauta **Valitse asiakas** ja hae asiakas.
2. Kun valitset asiakkaan, lista haetaan heti, ja listalla ovat vain ne varaukset, joissa asiakas on varaajana tai maksajana. **Näytä vain asiakkaan varaukset** on silloin valmiiksi ruksattuna.

Jos haluat nähdä kaikkien asiakkaiden varaukset mutta pitää asiakkaan valittuna (esimerkiksi **Lisää varaus** -painiketta varten), poista ruksi kohdasta **Näytä vain asiakkaan varaukset**.

**Tyhjennä hakuehdot** poistaa myös asiakkaan valinnan. Voit poistaa pelkän asiakkaan valinnan napsauttamalla **Poista asiakkaan valitseminen**.

Kun asiakas on valittu, voit:

- lisätä asiakkaalle uuden varauksen napsauttamalla **Lisää varaus**. [Ilmoitusvarauslomake](./ilmoitusvaraus.md) avautuu.
- liittää listalla valitut tyhjät varaukset asiakkaalle napsauttamalla **Liitä valitut tyhjät varaukset asiakkaalle**. Ks. [Tyhjät varaukset](./uusi-varaus-ja-kopiointi.md#tyhjat-varaukset).

Kun lisähakuehdot ovat kiinni, valittu asiakas näkyy hakurivin alla omana sirunaan, ja sen vieressä on **Lisää varaus** -painike.

:::note
**Lisää paketti** -painike on vielä rakenteilla.
:::

### Tallennetut haut

**Omat haut** -valikko hakurivillä (Lisähakuehdot-painikkeen vieressä) tallentaa usein käyttämäsi hakuehdot nimellä, jotta voit ottaa ne myöhemmin nopeasti uudelleen käyttöön. Painike on korostettu, kun tallennettu haku on käytössä.

Haku tallentaa seuraavat ehdot:

- aikavälin
- varausnumeron
- vapaan haun
- kanavat ja julkaisut
- lisähakuehdot
- valitun asiakkaan ja valinnan **Näytä vain asiakkaan varaukset**

**Haun tallentaminen**

1. Aseta hakuehdot haluamiksesi.
2. Valitse **Omat haut → Tallenna nykyinen haku…**.
3. Kirjoita **Haun nimi** -kenttään haun nimi.
4. Jos haluat, että haku palauttaa myös listan sarakkeet, valitse **Sarakkeet mukaan**. Silloin tallentuvat sarakkeet, jotka ovat valittuina juuri nyt, ja niiden järjestys.
5. Napsauta **Tallenna**.

Jos tallennat haun samalla nimellä uudelleen, uusi haku korvaa vanhan.

**Haun käyttäminen**

Valitse haku **Omat haut** -valikosta. Sovellus asettaa tallennetut hakuehdot ja hakee heti.

**Haun poistaminen**

1. Valitse haku **Omat haut** -valikosta.
2. Valitse **Omat haut → Poista valittu haku…**.
3. Vahvista poisto. Poisto poistaa tallennetun haun kokonaan, eikä vain tyhjennä hakukenttiä.

:::note
Tallennetut haut ovat henkilökohtaisia. Toiset käyttäjät eivät näe omia hakuja. Hakuun tallentuvat päivämäärät sellaisinaan, joten esimerkiksi aikaväli ei siirry itsestään uudelle viikolle.
:::

## Ilmoitusvarausten luettelo

Avaa varaus napsauttamalla riviä. [Ilmoitusvarauslomake](./ilmoitusvaraus.md) avautuu.

Luettelon yläreunassa näet näytettävien varausten ja kaikkien osumien määrän, esimerkiksi **100 / 1 860**.

- Valitse **Näytä kerrallaan** -valikosta, montako varausta yhdellä sivulla näytetään (100, 500 tai 1 000).
- Siirry sivulta toiselle nuolipainikkeilla.
- Järjestä luettelo napsauttamalla sarakeotsikkoa. Oletuksena uusin varausnumero on ylimpänä.

Varausnro- ja Tila-sarake pysyvät paikallaan, kun vierität luetteloa sivusuunnassa. Vaakavierityspalkki on myös luettelon yläreunassa.

### Yhteenveto

Luettelon yläpuolella on yhteenveto kaikista hakuun osuvista varauksista, ei vain näkyvästä sivusta:

- varausten määrä
- veroton ja verollinen summa sekä pakettien summa, kun Summa-, Summa veroll.- tai Paketin summa -sarake on näkyvissä
- PMM-hinta ja PMM-määrä (palstamillimetrit) yhteensä.

### Sarakkeet

Oletuksena näkyvät sarakkeet ovat Varausnro, Tila, Myynti, Aikaleima, Julkaisu, Päivät, Ryhmä, Myyntituote, Asiakas, Myyjä, Julk. lisätiedot ja Laskutuksen lisätiedot.

| Sarake | Sisältö |
|---|---|
| **Varausnro** | Ilmoitusvarauksen numero. |
| **Tila** | Varauksen tila värillisenä merkkinä. |
| **Myynti** | Myynnin numero. Tyhjällä varauksella sarake on tyhjä. Myynnin käsittely kuvataan Myynti-sivun ohjeessa. [Myynti](./myynti.md). |
| **Aikaleima** | Viimeisimmän muutoksen aika. |
| **Julkaisu** | Julkaisun nimi ja numero. Kanava näkyy alla, jos julkaisun nimi ei sitä jo kerro. |
| **Päivät** | Ilmestymispäivä ja sen alla aineistopäivä. Jaksovarauksella alku- ja loppupäivä. |
| **Ryhmä** | Myyntituotteen ryhmä. |
| **Myyntituote** | Tuote, ilmoitusosasto ja koko, esimerkiksi "Etusivu, Osasto · 2 x 100". |
| **Asiakas** | Asiakasnumero ja asiakkaan nimi. |
| **Myyjä** | Varauksen myyjä. |
| **Julk. lisätiedot** | Varauksen julkiset lisätiedot. |
| **Laskutuksen lisätiedot** | Lisätiedot laskuttajalle. |
| **Pmm-hinta** | Sarake näyttää toteutuneen verottoman summan jaettuna palstojen ja korkeuden tulolla. Alennukset sisältyvät hintaan. Sarake on tyhjä, jos kokoa ei ole, sekä paketti- ja jaksovarauksilla.|


**Julkaistaan myös** -sarake näkyy oletuksena, kun yhteislehdet ovat käytössä. Muita varauslomakkeen kenttiä voi lisätä **Sarakkeet**-valikosta. Kenttää ei tarjota sarakkeeksi, jos se on pois käytöstä tai piilotettu varauslomakkeelta.

Pitkät tekstit näytetään yhdellä rivillä katkaistuina. Koko teksti näkyy, kun viet hiiren tekstin päälle.

**Tiedostot**-valinta **Sarakkeet**-valikon alussa näyttää tai piilottaa kerralla tiedostosarakkeet (Aineistot ja ilmoitustekstit sekä Tuotettu ilmoitus). Hintasarakkeet (Summa, Summa veroll., Paketin summa, Laskutuspäivä ja Laskun toimitustapa) valitaan yksitellen kuten muutkin sarakkeet.

### Näytettävien sarakkeiden valitseminen

1. Napsauta luettelon oikeassa yläkulmassa **Sarakkeet**.
2. Valikon yläosassa ovat näkyvät sarakkeet luettelon järjestyksessä. Poista valinta sarakkeelta, jonka haluat piilottaa. Siirrä saraketta nuolipainikkeilla.
3. Valikon alaosassa ovat muut sarakkeet ryhmittäin (*Lisää: Varaus*, *Lisää: Julkaisu*, *Lisää: Myyntituote*, *Lisää: Asiakas ja laskutus*, *Lisää: Aineistot*). Valitse sarake, niin se tulee näkyviin.

Valittavissa ovat esimerkiksi:

- **Varaus:** Ulkoinen ID, Lisäysaika, Siirretty Planneriin
- **Julkaisu:** Numero, Aineistopäivä, Teema, Sivumäärä
- **Myyntituote:** Sijainti (ilmoitusosasto), Koko, Kanava, Tuotenro, Tuotekoodi, Tuotteen hinta
- **Asiakas ja laskutus:** Summa, Summa veroll., Paketin summa, Laskutuspäivä, Laskun toimitustapa, Ilmoitusmääräin, Mediatoimisto (kun kenttä on käytössä)
- **Aineistot:** Aineistot ja ilmoitustekstit, Tuotettu ilmoitus, Esikatselu, Aineiston toimittaja, Materiaali.

Varausnro ja Tila ovat aina ensimmäisinä. Sarakevalinta ja järjestys tallentuvat sinulle. **Palauta oletukset** palauttaa oletussarakkeet ja oletusjärjestyksen.

Valikossa ovat vain ne sarakkeet, jotka pääkäyttäjä on ottanut käyttöön [Asetukset → Ilmoitukset](../asetukset/ilmoitukset.md) -sivulla.

**Sarakkeet**-valikon **Tallenna sarakkeet oletukseksi** tallentaa näkyvät sarakkeet ja niiden järjestyksen henkilökohtaiseksi oletukseksesi. Lista avautuu jatkossa tallennetuilla sarakkeilla, vaikka muuttaisit niitä välillä. Uusi tallennus korvaa edellisen. **Palauta oletukset** poistaa oman oletuksesi ja palauttaa yrityksen oletussarakkeet.

#### Listan lisäasetukset

Sarakkeet-valikon **Lisäasetukset** avaa ikkunan, jossa valitset omaan näkymääsi:

- **Lisätiedot-sarakkeet:** näytetäänkö lisätiedot ja ilmoitusmääräin aina kokonaan vai katkaistuina
- tekstien kirjainkoon
- **Lisähakuehdot käytössä:** mitkä lisähakuehdot näkyvät sinulle.

Valinnat koskevat vain sinun näkymääsi ja tallentuvat heti. Oletuksen kaikille käyttäjille määrittää [Asetukset → Listat](../asetukset/listat.md).

### Luettelon vieminen

**Vie**-painike on luettelon oikeassa yläkulmassa **Sarakkeet**-painikkeen vasemmalla puolella. Se näkyy, kun haulla on varauksia. Vie valitsemasi (ruksatut) varaukset tai, jos et ole valinnut mitään, kaikki haun varaukset. Vienti ei rajaudu näkyvään sivuun, mutta siinä on enintään 20 000 varausta. Jos haussa on enemmän, vienti kertoo sen.

Vienti sisältää luettelon näkyvät sarakkeet luettelon järjestyksessä ja lajittelulla. Voit tulostaa tai kopioida tiedot tai tallentaa ne PDF-, Excel-, CSV-, JSON-, HTML- tai Parquet-tiedostona. Esikatselu-saraketta ei viedä.

### Aineistot listalla

Kun **Tiedostot**-sarakkeet näkyvät, voit käsitellä aineistoja suoraan listalla:

- Lataa tiedosto napsauttamalla sen nimeä.
- Lisää aineisto napsauttamalla **+ aineisto** tai valmis ilmoitus napsauttamalla **+ valmis ilmoitus**. Microsoft 365 -aineistotuotantoa käyttävillä asiakkailla **+ aineisto** -linkkiä ei ole, koska ilmoituksen työtiedostot ovat SharePointissa.
- Poista tiedosto roskakorikuvakkeella. Poisto kysyy vahvistuksen.
- Muuta tulevan varauksen aineistopäivää napsauttamalla Päivät-sarakkeen **kynäkuvaketta**.

**Esikatselu**-sarakkeessa näkyy pieni kuva valmiista ilmoituksesta. Kuva suurenee, kun viet hiiren sen päälle. Napsauta kuvaa, niin se avautuu isona, ja voit ladata PDF:n.

**Materiaali**-sarakkeessa näkyy varauksen materiaalinumero. Jos materiaali on jaettu usealle varaukselle, numeron vieressä on jakokuvake ja varausten määrä. Microsoft 365 -aineistotuotantoa käyttävillä asiakkailla sirun alussa on merkki **Id**:

- Värillinen **Id**: InDesign-tiedosto on SharePointissa. Sirun napsautus avaa tiedoston InDesignissa, kun Avaa InDesignissa -linkki on käytössä, ja muuten materiaalin kansion SharePointissa.
- Harmaa katkoviivainen Id: InDesign-tiedostoa ei vielä ole.

Vie hiiri sirun päälle, niin näet tilan ja tiedoston polun. Ks. [Valmistettava materiaali](./ilmoitusvaraus.md#valmistettava-materiaali).

## Valituille-toiminnot

Valitse varaukset rivin alussa olevilla valintaruuduilla. Otsikkorivin valintaruutu valitsee kaikki näkyvät varaukset. Avaa toiminnot napsauttamalla **Valituille**. Painikkeessa näkyy valittujen varausten määrä.

| Toiminto | Kuvaus |
|---|---|
| **Muuta tilaa** | Vaihtaa valittujen varausten tilan. Valitse uusi tila ikkunassa. |
| **Kopioi valmis ilmoitus** | Kopioi yhden valitun varauksen valmiin ilmoituksen muille valituille varauksille. Vaatii vähintään kaksi valittua varausta. |
| **Kopioi ilmoitusvaraus** | Kopioi yhden valitun varauksen. Ks. [Varauksen kopiointi](./uusi-varaus-ja-kopiointi.md#varauksen-kopiointi). |
| **Yhdistä jaetuksi aineistoksi** | Liittää valitut saman asiakkaan varaukset yhteen jaettuun aineistoon. Vaatii vähintään kaksi valittua varausta. |
| **Irrota jaetusta aineistosta** | Irrottaa valitut varaukset jaetusta aineistosta. |

Jos toiminto on harmaana, napsauta sitä, niin näet, mitä sinun pitää valita ensin.

### Kopioi valmis ilmoitus

1. Valitse listalta varaus, jolla on valmis ilmoitus, ja varaukset, joille ilmoitus kopioidaan.
2. Valitse **Valituille → Kopioi valmis ilmoitus**.
3. Valitse ikkunassa **Kopioitava varaus**. Sen uusin valmis ilmoitus kopioidaan.
4. Napsauta **Kopioi**.

Jokainen kohdevaraus saa oman tiedoston, ja se merkitään hyväksytyksi kuten valmiin ilmoituksen lisäyksessä.

### Jaettu aineisto

Jaetussa aineistossa usealla varauksella on yksi yhteinen aineisto. Kun aineisto lisätään yhdelle varaukselle, se lisätään kaikille ryhmän tänään tai myöhemmin ilmestyville varauksille. Valmis ilmoitus on aina varauskohtainen.

- **Yhdistä jaetuksi aineistoksi:** jos yksi valituista varauksista on jo jaetussa aineistossa, muut liitetään siihen. Kahta jaettua aineistoa, joissa on muitakin varauksia, ei yhdistetä. Irrota varaukset silloin ensin. Vain saman asiakkaan varauksia voi yhdistää.
- **Irrota jaetusta aineistosta:** jo lisätyt tiedostot jäävät varaukselle, mutta myöhemmin lisätty aineisto ei enää tule sille.

## Myyjäkohtaiset rajaukset

Pääkäyttäjä voi rajata käyttäjän näkemään vain tiettyjen myyjien varaukset ([Asetukset → Ilmoitukset → Myyjärajaukset](../asetukset/ilmoitukset.md#myyjärajaukset)). Rajatun käyttäjän Ilmoitukset-listalla:

- muiden myyjien varaukset (myös varaukset ilman myyjää) näkyvät harmaina ilman hintoja, tiedostoja ja laskutustietoja
- harmaata varausta ei voi avata eikä valita, ja hinnan paikalla on lukkokuvake ja vihje *Hinta ei näy: toisen myyjän varaus*
- yhteenvedon summissa ovat vain varaukset, joiden hinnat käyttäjä näkee, ja yhteenvetorivi kertoo siitä. Varausten lukumäärä lasketaan koko haulle.
- **Raportit**-painiketta ei näy
- **Vie** jättää toisten myyjien hinnat tyhjiksi.

Rajattu käyttäjä ei voi avata toisen myyjän varausta tai myyntiä suoraan osoitteestakaan. Asiakaskortin Ilmoitusvaraukset / myynnit -osiossa toisen myyjän varaus näkyy harmaana ja lukittuna.

## Raportit

Avaa raportit napsauttamalla luettelon yläreunassa **Raportit**. Raportit tehdään samalla haulla kuin luettelo.

| Raportti | Sisältö |
|---|---|
| **Kaikki tiedot** | Kaikki hakuun osuvat varaukset kaikkine tietoineen. |
| **Lehden varausluettelo** | Julkaisuun liitetyt varaukset osastoittain, osaston yhteenveto ja palstamillimetrit. |
| **Varausluettelo** | Julkaisuun liitetyt varaukset tuotteittain. |
| **Palstamillimetritilasto** | Maksullisten varausten määrä, summa ja palstamillimetrit julkaisuittain ja tuotteittain. |
| **Laskutuksen tarkistuslista** | Varaukset tuotteittain laskutustietoineen. Korostettuina ovat maksulliset varaukset ilman laskutuspyyntöä ja muut tarkistettavat. |

**Laskutettavien lista** tulee käyttöön myöhemmin, ja se näkyy toistaiseksi harmaana.

Raportin muodostaminen:

1. Valitse raportti.
2. Valitse sarakkeet. Vasemmalla, *Raportissa*-listassa, ovat raportin sarakkeet järjestyksessä. Siirrä saraketta nuolilla ja poista se rastilla. Lisää sarake napsauttamalla sitä oikealla, *Lisättävissä*-listassa. Pikavalinnat **Kaikki**, **Oletukset** ja **Tyhjennä** ovat listan yläpuolella. Sarakevalinta tallentuu sinulle raporttikohtaisesti.
3. Valitse **Kaikki hakuun osuvat varaukset** tai **Vain valitut**, jos haluat raportille vain listalla valitut varaukset.
4. Napsauta **Muodosta raportti**.

Raportin voi katsoa näytöllä, tulostaa, lähettää sähköpostilla tai viedä PDF-, Excel-, CSV-, JSON- tai HTML-tiedostoksi. Leveät raportit tulevat PDF:nä vaakasivulle. Yli 20 000 varauksen raporttia ei tehdä: rajaa silloin hakua.

**Tallenna arkistoon** tallentaa raportin tietoineen [Raportit → Arkisto](../Raportit/arkisto.md) -sivulle. Myöhemmät muutokset varauksiin eivät muuta tallennettua raporttia.

Sulje raportit napsauttamalla **Sulje raportit**.

:::tip
Lisää ilmoitusraportteja on Raportit-sivun Ilmoitukset-ryhmässä, esimerkiksi *Suurimmat myynnit asiakkaan mukaan* ja *Kaikki ilmoitusvaraukset aikaväliltä*. Myynnin yhteenveto kanavittain ja myyjittäin on sivulla [Ilmoitusmyyntiyhteenveto](../Raportit/ilmoitusmyyntiyhteenveto.md).
:::

## Sijoittelu

Jos sijoittelu on otettu käyttöön, Ilmoitukset-sivulla on kaksi välilehteä: **Varaukset** ja **Sijoittelu**. Sijoittelu-välilehdellä valitset julkaisun, ja sen sivurakenne avautuu sivulle Sisu-monijulkaisusta. Jos sijoittelu ei näy tai kirjautuminen ei onnistu sivun sisällä, napsauta **Avaa uuteen ikkunaan**.

Sijoittelematon varaus näkyy listan Tila-sarakkeessa merkkinä, joka avaa julkaisun Sisussa uuteen ikkunaan.
