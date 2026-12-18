---
sidebar_position: 3
description: Uusi TaikaTilaus – Tilaukset — Tilausten hakeminen, Hakuhistoria, Lisähakuehdot.
kayttoliittyma: uusi
---

# Tilaukset

:::note Uusi TaikaTilaus

Tämä ohje koskee uutta TaikaTilausta (kehitysversio). Nykyisen TaikaTilauksen vastaava ohje: [Tilaus](../ohjeet/tilaustenhallinta/tilaukset.md).

:::

**Tilaukset**-sivulla voit hakea ja tarkastella tilauksia, avata tilauksen muokattavaksi sekä lisätä uusia tilauksia. Avaa sivu yläreunan päävalikon **Tilaukset**-painikkeesta.

![Tilaukset-sivun hakunäkymä](/img/versio2/tilaukset.png)

## Tilausten hakeminen

1. Kirjoita sivun yläreunan hakukenttään tilausnumero, asiakasnumero tai asiakkaan nimi.
2. Haku päivittyy automaattisesti hetken kirjoittamisen jälkeen. Voit myös napsauttaa **Hae** tai painaa **Enter**.
3. Hakutulokset näytetään alla olevassa tilausluettelossa.

Voit tarkentaa hakua **Lisähakuehdot**-painikkeesta.

**Tyhjennä**-painike tyhjentää tekstihaun sekä tila-, tuoteryhmä-, tuote- ja lisähakuehtovalinnat.

![Tilausten hakukenttä ja hakutoiminnot](/img/versio2/tilaukset2.png)

### Hakuhistoria

Hakukentän vieressä olevasta **kellokuvakkeesta** voit avata aiemmin tekemäsi haut.

Valitse hakuhistoriasta haluamasi hakusana. Hakukenttä täytetään valitulla hakusanalla ja haku suoritetaan automaattisesti.

Hakuhistoriaan tallentuvat vain tarkoituksella tehdyt haut (Enter, Hae-painike ja valinnat). Kirjoittaessa tehdyt välihaut eivät tallennu. Voit poistaa yksittäisen haun historiasta rastilla tai tyhjentää koko historian valitsemalla **Tyhjennä historia.**

### Lisähakuehdot

Avaa tarkemmat hakuehdot napsauttamalla hakukentän vieressä olevaa **Lisähakuehdot**-painiketta.

Voit rajata tilauksia seuraavilla lisähakuehdoilla:

| Hakuehto | Kuvaus |
|---|---|
| **Valitse asiakas** | Rajaa luettelon yhden asiakkaan tilauksiin, joissa asiakas on tilaajana tai maksajana. Valitun asiakkaan nimi näkyy painikkeen vieressä, ja rajauksen voi poistaa napsauttamalla Poista valinta. |
| **Alkupäivä / Loppupäivä** | Rajaa tilaukset aikavälille. |
| **Aikavälin peruste** | Määrää, minkä päivän mukaan aikaväli tulkitaan: Tilan päivä (automaattinen), Alkupäivä, Päättymispäivä, Katkaisupäivä tai Tilauspäivä. |
| **Tyyppi** | Kesto, Määräaikainen tai Stripe. Voit valita useita. |
| **Uudet tilaukset ja jatkot** | Uusi tilaus (ei jatkettu), Jatkettu kestotilaus tai Jatkettu Stripe-tilaus. Voit valita useita. |
| **Maksettu-tila** | Maksettu tai Avoin. |
| **Katkaistu** | Katkaistu (katkaisupäivä annettu) tai Ei katkaistu. |
| **Katkaisun syy** | Rajaa katkaistut tilaukset katkaisun syyn mukaan. Voit valita useita. |
| **Myyjä** | Valitse yksi tai useampi myyjä. Vaihtoehdoissa ovat asetusten myyjät ja tilauksille jo tallennetut arvot. |
| **Tilauslahja** | Valitse **Vain tilaukset, joilla on tilauslahja**. |
| **Tilaajalla useita tilauksia** | Hakee tilaajat, joiden voimassa olevissa tai alkavissa tilauksissa on yhteensä vähintään kaksi kappaletta: useita aktiivisia tilauksia tai yksi tilaus usealla kappaleella. |
| **Postinumero** | Rajaa tilaajan osoitteen postinumeron mukaan. |
| **Maa** | Rajaa tilaajan osoitteen maan mukaan: Suomi, Ulkomaat (muu kuin Suomi) tai yksittäinen maa. |
| **Tilaaja ja maksaja** | Sama tilaaja ja maksaja tai Eri tilaaja ja maksaja. |
| **Piilota poistetut tilaukset** | Poistetut tilaukset näytetään oletuksena himmennettyinä. Valinta piilottaa ne. |

Valitse haluamasi lisähakuehdot. Hakutulokset päivittyvät automaattisesti jokaisen valinnan jälkeen, joten **Hae**-painiketta ei tarvitse napsauttaa. 

Voit yhdistää lisähakuehtoihin tilauksen tilaa, tuoteryhmää ja tuotetta koskevia rajauksia.

Monivalinnoissa (Tyyppi, Uudet tilaukset ja jatkot, Maksettu-tila, Katkaistu ja Katkaisun syy) voit valita useita vaihtoehtoja, jolloin tilaus tulee hakutuloksiin, jos se täyttää jonkin valituista. 

Poista kaikki rajaukset napsauttamalla **Tyhjennä**. Voit poistaa yksittäisen valitun lisähakuehdon napsauttamalla sen vieressä olevaa **X-painiketta**. Hakutulokset päivittyvät automaattisesti. 

Piilota lisähakuehdot napsauttamalla **Lisähakuehdot**-painiketta uudelleen.

![Tilausten lisähakuehdot](/img/versio2/lisahaku-tilaukset.png)

#### Näytettävien lisähakuehtojen valitseminen

Voit valita, mitkä lisähakuehdot Tilaukset-sivulla näytetään. 

1. Napsauta lisähakuehtojen otsikkorivillä olevaa asetukset-kuvaketta
2. Avautuvasta **Listan lisäasetukset** -ikkunassa voit valita, mitkä lisähakuehdot ovat käytössä. 
3. Valinta koskee vain sinun näkymääsi ja tallentuu heti.
### Rajaaminen tilauksen tilan mukaan

Hakukentän alapuolella olevilla tilapainikkeilla voit rajata luetteloa tilauksen tilan perusteella:

- **Tulossa voimaan**
- **Voimassa**
- **Nukutettu**
- **Päättynyt**
- **Katkaistu**
- **Maksamatta päättynyt**
- **Tilaaja poistunut**
- **Ei tiedossa**

![Tilausluettelon tilarajaukset](/img/versio2/tilaukset3.png)

### Rajaaminen tuoteryhmän ja tuotteen mukaan

Voit rajata hakua myös tuoteryhmien ja tuotteiden perusteella.

1. Valitse haluamasi tuoteryhmä **Lisää tuoteryhmä…** -valikosta.
2. Valitse tarvittaessa tuote **Lisää tuote…** -valikosta.
3. Napsauta **Hae**.

Voit valita useita tuoteryhmiä ja tuotteita. Valinnat näkyvät valikoiden alapuolella. Poista yksittäinen valinta napsauttamalla sen vieressä olevaa **rastia**. Tuotesuodatus toimii tuotteen tunnisteen (**TuoteID**) mukaan.

Voit hakea tuotteita Lisää tuote -valikosta kirjoittamalla valikon hakukentään yhden tai useamman sanan. Voit hakea tuotetta nimellä tai numerolla. Nimihaussa kaikkien sanojen pitää löytyä tuotteen nimestä. Valitse tuote hiirellä tai paina **Enter**, jolloin ensimmäinen osuma valitaan. **Esc** tai napsautus valikon ulkopuolelle sulkee valikon.

![Tilausten rajaus tuoteryhmän ja tuotteen mukaan](/img/versio2/tilaukset4.png)

### Tallennetut haut

Lisähakuehtojen alaosassa voit tallentaa nykyiset hakuehdot omaksi hauksi.

1. Kirjoita haulle nimi kenttään **Haun nimi.**
2. Valitse tarvittaessa **Sarakkeet mukaan**, jos haluat tallentaa myös tällä hetkellä näytettävät sarakkeet.
3. Napsauta **Tallenna**. Samalla nimellä tallentaminen korvaa aiemman haun.

Haku tallentaa tilat, tuoteryhmät ja tuotteet, valitun asiakkaan ja kaikki lisähakuehdot. 

Valitse tallennettu haku **Omat haut** -valikosta, niin ehdot palautuvat ja haku tehdään. 

Poista haku valitsemalla se ja napsauttamalla **Poista haku**, ja vahvista poisto. 

Tallennetut haut ovat henkilökohtaisia, eivätkä muut käyttäjät näe niitä.

## Tilausluettelo

Tilausluettelossa näet oletuksena tilausten perustiedot sekä tilaajan ja maksajan tiedot.

| Sarake | Sisältö |
| --- | --- |
| **Nro** | Tilauksen numero ja linkki tilauksen tietoihin. |
| **Tila** | Tilauksen tämänhetkinen tila. |
| **Tuoteryhmä** | Tilauksen tuoteryhmän lyhenne. |
| **TuoteID** | Tilatun tuotteen tunniste. |
| **Tuote** | Tilatun tuotteen nimi. |
| **Tilaaja** | Tilaajan asiakasnumero ja nimi. |
| **Maksaja** | Tilaukselle määritetyn maksajan asiakasnumero ja nimi. |
| **Alkaa** | Tilauksen alkupäivä. |
| **Päättyy** | Tilauksen päättymispäivä. |
| **Hinta** | Tilauksen hinta. |
| **Maksettu** | Tilauksen maksutilannetta kuvaava merkintä. |
| **Katkaisupäivä** | Tilaukselle kirjattu katkaisupäivä. |
| **Katkaisun syy** | Tilauksen katkaisulle kirjattu syy. |

![Tilausluettelo ja tilausten perustiedot](/img/versio2/tilaukset5.png)

### Näytettävien sarakkeiden valitseminen

Voit valita, mitkä tiedot tilausluettelossa näytetään.

1. Napsauta tilausluettelon oikeassa yläkulmassa **Sarakkeet**-painiketta.
2. Valitse näytettävät sarakkeet valintaruuduista.
3. Poista valinta sarakkeista, jotka haluat piilottaa.

Tilausten perustietojen lisäksi voit näyttää esimerkiksi seuraavat sarakkeet:

| Sarake | Sisältö |
| --- | --- |
| **Tilaajan osoite** | Tilaajan vakituinen osoite: lähiosoite, postinumero ja postitoimipaikka sekä maa. |
| **Maksajan osoite** | Maksajan osoite. Jos maksaja on sama kuin tilaaja, sarakkeessa on viiva. |
| **Viitteenne** | Esim. lehtivälittäjän viite. |
| **Määrä** | Lehtien määrä tilauksessa. |
| **Tilaustapa** | Minkä kanavan kautta tilaus on tehty (esim. www, sähköposti, puhelin). |
| **Kampanjatunniste** | Tilauksen kampanjatunniste. |
| **[Kestojatkon](./postitus/kestojatko.md) luoma** | Onko tilaus kestotilaus, jota on jatkettu |
| **Stripen luoma** | Onko tilaus kestotilaus, joka maksetaan Stripen kautta. |
| **Tilauslahja** | Kuuluuko tilaukseen tilauslahja. |
| **Sisäiset lisätiedot** | Tilauksen sisäiset lisätiedot. |
| **Lisätiedot tilaajalle** | Tilauksen asiakkaalle näkyvät lisätiedot. |
| **Tilausmyyjä** | Näyttää tilauksen myyjän. |
| **Lasku** | Sarakkeessa näkyy tulevan laskun luontipäivä tai luodun laskun numero. |

Sarakkeen piilottaminen ei poista tilauksen tietoja, vaan muuttaa ainoastaan luettelon näkymää.

**Sarakkeet**-valikon **Palauta oletukset** -valinta palauttaa oletussarakkeet.

Valikon alareunan **Lisäasetukset**-kohdasta pääset tilausluettelon tarkempiin asetuksiin.

![Tilausluettelon sarakevalinnat](/img/versio2/tilaukset8.png)

**Sarakkeet**-valikon **Tallenna sarakkeet oletukseksi** tallentaa näkyvät sarakkeet ja niiden järjestyksen henkilökohtaiseksi oletukseksesi. Lista avautuu jatkossa tallennetuilla sarakkeilla, vaikka muuttaisit niitä välillä. Uusi tallennus korvaa edellisen. **Palauta oletukset** poistaa oman oletuksesi ja palauttaa yrityksen oletussarakkeet.

Tilaukset-listan **Sarakkeet**-valikossa piilotetut sarakkeet on ryhmitelty otsikoiden alle: **Tilaus**, **Tuote**, **Asiakkaat**, **Hinta ja maksu** ja **Lisätiedot**. Valikon yläosassa on näkyvät sarakkeet listan järjestyksessä, ja niiden alla ovat piilotetut sarakkeet ryhmittäin.

Kun otat käyttöön osoitesarakkeen (**Tilaajan osoite** tai **Maksajan osoite**), lista hakee tiedot uudelleen.

#### Listan lisäasetukset

Avaa tilausluettelon lisäasetukset valitsemalla **Sarakkeet → Lisäasetukset**.

**Lisätiedot-sarakkeet**-valikossa voit määrittää, miten **Sisäiset lisätiedot**- ja **Lisätiedot tilaajalle** -sarakkeiden tekstit näytetään tilausluettelossa:

| Valinta | Merkitys |
| --- | --- |
| **Käytä oletusta** | Noudattaa järjestelmän oletusasetusta. Voimassa oleva oletus näkyy suluissa, esimerkiksi **(katkaistuna)**. |
| **Näytä aina kokonaan** | Näyttää lisätietojen tekstit kokonaisuudessaan. |
| **Näytä aina katkaistuna** | Näyttää pitkät lisätietotekstit lyhennettyinä. Tämä ei muuta tallennettuja tietoja. |

Valinta koskee vain omaa näkymääsi ja tallentuu heti. Erillistä tallennusta ei tarvita.

Kaikkien käyttäjien yhteinen oletusasetus määritetään kohdassa [**Asetukset → Listat**](/docs/uusi_versio/asetukset/listat).

Sulje ikkuna **Sulje**-painikkeella tai oikean yläkulman rastista.

![Tilausluettelon lisäasetukset](/img/versio2/sarakkeet3.png)

![Tilausluettelon lisätietosarakkeiden näyttöasetus](/img/versio2/sarakkeet4.png)

### Luettelon selaaminen ja järjestäminen

Luettelon yläreunassa näet nykyisellä sivulla näytettävien tilausten määrän ja hakutulosten kokonaismäärän. Esimerkiksi **100 / 190** tarkoittaa, että sivulla näytetään 100 tilausta yhteensä 190 hakutuloksesta.

- Valitse **Näytä kerrallaan** -valikosta, kuinka monta tilausta yhdellä sivulla näytetään.
- Siirry edelliselle tai seuraavalle sivulle nuolipainikkeilla.
- Järjestä luettelo napsauttamalla sarakeotsikkoa. Otsikon vieressä oleva nuoli näyttää lajittelusuunnan.

![Tilausluettelon sivutus ja järjestäminen](/img/versio2/tilaukset7.png)

### Tietojen vienti ja keräilylistalle lisääminen

Avaa vientivalikko napsauttamalla tilausluettelon oikeassa yläkulmassa olevaa **Vie**-painiketta.

Valikossa näytetään käsiteltävien rivien määrä, esimerkiksi **100 riviä**. 

| Toiminto | Kuvaus |
| --- | --- |
| **Lisää tilaajat** | Lisää luettelossa näkyvien tilausten tilaajat [keräilylistalle](/docs/uusi_versio/Etusivu/kerailylista). |
| **Lisää maksajat** | Lisää luettelossa näkyvien tilausten maksajat [keräilylistalle](/docs/uusi_versio/Etusivu/kerailylista). |
| **Lisää kaikki** | Lisää sekä tilaajat että maksajat [keräilylistalle](/docs/uusi_versio/Etusivu/kerailylista). |
| **Tulosta** | Avaa tilausluettelon tulostettavaksi. |
| **Kopioi** | Kopioi luettelon tiedot tietokoneen leikepöydälle. |
| **PDF** | Vie tiedot PDF-tiedostoon. |
| **Excel** | Vie tiedot Excel-tiedostoon. |
| **CSV** | Vie tiedot CSV-tiedostoon. |
| **JSON** | Vie tiedot JSON-tiedostoon. |
| **HTML** | Vie tiedot HTML-tiedostoon. |

![Tilausluettelon vienti- ja keräilylistavalikko](/img/versio2/tilaukset9.png)

### Tilauksen ja asiakaskortin avaaminen

Avaa tilauksen esikatselu napsauttamalla tilauksen riviä. Esikatselu avautuu tilauslistan oikealle puolelle. Siinä näkyvät tilaajan, maksajan ja tilauksen tiedot sekä tilaukseen liittyvät laskut ja laskutuspyynnöt.

Esikatselussa voit:

- muokata tilaajan, maksajan tai tilauksen tietoja samassa välilehdessä napsauttamalla kyseisen osion **kynäkuvaketta**
- avata tilaajan, maksajan tai tilauksen tiedot uuteen välilehteen napsauttamalla **nuolella varustettua laatikkokuvaketta**
- lisätä asiakkaan [keräilylistalle](/docs/uusi_versio/Etusivu/kerailylista) napsauttamalla **henkilö- ja listakuvaketta**.

![Tilauksen esikatselu tilausluettelossa](/img/versio2/tilaukset10.png)

Tilausluettelon siniset asiakasnumerot (**Tilaaja**- ja **Maksaja**-sarakkeet) avaavat kyseisen asiakkaan tiedot uuteen välilehteen. Tilauksen voit avata uuteen välilehteen rivin nuolella varustetulla laatikkokuvakkeella.

- Avaa tilauksen esikatselu napsauttamalla riviä tai muokkaa tilausta rivin vasemmassa reunassa olevalla **kynäkuvakkeella**.
- Avaa tilaajan tai maksajan [asiakaskortti](/docs/uusi_versio/Asiakkaat/asiakaskortti) napsauttamalla kyseisen asiakkaan **asiakasnumeroa**.
- Rivin alussa oleva **Avaa uuteen välilehteen** -painike avaa tilauksen omalle välilehdelleen.

![Tilauksen, tilaajan ja maksajan linkit tilausluettelossa](/img/versio2/tilaukset6.png)

## Uuden tilauksen lisääminen

Aloita uuden tilauksen lisääminen napsauttamalla tilausluettelon yläreunassa **+ Lisää tilaus** -painiketta. **Uusi tilaus** -lomake avautuu uuteen välilehteen.

![Uuden tilauksen lomake](/img/versio2/uusi-tilaus.png)

### Tilaajan, maksajan ja lehden valitseminen

1. Napsauta **Tilaaja**-kenttää tai sen vieressä olevaa **hakukuvaketta**.
2. Hae ja valitse tilauksen tilaaja.
3. Määritä tilauksen maksaja:
   - Kun **Sama kuin tilaaja** on valittuna, tilaaja toimii myös tilauksen maksajana.
   - Jos maksaja on eri henkilö tai yritys, poista **Sama kuin tilaaja** -valinta ja hae tilaukselle erillinen maksaja.
4. Valitse tilattava **Lehti**. Tämän jälkeen lomakkeelle avautuvat **Kampanja**- ja **Tuote**-valikot. 
5. Valitse tarvittaessa **Kampanja**. Valinta **Kaikki** näyttää kaikkien kampanjoiden tuotteet.
6. Valitse tilattava **Tuote**. 

Kampanja-valinta rajaa **Tuote**-valikossa näytettäviä tuotteita. Käytettävissä olevat kampanjat ja tuotteet määräytyvät valitun lehden mukaan. Kampanjat ja tuotteet luodaan [järjestelmän asetuksissa](./asetukset/tuotteet.md#tilaustuotteet).

Kun tuote on valittu, lomakkeelle avautuvat tilauksen muut tiedot ja hinnoittelu. Tallennetun tilauksen tuote näkyy lukittuna valikkona hintoineen. Jos tuote vaihtuu, tee uusi tilaus.

![Tilaajan, maksajan, lehden ja tuotteen valitseminen](/img/versio2/uusi-tilaus3.png)

### Tilauksen tietojen täyttäminen

Kun tuote on valittu, lomakkeelle avautuvat tilauksen päivämäärät, muut tilaustiedot ja hinnoittelu. Tuotteen tiedoista tulevat arvot täytetään lomakkeelle automaattisesti. Tarkista tiedot ennen tallentamista.

Kun olet täyttänyt ja tarkistanut tilauksen tiedot, napsauta **Tallenna**.

Tilauslomakkeella on kaksi tallennuspainiketta:

| Painike | Mitä tapahtuu |
|---|---|
| **Tallenna** | Tallentaa muutokset, ja pysyt samalla lomakkeella. Voit jatkaa muokkausta. |
| **Tallenna ja sulje** | Tallentaa muutokset ja sulkee lomakkeen. Palaat sinne, mistä tulit, esimerkiksi listalle tai asiakaskortille. Jos lomake on avattu uuteen välilehteen, välilehti sulkeutuu. |

Tallentamisen jälkeen tilaukselle muodostuneet laskutuspyynnöt näytetään lomakkeen oikealla puolella olevassa [**Laskutuspyynnöt**](#tilauksen-laskutuspyynnöt)-osiossa.

![Uuden tilauksen tiedot ja laskutuspyynnöt](/img/versio2/uusi-tilaus2.png)

### Tilaustiedot

| Kenttä | Ohje |
| --- | --- |
| **Alkaa** | Tilauksen alkamispäivä. |
| **Päättyy** | Tilauksen päättymispäivä. |
| **Ensimmäinen ja viimeinen numero** | Numeroina myytävällä tuotteella valitse **ensimmäinen numero** ja **viimeinen numero** julkaisukalenterista. Loppupäivä määräytyy valituista numeroista, eikä sitä lasketa kuukausina. |
| **Tilauspäivä** | Päivä, jolloin tilaus on tehty. |
| **Määrä** | Tilattava määrä. |
| **Tilaustapa** | Valitse, mitä kautta tilaus on saatu, esim. puhelin, sähköposti. |
| **Viitteenne** | Tilaajan tai maksajan ilmoittama viite. |
| **Myyjä** | Tilauksen myyjä. |
| **Kampanjatunniste** | Tilaukseen liittyvä kampanjatunniste. |
| **Tilauslahja** | Tilauksen lahja vapaana tekstinä, enintään 100 merkkiä. Näkyy, kun [yleisasetuksissa](./asetukset/muut-asetukset/yleisasetukset.md) on valittu **Näytä Tilauslahja-kenttä tilauslomakkeella**. |
| **Sisäiset lisätiedot** | Teksti näkyy vain järjestelmän hallitsijalle, ei asiakkaalle.|
| **Lisätiedot tilaajalle** | Tilaajalle näytettävät lisätiedot. Nämä näytetään erillään sisäisistä lisätiedoista. |

**Tilauslahja**-kenttä on käytettävissä sekä uutta tilausta lisättäessä että tilausta muokattaessa. Näkyvyyttä hallitaan [yleisasetuksissa](/docs/uusi_versio/asetukset/yleisasetukset#tilauslahja-kenttä-tilauksen-lomakkeella). Kentän piilottaminen ei poista tilaukselle jo tallennettua lahjaa.

**Myyjä**-kenttä näkyy tilauksen lomakkeella, kun myyjiä on määritelty [yleisasetuksissa](./asetukset/muut-asetukset/yleisasetukset.md#myyjät).

#### Huomiot ja virheilmoitukset

- Jos tilaaja on merkitty kuolleeksi, uuden tilauksen lomakkeella näkyy punainen ilmoitus **Tilaaja on merkitty kuolleeksi**. Lomake on harmaana tilaajan valintaa lukuun ottamatta, eikä tilausta voi luoda. Vaihda tilaajaksi toinen asiakas jatkaaksesi.
- Jos asiakas on estolistalla, lomake näyttää varoituksen tilausta luotaessa.
- Tilauksen päättymispäivä ei voi olla virheellinen (esimerkiksi ennen alkupäivää). Tallennus estetään ja näytetään virheilmoitus.
- Tietoja on muutettu -huomio näkyy, kun lomakkeen tietoja on muutettu ja tiedot tulee tallentaa.

![Tilauksen huomiot](/img/versio2/uusi-tilaus4.png)

### Hinnoittelu

**Hinnoittelu**-osiossa näet tilauksen hintaan ja laskutukseen vaikuttavat tiedot.

| Kenttä | Ohje |
| --- | --- |
| **Yksikköhinta (veroton)** | Tuotteen veroton yksikköhinta. |
| **Alennus %** | Tilaukselle annettava alennus prosentteina. |
| **Jatkuva alennus %** | Tilauskohtainen alennus joka siirtyy kestojatkossa seuraavalla tilausjaksolle. Näkyy tilauslomakkeella, kun ylläpitäjä on ottanut kentän käyttöön yleisasetuksista.|
| **ALV %** | Tilaukseen sovellettava arvonlisäveroprosentti. |
| **Laskuerät** | Tilauksen laskutuserien määrä. |

**Verollinen summa** lasketaan yksikköhinnan, määrän, alennuksen ja arvonlisäveron perusteella.

#### Verollisen summan muuttaminen

Voit määrittää tilaukselle verollisen loppusumman suoraan:

1. Napsauta **Verollinen summa** -kohdan vieressä olevaa **kynäkuvaketta**.
2. Kirjoita haluamasi verollinen summa kenttään.
3. Vahvista summa napsauttamalla vihreää **valintamerkkiä**.

Järjestelmä laskee annetun verollisen summan perusteella uuden verottoman yksikköhinnan huomioiden arvonlisäveron ja alennuksen.

Voit perua summan muokkaamisen napsauttamalla **X-painiketta**.

![Tilauksen hinnoittelu ja verollisen summan muuttaminen](/img/versio2/uusi-tilaus5.png)

## Yksittäisen tilauksen käsittely

### Tilauksen katkaisu

1. Etsi tilaus joko asiakkaan tai tilauksen tiedoilla.
2. Avaa katkaistava tilaus muokattavaksi napsauttamalla **kynäkuvaketta**.
3. Tarkista tilauksen **Loppupäivä** ja maksutiedot. 
4. Jos tilaus on uusi, laitetaan katkaisupäivä yleensä heti. Jos tilaus on jo ollut voimassa jonkun aikaa ja se on maksettu, laitetaan katkaisupäivä yleensä tilauksen loppuun. Lisää **Katkaisupäivä**.
5. Valitse **Katkaisun syy**.
6. Napsauta **Tallenna** tai **Tallenna ja sulje**, jos haluat samalla sulkea lomakkeen.

Kun lisäät tilaukselle katkaisupäivän tai muutat sitä ja napsautat **Tallenna** tai **Tallenna ja sulje**, sovellus avaa ikkunan **Katkaistaanko tilaus?** Ikkuna kertoo, mitä katkaisupäivä tarkoittaa juuri tälle tilaukselle. Näet siinä esimerkiksi:

- onko tilaus voimassa vielä katkaisupäivänä
- mistä päivästä alkaen tilauksen tilaksi tulee KATKAISTU
- onko katkaisupäivä ennen alkupäivää, jolloin tilaus ei ole voimassa lainkaan
- onko katkaisupäivä jo mennyt, jolloin tilaus on tilassa KATKAISTU heti tallennuksen jälkeen
- onko katkaisupäivä loppupäivän jälkeen, jolloin tilaus kulkee loppuun asti mutta ei uusiudu
- että katkaistua tilausta ei postiteta eikä jatketa
- mikä katkaisun syy on valittuna, tai että syy puuttuu

Napsauta **Tallenna**, kun haluat tallentaa muutokset katkaisupäivineen. **Peruuta** palaa lomakkeelle eikä tallenna mitään.

Ikkuna avautuu vain, kun katkaisupäivä on uusi tai muuttunut. Jos muutat tilauksessa jotain muuta, tallennus ei kysy mitään.

:::tip
Tarkista ikkunasta, että katkaisun syy on valittu. Jos syy on tyhjä, ikkuna muistuttaa siitä.
:::

Tilaus on voimassa vielä katkaisupäivän ajan. Sen jälkeen tilauksen tilaksi päivittyy KATKAISTU, eikä tilaajalle enää toimiteta lehtiä / tilaaja ei enää pääse kirjautumaan digisisältöön. Kestotilauksista ei enää synny uusia tilausjaksoja.

![Tilauksen peruutuspäivä ja katkaisun syy](/img/versio2/peruutus.png)

### Maksetun tilauksen katkaisu

Jos tilaus jatkuu maksetun kauden loppuun, merkitse **Katkaisupäivä**-kenttään sama päivä kuin **Loppupäivä**-kentässä.

Kesken maksetun kauden katkaisemiseen käytä **Katkaise maksettu tilaus** -painiketta. Maksettu, käyttämätön osuus siirretään asiakkaan saldoksi tai palautuslaskulle. Painike näkyy, kun TaikaTilaus ylläpitäjä on laittanut Saldo-asetukset päälle.

### Maksamattoman tilauksen katkaisu ja laskujen käsittely

**Katkaise maksamaton tilaus** katkaisee tilauksen ja hyvittää valitut maksamattomat laskut. Jos haluat laskuttaa jo toimitetut lehdet, valitse **Luo lasku toimitetuista tuotteista**.

Katkaisun käsittelyikkunassa:

1. Valitse **Katkaisupäivä** ja **Katkaisun syy**. Kirjoita tarvittaessa **Lisätiedot**.
2. Valitse hyvitettävät laskut. Oletuksena kaikki ovat valittuina.
3. Tarkista päivien mukaan laskettu summa ja vahvista.

Loppulaskun tekstin voi valita tallennetuista tekstipohjista. Loppulasku tehdään maksajan asiakaskortin nykyisillä tiedoilla. Laskuttamattomat laskutuspyynnöt poistetaan.

### Tilauksen jatkaminen

Kesto- ja määräaikaisen tilauksen voi jatkaa tilauslomakkeelta painikkeella **Jatka tilausta**. Uusi jakso ei voi alkaa menneisyydessä. Tilauksen tila päivittyy heti.

### Tilauksen poistaminen

Virheellisesti tehdyn tilauksen voit poistaa tilauksen muokkaussivulla. Poisto piilottaa tilauksen ja poistaa sen laskutuspyynnöt.

1. Avaa tilaus muokattavaksi.
2. Napsauta **Poista tilaus** (painike on lomakkeen alaosan oikeassa reunassa).
3. Valitse **Ymmärrän että tilauksen poistoa ei voi peruuttaa** ja napsauta **Poista tilaus**.

Poiston jälkeen järjestelmä avaa tilaajan [asiakaskortin](./Asiakkaat/asiakaskortti/index.md) ja näyttää vahvistusviestin. Poistosta tulee rivi asiakkaan muutoslokiin.

Poisto ei ole mahdollinen, jos

- tilaukselle on luotu lasku. Katkaise silloin tilaus ja hyvitä lasku.
- tilausjakso on jo kokonaan mennyt, eli tilauksen loppupäivä tai aiempi katkaisupäivä on ennen tätä päivää.

Silloin **Poista tilaus** -painike on harmaana, ja syy näkyy, kun viet hiiren painikkeen päälle.

Jos tarkoituksenasi on katkaista tilaus, koska asiakas on peruuttanut sen, katkaise se asettamalla katkaisupäivä. Älä poista sitä.

## Tilauksen laskutuspyynnöt

**Laskutuspyynnöt**-osiossa näkyvät kaikki tilaukseen liittyvät laskutuspyynnöt ja niiden yhteissumma.

Laskutuspyynnöstä näet seuraavat tiedot:

- **Saa luoda:** päivä, josta alkaen lasku voidaan luoda.
- **Tuoteryhmä:** laskutettavan tuotteen tuoteryhmä.
- **Tuote:** laskutettava tuote.
- **Summa:** laskutuspyynnön summa.
- **Laskunro:** luodun laskun numero. Avaa lasku napsauttamalla numeroa.
- **Tila:** kertoo, odottaako laskutuspyyntö laskun luomista vai onko lasku jo luotu.

Punainen **erotus**-merkintä kertoo, kuinka paljon laskutuspyyntöjen yhteissumma poikkeaa tilauksen hinnasta.

Avaa laskutuspyyntö muokattavaksi napsauttamalla rivin vasemmassa reunassa olevaa **kynäkuvaketta**. Lisää uusi laskutuspyyntö napsauttamalla **Lisää**. Odottavan laskutuspyynnön voi poistaa napsauttamalla rivin oikeassa reunassa olevaa **roskakorikuvaketta**.

![Tilauksen laskutuspyynnöt ja niiden tilat](/img/versio2/laskutuspyynto.png)

### Laskutuspyynnön tarkasteleminen ja muokkaaminen

Avaa laskutuspyyntö napsauttamalla rivin vasemmassa reunassa olevaa **kynäkuvaketta**.

Jos laskutuspyynnöstä on jo luotu lasku, pyyntöä ei voi enää muokata. Ilmoituksessa näkyvää laskunumeroa napsauttamalla voit avata muodostuneen laskun.

Odottavaa laskutuspyyntöä voi muokata. Laskutuspyynnöllä näkyvät seuraavat tiedot:

- **Saa luoda:** päivä, josta alkaen lasku voidaan luoda.
- **Määrä:** laskutettava lehtien määrä (sama kuin tilauksessa).
- **Yksikköhinta (veroton):** yhden yksikön hinta ilman arvonlisäveroa.
- **Alennus %:** laskutuspyynnölle annettava alennus.
- **ALV %:** laskutuksessa käytettävä arvonlisäveroprosentti.
- **Lisätieto:** lisätieto, joka lisätään laskun tuoteriville.
- **Verollinen summa:** laskutuspyynnön lopullinen summa arvonlisäveroineen.

:::info Ei vielä käytettävissä

**Tee lasku** -toimintoa ei ole vielä toteutettu. Näkymässä näkyvällä painikkeella ei voi luoda laskua laskutuspyynnöstä.

:::

![Laskutuspyynnön tiedot ja Tee lasku -painike, joka ei ole vielä käytettävissä](/img/versio2/laskutuspyynto2.png)

### Uuden laskutuspyynnön lisääminen

Lisää tilaukselle uusi laskutuspyyntö napsauttamalla **Lisää**. Täytä laskutuspyynnön tiedot ja napsauta **Tallenna**.

- **Saa luoda:** päivä, josta alkaen lasku voidaan luoda.
- **Määrä:** laskutettava lehtien määrä (sama kuin tilauksessa).
- **Yksikköhinta (veroton):** yhden yksikön hinta ilman arvonlisäveroa.
- **Alennus %:** laskutuspyynnölle annettava alennus.
- **ALV %:** laskutuksessa käytettävä arvonlisäveroprosentti.
- **Lisätieto:** lisätieto, joka lisätään laskun tuoteriville.
- **Verollinen summa:** laskutuspyynnön lopullinen summa arvonlisäveroineen.

Voit sulkea näkymän tallentamatta laskutuspyyntöä napsauttamalla **Peruuta**.

![Uuden laskutuspyynnön tiedot](/img/versio2/laskutuspyynto3.png)
