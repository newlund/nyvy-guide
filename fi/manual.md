---
layout: default
title: Käyttöohje
lang: fi
---

# Käyttöohje

<p class="lead">Kaikki, mitä tarvitset Nyvyn käytön aloittamiseen ja sen parhaaseen hyödyntämiseen.</p>

**Sisältö:** [Aloitus](#getting-started) · [Kaukosäädin](#remote) · [Suora TV](#live-tv) · [TV-opas ja catch-up](#tv-guide) · [Elokuvat ja sarjat](#films-series) · [Ääni ja tekstitys](#audio-subtitles) · [Haku, suosikit ja järjestys](#search) · [Asetukset](#settings) · [Usein kysytyt kysymykset](#faq)

## Aloitus {#getting-started}

![Aloitus](../assets/screens/fi/login.jpg)

Nyvy on mediasoitin IPTV:lle ja Jellyfinille. Sovellus ei itse sisällä kanavia, elokuvia eikä sarjoja. Tarvitset tilauksen IPTV-palveluntarjoajalta, oman Jellyfin-palvelimen tai molemmat.

### Kirjautuminen

Kun käynnistät Nyvyn ensimmäisen kerran, valitse välilehti:

| Välilehti | Mitä täytät | Mitä saat |
|---|---|---|
| **IPTV** | Palveluntarjoajalta saamasi osoite tai linkki sekä käyttäjätunnus ja salasana, jos sait ne | Suora TV ja TV-opas. Käyttäjätunnuksella ja salasanalla yleensä myös catch-up, elokuvat ja sarjat |
| **Jellyfin** | Palvelimesi osoite sekä käyttäjätunnus ja salasana tai Quick Connect -koodi | Elokuvat ja sarjat palvelimelta |

Kirjautumisen jälkeen Nyvy lataa valikoiman ja TV-oppaan. Ensimmäisellä kerralla se voi kestää minuutin, sen jälkeen se on nopeaa. Kun käynnistät Nyvyn, valikoima ja opas päivittyvät automaattisesti, jos ne ovat yli 12 tuntia vanhoja, ja voit aina päivittää ne itse kohdassa *Asetukset → Tili*.

Haluatko ensin katsella ympärillesi? Valitse *Ohita toistaiseksi*. Voit lisätä palveluntarjoajan myöhemmin kohdassa *Asetukset → Tili → Lisää palveluntarjoaja*.

### IPTV

Kirjoita tiedot, jotka sait palveluntarjoajalta. Nyvy selvittää itse, millainen tili on:

- **Osoite, käyttäjätunnus ja salasana:** täytä kaikki kolme kenttää.
- **Vain linkki:** kirjoita linkki osoitekenttään ja jätä käyttäjätunnus ja salasana tyhjiksi. Jos linkki sisältää jo kirjautumistiedot, Nyvy käyttää niitä, joten saat elokuvat ja sarjat, kun palveluntarjoajalla on niitä.

Jos linkki on tavallinen M3U-soittolista, saat suoran TV:n, TV-oppaan, suosikit ja haun, mutta et elokuvia etkä sarjoja.

### Jellyfin

Nyvy näyttää elokuvat ja sarjat omalta Jellyfin-palvelimeltasi, jonka version on oltava 10.9 tai uudempi. Television on saatava yhteys palvelimeen.

- **Quick Connect:** valitse *Quick Connect*, niin Nyvy näyttää koodin. Avaa käyttäjävalikko Jellyfin-sovelluksessa, johon olet jo kirjautunut, valitse Quick Connect ja anna koodi. Näin sinun ei tarvitse kirjoittaa salasanaa kaukosäätimellä.
- **Sama kaikkialla:** suosikit, katsotut ja kohdat, joihin jäit, tallentuvat palvelimelle ja näkyvät myös muissa Jellyfin-sovelluksissasi.
- **Ääni ja kuva, joita televisio ei pysty toistamaan:** Nyvy pyytää palvelinta muuntamaan elokuvan, jos käyttäjälläsi on siihen lupa. Ensimmäisellä kerralla palvelimen muuntaman elokuvan käynnistyminen voi kestää pienellä palvelimella jopa noin minuutin.

Jellyfinin suoraa TV:tä ja musiikkia ei näytetä Nyvyssä.

### Useita tilejä

Sinulla voi olla useita tilejä samaan aikaan, esimerkiksi IPTV-palveluntarjoaja ja Jellyfin-palvelin. Lisää tilejä kohdassa *Asetukset → Tili → Lisää palveluntarjoaja* ja anna niille halutessasi nimet.

- **Luetteloissa** jokaisella tilillä on oma otsikko, jonka alla ovat sen luokat. OK otsikon kohdalla sulkee tai avaa sen.
- **Haussa ja kohdassa Suosikit** näet, miltä tililtä nimike on.
- **Kanavanumerot** ja kanavanvaihto pysyvät sillä tilillä, jota katsot.

## Kaukosäädin {#remote}

| Painike | Toiminto |
|---|---|
| Nuolet ja OK | Liiku ja valitse |
| Takaisin | Palaa. Sivuvalikossa: sulje Nyvy |
| Punainen · Vihreä · Keltainen | Pikavalinnat (katso alta) |
| CH+ / CH− | Vaihda kanavaa · selaa listoja |
| Toisto/tauko | Pysäytä ja jatka |
| Pikakelaus | Siirry 60 sekuntia |
| Info | Näytä tietopalkki (suora TV) |
| Numerot | Siirry suoraan kanavanumeroon |

Myös Magic Remote toimii: osoita korostaaksesi, napsauta valitaksesi ja vieritä rullalla.

**Ei värinäppäimiä kaukosäätimessä?** Monessa Magic Remotessa niitä ei ole, etkä tarvitse niitä: kaikki toimii näytön painikkeilla. ☆ *Suosikki* löytyy elokuvien ja sarjojen tietosivulta, kanavalistan oikealta puolelta (paina oikealle) ja tietopalkista koko näytöllä. *Lajittelu* on listojen yläreunassa, ja *Ääni ja tekstitys* sekä *Edellinen kanava* tietopalkissa. Jos haluat silti käyttää pikavalintoja, paina kaukosäätimen **123**-painiketta: näytölle tulee paneeli, jossa on värinäppäimet. Punainen: suosikki · Vihreä: lajittelu, tai ääni ja tekstitys katsellessa · Keltainen: edellinen kanava.

### Mitä Takaisin tekee

| Missä olet | Takaisin |
|---|---|
| Sivuvalikko | Kysyy, haluatko lopettaa Nyvyn |
| Lista kohdassa *Suora TV*, *Elokuvat* tai *Sarjat* | Ensin luokkiin, sitten sivuvalikkoon |
| Haku tai asetukset | Sivuvalikkoon |
| Elokuvan tai sarjan tietosivu | Takaisin listaan |
| Elokuva tai jakso toistossa | Piilottaa ensin kelauspalkin ja painikkeet; seuraava painallus lopettaa. Nyvy muistaa, mihin jäit |
| Suora TV koko näytöllä | Järjestyksessä: tyhjentää kesken olevan kanavanumeron, poistuu painikeriviltä, piilottaa tietopalkin, poistuu koko näytöltä |
| Kanavalista tai *Ääni ja tekstitys* on auki | Sulkee sen |
| Valintaikkuna, esimerkiksi PIN-koodi | Sulkee sen muuttamatta mitään |

## Suora TV {#live-tv}

![Suora TV](../assets/screens/fi/live.jpg)
![Suora TV](../assets/screens/fi/live-fullscreen.jpg)
![Suora TV](../assets/screens/fi/channel-list.jpg)

- **Valitse kanava:** vasemmalla ovat luokat, keskellä kanavat ja meneillään oleva ohjelma. OK toistaa kanavan esikatselussa, ja uusi OK avaa koko näytön.
- **Koko näytöllä:**
  - Ylös/alas tai CH+/CH− vaihtavat kanavaa.
  - OK valitsee tietopalkin painikkeet: *Kanavat*, *Ääni ja tekstitys*, ☆ *Suosikki*, *Edellinen kanava*, kanava ylös/alas ja *Takaisin*. Vasen/oikea siirtää niiden välillä, OK valitsee.
  - Vasen/oikea tai Info näyttävät tietopalkin (nyt ja seuraavaksi).
  - Numerot vievät kanavanumeroon.
  - Takaisin piilottaa ensin tietopalkin; poistu koko näytöltä painamalla Takaisin uudelleen.

### Lisää suorasta TV:stä

- **Esikatselu:** OK listan kanavalla toistaa sen oikeanpuoleisessa ruudussa; uusi OK avaa koko näytön. Takaisin koko näytöltä vie listaan, ja esikatselu jatkuu.
- **Kanavan vaihto koko näytöllä:** paina OK ja valitse *Kanavat*, niin kanavalista avautuu kuvan päälle.
- **Kanavanumerot:** näppäile numerot kaukosäätimellä. Nyvy vaihtaa kanavan hetken kuluttua.
- **Edellinen kanava:** tietopalkin painike vie takaisin kanavalle, jota katsoit aiemmin.
- **Merkinnät:** ↺ tarkoittaa, että kanavalla on catch-up. Ohjelman alla oleva viiva näyttää, kuinka pitkällä se on. Oikeanpuoleisessa ruudussa *Catch-up · 2 päivää* kertoo, kuinka kauas taaksepäin arkisto ulottuu.
- **Lajittelu laadun mukaan:** Nyvy lukee HD:n ja 4K:n kanavien nimistä, joten parhaat kanavat tulevat ensin.

## TV-opas ja catch-up {#tv-guide}

![TV-opas ja catch-up](../assets/screens/fi/guide.jpg)

- **TV-opas** näyttää kaikkien kanavien ohjelmat ruudukossa, jossa on "nyt"-viiva. OK meneillään olevan ohjelman kohdalla avaa kanavan.
- **Catch-up:** kanavilla, joissa on ↺, on arkisto palveluntarjoajalla. Niissä voit selata opasta taaksepäin, aloittaa jo lähetetyn ohjelman ja siirtyä siinä.

### Liikkuminen oppaassa

- Ylös/alas vaihtaa kanavaa, ja CH+/CH− selaa sivun kerrallaan.
- Vasen/oikea liikkuu ajassa ohjelma kerrallaan. Eteenpäin opas ulottuu kolmen päivän päähän. Taaksepäin pääsee vain catch-up-kanavilla, niin pitkälle kuin arkisto ulottuu.
- OK parhaillaan menevässä ohjelmassa avaa kanavan koko näytölle. Tulevassa ohjelmassa Nyvy kertoo, milloin se alkaa, esimerkiksi *Alkaa klo 21:00*.

### Jo esitetyn ohjelman katsominen

1. Avaa *TV-opas* ja valitse kanava, jossa on merkintä ↺.
2. Paina vasemmalle, kunnes pääset ohjelmaan. Jälkikäteen katsottavat ohjelmat on merkitty ↺, ja tiedoissa lukee *Catch-up: katso alusta painamalla OK*.
3. Paina OK. Ohjelma alkaa alusta.
4. Kelaa vasemmalle/oikealle (kokonainen minuutti painallusta kohden), keskeytä OK:lla ja lopeta Takaisin-painikkeella. LG-televisiossa ensimmäinen hyppy kanavalla voi kestää jopa 20 sekuntia; sen jälkeen se on nopeampaa.

## Elokuvat ja sarjat {#films-series}

![Elokuvat ja sarjat](../assets/screens/fi/films.jpg)
![Elokuvat ja sarjat](../assets/screens/fi/film-details.jpg)
![Elokuvat ja sarjat](../assets/screens/fi/series-details.jpg)

Elokuvat ja sarjat ovat käytettävissä Jellyfinissä ja niillä IPTV-tileillä, joille palveluntarjoaja tarjoaa niitä. M3U-soittolista antaa vain suoran TV:n.

- **Tietosivu** näyttää juonen, näyttelijät, laadun (esimerkiksi 4K tai Dolby Vision) sekä painikkeet *Toista*, *Jatka* ja *Suosikki*. Jos elokuvasta on useita versioita, ne näkyvät valintoina painikkeiden alla.
- **Sarjat:** valitse kausi ja jakso. Kun jakso loppuu, seuraava alkaa lähtölaskennan jälkeen.
- **Katsellessa:**
  - OK pysäyttää.
  - Vasen/oikea siirtävät 10 sekuntia (pidä pohjassa pidempiä siirtoja varten). Esikatselukuva näyttää, mihin päädyt, ja OK siirtyy sinne.
  - Ylös näyttää näytön painikkeet.
  - Takaisin piilottaa ensin aikajanan ja painikkeet; lopeta painamalla Takaisin uudelleen. Nyvy muistaa, mihin jäit.

### Versiot

Palveluntarjoajilla on usein sama elokuva useana versiona, esimerkiksi 4K, 1080p tai eri kielillä ja tekstityksillä. Nyvy kokoaa ne yhteen: tietosivu näyttää ne kohdassa *Versiot*, ja toiston aikana vaihdat kohdassa *Ääni ja tekstitys* → *Versio*.

### Jellyfinin tiedostot

Jellyfin-elokuvan tietosivulla näkyvät tiedoston nimi ja koko sekä kansio, jossa se on palvelimella. Luettelossa koko näkyy elokuvan alla.

### Jatka katsomista ja viimeksi lisätyt

Kohtien *Elokuvat* ja *Sarjat* alussa ovat suosikkisi, *Jatka katsomista* (aloittamasi) ja *Viimeksi lisätyt* (palveluntarjoajan viimeksi lisäämät). Aloittamasi kohteen tietosivulla lukee esimerkiksi *Jatka kohdasta 42:10*, ja vieressä on *Toista alusta*. Elokuva voi alkaa enintään 15 sekuntia ennen kohtaa, johon jäit, koska silloin se käynnistyy nopeammin.

### 4K, HDR ja Dolby Vision

- **Merkinnät:** 4K, 1080p, 720p tai SD, joskus HDR tai DV (Dolby Vision). Nyvy näyttää vain sen, minkä se tietää varmasti, nimestä tai toistosta, joten kaikilla elokuvilla ei ole merkintää.
- **Dolby Vision** toistetaan Dolby Visionina, kun televisio tukee sitä. Jotkin tiedostot (Blu-ray-kopiot, joissa on kaksi kuvakerrosta) ja televisiot ilman Dolby Visionia näyttävät elokuvan sen sijaan HDR10-muodossa samalla tarkkuudella.

## Ääni ja tekstitys {#audio-subtitles}

![Ääni ja tekstitys](../assets/screens/fi/tracks.jpg)

- **Elokuvat ja sarjat:** paina alas tai Vihreää valitaksesi ääniraidan, tekstityksen ja version.
- **Suora TV:** valitse tietopalkista *Ääni ja tekstitys* (tai paina Vihreää) kytkeäksesi lähetyksen tekstityksen päälle tai pois ja valitaksesi ääniraidan.
- **Oletukset:** kohdassa *Asetukset → Yleiset* valitset ensisijaisen äänen kielen, onko tekstitys päällä, tekstityksen ensi- ja toissijaisen kielen sekä tekstin koon ja tyylin.

### Teksti- ja kuvatekstitykset

- **Tekstitekstitykset** (esimerkiksi SRT ja ASS) Nyvy piirtää itse valitsemassasi koossa ja tyylissä.
- **Kuvatekstitykset** (PGS, Blu-raylta) ovat valmiita kuvia ja näkyvät sellaisinaan. Koko ja tyyli eivät vaikuta niihin. Kun palvelin muuntaa Jellyfin-elokuvaa, niiden valmistelu voi ensimmäisellä kerralla kestää muutaman minuutin. Nyvy kertoo siitä odottaessasi.
- **Lähetyksen tekstitykset** suorassa TV:ssä (DVB ja teksti-TV) piirtää televisio. Nyvyssä vain kytket ne päälle tai pois.

### Etsi tekstityksiä Jellyfinin avulla

Jellyfinin elokuviin ja jaksoihin voit etsiä tekstityksiä katsoessasi: avaa *Ääni ja tekstitys* ja valitse *Etsi tekstityksiä*. Nyvy etsii tekstityskielillä, jotka olet valinnut kohdassa *Asetukset → Yleiset*. Tiedostoon parhaiten sopivat ovat ensimmäisinä. Palvelin lataa ja tallentaa valitsemasi tekstityksen, ja Nyvy näyttää sen heti.

Tähän tarvitaan palvelimelle tekstityslisäosa, esimerkiksi OpenSubtitles, ja käyttäjälläsi on oltava lupa ladata tekstityksiä.

### Raidat, joita ei voi toistaa

Raita, jota televisio ei voi toistaa, näkyy himmennettynä tekstillä *ei toistettavissa tällä laitteella*. Yleisimmät ovat DTS ja Dolby TrueHD. Jos elokuvassa on vain tällaista ääntä, Nyvy kertoo sen alussa, ja elokuva toistuu ilman ääntä: valitse toinen versio, jos sellainen on. Jellyfinin elokuvissa voit silti valita tällaisen raidan, jos siinä lukee *palvelin muuntaa*: palvelin muuntaa äänen, jos käyttäjälläsi on siihen oikeus. Kohdasta *Asetukset* → *Tietoja* näet, mitä muotoja televisiosi tukee.

Jos elokuvan pääääntä ei voi toistaa mutta jotain toista raitaa voi, Nyvy toistaa sen ja ilmoitus kertoo, mikä raita on käytössä. Kommentaariraitoja valitaan vain, kun mitään muuta ei voi toistaa; voit silti valita ne itse.

### Kuvailutulkkaus ja pakotetut tekstitykset

Raidalla, jossa on merkintä *Kuvailutulkkaus*, ääni kuvailee myös kuvan tapahtumia. Nyvy valitsee sen itse vain, kun mitään muuta ei voi toistaa; voit silti valita sen itse. Tekstitykset, joissa on merkintä *Pakotettu*, kattavat yleensä vain sen, mikä pitää kääntää, esimerkiksi kyltit ja vieraskieliset repliikit.

### Tekstityksen koko ja tyyli

Kohdassa *Asetukset* → *Yleiset* valitset *Tekstityksen koko* (Pieni, Keskikoko, Suuri tai Erittäin suuri) ja *Tekstityksen tyyli* (Ääriviiva tai Taustalaatikko). Esikatselu näyttää, miltä se näyttää.

*Tekstityksen kirkkaus* himmentää tekstityksiä, jos valkoinen tuntuu liian kirkkaalta, portaittain 10 %:iin asti. Se koskee teksti- ja kuvatekstityksiä, mutta ei suoran TV:n lähetyksen tekstityksiä, jotka televisio piirtää.

## Haku, suosikit ja järjestys {#search}

![Haku, suosikit ja järjestys](../assets/screens/fi/search.jpg)

- **Haku:** kirjoita näytön näppäimistöllä tai kaukosäätimen numeroilla. Haku löytää kanavat, elokuvat ja sarjat eikä välitä aksenteista (*malmo* löytää *Malmö*). Parhaat osumat tulevat ensin. Haulla on oma lajittelunsa, joten sen muuttaminen ei vaikuta muihin luetteloihin.
- **Suosikit:** valitse ☆ *Suosikki* elokuvan tai sarjan tietosivulla, kanavalistan oikealla puolella tai tietopalkissa koko näytöllä (Punainen on pikavalinta). Suosikit ovat ensimmäisinä jokaisessa listassa ja kohdassa *Suosikit* valikossa.
- **Järjestys:** painike *Järjestys* listojen yläosassa (tai Vihreä). Kanavat voi järjestää numeron, laadun tai nimen mukaan, elokuvat ja sarjat esimerkiksi viimeksi lisättyjen, vuoden, arvion tai laadun mukaan. Sarjat voi järjestää myös jaksojen keston mukaan.

### Suosikkien lisääminen ja löytäminen

- **Kanava:** korosta se listassa kohdassa *Suora TV*, paina oikealle ja valitse ☆ *Suosikki*. Koko näytöllä sama painike on tietopalkissa (paina OK).
- **Elokuva tai sarja:** valitse ☆ *Suosikki* tietosivulla.
- **Löydät ne** valikon kohdasta *Suosikit*, jaettuna kanaviin, elokuviin ja sarjoihin, sekä jokaisen listan alusta.
- **Poistaminen:** valitse ★ *Poista suosikeista* samasta paikasta.

## Asetukset {#settings}

![Asetukset](../assets/screens/fi/settings.jpg)
![Asetukset](../assets/screens/fi/parental.jpg)
![Asetukset](../assets/screens/fi/about.jpg)

- **Tili:**
  - Vasemmalla ovat tilisi ja oikealla valitun tilin tiedot, valikoiman päivitysaika ja painike *Päivitä valikoima*.
  - **Lisää palveluntarjoaja:** toinen IPTV-tili tai Jellyfin-palvelin.
  - **Siirrä ylös** ja **Siirrä alas** muuttavat järjestystä, jossa tilit näytetään.
  - **Muokkaa tietoja:** uusi palvelimen osoite, uusi salasana, uusi nimi tai uusi soittolista. Suosikit ja katselukohdat säilyvät, kun kyseessä on sama tili.
  - **Kirjaudu ulos** poistaa valitun tilin ja sen tallennetut tiedot televisiosta. Se ei vaikuta muihin tileihisi, ja Jellyfin-palvelimellasi olevat tiedot säilyvät siellä.
- **Yleiset:** kieli, ajan muoto, ääni ja tekstitys.
- **Lapsilukko:**
  - Aikuissisältö on alusta asti piilotettu.
  - Nelinumeroisella PIN-koodilla voit näyttää sen sekä lukita tai piilottaa yksittäisiä luokkia.
  - Lukitut luokat vaativat PIN-koodin. Sama PIN-koodi koskee kaikkia tilejä, mutta luokat lukitaan jokaiselle tilille erikseen.
- **Tietoja:** versio, mitä muotoja televisiosi voi toistaa, ja linkki tälle sivulle.

### Lapsilukon käyttöönotto

1. Siirry kohtaan *Asetukset* → *Lapsilukko* ja valitse *Luo lapsilukon PIN-koodi*. Anna neljä numeroa ja sitten samat numerot uudelleen.
2. *Näytä aikuissisältö*: aikuissisältö on alusta asti piilotettu, ja sen näyttäminen vaatii PIN-koodin. Aikuisilta näyttävät luokat, esimerkiksi joiden nimessä on XXX tai 18+, merkitään automaattisesti.
3. *Hallitse luokkia*: paina OK luokassa vaihtaaksesi tilojen *🔒 Lukittu* (vaatii PIN-koodin), *🔞 Aikuisille* (piilossa, kun aikuissisältö on piilotettu) ja pois välillä.
4. Lukitun luokan avaat OK:lla ja PIN-koodilla. Se pysyy sen jälkeen auki, kunnes suljet Nyvyn.
5. *Vaihda PIN-koodi* ja *Poista PIN-koodi* ovat samalla sivulla.

### Jos unohdat PIN-koodin

PIN-koodia ei voi nollata Nyvyssä, tarkoituksella, koska muuten lapsi voisi kiertää sen. Myös *Kirjaudu ulos* vaatii PIN-koodin. Jäljelle jää Nyvyn poistaminen televisiosta ja asentaminen uudelleen. Silloin kirjaudut uudelleen, ja suosikit, kohdat, joihin jäit, sekä asetukset katoavat.

### Tietosuoja

Kaikki, mitä Nyvy tallentaa, pysyy televisiossasi: tilitietosi (salattuina), valikoima, TV-opas, suosikit, kohdat, joihin jäit, ja asetukset. Mitään ei lähetetä Nyvylle. Jellyfinissä suosikit ja kohdat, joihin jäit, tallentuvat myös omalle palvelimellesi. *Kirjaudu ulos* poistaa tilin ja sen tiedot televisiosta. Lue lisää sivulta [Tietosuoja](privacy.html).

## Usein kysytyt kysymykset {#faq}

### "Kanava ei lähetä juuri nyt"
Palveluntarjoajan lähetys on poikki tai kanava lähettää vain tiettyjen tapahtumien aikana. Yritä myöhemmin uudelleen tai valitse toinen kanava. OK yrittää uudelleen.

### "Palveluntarjoaja ei salli juuri nyt enempää yhteyksiä"
Monet tilaukset sallivat vain yhden lähetyksen kerrallaan. Sulje sovellus muilta laitteilta, jotka käyttävät samaa tiliä, odota hetki ja yritä uudelleen.

### "Palveluntarjoaja ei vastaa"
Tarkista television internetyhteys. Jos se toimii, vika on todennäköisesti palveluntarjoajalla.

### Elokuvassa ei ole ääntä
Elokuvassa on todennäköisesti vain DTS- tai Dolby TrueHD -ääni, jota LG-televisiot eivät voi toistaa sovelluksissa. Valitse toinen ääniraita tai elokuvan toinen versio, jos sellainen on.

### Kuulen kommentaarin elokuvan sijaan
Elokuvan pääääntä (usein DTS) ei voi toistaa televisiossa, joten Nyvy toistaa ainoan raidan, joka toimii, joskus kommentaariraidan. Alussa näkyvä ilmoitus kertoo, mikä raita on käytössä. Valitse elokuvasta toinen versio, jos sellainen on.

### TV-opas on tyhjä (M3U)
Kaikki soittolistat eivät ilmoita TV-opasta. Kysy palveluntarjoajalta XMLTV-oppaan osoite ja täytä se kohtaan *Asetukset → Tili → Muokkaa tietoja*.

### En näe elokuvia ja sarjoja (M3U)
Soittolistat antavat Nyvyssä vain suoran TV:n. Jos sait palveluntarjoajalta käyttäjätunnuksen ja salasanan, kirjaudu niillä linkin sijaan, niin saat elokuvat ja sarjat, jos palveluntarjoajalla on niitä.

### "Osoitteessa ei ole soittolistaa"
Osoite on väärä tai tarvitaan kirjautuminen. Jos sait käyttäjätunnuksen ja salasanan, täytä nekin.

### "Jellyfin on kirjannut tämän television ulos"
Palvelin ei enää hyväksy kirjautumista, esimerkiksi koska laite on poistettu palvelimelta. Siirry kohtaan *Asetukset → Tili → Muokkaa tietoja* ja kirjaudu uudelleen.

### En saa yhteyttä Jellyfin-palvelimeeni
Tarkista, että palvelin on käynnissä, että televisio on samassa verkossa tai palvelimeen saa yhteyden ulkopuolelta ja että osoite on oikein, esimerkiksi `192.168.1.5:8096`. Palvelimen version on oltava 10.9 tai uudempi.

### Miten suljen Nyvyn?
Paina Takaisin, kunnes sivuvalikko on korostettuna, paina Takaisin vielä kerran ja valitse *Sulje*.

### ”Yritetään uudelleen… (2/3)”
Käynnistys jumittui, ja Nyvy yrittää itse uudelleen enintään kolme kertaa. Yleensä kyse on palveluntarjoajan tilapäisestä ongelmasta. Jos kolmaskin yritys epäonnistuu, Nyvy näyttää, mikä on vialla.

### ”Yhteys katkesi, yritetään uudelleen…”
Yhteys palveluntarjoajaan katkesi kesken elokuvan tai jakson. Nyvy yrittää uudelleen jonkin aikaa ja jatkaa samasta kohdasta, kun yhteys palaa. Jos Nyvy luovuttaa, paina OK, niin katselu jatkuu siitä, mihin jäit. Jos näin käy usein, tarkista verkko.

### ”Nimikettä ei löydy palveluntarjoajalta”
Palveluntarjoaja listaa nimikkeen, mutta tiedostoa ei enää ole. Sitä ei voi korjata Nyvyssä. Valitse toinen versio, jos sellainen on.

### ”Tietoja ei voitu ladata”
Palveluntarjoaja ei vastannut, kun Nyvy pyysi elokuvan tai sarjan tietoja. Valitse *Yritä uudelleen*. Jos se ei auta, odota hetki ja yritä uudelleen.

### Kuva pätkii tai latautuu jatkuvasti
Tarkista verkko. 4K tarvitsee noin 25 Mbit/s tasaisesti, ja kiinteä yhteys on luotettavampi kuin wifi. Jos vain yksi kanava tai elokuva pätkii, ongelma on yleensä palveluntarjoajan päässä. Kun elokuvan kuva pysähtyy odottamaan dataa, sen päälle tulee latausosoitin, kunnes kuva jatkuu. Jos kuva pysähtyy yhä uudelleen, Nyvy näyttää välillä "Hidas yhteys: video odottaa dataa", jotta tiedät, ettei sovellus ole jumissa.

### Kuva muuttuu hetkeksi mustaksi heti elokuvan alettua (LG)
Tämä on tarkoituksellista. 4K-elokuvissa, joissa on 50–60 kuvaa sekunnissa, jotkin LG-televisiot voivat näyttää ohuita viivoja kuvan yläreunassa. Nyvy piilottaa kuvan sekunnin viidesosaksi noin 2 sekuntia alun jälkeen, ja viivat häviävät. Ääni jatkuu koko ajan.

### "Vaihdettiin television omaan soittimeen, jotta elokuva toistuu katkeamatta"
Muutamassa erittäin suuren bittinopeuden 4K-elokuvassa on kohtia, jotka ovat liian suuria Nyvyn soittimelle televisiossa. Silloin Nyvy jatkaa television omassa soittimessa samasta kohdasta, jotta elokuva jatkuu. Valitsemasi tekstitys piirretään silloin television omalla tyylillä, joten se voi näyttää erilaiselta kuin asetuksesi.

### Asetuksissa lukee "Download stalled"
Palveluntarjoaja lakkasi lähettämästä soittolistaa tai TV-opasta kesken, ja Nyvy luovutti 30 sekunnin jälkeen. Se, mitä sinulla jo oli, säilyy. Yritä myöhemmin uudelleen: *Asetukset* → *Tili* → *Päivitä valikoima*.

### Tekstitykset eivät näy
Tarkista, että oikea raita on valittu kohdassa *Ääni ja tekstitys*. Joissakin raidoissa on tekstiä vain muunkielisille repliikeille, eikä hiljaisissa kohtauksissa näy mitään. Lähetyksen tekstitykset suorassa TV:ssä ovat käytössä vain, kun kanava lähettää niitä.

### TV-oppaan ajat eivät täsmää
Tarkista aika ja aikavyöhyke television omista asetuksista. Jos ne ovat oikein, palveluntarjoajan oppaan tiedot ovat virheelliset.

### Kanavalta puuttuvat ohjelmatiedot (M3U)
Nyvy yhdistää kanavat TV-oppaaseen tvg-id:n tai muuten kanavan nimen perusteella. Jos kanavalla ei ole kumpaakaan tai nimi poikkeaa, sitä ei voi yhdistää. Palveluntarjoaja voi korjata sen soittolistassa.

### Valikoima näyttää vanhentuneelta
Nyvy päivittää valikoiman ja TV-oppaan, kun käynnistät sovelluksen, jos ne ovat yli 12 tuntia vanhoja. Päivitä heti: *Asetukset* → *Tili* → *Päivitä valikoima*.

### "Ladataan valikoimaa uudelleen"
Televisio voi tyhjentää sovelluksen tallennetut tiedot, kun tallennustila käy vähiin. Nyvy hakee silloin kanavat, elokuvat, sarjat ja TV-oppaan uudelleen, mikä kestää minuutin tai kaksi. Kirjautuminen, suosikit ja Jatka katsomista säilyvät, joten sinun ei tarvitse tehdä mitään.

### Etkö löytänyt vastausta?
Ilmoita ongelmasta tai ehdota parannusta [GitHubissa](https://github.com/newlund/nyvy-guide/issues) (tarvitset ilmaisen GitHub-tilin). Kerro, mikä versio sinulla on (*Asetukset* → *Tietoja*), ja mitä tapahtui.

## Sanasto

- **Jellyfin:** ilmainen mediapalvelin, jota ylläpidät itse, esimerkiksi kotona tietokoneella tai NAS-laitteella, omine elokuvinesi ja sarjoinesi.
- **Quick Connect:** kirjautuminen Jellyfiniin koodilla, jonka hyväksyt toisessa sovelluksessa, salasanan sijaan.
- **Xtream Codes:** IPTV-palveluntarjoajien yleinen tapa toimittaa kanavia, elokuvia ja sarjoja palvelinosoitteen, käyttäjänimen ja salasanan avulla. Nyvyssä täytät nämä tiedot *IPTV*-välilehdellä.
- **M3U:** soittolista: pitkä lista kanavia osoitteineen. Antaa suoran TV:n, mutta ei elokuvia ja sarjoja Nyvyssä.
- **EPG / XMLTV:** TV-oppaan tiedot, eli mitä tulee milloinkin. XMLTV on tiedostomuoto.
- **Catch-up:** jo esitettyjen ohjelmien katsominen palveluntarjoajan arkistosta (merkitty ↺).
- **4K:** kuva, jossa on 3840×2160 pistettä, neljä kertaa enemmän kuin Full HD:ssa (1080p).
- **HDR:** tavallista kuvaa laajempi kontrasti- ja värialue. HDR10 on yleisin muoto.
- **Dolby Vision:** HDR-muoto, jossa kuvaa säädetään kohtaus kohtaukselta.
- **Dolby Digital / Dolby Digital Plus:** yleisiä tilaäänimuotoja, joita televisio tukee.
- **DTS / Dolby TrueHD:** elokuvateattereiden ja Blu-rayn äänimuotoja, joita LG:n televisiot eivät voi toistaa sovelluksissa.
