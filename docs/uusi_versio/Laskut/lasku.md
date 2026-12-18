---
sidebar_position: 7
title: Lasku
description: Uusi TaikaTilaus – Laskujen haku — Lasku, laskun tiedot, laskun muokkaaminen.
kayttoliittyma: uusi
---

:::note Uusi TaikaTilaus

Tämä ohje koskee uutta TaikaTilausta (kehitysversio). Nykyisen TaikaTilauksen vastaava ohje: [Laskut ja laskutus](../../ohjeet/yleiset_ominaisuudet/lasku.md).

:::

## Lasku

Laskun voi avata kahdella tavalla. Kun napsautat laskuriviä [**Laskujen haku**](/docs/uusi_versio/Laskut/laskujen-haku) -sivulla, lasku avautuu esikatseluna luettelon oikealle puolelle. Kun napsautat rivin tai esikatselun **Avaa uuteen välilehteen** -painiketta, lasku avautuu omalle välilehdelleen. Sivulla näkyvät laskun perustiedot, tuoterivit, tiliöinnit ja muutosloki.

:::warning Huomio

Älä muokkaa lähetettyjä tai maksettuja laskuja. Jos maksamatonta lähetettyä laskua täytyy muuttaa, hyvitä alkuperäinen lasku ja luo uusi lasku. Maksetun laskun käsittely kuvataan kohdassa [Laskun hyvittäminen, kopiointi ja maksun palautus](#laskun-hyvittäminen-kopiointi-ja-maksun-palautus).

**Lähetettyä laskua ei voi muokata.** Kun lasku on Lähetetty, Erääntynyt, Maksettu tai Hyvitetty, sen tuoterivejä ja luontivaiheessa syntyneitä tiliöintejä ei voi muokata eikä poistaa. Muokkaus- ja poistopainikkeet ovat harmaina, ja kun viet hiiren painikkeen päälle, näet syyn. Jos maksamattomaan laskuun pitää tehdä muutos, hyvitä lasku ja luo uusi lasku. Avointa ja luonnosvaiheessa olevaa laskua voi muokata.

:::

![Laskun perustiedot, tuoterivit ja tiliöinnit](/img/versio2/lasku.png)

## Laskun perustiedot

Perustiedot ovat sivulla ylhäältä alas tässä järjestyksessä.

### Yläpalkki ja otsikkorivi

Sivun ylimpänä on paluupainike, jonka nimi riippuu siitä, mistä tulit: **Palaa listaan**, **Palaa asiakkaaseen**, **Palaa näkymään** tai uudessa välilehdessä **Sulje välilehti**. Sen vieressä olevilla nuolipainikkeilla (*Edellinen lasku* ja *Seuraava lasku*) siirryt listan laskusta toiseen, ja numero kertoo, monesko lasku listalla on, esimerkiksi 3 / 25.

Otsikkorivillä näkyvät:

- laskun numero ja tila värillisenä merkkinä, esimerkiksi **Maksettu**
- merkki **Maksu palautettu**, jos laskun maksu on palautettu asiakkaalle
- painikkeet **Muokkaa** (kynä), **Avaa uuteen välilehteen** ja **Tulosta lasku (PDF)** sekä tarvittaessa **Tulosta kuitti** tai hyvitetty-tosite. Ks. [Erääntyminen ja tulostus](#erääntyminen-ja-tulostus).
- oikeassa reunassa laskun yksilöllinen **LaskuID**.

### Maksaja

Otsikkorivin alla on **Maksaja**: maksajan asiakasnumero ja nimi sekä laatikkokuvake, josta maksajan [asiakaskortti](/docs/uusi_versio/Asiakkaat/asiakaskortti) avautuu uuteen välilehteen.

**Jos laskulla ei ole maksajaa** (esimerkiksi **Kopioi ilman maksajaa** -kopio), näkyy *Laskulla ei ole maksajaa.* **Valitse maksaja** hakee asiakkaan ja liittää hänet laskun maksajaksi. **Uusi asiakas** avaa asiakkaan lisäyksen uuteen välilehteen, ja tallennettaessa asiakas liitetään laskun maksajaksi. Jos laskulla on tallentamattomia muutoksia, tallenna ne ensin.

**Jos maksajan asiakaskortilla on eri tiedot kuin laskulla**, laskunäkymässä on keltainen varoitus *Maksajan asiakaskortilla on eri tiedot kuin laskulla*. Varoitus näkyy avoimelle laskulle (tila Luonnos tai Avoin). Se listaa erot kohdittain (laskulla ja kortilla). **Päivitä tiedot asiakaskortilta** kysyy vahvistuksen, kirjoittaa kortin tiedot ja toimitustavan laskulle ja kirjaa erot muutoslokiin. Jos laskulla on tallentamattomia muutoksia, tallenna ne ensin. Lähetettyä, maksettua, hyvitettyä tai poistettua laskua ei voi päivittää.

### Toimitustiedot ja huomautukset

Maksajan jälkeen näkyvät:

- **toimitustapa ja sen tiedot** laatikossa, esimerkiksi KIRJE ja osoite. Puuttuva tieto on merkitty punaisella tekstillä *puuttuu*.
- punainen varoitus *Maksajan tiedot eivät riitä laskun toimitustapaan*, jos maksajan tiedoista puuttuu jotain toimitustavan vaatimaa. Täydennä tiedot tai vaihda toimitustapa ennen lähettämistä.
- huomautus maksun palautuksesta, jos laskun maksu on palautettu palautuslaskulla, tai palautuslaskulla linkki alkuperäiseen
- linkit hyvityslaskuun tai hyvitettyyn laskuun
- **Tilaus** tai **Tilaukset**: tilauksen numero linkkinä, joka avaa tilauksen uuteen välilehteen ([Tilaus tai Tilaukset](../tilaukset.md))
- **Ilmoitus** tai **Ilmoitukset**: varauksen tai myynnin numero linkkinä, joka avaa varauksen tai myynnin.

### Laskun tiedot

Sen alla ovat laskun tiedot tässä järjestyksessä:

- laskunumero
- laskun päivä
- eräpäivä
- summa
- maksamatta oleva summa
- maksettu päivä
- viitenumero
- toimitustapa
- laskun tyyppi
- tarkenne
- tila tekstinä
- **Saa lähettää** (Kyllä tai Ei).

Tietojen alla ovat [hyvitys-, kopiointi- ja maksun palautuspainikkeet](#laskun-hyvittäminen-kopiointi-ja-maksun-palautus).

![Laskun maksaja-, päivä-, summa- ja toimitustiedot](/img/versio2/lasku2.png)

#### Viivästyskorko

Laskulle tulostuva viivästyskorko määräytyy automaattisesti korkolain mukaan, eikä sitä syötetä asiakaskohtaisesti. Korko riippuu laskun päivästä ja maksajan asiakastyypistä:

- **Yritys**: viitekorko + 8 prosenttiyksikköä. Kunnat ja seurakunnat saavat tämän koron, kun asiakaskortin tyyppi on Yritys.
- **Muut asiakastyypit** (henkilö, yhteisö, kuolinpesä tai tyhjä tyyppi): viitekorko + 7 prosenttiyksikköä. Epäselvä maksaja saa alemman koron.

Viitekorko päivitetään puolivuosittain (1.1. ja 1.7.). Laskun päivän mukainen korko tallentuu laskulle, eikä se muutu maksumuistutuksessa eikä hyvityksessä. [Laskun kopio](#laskun-hyvittäminen-kopiointi-ja-maksun-palautus) on uusi saatava, joten sen korko lasketaan kopion päivän ja maksajan mukaan. Jos maksajan asiakastyyppi on väärä, korjaa se [asiakaskortin Yhteystiedot](../Asiakkaat/asiakaskortti/yhteystiedot.md) -välilehdellä. Aiemmin tehtyjä laskuja ei korjata.

## Laskun hyvittäminen, kopiointi ja maksun palautus

Toimintojen käytettävyys riippuu ylläpitäjän käyttöön ottamista asetuksista.

- **Hyvitä lasku** luo hyvityslaskun. Toiminto ei ole käytössä maksetulle laskulle. Käytä maksetun tilauslaskun yhteydessä [Katkaise maksettu tilaus](../tilaukset.md#maksetun-tilauksen-katkaisu) -toimintoa ja muilla maksetuilla laskuilla **Palauta maksu** -toimintoa.
- **Kopioi lasku** tekee laskusta uuden kopion. **Kopioi ilman maksajaa** tekee kopion ilman maksajaa. Kopiota ei voi lähettää ennen kuin **Saa lähettää** on valittu. Maksajan sisältävä kopio saa maksajan nykyiset tiedot asiakaskortilta: nimen, osoitteen (väliaikainen osoite huomioiden), sähköpostin, puhelimen, verkkolaskutiedot, viitteen, viivästyskoron ja toimitustavan kortin Laskun toimitustavan mukaan. Tulostus- ja Muu-laskun toimitustapa säilyy. Jos tilauksen maksaja on vaihtunut laskun tekemisen jälkeen, kopio saa uuden maksajan tiedot. Hyvityslasku ja maksun palautus pitävät alkuperäisen maksajan ja osoitteen.
- **Palauta maksu** kysyy vahvistuksen, luo maksetulle laskulle palautuslaskun ja avaa sen muokattavaksi. Alkuperäisellä laskulla näkyvät **Maksu palautettu** ja linkki palautuslaskuun. Palautuslaskulta on linkki alkuperäiseen. Palauta maksu on käytössä vain, jos maksujen palautus -ominaisuus on otettu käyttöön asetuksista.

## Laskun tallentaminen

Laskulomakkeella on kaksi tallennuspainiketta:

| Painike | Mitä tapahtuu |
|---|---|
| **Tallenna** | Tallentaa muutokset, ja pysyt samalla lomakkeella. Voit jatkaa muokkausta. |
| **Tallenna ja sulje** | Tallentaa muutokset ja sulkee lomakkeen. Palaat sinne, mistä tulit, esimerkiksi listalle tai asiakaskortille. Jos lomake on avattu uuteen välilehteen, välilehti sulkeutuu. |

Voit poistua muokkausnäkymästä tallentamatta muutoksia napsauttamalla **Peruuta**.

## Tuoterivit

**Tuoterivit**-osion otsikon vieressä näkyvät rivien määrä ja yhteissumma muodossa veroton + alv = verollinen. Taulukossa on sarakkeet Tuoteryhmä, Tuotenro, Tuotenimi, Määrä, Yks.hinta, Ale %, ALV %, Veroton, ALV ja Summa. Tilaus-sarakkeessa näkyy tilauksen numero linkkinä, joka avaa tilauksen uuteen välilehteen. Seliterivin kohdalla näkyy Selite-merkki.

Taulukon alla näkyy ALV-erittely verokannoittain ja rivi Yhteensä.

Avaa tuoterivi muokattavaksi napsauttamalla rivin vasemmassa reunassa olevaa **kynäkuvaketta**.

Voit lisätä laskulle uuden tuoterivin napsauttamalla **Lisää**. Poista tuoterivi napsauttamalla rivin oikeassa reunassa olevaa **roskakorikuvaketta**.

![Laskun tuoterivit ja niiden muokkaustoiminnot](/img/versio2/lasku3.png)

### Tuoterivin muokkaaminen

Avaa tuoterivi muokattavaksi napsauttamalla rivin vasemmassa reunassa olevaa **kynäkuvaketta**. Muokkausnäkymä avautuu tuoteriviluettelon yläpuolelle.

Tuoterivillä voit muokata seuraavia tietoja:

- **Tuotenimi**
- **Määrä**
- **Yksikkö**
- **Yks.hinta (veroton)**
- **Ale %**
- **ALV %**
- **Lisätiedot**
- **Seliterivi** (pelkkä tekstirivi)

Tuoterivin yhteenvedossa näkyvät veroton hinta, arvonlisäveron määrä ja verollinen loppusumma.

Muokkausnäkymän otsikko on Tuoterivin lisääminen tai Tuoterivin käsittely, TuoteriviID. Veroton hinta, arvonlisäveron määrä ja verollinen summa päivittyvät kenttien muuttuessa.

Verollisen summan vieressä on kynäkuvake. Sillä voit syöttää verollisen summan, jolloin järjestelmä laskee yksikköhinnan (veroton) uudelleen annetusta summasta ALV ja alennus huomioiden. Hyväksy summa vihreällä ruksilla.

Valitsemalla **Seliterivi (pelkkä tekstirivi)** voit määrittää tuoterivin pelkäksi tekstiriviksi.

Tallenna muutokset napsauttamalla **Tallenna**. Voit poistua muokkausnäkymästä tallentamatta muutoksia napsauttamalla **Peruuta**.

Lähetetyn, erääntyneen, maksetun tai hyvitetyn laskun tuoterivejä ei voi muokata eikä poistaa. Muokkaus- ja poistopainikkeet ovat silloin harmaita. Vie hiiri painikkeen päälle, niin näet syyn.

![Tuoterivin määrä-, hinta-, vero- ja lisätietojen muokkaaminen](/img/versio2/lasku5.png)

Tuoteriveillä näkyvät laskuun liittyvät tilaukset, varaukset tai myynnit.

Kun muokattavissa olevalle laskulle lisätään tuoterivi, sitä muokataan tai se poistetaan, veroton summa, ALV ja tiliöinnit päivittyvät samalla. Lähetettyjen ja maksettujen laskujen muokkausrajoitukset koskevat edelleen tuoterivejä.

## Tiliöinnit

**Tiliöinnit**-osiossa näkyvät laskun myyntiin ja [suorituksiin](./suoritukset.md) liittyvät tiliöinnit. Otsikon vieressä oleva numero kertoo tiliöintien määrän.

Taulukossa on sarakkeet TiliointiID, Tuoterivi, Kirjauspvä, Tili, Summa, Tapa (L, S, K tai T), Suoritus ja Selite. Tapa-sarakkeen merkit tarkoittavat: L = laskun luontivaiheessa tehty tiliöinti, S = suoritus, K = kuittaus ja T = kulu. Vie hiiri merkin päälle, niin näet selitteen.

Otsikon vieressä oleva merkintä kertoo, täsmäävätkö tiliöinnit:

- **Täsmää:** myyntien ja suoritusten tiliöinnit täsmäävät.
- **Myyntien erotus** ja **Suoritusten erotus:** luontivaiheen (L) tai maksuvaiheen (S, K ja T) tiliöintien summan pitäisi olla 0 €. Punainen merkintä näyttää erotuksen.

Tiliöinnin voi poistaa rivin lopussa olevalla roskakorilla. Lähetetyn, erääntyneen, maksetun tai hyvitetyn laskun luontivaiheen (L) tiliöintiä ei voi muokata eikä poistaa. Muokkaus- ja poistopainikkeet ovat silloin harmaita, ja vihje kertoo syyn.

![Laskun myyntiin ja suorituksiin liittyvät tiliöinnit](/img/versio2/lasku4.png)

### Tiliöinnin lisääminen laskulle

Lisää laskulle uusi luontivaiheen tiliöinti (L) napsauttamalla **Lisää tiliöinti laskulle**. Syötä avautuvaan näkymään seuraavat tiedot:

- **Tili:** valitse tili, jolle summa kirjataan.
- **Summa:** syötä tiliöinnin summa.
- **Kirjauspäivä:** valitse tiliöinnin kirjauspäivä.
- **TuoteriviID:** syötä sen tuoterivin tunniste, johon tiliöinti liittyy. Jos tiliöintiä ei kohdisteta tietylle tuoteriville, jätä arvoksi 0.

Tallenna tiliöinti napsauttamalla **Tallenna**. Voit sulkea näkymän lisäämättä tiliöintiä napsauttamalla **Peruuta**.

![Uuden laskun tiliöinnin tiedot](/img/versio2/lasku6.png)

### Tiliöinnin lisääminen laskuun liitetylle suoritukselle

Lisää tiliöinti laskuun liitetylle suoritukselle napsauttamalla **Lisää tiliöinti suoritukselle**. Täytä avautuvaan näkymään seuraavat tiedot:

- **Suoritus:** valitse suoritus, johon tiliöinti lisätään.
- **Tiliöintitapa:** valitse tiliöinnin tyyppi:
  - **S = Suoritus:** esimerkiksi pankkitilille tullut maksu.
  - **K = Kuittaus:** vähentää laskun maksamatta olevaa summaa.
  - **T = Kulu:** esimerkiksi maksamatta jäänyt summa tai pankki- tai maksupalvelukulu, kuten Paytrailin osuus.
- **Tili:** valitse tili, jolle summa kirjataan.
- **Summa:** syötä tiliöinnin summa.
- **Kirjauspäivä:** valitse tiliöinnin kirjauspäivä.
- **TuoteriviID:** syötä sen tuoterivin tunniste, johon tiliöinti liittyy. Jos tiliöintiä ei kohdisteta tietylle tuoteriville, jätä arvoksi 0.

Tallenna tiliöinti napsauttamalla **Tallenna**. Voit sulkea näkymän lisäämättä tiliöintiä napsauttamalla **Peruuta**.

![Laskuun liitetyn suorituksen uuden tiliöinnin tiedot](/img/versio2/lasku7.png)

## Suorituksen lisääminen ja liittäminen

Laskun **Tiliöinnit**-kohdassa voit kirjata maksun käsin **Lisää suoritus** / **Lisää uusi suoritus** -toiminnolla tai kohdistaa olemassa olevan maksun valitsemalla **Liitä suoritus**. Jos suoritus ylittää laskun summan, ylimenevän osan voi kirjata asiakkaan saldoksi tai palautettavaksi, jos ne ominaisuudet ovat käytössä.

## Muutosloki

Sivun alareunassa oleva Muutosloki-osio näyttää laskuun tehdyt muutokset: ajankohdan, muutetun kentän, vanhan ja uuden arvon, käyttäjän ja sen, mistä muutos tehtiin. Uusin muutos on ylimpänä. Otsikon vieressä oleva numero kertoo rivien määrän. Muutoslokiin kirjautuvat muun muassa laskun luonti, lähetys, kohdistus ja käsin tehdyt muutokset, tuoterivien lisäys, muutos ja poisto sekä maksumuistutukset ja perintä.