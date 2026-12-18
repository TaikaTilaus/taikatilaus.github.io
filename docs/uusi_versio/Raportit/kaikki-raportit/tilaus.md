---
sidebar_position: 11
title: Tilaus-raportit
description: Uusi TaikaTilaus – Tilaus-ryhmän raporttien käyttäminen ja maksamattomat tilauslaskut.
kayttoliittyma: uusi
---

# Tilaus-raportit

:::note Uusi TaikaTilaus

Tämä ohje koskee uutta TaikaTilausta (kehitysversio). Nykyisen TaikaTilauksen vastaava ohje: [Tilausten raportit](../../../ohjeet/yleiset_ominaisuudet/raportit/tilausten_raportit/yleiskatsaus.md).

:::

Avaa **Raportit → Kaikki raportit** ja valitse **Tilaus**-ryhmä. Voit rajata luetteloa raportin nimellä ja lisääjällä. Avaa raportti napsauttamalla sen riviä tai **Avaa**-painiketta, valitse hakuehdot ja napsauta **Hae**.

## Aikavälillä päättyneet tilaukset

Raportti on soittolista tilaajille, joiden tilaus on päättynyt valitulla aikavälillä. Jokainen tilaaja on listalla kerran, ja rivillä ovat tilaajan ja maksajan yhteystiedot.

Raportti jättää pois asiakkaat, joilla on markkinointikielto. Se jättää pois myös tilaukset, joiden katkaisun syy on asetuksessa KARSITTAVAT_KATKAISUN_SYYT.

Hakuehdot:

- **Aikaväli:** päivät, joina tilaus on päättynyt.
- **Poista kieltoiset:** jättää pois asiakkaat, joilla on kielto.

## Jakelureklamaatiot

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Kontaktit, joilla ei ole tilauksia

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Maksamattomat tilauslaskut

Raportti näyttää maksamattomat tilauslaskut maksajittain, suurin maksamaton summa ensin. Asiakkaan yhteenvetorivin alla näkyvät laskut ja niihin liittyvät tilausnumerot ja tuotteet. Mukana ovat myös erääntymättömät laskut; hyvitetyt, hyvityslaskut ja poistetut laskut jäävät pois.

Kuvaaja näyttää oletuksena maksamattoman summan 30 suurimmalta asiakkaalta. **Näytä kaikki** tuo näkyviin loputkin.

Hakuehdot:

- **Laskun päivä alkaen**
- **Laskun päivä asti:** rajaa laskut laskun päivän perusteella.
- **Näytä vain erääntyneet maksumuistutukset (ei laskuja):** näyttää vain erääntyneet maksumuistutukset.
- **Näytä vain top (n) asiakasta:** näyttää annetun määrän asiakkaita, joilla on suurin maksamaton summa. Tyhjä = kaikki.

Valitse hakuehdot ja napsauta **Hae**.

## Maksamattomat tilaukset

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Maksetut tilaukset

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Myynti tuoteryhmittäin

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Päättyneet tilaukset

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Päättyvät tilaukset, joita uudempi tilaus löytyy

Raportti listaa kestotilaukset, jotka päättyvät valitulla aikavälillä ja joita ei ole peruutettu. Mukaan pääsee tilaus vain, jos tilaajalla on samasta tuoteryhmästä myöhemmin päättyvä tilaus. Raportin avulla näet, ketkä tilaajat ovat jo jatkaneet tilaustaan, eikä heille tarvitse lähettää uusimiskehotusta.

Hakuehdot:

- **Päättymisen aikaväli:** päivät, joina tilaus päättyy.

## Päättyvät tilaukset, joita uudempi tilaus löytyy katkaistuna

Raportti näyttää kestotilaukset, jotka päättyvät valitulla aikavälillä ja joiden tilaajalla on samasta tuoteryhmästä myöhemmin päättyvä, katkaistu tilaus.

Hakuehdot:

- **Päättymisen aikaväli:** päivät, joina tilaus päättyy.

## Passiivit tilaajat

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Peruutetut tilaukset

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Tilaajan tilaukset laskutietoineen

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Tilaajien uusimmat tilaukset

Raportti näyttää jokaisen tilaajan uusimman tilauksen, uusin ensin. Raportilla ei ole hakuehtoja.

## Tilaukset ja niiden laskut

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Tilaus- ja laskutusennuste

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Tilauslahjat

### Mitä raportissa on

- Vain **maksetut** tilaukset, joilla on tilauslahja. Poistettuja tilauksia ei näytetä.
- **Aikaväli haetaan** valitsee, mihin päivään aikaväli kohdistuu: **Maksupäivä** (oletus), **Tilauspäivä** tai **Tilauksen alkamispäivä**. Rivit ovat valitun päivän mukaan uusin ensin.
- **Karsi lähetetyt** jättää raportista pois lähetetyiksi merkityt lahjat. Oletuksena valinta ei ole päällä. Juuri rastitettu rivi poistuu tuloksista, kun painike aktivoidaan ja raportti haetaan uudelleen.
- Oletussarakkeet: Tilausnro, Tilauspvm, Tuote, Tilauslahja, Asiakasnro, Tilaaja, Tilaajan osoite, Laskun numero, Maksettu päivä, Lähetetty.
- Oletuksena piilossa: Alkupäivä, Loppupäivä, Peruutuspäivä, Peruutuksen syy, Maksaja, Laskun päivä ja Maksettu summa. Ne saa näkyviin **Sarakkeet**-painikkeesta. Viennit sisältävät näkyvät sarakkeet.

Tilausnumero avaa tilauksen ja laskun numero laskun.

### Kuvaaja

- Näyttää oletuksena tilausten kappalemäärän lahjoittain, suurin ensin.
- Eri tavoin kirjoitetut lahjan nimet lasketaan erikseen.

### Lahjan merkitseminen lähetetyksi

1. Rastita rivin **Lähetetty**-ruutu. Merkintä tallentuu heti ja päivämäärä näkyy ruudun vieressä.
2. Rastin poistaminen poistaa merkinnän.

Merkintä säilyy uloskirjautumisen jälkeen ja näkyy kaikille käyttäjille. Toisen käyttäjän merkintä näkyy, kun raportti haetaan uudelleen. Jokainen muutos kirjautuu tilauksen muutoslokiin. Vienneissä näkyy päivämäärä ilman valintaruutua.

## Tilausten hyvityspidennykset

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Tilausten jaksotus- ja siirtovelkaraportti

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Tilausten tiedot

Raportti listaa aikavälillä tehdyt tilaukset: tilauksen numero, päivät, tilan, tuotteen, hinnan ja tilaajan. Asiakasnumeron napsautus avaa asiakaskortin.

Hakuehdot:

- **Alkupäivä**
- **Loppupäivä**

## Tilaustulojen jaksotus

**Raportit → Tilaus → Tilaustulojen jaksotus** kertoo kuukausittain, kuinka paljon tilausmyynnistä kuuluu kunkin kuukauden tuotoksi ja kuinka paljon on kuukauden lopussa vielä toimittamatta eli **siirtovelkaa**. Summat ovat aina verottomia ja tulevat laskujen tiliöinneistä.

### Hakuehdot

- **Peruste:** *laskuperusteinen* jaksottaa luotujen tilauslaskujen myynnin, *suoritusperusteinen* vain maksetun osuuden.
- **Kuukausi alkaen** ja **Kuukausi päättyen:** oletuksena edellinen kuukausi. Tulevat kuukaudet lasketaan ennusteena.
- **Myyntitili:** rajaa raportin valittuihin tileihin.
- **Näkymä:**
  - *Yhteenveto:* tili riveittäin, jaksotusvienti ja Tiedoksi-rivit.
  - *Kuukausittain:* tilit kuukausi kerrallaan ja kuukauden tila.
  - *Tilauksittain:* jokainen tilaus ja tili omana rivinään.

Hakuehtojen ja sarakkeiden ⓘ-ikoni kertoo, mitä kenttä tarkoittaa. **Raportin kuvaus** -painike avaa laskentasäännöt esimerkkeineen.

### Raportin asetukset

**Raportin asetukset** -painikkeen asetukset koskevat koko yritystä. Kaikki näkevät ne, mutta vain pääkäyttäjä voi muuttaa niitä.

| Asetus | Merkitys |
|---|---|
| Peruste, jolla raportti avautuu | Laskuperusteinen tai suoritusperusteinen. |
| Jakotapa | Päivien tai ilmestymisten mukaan. |
| Tuoteryhmien julkaisukanavat | Rivit muotoa `tuoteryhmä=kanava`, esim. `TAIKANAKKA=TaikaNakka`. |
| Jaksotettavat myyntitilit | Yksi tilinumero riville. Tyhjä = tilaustuotteiden kaikki myyntitilit. |
| Jaksotuksen ensimmäinen kuukausi | Muodossa KK/VVVV, esim. 01/2026. |
| Kirjanpidon peruste | Peruste, jolla jaksotusvienti tehdään. |
| Siirtovelkatili | Pakollinen, kun kirjanpidon peruste on valittu. Tilin pitää olla tilikartassa (Asetukset → Tilit). |

### Julkaisukalenterin kattavuus

Kun jakotapana on *ilmestymisten mukaan*, raportti tarkistaa, että [julkaisukalenteri](../../asetukset/julkaisut.md) kattaa tilausjaksot. Jos kalenterista puuttuu julkaisuja tilausjakson lopusta, jaksotus tulouttaa liikaa ja luvut muuttuvat jälkikäteen, kun puuttuvat julkaisut lisätään.

Kalenteri kattaa jakson, jos jakso päättyy viimeistään tavallisen ilmestymisvälin päästä kanavan viimeisestä julkaisusta. Muuten raportin yläpuolelle tulee punainen varoitus, jossa ovat:

- kanava
- kalenterin viimeinen julkaisu
- myöhemmin päättyvien tilausten määrä ja viimeisin loppupäivä.

Varoitus tulee myös kanavasta, joka on nimetty Tuoteryhmien julkaisukanavat -asetuksessa mutta jolla ei ole julkaisuja. Silloin tilaukset jaetaan hiljaa päivien mukaan. Tuoteryhmää, joka ei ole asetuksessa eikä sillä ole samannimistä kanavaa, ei tarkisteta, koska se jaetaan tarkoituksella päivien mukaan.

Varoitus näkyy myös tulosteessa, PDF- ja HTML-viennissä ja sähköpostin viestissä, ja se tallentuu arkistoon tallennetun raportin mukana. **Tarkista julkaisukalenterin kattavuus** ja lisää puuttuvat julkaisut ennen kuin jatkat käsittelyä.

### Kuukauden sulkeminen

Suljetun kuukauden luvut tallennetaan, eivätkä ne enää muutu, vaikka tilauksia, laskuja tai maksuja muutettaisiin jälkikäteen.

1. Napsauta **Kuukauden sulkeminen**.
2. Napsauta **Sulje [kuukausi]** halutun perusteen riviltä, tai **Sulje molemmat perusteet**.

- Kuukaudet suljetaan järjestyksessä ja vasta kuukauden päätyttyä.
- Jälkikäteiset muutokset näkyvät ensimmäisessä avoimessa kuukaudessa.
- Kuukauden sulkee pääkäyttäjä. Viimeisimmän suljetun kuukauden voi avata vain ylläpitäjä, ja syy on annettava.

Kun jakotapana on ilmestymisten mukaan, paneeli tarkistaa kummankin perusteen seuraavan suljettavan kuukauden julkaisukalenterin kattavuuden samalla säännöllä kuin raportti. Tarkistuksen ajan sulkemispainikkeet ovat pois käytöstä. Jos kalenteri ei kata jaksoja, näkyy punainen varoitus ja painikkeet muuttuvat punaisiksi: **Sulje silti** ja **Sulje molemmat perusteet silti**. Sulkemista ei estetä, mutta suljetun kuukauden lukuja ei voi enää muuttaa, joten lisää puuttuvat julkaisut ensin. Suoritusperusteisessa jaksotuksessa tarkistuksessa ovat vain maksetut tilaukset.

## Tilaustuotteet

Raportti listaa tuotteet ja niiden voimassaolot. Rivi on korostettu, jos tuote on piilotettu tai jos tämä hetki on tuotteen valittavuus- tai tilattavuusjakson ulkopuolella. Syy näkyy **Huomio**-sarakkeessa.

Raportti sopii tuotteiden tarkistukseen: näet nopeasti, mitkä tuotteet eivät ole juuri nyt tilattavissa.

Hakuehdot:

- **Tuoteryhmä:** voit valita useita ryhmiä.
- **Vain huomiota vaativat:** näyttää vain korostetut rivit.

Kuvaajan oletusryhmittely on tuoteryhmä. Voit ryhmitellä myös huomion mukaan.

## Toimitetut tuotteet

Tätä raporttia ei ole vielä tuotu uuteen järjestelmään.

## Uudet tilaukset

Raportti listaa aikavälillä tehdyt tai alkaneet tilaukset. Voit valita, koskeeko aikaväli tilauspäivää vai alkamispäivää, ja ottaa mukaan jatketut tilaukset.

Hakuehdot:

- **Alkupäivä**
- **Loppupäivä**
- **Aikaväli koskee**
- **Jatketut mukaan:** Ei (oletus) tai Kyllä.
- **Vain uudet tilaajat:** näyttää vain tilaajan ensimmäiset tilaukset. Tarkistus tehdään asiakaskortin mukaan, joten saman henkilön tupla-asiakkuus näyttää uudelta tilaajalta.
- **Tuoteryhmä**
- **Tuote**

**Jatkettu**-sarakkeessa näkyy JATKO tai EI.

Kuvaajan voi ryhmitellä tuoteryhmän tai tuotteen mukaan.

## Voimassa olevat tilaukset

Raportti näyttää, montako voimassa olevaa tilausta on tuotteittain. Jokaisella tuoteryhmällä on ryhmäsumma, ja lopussa on kokonaissumma. Valinnalla **Näytä tilaukset** saat tuotteiden alle myös yksittäiset tilaukset ja niiden keston.

Tilaus on voimassa valittuna päivänä, kun se on alkanut viimeistään sinä päivänä ja päättyy aikaisintaan sinä päivänä. Tilausta ei ole peruutettu ennen sitä päivää, tilaaja on olemassa eikä tilaaja ole estolistalla.

Hakuehdot:

- **Kohdepäivä:** päivä, jonka tilanteen haluat nähdä.
- **Näytä tilaukset:** näyttää yksittäiset tilaukset määrien lisäksi.

## Tilausten ja laskujen yhteenvedot

- [Tilausyhteenveto](../tilausyhteenveto.md) kokoaa tilausten luvut erilliselle yhteenvetosivulle.
- [Laskuyhteenvedot](../laskuyhteenvedot.md) kokoaa laskutuksen ja maksujen luvut.

Raporttien yhteiset toiminnot, kuten kuvaajat, sarakevalinnat, vienti ja hakuehtojen tallentaminen, kuvataan sivulla [Kaikki raportit](./index.md#raportin-käyttäminen).
