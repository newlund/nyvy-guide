---
layout: default
title: Installér
lang: da
---

# Installér Nyvy

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
  <button type="button" data-platform="samsung">Samsung (beta)</button>
</div>

<div class="platform" data-platform="lg" markdown="1">

<h2 class="platform-title">LG webOS</h2>

<p class="lead">Nyvy findes ikke i LG Content Store endnu. Indtil da installerer du den selv med tv’ets udviklertilstand fra en computer på samme netværk. Første gang tager det omkring 15 minutter.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/com.nyvy.tv_{{ site.app_version }}_all.ipk">Hent Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Nyheder</a></p>

## 1. Slå udviklertilstand til på tv’et

1. Opret en gratis LG-udviklerkonto på [webostv.developer.lge.com](https://webostv.developer.lge.com) fra en computer.
2. Installér appen **Developer Mode** fra LG Content Store på tv’et, og log ind med kontoen.
3. Slå **Dev Mode Status** til. Tv’et genstarter.
4. Åbn Developer Mode igen, slå **Key Server** til, og notér tv’ets IP-adresse og den viste adgangssætning.

## 2. Installér værktøjerne på computeren

Installér [Node.js](https://nodejs.org), og kør derefter dette i en terminal:

```
npm install -g @webos-tools/cli
```

## 3. Forbind computeren med tv’et

```
ares-setup-device --add tv --info "host=TV-IP port=9922 username=prisoner"
ares-novacom --device tv --getkey
```

Erstat TV-IP med tv’ets adresse. Skriv adgangssætningen fra Developer Mode-appen, når du bliver spurgt.

## 4. Installér Nyvy

```
ares-install --device tv com.nyvy.tv_{{ site.app_version }}_all.ipk
```

Kør dette i mappen, hvor du gemte den hentede fil. Derefter findes Nyvy blandt tv’ets apps.

Foretrækker du et program med knapper? [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) kan installere den samme fil.

## Opdatering

Hent den nye fil, og gentag trin 4. Konto, favoritter og indstillinger bevares.

## Hold udviklertilstanden i gang

Udviklertilstanden gælder i en begrænset tid, som vises i Developer Mode-appen. Åbn den en gang imellem, og forlæng sessionen. Hvis tiden løber ud, fjernes apps installeret på denne måde: slå udviklertilstand til igen, og gentag trin 4.

</div>

<div class="platform" data-platform="android" markdown="1">

<h2 class="platform-title">Android TV / Google TV</h2>

<p class="lead">Nyvy kører på Android TV og Google TV, for eksempel en Chromecast med Google TV. Den er ikke på Google Play endnu, så du installerer filen selv. Video afspilles i Androids egen afspiller.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Hent Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Nyheder</a></p>

## Uden computer

1. Installér appen **Downloader** fra Google Play på tv’et.
2. Lad den installere apps: første gang spørger tv’et; vælg **Indstillinger**, og slå **Downloader** til. (Eller på forhånd: **Indstillinger → Apps → Særlig appadgang → Installer ukendte apps**; på nogle modeller **Sikkerhed og begrænsninger → Ukendte kilder**.)
3. Åbn Downloader, og indtast denne adresse:

   `https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk`

4. Når filen er hentet, vælger du **Installér**. Nyvy vises derefter blandt tv’ets apps.

## Med computer

1. Åbn **Indstillinger → System → Om** på tv’et, og tryk OK på **Android TV OS-build** syv gange. Udviklerindstillinger er nu slået til.
2. Åbn **Indstillinger → System → Udviklerindstillinger**, og slå **Trådløs fejlretning** til.
3. Installér Androids [platformværktøjer](https://developer.android.com/tools/releases/platform-tools) (adb) på computeren.
4. Vælg **Par enhed med parringskode** under Trådløs fejlretning. Kør derefter dette i en terminal, i mappen med den hentede fil:

```
adb pair TV-IP:PAIRING-PORT CODE
adb connect TV-IP:PORT
adb install nyvy-{{ site.app_version }}-android.apk
```

Brug det, tv’et viser: parringsporten og koden på parringsskærmen, den anden port på skærmen Trådløs fejlretning. Ældre modeller uden Trådløs fejlretning: slå **USB-fejlretning** eller **Netværksfejlretning** til, kør `adb connect TV-IP`, og godkend spørgsmålet på tv’et.

Menunavnene kan variere lidt mellem modeller.

## Opdatering

Installér den nye fil på samme måde. Konto, favoritter og indstillinger bevares. Hvis Nyvy senere kommer på Google Play, skal du afinstallere denne version én gang, før du installerer den.

</div>

<div class="platform" data-platform="samsung" markdown="1">

<h2 class="platform-title">Samsung (beta)</h2>

<p class="lead"><strong>Dette er en beta.</strong> Nyvy har kun kørt i Samsungs tv-emulator, aldrig på et rigtigt Samsung-tv, og trinnene nedenfor er ikke prøvet på et. Den er til Tizen 7.0 og nyere: tv fra 2023 og frem, og ældre som Samsung har opgraderet. Den er ikke i Samsungs appbutik.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-samsung-unsigned.wgt">Hent Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Nyheder</a></p>

## 1. Slå udviklertilstand til på tv’et

1. Åbn **Apps**, og tast **12345** med fjernbetjeningen.
2. Slå **Developer mode** til, og angiv computerens IP-adresse.
3. Genstart tv’et: hold tænd/sluk-knappen nede, indtil Samsungs logo vises.

## 2. Installér Nyvy

Et Samsung-tv tager kun imod apps, der er signeret til netop det tv. Det gør [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest). Det er et gratis program til Windows, Mac og Linux, lavet af andre og ikke af Nyvy, og du logger ind på din Samsung-konto med det.

1. Hent programmet, og start det.
2. Angiv tv’ets IP-adresse under **Connect to TV**.
3. Vælg **Install from GitHub**, skriv `newlund/nyvy-guide`, og tryk på Enter. Programmet henter selv den nyeste Nyvy.
4. Log ind på din Samsung-konto, når programmet beder om det. Gør derefter trin 3 en gang til: installationen fortsætter ikke af sig selv.

Har du Samsungs Tizen Studio, kan du signere og installere filen ovenfor med det i stedet. Behold det samme certifikat til opdateringer.

## Opdatering

Gør trin 2 og 3 igen på den samme computer. Konti, favoritter og indstillinger bevares.

**Brug ikke “Select file to install”** i TizenBrew Installer. Det sletter certifikatet, som programmet har lavet til dig, og så afviser tv’et den næste opdatering (“Author certificate not match”). Sker det, skal du afinstallere Nyvy på tv’et og installere igen; så går konti, favoritter og indstillinger tabt.

## Findes ikke endnu

Undertekster i direkte udsendelser og eksempelbilleder ved spoling.

Har du prøvet det? [Fortæl, hvordan det gik](https://github.com/newlund/nyvy-guide/issues), og hvilken tv-model du har.

</div>
