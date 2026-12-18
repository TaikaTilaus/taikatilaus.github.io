---
sidebar_position: 13
title: Laskut
---

# Laskut

## Laskujen tiedot

[Asiakaskortin](./index.md) oikealla puolella olevassa **Laskut**-osiossa näet asiakkaan laskut. Osiossa näkyvät laskut, joissa asiakas on maksajana. Poistettuja laskuja ei näytetä. Jos asiakkaalla ei ole laskuja, näkyy teksti *Ei laskuja*.

Lista näyttää enintään 50 uusinta laskua, uusin ylimpänä. Otsikon vieressä oleva numero kertoo näytettyjen laskujen määrän. Jos laskuja on enemmän, löydät kaikki asiakkaan laskut [**Laskujen haussa**](/docs/uusi_versio/Laskut/laskujen-haku).

Sarakkeen nimi on **Tilaus**, kun käytössä ovat vain tilaukset, **Varaus**, kun käytössä ovat vain ilmoitukset, ja **Tilaus / varaus**, kun molemmat ovat käytössä. Taulukko vierittyy sivusuunnassa kapealla näytöllä.

| Sarake | Sisältö |
|---|---|
| **Kynä** | Napsauta kynäkuvaketta, niin lasku avautuu muokattavaksi. |
| **Laskunro** | Laskun numero. Luonnoksella, jolla ei ole vielä numeroa, näkyy laskun sisäinen tunniste. |
| **Tilaus / varaus** | Laskun tilaus- ja varausnumerot linkkeinä. Pakettimyynnin laskulla näkyy myynti. Napsauta numeroa avataksesi tilauksen, varauksen tai myynnin muokkaussivun. Koontilaskulla voi olla useita tilauksia. |
| **Pvm** | Laskun päivämäärä. |
| **Eräpäivä** | Laskun eräpäivä. |
| **Summa** | Laskun summa. |
| **Tila** | Laskun tila (ks. [Laskun tila](#laskun-tila)). |

## Laskun tila

**Laskun tila.** Tila näkyy värillisenä merkkinä:

| Merkki | Merkitys |
|---|---|
| **Maksettu (vihreä)** | Lasku on maksettu. |
| **Avoin (keltainen)** | Lasku on maksamatta, mutta eräpäivä ei ole vielä mennyt. |
| **Erääntynyt (punainen)** | Lasku on maksamatta ja eräpäivä on mennyt. |
| **Hyvitys (vaaleansininen)** | Hyvityslasku tai hyvitetty lasku. |
| **Luonnos (harmaa)** | Lasku on luonnos, jolla ei ole vielä laskunumeroa. |

Avaa [laskun tiedot](../../Laskut/lasku.md) napsauttamalla laskurivia tai kynäkuvaketta.

**Pitkä lista.** Lista näyttää ensin 10 uusinta laskua. Napsauta *Näytä kaikki N laskua,* niin näet kaikki ladatut. *Näytä vähemmän* palauttaa listan lyhyeksi.

![Asiakkaan laskut asiakaskortilla](/img/versio2/asiakas-lasku.png)

## Lisää kassamaksu

**Laskut**-laatikon **Lisää kassamaksu** -painikkeella kirjaat konttorin kassaan maksetun summan.

1. Valitse maksettavat avoimet laskut ja laskuttamattomat laskutuspyynnöt. Näkyvissä ovat vain rivit, joissa asiakas on maksaja.
2. Tarkista kassa- tai pankkitili. Jos asetuksissa on määrittetty kassatilit tuoteryhmittäin, tili määräytyy tuoteryhmän mukaan.
3. Tarkista rahamäärä, kirjauspäivä ja maksupäivä. Rahamääräksi täytetään valittujen rivien yhteissumma.
4. Vahvista maksu. Laskutuspyynnöistä luodaan ensin lasku. Ylimenevän osan voi kirjata saldoon valinnalla **Lisää saldoon**, jos saldo-ominaisuus on käytössä. Maksetun laskun kuitti ladataan automaattisesti.

Maksettavina ovat myös ilmoitusvarausten laskuttamattomat laskutuspyynnöt, joiden maksaja on asiakas. Maksaja on myynnin asiakas, ja jos varauksella on eri maksaja tai asiakkaan kortilla on laskutusosoite toisesta asiakkaasta, maksaja on tämä. 

Ikkunassa on **Tuote**-sarake, ja ilmoituspyynnön kassatili on lehden tili, jos lehdelle on valittu kassatili. Pyynnöt, joiden summa on 0 € tai alle, eivät näy. Jos laskua ei voi luoda, rivi on harmaa ja syy näkyy rivillä. Myyntipaketin pakettihinnan pyynnöt ovat harmaina, koska niiden laskun luonti tehdään toistaiseksi vanhassa TaikaTilauksessa.

**Puuttuuko ilmoitus listalta? Ei laskutusta -varaukset (N)** ikkunan maksettavien rivien alla kertoo varauksista, joita ei voi maksaa, koska niiden laskutustapa on *Ei laskutusta*. Osio on oletuksena kiinni ja aukeaa itsestään, kun maksettavaa ei ole. Se näyttää 10 uusinta varausta, joiden alkupäivä on enintään 60 päivää sitten tai myöhemmin. Varauksia ei voi valita. Avaa varaus linkistä ja vaihda laskutustavaksi *Ilmoitus laskutetaan julkaisun jälkeen*, niin siitä syntyy laskutuspyyntö ja sen voi maksaa.