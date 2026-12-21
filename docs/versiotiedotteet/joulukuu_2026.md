---
unlisted: true
sidebar_position: 998
description: Uudistuksia TaikaTilaus-tuotteeseen 1.12.2026 alkaen
image: /img/social.png
keywords: [versiotiedote, kirjautuminen, Muista minut, kaksivaiheinen tunnistautuminen, MFA, kirjautumiskoodi, unohtunut salasana, sähköposti, Authenticator, uusi TaikaTilaus, laskutus, kassamaksu, kuitti, suoritukset, hyvityslasku, tilauksen katkaisu, saldo, avainsanat, yhteydenotot, jaksotus, Orbyt, OmaIlmoitus]
---

# Joulukuu 2026

Uudistuksia TaikaTilaus-tuotteeseen 1.12.2026 alkaen.

> Kysy tarkemmin yksittäisten toiminnallisuuksien käyttöönotosta [tuestamme](https://taikatilaus.freshdesk.com/).

## Uusi TaikaTilaus: laskutus laajenee

Laskujen ja maksujen käsittelyssä tarvitaan yhä harvemmin nykyistä TaikaTilausta.

### Kassaan maksettu maksu

Asiakaskortin Laskut-osiossa on uusi painike **Lisää kassamaksu**, jolla kirjataan konttorin kassaan maksettu summa.

- Maksun voi kirjata avoimille laskuille ja tilausten laskuttamattomille laskutuspyynnöille. Laskutuspyynnöstä luodaan lasku samalla kertaa.
- Ylimenevän osan tai koko summan voi kirjata asiakkaan saldoon, kun saldo on käytössä.
- Päättyvän tilauksen voi jatkaa samassa ikkunassa ennen maksua.
- Lopuksi saat kuitin.
- Kassatilin voi määrittää tuoteryhmittäin kohdassa **Asetukset → Tilit**.

Rahamäärän pitää kattaa valitut rivit kokonaan. Ilmoitusvarauksen maksu kirjataan, kun siitä on ensin tehty lasku nykyisessä TaikaTilauksessa.

### Suoritukset

- Suorituksen voi lisätä käsin, liittää laskuun, jakaa usealle laskulle, hyvittää ja poistaa.
- Liikasuorituksen voi siirtää asiakkaan saldoon tai kirjata palautettavaksi, kun toiminnot ovat käytössä.
- Kun maksu jää alle laskun summan, loppuosan voi jättää avoimeksi tai kirjata oikaisuksi tai luottotappioksi.
- **Etsi asiakas** ehdottaa maksajaa, kun suorituksen viitenumero ei osu mihinkään laskuun.

### Laskut

- Laskulla on painikkeet **Hyvitä lasku**, **Kopioi lasku** ja **Kopioi ilman maksajaa**.
- Yksittäisestä laskutuspyynnöstä voi tehdä laskun heti painikkeella **Tee lasku**.
- Laskujen haku näyttää tuloksista yhteenvedon laskun muodon ja tilan mukaan. Hyvitetyt laskut ja hyvityslaskut ovat eri tiloissa, ja niiden välillä on linkit.
- Laskuyhteenvedoissa voi valita vapaan päivävälin, ja kaavion saa päivittäin, viikoittain, kuukausittain tai vuosittain.

### Tilauksen katkaisu laskuineen

- **Katkaise maksamaton tilaus** katkaisee tilauksen ja hyvittää maksamattomat laskut. Toimitetuista lehdistä voi tehdä samalla laskun.
- **Katkaise maksettu tilaus** siirtää käyttämättömän osuuden asiakkaan saldoon tai tekee siitä palautuslaskun, kun toiminnot ovat käytössä.

:::info Käyttöönotto

Tilauslaskujen laskutusajo, laskujen sähköpostilähetys ja maksumuistutukset otetaan uudessa TaikaTilauksessa käyttöön asiakas kerrallaan. Ilmoituslaskut luodaan toistaiseksi nykyisessä TaikaTilauksessa.

:::

## Muista minut -kirjautuminen

Kirjautumissivulla on valinta **Muista minut** sekä nykyisessä että uudessa TaikaTilauksessa. Kun valitset sen, pysyt kirjautuneena samassa selaimessa 30 päivää, vaikka suljet selaimen välillä.

- 30 päivää lasketaan kirjautumisesta. Sen jälkeen kirjaudut uudelleen salasanalla.
- Valinta koskee vain sitä selainta ja sitä TaikaTilauksen versiota, jossa teit sen.
- **Kirjaudu ulos** lopettaa muistamisen siinä selaimessa. Myös salasanan tai tunnistautumistavan vaihto lopettaa sen.
- Älä käytä valintaa yhteiskäyttöisellä tietokoneella.

## Uusi TaikaTilaus: kirjautumiskoodi 30 päivän välein

Uudessa TaikaTilauksessa kaksivaiheinen tunnistautuminen (MFA) on nyt käytössä kaikilla käyttäjillä. Salasanan lisäksi kysytään kertakäyttöinen koodi, joten pelkkä vuotanut tai arvattu salasana ei riitä kirjautumiseen.

- Koodi kysytään samassa selaimessa **30 päivän välein**, ei jokaisella kirjautumisella.
- Koodi tulee **sähköpostiisi** osoitteesta noreply@taikatilaus.fi ja on voimassa 30 minuuttia. Sinun ei tarvitse ottaa mitään käyttöön etukäteen.
- Jos käytät **Authenticator-sovellusta**, saat koodin edelleen siitä.
- Koodi kysytään myös, kun siirryt nykyisestä TaikaTilauksesta uuteen.
- Kun valitset samalla **Muista minut**, annat salasanan ja koodin vain kerran 30 päivässä.

Nykyisessä TaikaTilauksessa kaksivaiheinen tunnistautuminen on edelleen käyttäjäkohtainen valinta.

:::info Tarkista sähköpostiosoitteet

Koodi lähetetään käyttäjätilin sähköpostiosoitteeseen, joten osoitteen pitää olla käyttäjän oma ja toimiva. Pääkäyttäjä voi korjata osoitteen nykyisen TaikaTilauksen kohdassa **Asetukset → Käyttäjätilit**. Jos koodia ei näy, tarkista ensin roskapostikansio. Koodin voi saada myös Authenticator-sovelluksesta, joka otetaan käyttöön nykyisessä TaikaTilauksessa.

:::

Katso [kaksivaiheisen tunnistautumisen pikaohje](/docs/pikaohjeet/kaksivaiheinen-tunnistautuminen) ja [Käyttäjätilit-ohje](/docs/ohjeet/asetukset/kayttajatilit).

### Unohditko salasanan?

Uuden TaikaTilauksen kirjautumissivulta voi nyt tilata sähköpostiin linkin, jolla salasanan vaihtaa itse. Linkki on voimassa 60 minuuttia ja toimii kerran. Uusi salasana on käytössä myös nykyisessä TaikaTilauksessa.

## Uusi TaikaTilaus: asiakkaat

- **Avainsanat:** asiakkaille voi lisätä vapaita avainsanoja, esimerkiksi *Messut 2026*, ja hakea asiakkaita niillä.
- **Ryhmät:** asiakasryhmällä on nyt vain nimi. Ryhmiä hallitaan Asiakkaat-listan **Ryhmät**-painikkeesta.
- **Yhteydenotot:** asiakaskortille kirjataan asiakkaan yhteydenotot kanavan ja aiheen mukaan. Kun annat ajan kohtaan **Tehtävä viimeistään**, saat muistutuksen etusivulle.
- **Viestit:** asiakaskortin uusi välilehti näyttää asiakkaalle lähetetyt viestit ja laskut.
- **Hakuehdot:** uusia ehtoja ovat *Ei ala* ja *Ei ole*, postinumeroiden *Välillä* sekä **Useita tilauksia**, joka löytyy myös Tilaukset-listalta.

## Uusi TaikaTilaus: tilaukset ja ilmoitukset

- **Jatka tilausta** luo yksittäiselle tilaukselle seuraavan jakson suoraan tilauslomakkeelta.
- Tilaukselle voi antaa **jatkuvan alennusprosentin**. Kentän saa näkyviin yleisasetuksista.
- Ilmoitusvarauksen voi kopioida myös toiselle asiakkaalle.
- **Avoimuusilmoituksen lyhyt osoite:** poliittisen mainoksen avoimuusilmoituksella on lyhyt osoite, esimerkiksi `app.taikatilaus.fi/a/k7m4q`. Se näkyy varauksen rivillä **Osoite mainokseen** jo ennen julkaisua, ja se on myös QR-koodissa ja mainokseen painettavassa merkinnässä. Julkaistun ilmoituksen kohdalla näkyy, montako kertaa osoite on avattu. Katso [ohje](/docs/uusi_versio/Ilmoitukset/ilmoitusvaraus#lyhyt-osoite-mainokseen).
- **Yksi avoimuusilmoitus sarjalle:** saman myynnin poliittiset varaukset, joilla on sama yksilöivä tunnus, saavat yhteisen avoimuusilmoituksen. Siinä ovat kaikki julkaisupäivät ja koko sarjan hinta, mainostaja täyttää lomakkeen kerran, ja sarjalla on sama osoite ja QR-koodi. Katso [ohje](/docs/uusi_versio/Ilmoitukset/ilmoitusvaraus#sama-mainos-usealla-varauksella).

## Uusi TaikaTilaus: tilaustulojen jaksotus

Raportti **Tilaustulojen jaksotus** kertoo kuukausittain, paljonko tilausmyynnistä kuuluu kuukauden tuotoiksi ja paljonko on siirtovelkaa. Kun kuukausi suljetaan, sen luvut eivät enää muutu, vaan myöhemmät korjaukset kirjautuvat ensimmäiselle avoimelle kuukaudelle. Katso [raportin ohje](/docs/uusi_versio/Raportit/kaikki-raportit/tilaus#tilaustulojen-jaksotus).

## Nykyinen TaikaTilaus

- **Orbyt:** laskun Lähetys-riviltä voi avata PDF-tiedoston, joka lähetettiin Orbytiin.
- **Avoimuusilmoituksen lyhyt osoite:** poliittisen mainoksen merkintään ja QR-koodiin tulee lyhyt osoite, joka on muotoa lehden osoite, `/a/` ja varausnumero. Osoite näkyy varauksella jo ennen julkaisua. Katso [ohje](/docs/ohjeet/ilmoitustenhallinta/avoimuusilmoitus).
- **Yksi avoimuusilmoitus sarjalle:** kun sama poliittinen mainos julkaistaan useaan kertaan, saman myynnin varaukset, joilla on sama yksilöivä tunnus, saavat yhteisen avoimuusilmoituksen, osoitteen ja QR-koodin. Katso [ohje](/docs/ohjeet/ilmoitustenhallinta/avoimuusilmoitus#sama-mainos-usealla-varauksella).
- **Myyntituotteet:** myyntituotteen voi kopioida uuden tuotteen pohjaksi.
- **Jaksotus- ja siirtovelkaraportti** varoittaa, jos julkaisukalenteri ei kata tilausjaksoja. Puuttuvat julkaisut voi luoda raportilta edellisen vuoden mukaan.
- **OmaIlmoitus:** ostetun ilmoituksen voi asettaa hyväksyttäväksi automaattisesti ostohetkellä. Perhe- ja surukiitosilmoitusten kuvia voi lisätä ja poistaa asetuksissa.

## Korjauksia

- Stripe-tilauksen vahvistus lähtee, vaikka asiakas ei palaisi maksun jälkeen tilauslomakkeelle.
- Laskun ALV-erittely on oikein myös silloin, kun laskulla käytetään asiakkaan saldoa.
- Kestojatkon raportti huomioi tilauksen jatkuvan alennusprosentin.
- **Laskutetut erillistuotteet** -raportti näyttää ja summaa vain erillistuotteiden rivit.
- **Avoimet laskut** -raportilla ei enää näy nollalaskuja.
