---
sidebar_position: 9
description: Uusi TaikaTilaus – Tilauslomake.
kayttoliittyma: uusi
---

# Tilauslomake

:::note Uusi TaikaTilaus

Tämä ohje koskee uutta TaikaTilausta (kehitysversio). Nykyisen TaikaTilauksen vastaava ohje: [Tilauslomake](../../ohjeet/asetukset/asiointipalvelut/tilauslomake.md).

:::

**Tilauslomake**-sivulla määrität julkisen tilauslomakkeen asetukset: mitkä tuotteet tilauslomakkeella näkyvät, tilausvaiheiden tekstit, maksutavat, ehdot, vahvistusviesti ja lomakkeen ulkoasu.

Avaa sivu valitsemalla **Asetukset → Tilauslomake**.

:::info HUOM!

Sivu on vain yrityksen pääkäyttäjille. Jos käytössäsi on vain luku -tila (esimerkiksi demoympäristössä), voit selata asetuksia, mutta et muuttaa niitä.
:::

Sivun yläreunassa näkyy tilauslomakkeen osoite. Napsauta sitä, kun haluat avata lomakkeen uuteen välilehteen ja tarkistaa tallennetun muutoksen heti.

Nämä asetukset koskevat vain uuden version tilauslomaketta. Landing-sivuilla muutos voi näkyä viiveellä, enintään viiden minuutin kuluttua.

## Lehtikohtaiset asetukset

Valitse ensin **Lehti** tai **Yhteiset asetukset (kaikki lehdet)**.

- Yhteiset asetukset koskevat lehtiä, joille ei ole tehty omaa asetusta.
- Lehden valinnan aikana muutokset tallentuvat vain sille lehdelle, myös logo, taustakuvat ja ehtojen PDF:t.
- **Käytä yhteisiä asetuksia** poistaa lehden omat asetukset.
- Sivun otsikkolaatikko kertoo, mitä muokkaat. Sininen laatikko tarkoittaa yhteisiä asetuksia (kaikki lehdet) ja keltainen yhden lehden omia asetuksia. **Tallenna**-painike ja tallennusviesti kertovat samoin, minne tallennus meni: *Tallenna yhteisiin asetuksiin* tai *Tallenna vain lehdelle …*.
- Tallenna tai peruuta muutokset ennen lehden vaihtoa.

### Lehden omat asetukset ohittavat yhteiset

Jos lehdellä on oma arvo asetukselle, yhteisiin asetuksiin tallennettu muutos ei näy lehden lomakkeella. Siksi yhteisten asetusten näkymässä luetellaan lehdet, joilla on omia asetuksia, painikkeina (esimerkiksi *Esimerkkilehti (TNA): 3 omaa asetusta*). Painike avaa taulukon, jossa on jokaisen lehden oman asetuksen nimi, lehden arvo ja yhteinen arvo. Värit näkyvät näytteinä, ja tuote- ja maksutapalistoista näytetään vain toisessa olevat arvot. Rivillä, jonka arvo on sama kuin yhteinen, lukee, ettei sillä ole nyt vaikutusta, mutta yhteisen asetuksen muutos ei koske lehteä.

Taulukon **Muokkaa lehden asetuksia** vaihtaa muokkaamaan kyseistä lehteä. Lehden näkymässä sama taulukko näkyy aina, ja rivin **Käytä yhteistä** poistaa vain kyseisen rivin lehden omista asetuksista, jolloin arvo tulee yhteisistä asetuksista. Logo, taustakuvat ja ehtojen PDF:t eivät ole taulukossa.

## Lomakkeen osoitteet

Jokaisella lehdellä on oma tilauslomake osoitteessa `/tilaus/<tunnus>/<lehti>`. Osoitteet näkyvät asetussivun yläkulmassa, ja pääkäyttäjä voi muokata niitä kohdassa **Lehtien osoitteet**.

:::note
Nämä asetukset koskevat vain uuden version tilauslomaketta, eivät vanhaa TaikaTilausta.
:::

## Sivun käyttö

Sivu on pitkä, ja kaikki osiot ovat aluksi kiinni. Avaa tai sulje yksittäinen osio napsauttamalla osion otsikkorivin nuolta. **Avaa kaikki osiot** ja **Sulje kaikki osiot** -painikkeet avaavat tai sulkevat kaikki kerralla.

Muutokset tallennetaan vasta, kun napsautat sivun alareunan **Tallenna**-painiketta. Painike on käytössä vain, kun jokin asetus on muuttunut. **Peruuta** palauttaa kaikki muuttuneet asetukset tallennettuihin. Jos jonkin osoitteen muoto on virheellinen, Tallenna ei ole käytössä. Onnistuneen tallennuksen jälkeen painikkeen vieressä lukee Tallennettu.

Sivun yläosassa on **Valitut tuotteet** -yhteenveto, joka kokoaa kolmen tuotelistan valinnat. Yhteenveto päivittyy valitessasi tuotteita ennen tallennusta. Sen rivit voivat sisältää merkinnät: *piilotettu*, *erillistuote*, *ei valittavissa nyt* tai *ei löydy*.

## Tilauslomakkeen tuotteet

Tässä osiossa valitset tuotteet, jotka tilaaja voi tilata lomakkeella.

- Tuotteen **Valittavissa**-aikaväli ([Tuotteet-sivulla](./tuotteet.md)) määrää, milloin tuote näkyy lomakkeella.
- Tuotteen voi avata lomakkeelle valmiiksi valittuna suoralla linkillä. Uuden lomakkeen linkki on muotoa `/tilaus/<tunnus>/<tuotteen ID>`. Vanhan lomakkeen linkki on `palvelut.aspx?p=til&p2=<tuotteen ID>`. Tuotteen pitää olla valittavissa ja tässä listassa.

Valitse tuotteet merkitsemällä ne ruksilla. Tuotteet on ryhmitelty tuoteryhmittäin. **Rajaa listaa** -kenttä suodattaa listaa, ja **Näytä vain valitut** näyttää pelkästään valitut. **Valittu: n** kertoo valittujen määrän.

Listassa näkyvät vain tuotteet, jotka täyttävät kaikki ehdot:

- tuotetta ei ole piilotettu
- tuote ei ole erillistuote
- tänään on tuotteen Valittavissa alkaen – päättyen -välillä (tyhjä päättymispäivä tarkoittaa, että tuote ei ole valittavissa)

Jos aiemmin valittu tuote ei enää täytä ehtoja, se näkyy listassa merkinnällä, mutta lomake ei näytä sitä. Jos tuote puuttuu listasta, tarkista sen asetukset [Tuotteet-sivulla](./tuotteet.md). Jos asetuksessa on tuotteita, joita ei löydy, ne näkyvät varoituksessa ja voit poistaa ne x-kuvakkeella.

## Piilotetut tuotteet (linkkitarjoukset)

Piilotetut tuotteet eivät näy lomakkeen tuotelistassa, vaan vain suoralla linkillä. Valinta toimii samoin kuin Tilauslomakkeen tuotteet -osiossa. Tuotteen pitää olla valittavissa.

## Tarjoustuotteet

Tässä osiossa valitset yllä valituista tuotteista ne, joilla on voimassa tarjous. Tarjoustuotteella on lomakkeella tarjousmerkki. Jos valittu tarjoustuote ei ole Tilauslomakkeen tuotteissa eikä Piilotetuissa tuotteissa, sivu varoittaa siitä.

## Oletuksena valittu tuote

Valitse valikosta tuote, joka on lomakkeella valmiiksi valittuna. **Ei tuotetta** tarkoittaa, ettei valintaa ole. Jos valittu tuote ei ole Tilauslomakkeen tuotteissa, sivu varoittaa siitä.

## Tilauksen valinta (vaihe 1)

Osiossa määritetään vaiheen 1 tuotevalinnan tekstit.

**Täystilaus ja Digitilaus:** kummankin kortin **Otsikko** ja **Info**. Tyhjä kenttä näyttää oletustekstin (harmaa teksti kentässä). Jos et halua infotekstiä, kirjoita kenttään pelkkä `-`. Otsikot näkyvät myös valitun tilauksen yhteenvedossa vaiheissa 2 ja 3.

**Tilaustyyppien painikkeet:** jokaiselle tilaustyypille oma Otsikko ja Info.

Lisäksi:

- **Näytä alkaen-hinta:** Täystilauksen ja Digitilauksen kortissa näkyy "alkaen … € / kk", oletuksena lomakkeen sen lajin tuotteiden halvin kuukausihinta. Hinnan voi myös määrittää itse alla olevilla asetuksilla.
- **Näytä linkki "Näytä kaikki tuotteet listana":** vaiheen 1 yläreunan linkki, josta tilaaja näkee kaikki tuotteet yhtenä listana.
- **Tarjousmerkin teksti:** tarjoustuotteen kortissa, listarivillä ja Valittu tilaus -laatikossa näkyvä merkki (peukkukuvake ja tämä teksti). Enintään 40 merkkiä. Tyhjä = oletusteksti.
- **Arvonlisäveroteksti:** hintojen alla näkyvä teksti. Tyhjä = oletusteksti (valitun tuotteen alla toinen oletusteksti), pelkkä `-` = ei tekstiä.

### Oma alkaen-hinta

Kun **Näytä alkaen-hinta** on valittuna, Täystilauksen ja Digitilauksen korteissa näkyy "alkaen … € / kk". Hinta on oletuksena lomakkeen sen lajin tuotteiden halvin kuukausihinta.

Voit nyt kirjoittaa kortissa näytettävän hinnan itse. Asetuksessa on kaksi kenttää:

- **Täystilauksen alkaen-hinta**
- **Digitilauksen alkaen-hinta**

Kirjoita hinta, esimerkiksi 13 tai 12,90. Jos jätät kentän tyhjäksi, lomake näyttää lasketun hinnan. Esimerkiksi laskettu 12,33 voi näkyä lomakkeella siistinä lukuna 13.

## Yhteystiedot (vaihe 2)

Osio määrittää tilauksen alkamispäivän:

- **Näytä "Tilaus alkaa" (tilaaja valitsee alkamispäivän):** jos ei näytetä, tilaus alkaa tilauspäivänä (tai tuotteen "Tilaus mahdollinen alkaen" -päivänä, jos se on myöhemmin).
- **Alkamispäivä enintään (päivää tilauspäivästä):** 0–90 päivää. 0 tarkoittaa vain tilauspäivää. Tyhjä = kuukausi, kuten vanhalla lomakkeella. Suurempi luku tallennetaan 90 päivänä.

Stripe-tuotteet (korttitilaus) alkavat aina tilauspäivänä, eikä niille näytetä alkamispäivää.

### Kenttien näkyvyys ja pakollisuus

Kohdassa **Kentät** valitset, mitkä tilaajan tietojen kentät näytetään tilauslomakkeella ja mitkä niistä ovat pakollisia.
Valinnat tehdään erikseen kahdelle henkilölle:

- **Maksaja** – myös tilaaja, kun tilausta ei tehdä lahjaksi.
- **Lahjan saaja (tilaaja)** – vain lahjatilauksessa. Lahjan saaja on tilauksen tilaaja ja maksaja on tilauksen maksaja.

| Kenttä | Maksaja | Lahjan saaja |
|---|---|---|
| **Etunimi, sukunimi, katuosoite, postinumero, postitoimipaikka** | aina näkyvissä ja pakollisia | aina näkyvissä ja pakollisia |
| **Sähköposti** | aina näkyvissä ja pakollinen | näkyvissä, pakollisuus valittavissa |
| **Yritys** | näkyvyys ja pakollisuus | ei kenttää |
| **Syntymävuosi** | näkyvyys ja pakollisuus | ei kenttää |
| **Katunumero, maa, puhelin** | näkyvyys ja pakollisuus | näkyvyys ja pakollisuus |
| **Porras, huoneisto** | näkyvyys | näkyvyys |

Osoitekenttien poikkeus on kuvattu alla kohdassa [**Digituotteet ilman osoitekenttiä**](#digituotteet-ilman-osoitekenttiä).

Huomioita:

- Piilotettua kenttää ei kysytä eikä tarkisteta. Jos piilotat kentän, sen Pakollinen-valinta poistuu.
- Valinnat tallennetaan sivun **Tallenna**-painikkeella. Lomake lukee asetukset heti tallennuksen jälkeen.
- Kenttien asetukset koskevat vain uuden version tilauslomaketta.

### Lahjatilaus lomakkeella

Kun tilaaja valitsee **Tilaan lahjaksi**, lomake näyttää ensin **Lahjan saajan tiedot** ja sen jälkeen **Maksajan tiedot**. Valinta on aina Tilaajan tiedot -osion yläpuolella.

### Digituotteet ilman osoitekenttiä

Kohdassa **Digituotteet ilman osoitekenttiä** valitset tilauslomakkeelle valitut digituotteet, joille osoitetietoja ei kysytä.

Valituille tuotteille:

- lomake kysyy vain nimen ja sähköpostin sekä ne yritys-, puhelin- ja syntymävuosikentät, jotka olet Kentät-taulukossa valinnut näkyviin
- osoitekenttiä ja lahjatilausta ei näytetä
- tilauksen voi maksaa vain verkkomaksulla (Stripe, Paytrail tai Visma Pay), koska paperi- ja sähköpostilasku tarvitsevat osoitteen.

Asetus koskee vain tuotteita, joiden tuotetiedoissa Digituote on valittuna. Asiakas tallentuu ilman osoitetta.

## Tilauslahjat

Tilauslahja on lahja, jonka tilaaja voi valita tilauksen yhteydessä, esimerkiksi kirja tai huivi. Valittu lahja tallentuu tilaukselle (Tilauslahja-kenttä).

### Lahjojen lisääminen

1. Avaa Asetukset → Tilauslomake → **Tilauslahjat**.
2. Kirjoita kenttään **Uusi tilauslahja** lahjan nimi (enintään 100 merkkiä) ja halutessasi infoteksti, jonka tilaaja näkee lahjan kortissa. Paina **Lisää**.
3. Valitse lahjan laatikossa **Tuotteet, joille lahja näytetään**. Listalla näkyvät vain tilauslomakkeelle valitut tuotteet. **Kaikki** valitsee kaikki tuotteet ja **Ei yhtään** poistaa valinnat.
4. Paina **Tallenna**.

Eri tuotteilla voi olla eri lahjat: valitse jokaiselle lahjalle erikseen ne tuotteet, joille se tarjotaan. Lahja, jolle ei ole valittu yhtään tuotetta, ei tallennu eikä näy lomakkeella. Samannimisistä lahjoista tallennetaan vain ensimmäinen.

**Tilauslahjan valinta on pakollinen** -valinta (oletuksena päällä) koskee kaikkia tuotteita, joille on lahjoja. Kun se on päällä, tilaaja ei pääse eteenpäin ennen kuin on valinnut lahjan.

### Näin tilaaja näkee lahjat

- **Vaihe 1:** kun tilaaja on valinnut tuotteen, jolle on lahjoja, hintakorttien alle tulee kohta **Valitse tilauslahja** valintakortteina.
- **Vaihe 2:** jos tilaaja ei valinnut lahjaa ensimmäisessä vaiheessa, hän voi valita sen tässä, esim. tapauksessa, jossa tilaaja tulee suoraan tuotteseen linkin kautta. 
- **Vaihe 2 ja 3:** valittu lahja näkyy **Valittu tilaus** -laatikossa (Tilauslahja: …).

### Tilausvahvistus

Tilausvahvistuksen viestiin saa lahjan nimen tagilla `[[TILAUSLAHJA]]`. Jos lahjaa ei valittu, tagi on tyhjä. Oletusviestissä tagia ei ole, joten lisää se omaan viestiisi, esimerkiksi riville `Tilauslahja: [[TILAUSLAHJA]]`. Digituotteiden viesti on erillinen kenttä.

## Maksutavat

Valitse maksutavat, joista tilaaja valitsee lomakkeen vaiheessa 3. Valittavat maksutavat ovat:

- Paperilasku
- Sähköpostilasku
- Visma Pay verkkomaksu
- Paytrail verkkomaksu
- Stripe verkkomaksu

Jos mitään maksutapaa ei ole käytössä, lomakkeella ei voi tilata. Jos vain Stripe on käytössä, muita kuin Stripe-tuotteita (tilaustyyppi 3) ei voi tilata.

### Stripe

Stripe on tarkoitettu vain tuotteille, joiden tilaustyyppi on 3 (Ulkoinen kesto) ja joiden tuoteavain on Stripe-hinta (toistuva `TOI;…` tai kertamaksu `KER;…`). Niille se on ainoa maksutapa. Stripeä ei tarjota lahjatilauksille.

- **Stripe testitilassa:** testitilassa maksut tehdään Stripen testitilillä testikorteilla, eikä oikeaa rahaa veloiteta. Joissakin ympäristöissä (demo, kehittäjän kone, testisivusto) Stripe on aina testitilassa.
- Sivu näyttää, onko StripeGatewayn osoite ja rajapinta-avain asetettu palvelimelle. Avaimia ei näytetä.
- **Testaa yhteys** tarkistaa yhteyden.
- Jos Stripe-tuotteelta puuttuu Stripe-hinta, sivu varoittaa, ja Stripeä ei tarjota sille.
- Voit antaa Stripelle oman **Otsikon** ja **Infotekstin**. Tyhjä infoteksti = oletusteksti, pelkkä `-` = ei infotekstiä. Kupongin ensimmäisen jakson hinta näytetään aina infotekstin edessä.

### Paytrail

- **Paytrail testitilillä:** maksetaan Paytrailin testitilillä, eikä oikeaa rahaa veloiteta.
- Sivu näyttää, mitkä Paytrail-tilit ovat käytössä (oletustili ja tuoteryhmäkohtaiset tilit). Varmenteita ei näytetä.
- **Testaa yhteys** testaa kunkin tilin yhteyden.
- Voit antaa oman **Otsikon** ja **Infotekstin**.

### Visma Pay

- **Visma Pay testitilassa:** maksetaan Visma Payn testikauppiaalla.
- Sivu näyttää, onko avaimet asetettu. Avaimet ovat vain palvelimen web.configissa, eikä niitä näytetä.
- **Testaa yhteys** luo Visma Payhin 0,01 €:n maksun, joka on jo vanhentunut. Maksu näkyy kauppiaspaneelissa nimellä YHTEYSTESTI-….
- Voit antaa oman **Otsikon** ja **Infotekstin**.

### Ei verkkomaksua näille tuotteille

Kirjoita tuoteryhmät tai tuotteiden ID:t, yksi per rivi. Näille tuotteille ei tarjota Paytrailia eikä Visma Payta (esimerkiksi yhdistelmätilaus).

### Paperilasku

- **Otsikko** ja **Infoteksti** (oletuksena Otsikko "Paperilasku").
- **Paperilaskutuslisä käytössä tilauslomakkeella:** valinta on käytettävissä vain, kun kirjelaskun laskutuslisätuote on määritelty laskutusmäärityksiin. Sivu näyttää lisätuotteen, jos se on määritelty.

### Sähköpostilasku

- **Otsikko** ja **Infoteksti**.
- **Lasku lähetetään heti tilausvahvistuksen mukana:** kun valinta on päällä, lomakkeella tehty sähköpostilasku liitetään tilausvahvistukseen ja merkitään heti lähetetyksi. Kun valinta ei ole päällä, lasku muodostetaan lähettämättömänä ja se jää [Laskujen lähetys](../Laskut/laskujen-lahetys.md) -sivulle odottamaan lähetystä.

### Tuotekohtaiset maksutavat

Tuote saa oletuksena kaikki yllä valitut maksutavat. Poista valinta, jos tuotetta ei saa maksaa jollakin tavalla. Listassa näkyy tuotteen nimi ja hinta. Jos tuotteelle on tehty oma valinta, rivillä on merkintä **oma valinta**, ja **Kaikki maksutavat** palauttaa oletuksen. Jos tuotteelta poistetaan kaikki maksutavat, sivu varoittaa, ettei tuotetta voi tilata.

Tilaustyypin 3 tuotteet maksetaan aina Stripellä, joten niille ei voi valita maksutapoja. Jos Stripe ei ole käytössä, sivu varoittaa, ettei tuotetta voi tilata.

## Tilausehdot, tietosuoja ja copyright

Osoitteet ja copyright näkyvät lomakkeen alatunnisteessa kaikissa vaiheissa, ja vaiheessa 3 tilaaja hyväksyy tilausehdot.

- **Tilausehtojen osoite** ja **Tietosuojaselosteen osoite:** anna koko osoite, joka alkaa https:// tai http://, tai jätä tyhjäksi. Osoitteen sijaan voit ladata PDF-tiedoston (enintään sivulla ilmoitettu koko). Tiedosto tallentuu heti. Annettu osoite on aina ladatun tiedoston edellä. Jos osoitetta tai tiedostoa ei ole annettu, lomakkeella ei ole linkkiä.
- **Copyright:** valitse **Näytä © TaikaTilaus** (linkki osoitteeseen www.taikatilaus.fi), tai poista valinta ja kirjoita **Oma copyright-teksti**. Vuosi vaihtuu itsestään. Jos tekstissä on jo ©-merkki, se näytetään sellaisenaan. Tyhjä = © vuosi ja yrityksen nimi. Copyright näkyy alatunnisteessa Tietosuojakäytäntö-linkin perässä.

## Hyväksyminen

Vaiheessa 3 tilaaja hyväksyy tilausehdot (pakollinen) ja voi antaa markkinointiluvat. Valitse, mitkä markkinointiluvat lomakkeella tarjotaan:

- Minulle saa lähettää markkinointisähköpostia
- Minulle saa lähettää markkinointitekstiviestejä
- Minulle saa lähettää markkinointikirjeitä
- Minulle saa soittaa markkinointipuheluita

## Kiitossivu

Tilauksen jälkeen kiitosviestin alla näytetään linkki lehden etusivulle.

- **Lehden etusivun osoite:** koko osoite, joka alkaa https:// tai http://. Ilman osoitetta linkkiä ei näytetä.
- **Linkin teksti:** tyhjä = oletusteksti.

Kiitossivu kertoo tilaajan käyttäjätunnuksesta, kun tunnukset ovat käytössä:

- uusi tunnus ja salasanalinkki: *Sähköpostissa on linkki, jolla asetat tunnukselle salasanan.* Linkki on voimassa 5 päivää.
- uusi tunnus ilman linkkiä
- olemassa oleva tunnus.

Teksti on sama riippumatta siitä, maksetaanko tilaus laskulla, Stripellä vai verkkomaksulla.

## Infotekstit

Lomakkeen oikealla puolella voidaan näyttää infoalue, jokaiselle vaiheelle oma. Kapealla näytöllä alue on lomakkeen alla. Anna jokaiselle vaiheelle **Otsikko** ja **Teksti**. Jos vaiheen otsikko ja teksti ovat tyhjiä, aluetta ei näytetä. Teksti näytetään sellaisenaan, ja rivinvaihdot säilyvät. **Lisää esimerkkiteksti** täyttää otsikon ja tekstin esimerkillä, jota voit muokata.

## Ulkoasu

Osiossa määritetään lomakkeen pääväri, logo sekä yläpalkin, lomakkeen taustan ja alapalkin väri tai kuva.

- **Pääväri:** vaiheiden numerot, painikkeet, valitut vaihtoehdot, hinnat ja tarjousmerkki.
- **Alapalkin linkkien tausta:** pyöristetty tausta alapalkin linkkien (Palvelun ehdot, Tietosuojakäytäntö, copyright) ympärillä.
- **Logo:** näkyy yläpalkin keskellä (korkeus enintään 160 px, leveys 720 px). Ilman logoa yläpalkissa on asiakkaan tunnus tekstinä.
- **Yläpalkin, lomakkeen taustan ja alapalkin** väri tai kuva.

Kuvat ovat JPG-, PNG- tai WebP-muotoisia ja enintään sivulla ilmoitetun kokoisia. Jokainen kävijä lataa kuvat, joten kuvan on hyvä olla alle 1 Mt. Kuva tallentuu heti, ja värit sekä näyttötavat tallentuvat Tallenna-painikkeella.

Kunkin kuvan kohdalla:
- **Väri:** valitse väri tai anna se muodossa #rrggbb. Tyhjä = valmis väri. Väri näkyy kuvan alla, jos kuva ei peitä koko aluetta.
- **Kuva venytettynä:** yksi kuva täyttää koko alueen (esimerkiksi valokuva).
- **Kuva toistettuna:** kuva monistetaan alkuperäisessä koossaan vierekkäin (esimerkiksi kuvio).

Lehden kehyksessä (`/tilaa/<lehti>/tilaus/…`) näkyy kehyksen oma ulkoasu.

## Tilausvahvistus

Sähköposti, joka lähetetään maksajalle tilauksen jälkeen (tavallisena tekstinä).

- **Otsikko** ja **Viesti:** tyhjä = valmis oletusviesti. **Muokkaa oletusviestiä** täyttää kenttään oletusviestin, jota voit muokata.
- **Digituotteiden versio:** digituotteille voi antaa oman otsikon ja viestin. Tyhjä digiversio = tavallinen viesti.
- **Tagit:** viestissä olevat tagit korvataan tilauksen tiedoilla. **Tagit**-kohdasta näet kaikki tagit. Tärkeimmät ovat:

| Tagi | Merkitys |
|---|---|
| **[[ETUNIMI_SUKUNIMI]]** | tilaajan (maksajan) nimi |
| **[[TUOTE]]** | tuotteen nimi (ulkoinen nimi, jos annettu) |
| **[[TUOTENIMI]]** | tuotteen nimi tuotetaulusta |
| **[[LEHTI]]** | lehti (tuoteryhmä) |
| **[[TILAUSTYYPPI]]** | Kestotilaus / Määräaikainen tilaus / Päivän lukuoikeus |
| **[[KESTO]]** | jakson pituus, esimerkiksi 12 kuukautta |
| **[[TILAUSPÄIVÄ]], [[ALKUPÄIVÄ]], [[LOPPUPÄIVÄ]]** | tilauksen päivä, alkupäivä ja jakson loppupäivä |
| **[[HINTA+ALV]]** | hinta sisältäen arvonlisäveron |
| **[[TILAUSNUMERO]], [[ASIAKASNUMERO]]** | tilausnumero ja maksajan asiakasnumero |
| **[[TILAAJA]], [[MAKSAJA]]** | tilaajan ja maksajan nimi ja osoite |
| **[[TILAAJAN_OSOITE]], [[TILAAJAN_EMAIL]], [[TILAAJAN_PUHELIN]]** | osoite, sähköposti ja puhelin |
| **[[MAKSUTAPA]]** | valittu maksutapa |
| **[[TILAUSLAHJA]]** | valitun tilauslahjan nimi, muuten tyhjä |
| **[[LAHJATILAUS]]** | lahjatilauksessa maksajan tiedot ja pyyntö välittää tieto saajalle, muuten tyhjä |
| **[[LASKU]]** | laskun ohje maksutavan mukaan (liitteenä / toimitetaan erikseen / postitse) |
| **[[KAYTTAJATUNNUS]]** | käyttäjätunnuksen ohje |
| **[[SALASANALINKKI]], [[SALASANALINKKI_VOIMASSA]]** | uuden tunnuksen salasanan asetuslinkki ja sen voimassaolo (5 päivää). Linkki voi johtaa asiakkaan salasanasivulle, kun OmaPalvelua ei ole käytössä. |

### Käyttäjätunnus tilauksen yhteydessä

Kun asiakkaan käyttäjätunnukset ovat käytössä, tilaus luo tilaajalle (maksajalle) ja lahjan saajalle, jos saajan sähköposti on annettu, käyttäjätunnuksen. Tunnus on sähköpostiosoite. Olemassa olevaa tunnusta ei liitetä uuteen asiakkaaseen, vaan asiakasta neuvotaan kirjautumaan omalla tunnuksellaan.

Uuden tunnuksen salasanan asetuslinkki lähetetään tilausvahvistuksessa. Linkki on voimassa 5 päivää. Linkki johtaa:

- [OmaPalveluun](./omapalvelu/index.md), jos OmaPalvelu on käytössä (vanha OmaPalvelu), tai
- [asiakkaan salasanasivulle](./asiakassivut.md) `/salasana/<osoite>/vaihda/<tunniste>`, kun OmaPalvelua ei ole käytössä mutta asiakkaan tunnussivut ovat. Lehden ilme näkyy sivulla.

Jos asiakkaalla on jo tunnus, vahvistukseen tulee kirjautumisohje ja linkki salasanan vaihtoon (*Jos et muista salasanaasi…*). Lahjan saajan olemassa olevalle tunnukselle linkkiä ei lisätä.

Lahjan saajan salasanalinkki on maksajan vahvistuksessa ja maksajan tulee välittää se saajalle. Näin lahja ei paljastu saajalle etukäteen.

## Asiakkaan tunnistus

Lomake yhdistää tilauksen olemassa olevaan asiakkaaseen sähköpostin perusteella. Jos nimi on eri, luodaan uusi asiakas ja henkilökunnalle tulee huomio.

**Älä yhdistä tilausta ilmoitusasiakkaaseen:** ohittaa asiakkaat, joilla on ilmoitusmyyntiä, eli tällaiselle asiakkaalle luodaan uusi asiakas.