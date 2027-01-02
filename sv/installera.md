---
layout: default
title: Installera
lang: sv
---

# Installera Nyvy

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
  <button type="button" data-platform="samsung">Samsung (beta)</button>
</div>

<div class="platform" data-platform="lg" markdown="1">

<h2 class="platform-title">LG webOS</h2>

<p class="lead">Nyvy finns inte i LG Content Store än. Tills vidare installerar du den själv med TV:ns utvecklarläge, från en dator i samma nätverk. Första gången tar det ungefär 15 minuter.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/com.nyvy.tv_{{ site.app_version }}_all.ipk">Ladda ner Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Nyheter</a></p>

## 1. Slå på utvecklarläget på TV:n

1. Skapa ett gratis LG-utvecklarkonto på [webostv.developer.lge.com](https://webostv.developer.lge.com) från en dator.
2. Installera appen **Developer Mode** från LG Content Store på TV:n och logga in med kontot.
3. Slå på **Dev Mode Status**. TV:n startar om.
4. Öppna Developer Mode igen, slå på **Key Server** och anteckna TV:ns IP-adress och lösenfrasen som visas.

## 2. Installera verktygen på datorn

Installera [Node.js](https://nodejs.org) och kör sedan detta i en terminal:

```
npm install -g @webos-tools/cli
```

## 3. Koppla datorn till TV:n

```
ares-setup-device --add tv --info "host=TV-IP port=9922 username=prisoner"
ares-novacom --device tv --getkey
```

Byt TV-IP mot TV:ns adress. Skriv lösenfrasen från Developer Mode-appen när du blir tillfrågad.

## 4. Installera Nyvy

```
ares-install --device tv com.nyvy.tv_{{ site.app_version }}_all.ipk
```

Kör detta i mappen där du sparade den nedladdade filen. Sedan finns Nyvy bland TV:ns appar.

Vill du hellre ha ett program med knappar? [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) kan installera samma fil.

## Uppdatera

Ladda ner den nya filen och gör steg 4 igen. Konto, favoriter och inställningar finns kvar.

## Håll utvecklarläget igång

Utvecklarläget gäller en begränsad tid, som visas i Developer Mode-appen. Öppna den då och då och förläng sessionen. Om tiden tar slut tas appar som installerats på det här sättet bort: slå på utvecklarläget igen och gör om steg 4.

</div>

<div class="platform" data-platform="android" markdown="1">

<h2 class="platform-title">Android TV / Google TV</h2>

<p class="lead">Nyvy fungerar på Android TV och Google TV, till exempel en Chromecast med Google TV. Appen finns inte på Google Play än, så du installerar filen själv. Videon spelas i Androids egen spelare.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Ladda ner Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Nyheter</a></p>

## Utan dator

1. Installera appen **Downloader** från Google Play på TV:n.
2. Låt den installera appar: första gången frågar TV:n; välj **Inställningar** och slå på **Downloader**. (Eller i förväg: **Inställningar → Appar → Särskild appåtkomst → Installera okända appar**; på vissa modeller **Säkerhet och begränsningar → Okända källor**.)
3. Öppna Downloader och skriv in den här adressen:

   `https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk`

4. När filen är nedladdad väljer du **Installera**. Nyvy finns sedan bland TV:ns appar.

## Med dator

1. Öppna **Inställningar → System → Om** på TV:n och tryck OK på **Version av Android TV:s operativsystem** sju gånger. Nu är utvecklaralternativen påslagna.
2. Öppna **Inställningar → System → Utvecklaralternativ** och slå på **Trådlös felsökning**.
3. Installera Androids [plattformsverktyg](https://developer.android.com/tools/releases/platform-tools) (adb) på datorn.
4. Välj **Parkoppla enheten med en parkopplingskod** under Trådlös felsökning. Kör sedan det här i en terminal, i mappen med den nedladdade filen:

```
adb pair TV-IP:PAIRING-PORT CODE
adb connect TV-IP:PORT
adb install nyvy-{{ site.app_version }}-android.apk
```

Använd det TV:n visar: parkopplingsporten och koden på parkopplingsskärmen, den andra porten på skärmen för Trådlös felsökning. Äldre modeller utan Trådlös felsökning: slå på **USB-felsökning** eller **Nätverksfelsökning**, kör `adb connect TV-IP` och godkänn frågan på TV:n.

Menynamnen kan skilja sig lite mellan modeller.

## Uppdatera

Installera den nya filen på samma sätt. Konto, favoriter och inställningar finns kvar. Om Nyvy senare kommer till Google Play avinstallerar du den här versionen en gång innan du installerar den.

</div>

<div class="platform" data-platform="samsung" markdown="1">

<h2 class="platform-title">Samsung (beta)</h2>

<p class="lead"><strong>Det här är en beta.</strong> Nyvy har bara körts i Samsungs TV-emulator, aldrig på en riktig Samsung-TV, och stegen nedan är inte provade på någon. Den är för Tizen 7.0 och senare: TV-apparater från 2023 och framåt, och äldre som Samsung har uppgraderat. Den finns inte i Samsungs appbutik.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-samsung-unsigned.wgt">Ladda ner Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Nyheter</a></p>

## 1. Slå på utvecklarläget på TV:n

1. Öppna **Apps** och skriv **12345** med fjärrkontrollen.
2. Slå på **Developer mode** och ange datorns IP-adress.
3. Starta om TV:n: håll in strömknappen tills Samsungs logotyp visas.

## 2. Installera Nyvy

En Samsung-TV tar bara emot appar som är signerade för just den TV:n. [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest) gör det. Det är ett gratisprogram för Windows, Mac och Linux, gjort av andra och inte av Nyvy, och du loggar in på ditt Samsung-konto med det.

1. Ladda ner programmet och starta det.
2. Ange TV:ns IP-adress under **Connect to TV**.
3. Välj **Install from GitHub**, skriv `newlund/nyvy-guide` och tryck på Enter. Programmet hämtar själv senaste Nyvy.
4. Logga in på ditt Samsung-konto när programmet ber om det. Gör sedan steg 3 en gång till: installationen fortsätter inte av sig själv.

Har du Samsungs Tizen Studio kan du signera och installera filen ovan med det i stället. Behåll samma certifikat för uppdateringar.

## Uppdatera

Gör steg 2 och 3 igen, på samma dator. Konton, favoriter och inställningar finns kvar.

**Använd inte ”Select file to install”** i TizenBrew Installer. Det raderar certifikatet som programmet har gjort åt dig, och då vägrar TV:n ta emot nästa uppdatering (”Author certificate not match”). Om det händer avinstallerar du Nyvy på TV:n och installerar på nytt; då försvinner konton, favoriter och inställningar.

## Finns inte än

Undertexter i direktsändningar och förhandsbilder vid spolning.

Har du provat? [Berätta hur det gick](https://github.com/newlund/nyvy-guide/issues) och vilken TV-modell du har.

</div>
