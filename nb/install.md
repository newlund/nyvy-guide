---
layout: default
title: Installer
lang: nb
---

# Installer Nyvy

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
  <button type="button" data-platform="samsung">Samsung (beta)</button>
</div>

<div class="platform" data-platform="lg" markdown="1">

<h2 class="platform-title">LG webOS</h2>

<p class="lead">Nyvy finnes ikke i LG Content Store ennå. Inntil videre installerer du den selv med TV-ens utviklermodus, fra en datamaskin på samme nettverk. Første gang tar det omtrent 15 minutter.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/com.nyvy.tv_{{ site.app_version }}_all.ipk">Last ned Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Nyheter</a></p>

## 1. Slå på utviklermodus på TV-en

1. Opprett en gratis LG-utviklerkonto på [webostv.developer.lge.com](https://webostv.developer.lge.com) fra en datamaskin.
2. Installer appen **Developer Mode** fra LG Content Store på TV-en, og logg inn med kontoen.
3. Slå på **Dev Mode Status**. TV-en starter på nytt.
4. Åpne Developer Mode igjen, slå på **Key Server**, og noter TV-ens IP-adresse og passordfrasen som vises.

## 2. Installer verktøyene på datamaskinen

Installer [Node.js](https://nodejs.org), og kjør deretter dette i en terminal:

```
npm install -g @webos-tools/cli
```

## 3. Koble datamaskinen til TV-en

```
ares-setup-device --add tv --info "host=TV-IP port=9922 username=prisoner"
ares-novacom --device tv --getkey
```

Bytt ut TV-IP med TV-ens adresse. Skriv passordfrasen fra Developer Mode-appen når du blir spurt.

## 4. Installer Nyvy

```
ares-install --device tv com.nyvy.tv_{{ site.app_version }}_all.ipk
```

Kjør dette i mappen der du lagret den nedlastede filen. Deretter finnes Nyvy blant TV-ens apper.

Foretrekker du et program med knapper? [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) kan installere den samme filen.

## Oppdatering

Last ned den nye filen, og gjenta trinn 4. Konto, favoritter og innstillinger beholdes.

## Hold utviklermodus i gang

Utviklermodus varer en begrenset tid, som vises i Developer Mode-appen. Åpne den av og til, og forleng økten. Hvis tiden går ut, fjernes apper som er installert på denne måten: slå på utviklermodus igjen, og gjenta trinn 4.

</div>

<div class="platform" data-platform="android" markdown="1">

<h2 class="platform-title">Android TV / Google TV</h2>

<p class="lead">Nyvy fungerer på Android TV og Google TV, for eksempel en Chromecast med Google TV. Den er ikke på Google Play ennå, så du installerer filen selv. Video spilles i Androids egen spiller.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Last ned Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Nyheter</a></p>

## Uten datamaskin

1. Installer appen **Downloader** fra Google Play på TV-en.
2. La den installere apper: første gang spør TV-en; velg **Innstillinger** og slå på **Downloader**. (Eller på forhånd: **Innstillinger → Apper → Spesialtilgang for apper → Installer ukjente apper**; på noen modeller **Sikkerhet og begrensninger → Ukjente kilder**.)
3. Åpne Downloader og skriv inn denne adressen:

   `https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk`

4. Når filen er lastet ned, velger du **Installer**. Nyvy vises deretter blant TV-ens apper.

## Med datamaskin

1. Åpne **Innstillinger → System → Om** på TV-en og trykk OK på **Android TV OS-versjon** sju ganger. Utvikleralternativer er nå slått på.
2. Åpne **Innstillinger → System → Utvikleralternativer** og slå på **Trådløs feilsøking**.
3. Installer Androids [plattformverktøy](https://developer.android.com/tools/releases/platform-tools) (adb) på datamaskinen.
4. Velg **Koble til enhet med tilkoblingskode** under Trådløs feilsøking. Kjør deretter dette i en terminal, i mappen med den nedlastede filen:

```
adb pair TV-IP:PAIRING-PORT CODE
adb connect TV-IP:PORT
adb install nyvy-{{ site.app_version }}-android.apk
```

Bruk det TV-en viser: tilkoblingsporten og koden på tilkoblingsskjermen, den andre porten på skjermen Trådløs feilsøking. Eldre modeller uten Trådløs feilsøking: slå på **USB-feilsøking** eller **Nettverksfeilsøking**, kjør `adb connect TV-IP` og godkjenn spørsmålet på TV-en.

Menynavnene kan variere litt mellom modeller.

## Oppdatering

Installer den nye filen på samme måte. Konto, favoritter og innstillinger beholdes. Hvis Nyvy senere kommer til Google Play, avinstallerer du denne versjonen én gang før du installerer den.

</div>

<div class="platform" data-platform="samsung" markdown="1">

<h2 class="platform-title">Samsung (beta)</h2>

<p class="lead"><strong>Dette er en beta.</strong> Nyvy har bare kjørt i Samsungs TV-emulator, aldri på en ekte Samsung-TV, og trinnene nedenfor er ikke prøvd på en. Den er for Tizen 7.0 og nyere: TV-er fra 2023 og fremover, og eldre som Samsung har oppgradert. Den er ikke i Samsungs appbutikk.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-samsung-unsigned.wgt">Last ned Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Nyheter</a></p>

## 1. Slå på utviklermodus på TV-en

1. Åpne **Apps** og tast **12345** med fjernkontrollen.
2. Slå på **Developer mode** og skriv inn datamaskinens IP-adresse.
3. Start TV-en på nytt: hold inne av/på-knappen til Samsung-logoen vises.

## 2. Installer Nyvy

En Samsung-TV tar bare imot apper som er signert for akkurat den TV-en. Det gjør [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest). Det er et gratis program for Windows, Mac og Linux, laget av andre og ikke av Nyvy, og du logger på Samsung-kontoen din med det.

1. Last ned programmet og start det.
2. Skriv inn TV-ens IP-adresse under **Connect to TV**.
3. Velg **Install from GitHub**, skriv `newlund/nyvy-guide` og trykk på Enter. Programmet henter selv den nyeste Nyvy.
4. Logg på Samsung-kontoen din når programmet ber om det. Gjør deretter trinn 3 en gang til: installasjonen fortsetter ikke av seg selv.

Har du Samsungs Tizen Studio, kan du signere og installere filen ovenfor med det i stedet. Behold det samme sertifikatet for oppdateringer.

## Oppdatering

Gjør trinn 2 og 3 igjen, på den samme datamaskinen. Kontoer, favoritter og innstillinger beholdes.

**Ikke bruk «Select file to install»** i TizenBrew Installer. Det sletter sertifikatet som programmet har laget for deg, og da avviser TV-en neste oppdatering («Author certificate not match»). Skjer det, avinstallerer du Nyvy på TV-en og installerer på nytt; da går kontoer, favoritter og innstillinger tapt.

## Finnes ikke ennå

Undertekster i direktesendinger og forhåndsbilder ved spoling.

Har du prøvd? [Fortell hvordan det gikk](https://github.com/newlund/nyvy-guide/issues), og hvilken TV-modell du har.

</div>
