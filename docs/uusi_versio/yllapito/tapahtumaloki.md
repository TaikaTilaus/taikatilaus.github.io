---
sidebar_position: 3
title: Tapahtumaloki
description: Uusi TaikaTilaus – Tapahtumaloki.
kayttoliittyma: uusi
---

# Tapahtumaloki

Avaa **Ylläpito → Tapahtumaloki**, kun haluat nähdä, mitä yrityksen tiedoille on tehty ja kuka on kirjautunut. Tapahtumaloki näkyy vain pääkäyttäjille.

Lista kokoaa yhteen paikkaan kolmenlaisia tapahtumia:

| Lähde | Mitä näkyy |
|---|---|
| **Asiakas**, **Tilaus**, **Lasku**, **Ilmoitus** ja **Asetukset** | Tietojen muutokset: mitä muutettiin, vanha ja uusi arvo, kuka muutti ja mistä. **Asetukset** sisältää Laskun tulostus -sivun muutokset. Tilaus-lähde näkyy vain tilausten käyttöön otetussa sovelluksessa ja Ilmoitus-lähde vain ilmoitusten käytössä. |
| **Palvelut-lomake** | Tilauslomakkeen vaiheet ja virheet, esimerkiksi "Tilauslomake: Maksuun siirtyminen". Rivin napsautus avaa koko käynnin vaiheittain. Valmis tilaus näkyy vihreänä. |
| **Kirjautuminen** | Kirjautumiset sovellukseen, verkkosivuille ja OmaPalveluun. |

## Hakuehdot

- **Alkaen** ja **Päättyen:** oletuksena kuluva päivä. **Edellinen päivä** ja **Seuraava päivä** siirtävät aikaväliä.
- **Tapahtuma:** hakee listan Tapahtuma-sarakkeen tekstistä, esimerkiksi "Tilaus 123: Alkupäivä".
- **Asiakas:** asiakasnumero tai osa nimestä.
- **Käyttäjä:** muutoksen tekijä tai kirjautumistunnus. Palvelut-lomakkeen tapahtumilla ei ole käyttäjää.
- **Tiedot:** hakee vanhan ja uuden arvon, viestin tai virheen tekstistä.
- **Lähteet:** valitse, mitkä lähteet näytetään.
- **Vain ongelmat:** näyttää Palvelut-lomakkeen virheet ja varoitukset sekä epäonnistuneet kirjautumiset. Muutoksilla ei ole ongelmia, joten ne jäävät pois.
- **Näytä selain, IP, sessionID:** lisää listaan nämä sarakkeet.
- **Tyhjennä hakuehdot** palauttaa oletukset.

## Lista

- Uusin tapahtuma on ylimpänä, ja sivulla on 200 riviä.
- Jokaisesta lähteestä haetaan enintään 2 000 uusinta riviä. Lista kertoo, jos raja katkaisi tulokset. Rajaa silloin aikaväliä tai lisää hakuehtoja.
- Asiakkaan nimi avaa asiakaskortin uuteen välilehteen.
- Virheet ja varoitukset on korostettu väreillä.
- Asiakkaan omat muutokset näkyvät myös asiakaskortin **Muutosloki**-välilehdellä.
