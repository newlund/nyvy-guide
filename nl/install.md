---
layout: default
title: Installeren
lang: nl
---

# Nyvy installeren

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
  <button type="button" data-platform="samsung">Samsung (beta)</button>
</div>

<div class="platform" data-platform="lg" markdown="1">

<h2 class="platform-title">LG webOS</h2>

<p class="lead">Nyvy staat nog niet in de LG Content Store. Tot die tijd installeer je de app zelf via de ontwikkelaarsmodus van de tv, vanaf een computer in hetzelfde netwerk. De eerste keer duurt dat ongeveer 15 minuten.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/com.nyvy.tv_{{ site.app_version }}_all.ipk">Nyvy {{ site.app_version }} downloaden</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Wat is er nieuw</a></p>

## 1. Zet de ontwikkelaarsmodus aan op de tv

1. Maak op een computer een gratis LG-ontwikkelaarsaccount aan op [webostv.developer.lge.com](https://webostv.developer.lge.com).
2. Installeer op de tv de app **Developer Mode** uit de LG Content Store en log in met dat account.
3. Zet **Dev Mode Status** aan. De tv start opnieuw op.
4. Open Developer Mode opnieuw, zet **Key Server** aan en noteer het IP-adres van de tv en de getoonde wachtzin.

## 2. Installeer de hulpmiddelen op de computer

Installeer [Node.js](https://nodejs.org) en voer dan dit uit in een terminal:

```
npm install -g @webos-tools/cli
```

## 3. Verbind de computer met de tv

```
ares-setup-device --add tv --info "host=TV-IP port=9922 username=prisoner"
ares-novacom --device tv --getkey
```

Vervang TV-IP door het adres van de tv. Typ de wachtzin uit de Developer Mode-app als daarom wordt gevraagd.

## 4. Installeer Nyvy

```
ares-install --device tv com.nyvy.tv_{{ site.app_version }}_all.ipk
```

Voer dit uit in de map waar je het gedownloade bestand hebt opgeslagen. Daarna staat Nyvy tussen de apps van de tv.

Liever een programma met knoppen? [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) kan hetzelfde bestand installeren.

## Bijwerken

Download het nieuwe bestand en herhaal stap 4. Je account, favorieten en instellingen blijven bewaard.

## Houd de ontwikkelaarsmodus aan

De ontwikkelaarsmodus geldt een beperkte tijd, die in de Developer Mode-app staat. Open die af en toe en verleng de sessie. Loopt de tijd af, dan worden apps die zo zijn geïnstalleerd verwijderd: zet de ontwikkelaarsmodus weer aan en herhaal stap 4.

</div>

<div class="platform" data-platform="android" markdown="1">

<h2 class="platform-title">Android TV / Google TV</h2>

<p class="lead">Nyvy werkt op Android TV en Google TV, bijvoorbeeld een Chromecast met Google TV. De app staat nog niet in Google Play, dus je installeert het bestand zelf. Video speelt af in de eigen speler van Android.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Nyvy {{ site.app_version }} downloaden</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Wat is er nieuw</a></p>

## Zonder computer

1. Installeer op de tv de app **Downloader** uit Google Play.
2. Laat hem apps installeren: de eerste keer vraagt de tv het; kies **Instellingen** en zet **Downloader** aan. (Of vooraf: **Instellingen → Apps → Speciale app-toegang → Onbekende apps installeren**; op sommige modellen **Beveiliging en beperkingen → Onbekende bronnen**.)
3. Open Downloader en voer dit adres in:

   `https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk`

4. Kies **Installeren** als de download klaar is. Nyvy staat daarna tussen de apps van de tv.

## Met een computer

1. Open op de tv **Instellingen → Systeem → Over** en druk zeven keer op OK bij **Android TV OS-build**. De ontwikkelaarsopties staan nu aan.
2. Open **Instellingen → Systeem → Ontwikkelaarsopties** en zet **Draadloze foutopsporing** aan.
3. Installeer op de computer de [platformtools](https://developer.android.com/tools/releases/platform-tools) van Android (adb).
4. Kies bij Draadloze foutopsporing **Apparaat koppelen met koppelingscode**. Voer daarna dit uit in een terminal, in de map met het gedownloade bestand:

```
adb pair TV-IP:PAIRING-PORT CODE
adb connect TV-IP:PORT
adb install nyvy-{{ site.app_version }}-android.apk
```

Gebruik wat de tv toont: de koppelingspoort en de code op het koppelingsscherm, de andere poort op het scherm Draadloze foutopsporing. Oudere modellen zonder Draadloze foutopsporing: zet **USB-foutopsporing** of **Netwerkfoutopsporing** aan, voer `adb connect TV-IP` uit en accepteer de vraag op de tv.

De menunamen kunnen per model iets verschillen.

## Bijwerken

Installeer het nieuwe bestand op dezelfde manier. Account, favorieten en instellingen blijven behouden. Komt Nyvy later in Google Play, verwijder deze versie dan één keer voordat je die installeert.

</div>

<div class="platform" data-platform="samsung" markdown="1">

<h2 class="platform-title">Samsung (beta)</h2>

<p class="lead"><strong>Dit is een bèta.</strong> Nyvy heeft alleen in de tv-emulator van Samsung gedraaid, nooit op een echte Samsung-tv, en de stappen hieronder zijn daar niet op geprobeerd. De app is voor Tizen 7.0 en hoger: tv’s vanaf 2023 en oudere die Samsung heeft bijgewerkt. Hij staat niet in de appwinkel van Samsung.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-samsung-unsigned.wgt">Nyvy {{ site.app_version }} downloaden</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Wat is er nieuw</a></p>

## 1. Zet de ontwikkelaarsmodus aan op de tv

1. Open **Apps** en typ **12345** met de afstandsbediening.
2. Zet **Developer mode** aan en vul het IP-adres van je computer in.
3. Start de tv opnieuw op: houd de aan-uitknop ingedrukt tot het Samsung-logo verschijnt.

## 2. Installeer Nyvy

Een Samsung-tv accepteert alleen apps die voor precies die tv zijn ondertekend. [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest) doet dat. Het is een gratis programma voor Windows, Mac en Linux, gemaakt door anderen en niet door Nyvy, en je logt ermee in op je Samsung-account.

1. Download het programma en start het.
2. Vul onder **Connect to TV** het IP-adres van de tv in.
3. Kies **Install from GitHub**, typ `newlund/nyvy-guide` en druk op Enter. Het programma haalt zelf de nieuwste Nyvy op.
4. Log in op je Samsung-account als het programma erom vraagt. Doe daarna stap 3 nog een keer: de installatie gaat niet vanzelf verder.

Heb je Tizen Studio van Samsung, dan kun je het bestand hierboven daarmee ondertekenen en installeren. Gebruik voor updates steeds hetzelfde certificaat.

## Bijwerken

Doe stap 2 en 3 opnieuw, op dezelfde computer. Accounts, favorieten en instellingen blijven behouden.

**Gebruik niet “Select file to install”** in TizenBrew Installer. Dat verwijdert het certificaat dat het programma voor je heeft gemaakt, en dan weigert de tv de volgende update (“Author certificate not match”). Gebeurt dat, verwijder Nyvy dan van de tv en installeer opnieuw; accounts, favorieten en instellingen gaan dan verloren.

## Nog niet beschikbaar

Ondertitels in live-uitzendingen en voorbeeldbeelden bij het spoelen.

Heb je het geprobeerd? [Vertel hoe het ging](https://github.com/newlund/nyvy-guide/issues) en welk tv-model je hebt.

</div>
