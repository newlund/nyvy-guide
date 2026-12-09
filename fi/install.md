---
layout: default
title: Asennus
lang: fi
---

# Asenna Nyvy

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
</div>

<div class="platform" data-platform="lg" markdown="1">

<h2 class="platform-title">LG webOS</h2>

<p class="lead">Nyvy ei ole vielä LG Content Storessa. Siihen asti asennat sen itse television kehittäjätilan avulla samassa verkossa olevalta tietokoneelta. Ensimmäinen kerta kestää noin 15 minuuttia.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/com.nyvy.tv_{{ site.app_version }}_all.ipk">Lataa Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Uutta</a></p>

## 1. Ota kehittäjätila käyttöön televisiossa

1. Luo tietokoneella ilmainen LG-kehittäjätili osoitteessa [webostv.developer.lge.com](https://webostv.developer.lge.com).
2. Asenna televisioon **Developer Mode** -sovellus LG Content Storesta ja kirjaudu sisään tilillä.
3. Ota **Dev Mode Status** käyttöön. Televisio käynnistyy uudelleen.
4. Avaa Developer Mode uudelleen, ota **Key Server** käyttöön ja kirjoita muistiin television IP-osoite ja näytetty tunnuslause.

## 2. Asenna työkalut tietokoneelle

Asenna [Node.js](https://nodejs.org) ja suorita sitten tämä päätteessä:

```
npm install -g @webos-tools/cli
```

## 3. Yhdistä tietokone televisioon

```
ares-setup-device --add tv --info "host=TV-IP port=9922 username=prisoner"
ares-novacom --device tv --getkey
```

Korvaa TV-IP television osoitteella. Kirjoita pyydettäessä Developer Mode -sovelluksen tunnuslause.

## 4. Asenna Nyvy

```
ares-install --device tv com.nyvy.tv_{{ site.app_version }}_all.ipk
```

Suorita tämä kansiossa, johon tallensit ladatun tiedoston. Sen jälkeen Nyvy löytyy television sovelluksista.

Haluatko mieluummin ohjelman, jossa on painikkeet? [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) osaa asentaa saman tiedoston.

## Päivittäminen

Lataa uusi tiedosto ja toista vaihe 4. Tili, suosikit ja asetukset säilyvät.

## Pidä kehittäjätila päällä

Kehittäjätila on voimassa rajoitetun ajan, joka näkyy Developer Mode -sovelluksessa. Avaa se aika ajoin ja jatka istuntoa. Jos aika loppuu, näin asennetut sovellukset poistetaan: ota kehittäjätila uudelleen käyttöön ja toista vaihe 4.

</div>

<div class="platform" data-platform="android" markdown="1">

<h2 class="platform-title">Android TV / Google TV</h2>

<p class="lead">Nyvy toimii myös Android TV:ssä ja Google TV:ssä, esimerkiksi Chromecast with Google TV:ssä. Se ei ole vielä Google Playssa, joten asennat tiedoston itse. Video toistetaan Androidin omassa soittimessa; kelauksen esikatselukuvia siellä ei vielä ole.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Lataa Nyvy {{ site.app_version }} Android TV:lle</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Uutta</a></p>

## Ilman tietokonetta

1. Asenna televisioon **Downloader**-sovellus Google Playsta.
2. Salli sen asentaa sovelluksia: ensimmäisellä kerralla televisio kysyy; valitse **Asetukset** ja kytke **Downloader** päälle. (Tai etukäteen: **Asetukset → Sovellukset → Sovellusten erikoiskäyttö → Tuntemattomien sovellusten asentaminen**; joissakin malleissa **Turvallisuus ja rajoitukset → Tuntemattomat lähteet**.)
3. Avaa Downloader ja kirjoita tämä osoite:

   `https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk`

4. Kun lataus on valmis, valitse **Asenna**. Nyvy näkyy sen jälkeen television sovelluksissa.

## Tietokoneella

1. Avaa televisiossa **Asetukset → Järjestelmä → Tietoja** ja paina OK seitsemän kertaa kohdassa **Android TV OS -koontiversio**. Kehittäjäasetukset ovat nyt päällä.
2. Avaa **Asetukset → Järjestelmä → Kehittäjäasetukset** ja kytke **Langaton virheenkorjaus** päälle.
3. Asenna tietokoneelle Androidin [alustatyökalut](https://developer.android.com/tools/releases/platform-tools) (adb).
4. Valitse Langattomassa virheenkorjauksessa **Muodosta laitepari koodilla**. Suorita sitten tämä päätteessä kansiossa, jossa ladattu tiedosto on:

```
adb pair TV-IP:PAIRING-PORT CODE
adb connect TV-IP:PORT
adb install nyvy-{{ site.app_version }}-android.apk
```

Käytä television näyttämiä tietoja: pariliitosportti ja koodi pariliitosnäytöllä, toinen portti Langaton virheenkorjaus -näytöllä. Vanhemmat mallit ilman langatonta virheenkorjausta: kytke **USB-virheenkorjaus** tai **Verkkovirheenkorjaus** päälle, suorita `adb connect TV-IP` ja hyväksy kysymys televisiossa.

Valikoiden nimet voivat vaihdella hieman mallista toiseen.

## Päivittäminen

Asenna uusi tiedosto samalla tavalla. Tili, suosikit ja asetukset säilyvät. Jos Nyvy tulee myöhemmin Google Playhin, poista tämä versio kerran ennen sen asentamista.

</div>
