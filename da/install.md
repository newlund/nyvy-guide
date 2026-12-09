---
layout: default
title: Installér
lang: da
---

# Installér Nyvy

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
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

<p class="lead">Nyvy kører også på Android TV og Google TV, for eksempel en Chromecast med Google TV. Den er ikke på Google Play endnu, så du installerer filen selv. Video afspilles i Androids egen afspiller; eksempelbilleder ved spoling findes ikke der endnu.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Download Nyvy {{ site.app_version }} til Android TV</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Nyheder</a></p>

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
