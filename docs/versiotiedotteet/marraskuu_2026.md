---
sidebar_position: 1
description: Uudistuksia TaikaTilaus-tuotteeseen 1.10.-30.11.2026 välisenä aikana
image: /img/social.png
keywords: [versiotiedote, OmaIlmoitus, Planner, yhteislehti, IlmoitusStudio, alennukset, kestojatko, hinnanmuutos, laskujen haku, Orbyt, Stripe, StripeGateway, maksumuuri, jakelupalaute, haut, viestit, Excel-tuonti]
---

# Loka–marraskuu 2026

Uudistuksia TaikaTilaus-tuotteeseen 1.10.–30.11.2026 välisenä aikana.

> Kysy tarkemmin yksittäisten toiminnallisuuksien käyttöönotosta [tuestamme](https://taikatilaus.freshdesk.com/).

## Uusi hinta

- Tilaustuotteiden listassa näkyvät uuden hinnaston **aktivoitumispäivä** ja uusi hinta. Uuden hinnan voi antaa nyt myös verollisena.

![Tilaustuotteiden listan sarakkeet hinnaston aktivoitumisp?iv?lle sek? uudelle verottomalle ja verolliselle hinnalle](/img/versiotiedotteet/uusi-hinta2.png)

- **Kestojatko** käyttää uutta hintaa, kun uusi tilausjakso alkaa hinnaston aktivointipäivänä tai sen jälkeen. Esikatselu korostaa uuden hinnaston rivit. Katso [kestojatko-ohje](/docs/ohjeet/tilaustenhallinta/kestojatko).

![Kestojatkon esikatselu, jossa uuden hinnaston hinnalla jatkettava tilaus on korostettu keltaisella](/img/versiotiedotteet/uusi-hinta3.png)

## IlmoitusStudio ja ilmoitusmyynti

- IlmoitusStudion etusivu avautuu huomattavasti nopeammin. Lista näyttää ensin 500 uusinta varausta.
- Kun tallennetun varauksen julkaisu vaihdetaan, hinta säilyy, aineisto siirtyy uuden julkaisun kansioon ja muutos välittyy Planneriin.
- **Asiakasalennuksen** voi valita, vaihtaa tai poistaa ilmoitusvarauksella, kun ilmoitusten alennukset ovat käytössä.
- Euromääräinen alennus näkyy laskulla omana rivinään.
- Ilmoitusvarauksen **Laskun maksaja** -kortilla näkyy osoite, johon sähköpostilasku lähtee.
- Uusi raportti **Ilmoitusmyynti julkaisuittain** näyttää verottoman ja verollisen myynnin kanavittain ja julkaisuittain valitulta aikaväliltä.

![Ilmoitusmyynti julkaisuittain -raportin hakuehdot ja veroton sek? verollinen myynti kanavittain ja julkaisuittain](/img/versiotiedotteet/ilmoitusmyynti-julkaisuttain.png)

## Yksi ilmoitusvaraus useaan lehteen

- Samana päivänä ilmestyvien lehtien **yhteislehti-ilmoitus** voidaan hoitaa yhdellä ilmoitusvarauksella. Varaus näkyy IlmoitusStudiossa kaikkien siihen kuuluvien lehtien haussa ja siirtyy Planneriin jokaisen lehden aineistoon samalla PDF-tiedostolla. Yhteislehdet määritellään asetuksissa kanavien yhteydessä.

## Tilauslomake
- Alennussäännöt ovat käytettävissä myös tilauksissa ja tilauslomakkeelle voi antaa alennuskoodin.
- Tilausvahvistuksessa näkyvät alkuperäinen hinta, alennus ja hinta alennuksen jälkeen.
- **Karenssi** estää uusille asiakkaille tarkoitetun tarjouksen tilaamisen myös kirjautumatta (tunnistus sähköpostiosoitteella) ja kuponkituotteella.

## Asiakkaat, haut ja viestit

- **Haut**-sivulla on uusi **Markkinointikielto**-ehto ja valinta **Poista tuplakontaktit**.

![Haut-sivun Markkinointikielto-ehto ja Poista tuplakontaktit -valinta korostettuina](/img/versiotiedotteet/haut.png)

- Virheeseen jääneen sähköpostin voi lähettää uudelleen viestilistasta. Esikatselusta voi lähettää kopion, jonka vastaanottajaa ja otsikkoa voi muuttaa.
- Kontaktin tallennus varoittaa tuntemattomasta pakotetusta nippunumerosta.
- Asiakaskortin sähköpostiosoitteen päällekkäisyystarkistus ei enää huomioi kokonaan poistettuja kontakteja.

## Postitus
- Postitusten luonnin yhteenveto näyttää valitun lehden ja päivän irtonumeroiden määrän sekä varoituksen virheellisistä riveistä, esimerkiksi ylimääräisestä välilyönnistä tai tuntemattomasta lehden nimestä. Varoitus ei estä postituksen luontia.

![Postitusten luonnin yhteenveto, jossa n?kyv?t irtonumeroiden m??r? ja varoitukset lehden nimen ylim??r?isest? v?lily?nnist? ja tuntemattomasta lehden nimest?](/img/versiotiedotteet/irtonumerot3.png)

- Irtonumerot tallentuvat asetuksissa myös virheiden kanssa, ja virheelliset rivit näytetään tallennuksen jälkeen.

![Irtonumeroiden asetukset ja tallennuksen j?lkeinen ilmoitus virheellisist? riveist? sek? niiden korjausohjeet](/img/versiotiedotteet/irtonumerot2.png)

- Kontaktin tallennus varoittaa tuntemattomasta pakotetusta nippunumerosta.

## Laskutus ja maksut

**Laskut**

- Laskujen haku on nopeampi.
- **Laskujen luonti** -sivulle on lisätty **Toimitustapa**-hakuehto, joten yhden lähetyskanavan laskut voi muodostaa kerralla.

![Laskujen luonti -sivun Toimitustapa-hakuehto, jossa on valittuna verkkolasku](/img/versiotiedotteet/toimitustapa.png)

- Laskua, jolta puuttuu maksajan nimi, ei voi luoda eikä lähettää.
- Maksajan haku ja uusi maksaja päivittävät laskulle myös Y-tunnuksen.

**Orbyt**

- Lähetyshistoriassa näkyy, milloin Orbyt vastaanotti aineiston ja Orbytin poikkeamalistalle siirretty lasku näkyy pysäytettynä.

Katso [Orbyt-ohje](/docs/ohjeet/integraatiot/orbyt).

**Stripe**

- Stripe-toiminnot kulkevat StripeGatewayn kautta, ja tuotteen Stripe-tuoteavain ja kuponki asetetaan siellä.

Katso [Stripe-ohje](/docs/ohjeet/integraatiot/stripe#stripegateway).

## Maksumuuri ja kirjautuminen

- Maksumuurin asetukset löytyvät nyt **Tilausten hallinta** -asetusten Digilehti-osiosta.

![Tilausten hallinnan Digilehti-osio, jossa ovat maksumuurin kirjautumissivu, paluuosoitteet ja testikoodit](/img/versiotiedotteet/digilehti.png)

- Maksumuurin paluutiedoissa on uusi pysyvä **KayttajatunnusID** analytiikkaa varten, ja kirjautuminen sekä tilauslomake välittävät myös **p5**-parametrin.
- Tietoturvaa on vahvistettu hakukenttien ja rajapintojen käsittelyssä.

## Uusi TaikaTilaus

Linkki uuteen käyttöliittymään on avattu käyttöön asiakas kerrallaan. Kun se on käytössä, linkki löytyy **Omat tiedot** -valikosta. Katso [uuden version ohjeet](/docs/uusi_versio/yleista).

![Omat tiedot -valikon TaikaTilaus (uusi) -linkki korostettuna](/img/versiotiedotteet/taikatilaus-uusi.png)

## Asetukset on järjestetty uudelleen

Asetukset löytyvät nyt aihepiireittäin, ja **Ylläpito**-välilehti on poistettu.

![Asetusten aihepiireitt?in j?rjestetyt v?lilehdet ja Tuotteet & Julkaisut -ryhm?n alav?lilehdet](/img/versiotiedotteet/asetukset.png)

- Uudet välilehdet **Tilausten hallinta** ja **Ilmoitusten hallinta** kokoavat tilausten ja ilmoitusmyynnin asetukset. Esimerkiksi **Poliittinen mainonta (TTPA)** löytyy nyt Ilmoitusten hallinnasta.

![Tilausten hallinta -v?lilehden K?ytt??notto- ja Tilausn?ytt?-asetukset sek? merkint? p??k?ytt?j?n muokkausoikeudesta](/img/versiotiedotteet/tilausten-hallinta.png)

![Ilmoitusten hallinta -v?lilehden k?ytt??noton, integraatioiden ja ilmoitusvarauslomakkeen asetukset](/img/versiotiedotteet/ilmoitusten-hallinta.png)

- Kontaktikortin ja asiakashaun asetukset ovat **Asiakastiedot**-välilehdellä, jonka näkee nyt vain pääkäyttäjä.

![Asiakastiedot-v?lilehden etusivun asiakashaun ja kontaktikortin asetukset sek? merkint? p??k?ytt?j?n muokkausoikeudesta](/img/versiotiedotteet/asetukset2.png)

- **Laskutussäännöt** on Laskut-ryhmän oma alavälilehti, ja **Postitus- ja painoaineisto** on Postitus-ryhmässä.

![Postitus-ryhm?n Postitus- ja painoaineisto -alav?lilehti, jossa ovat k?ytt??noton, niputuksen ja painoaineistojen asetukset](/img/versiotiedotteet/postitus-ja-painoainestot.png)

- Asetusten ohjetekstit ovat selkeämmät, ja merkinnät kertovat, mitkä asetukset näkyvät vain pääkäyttäjälle.

## Korjauksia

- Saman asiakasnumeron tuplakontaktien yhdistäminen toimii.
- Huomautusmaksun automaattikuittaus ei enää hyvitä osamaksettua laskua toiseen kertaan.
- Hyvityslaskun saldotiliöinti säilyttää asiakkaan, joten käytetty saldo palautuu asiakaskortille.
- Suoritusten käsintuonnissa tyhjä viite ei enää kohdistu laskulle.
- Julkaisun poisto onnistuu, vaikka julkaisulla on tyhjiä varauspaikkoja.

**Stripe**

- Stripe-maksusta syntyy nyt suoritus, joten maksu näkyy suorituspäiväkirjalla.
- Samasta maksusta ei voi enää syntyä kahta laskua.
- Tilauksen peruutus kohdistuu oikealle tilausjaksolle.