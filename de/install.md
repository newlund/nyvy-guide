---
layout: default
title: Installieren
lang: de
---

# Nyvy installieren

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
  <button type="button" data-platform="samsung">Samsung (beta)</button>
</div>

<div class="platform" data-platform="lg" markdown="1">

<h2 class="platform-title">LG webOS</h2>

<p class="lead">Nyvy ist noch nicht im LG Content Store. Bis dahin installierst du die App selbst über den Entwicklermodus des Fernsehers, von einem Computer im selben Netzwerk. Beim ersten Mal dauert das etwa 15 Minuten.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/com.nyvy.tv_{{ site.app_version }}_all.ipk">Nyvy {{ site.app_version }} herunterladen</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Neuerungen</a></p>

## 1. Entwicklermodus am Fernseher einschalten

1. Erstelle am Computer ein kostenloses LG-Entwicklerkonto auf [webostv.developer.lge.com](https://webostv.developer.lge.com).
2. Installiere am Fernseher die App **Developer Mode** aus dem LG Content Store und melde dich mit dem Konto an.
3. Schalte **Dev Mode Status** ein. Der Fernseher startet neu.
4. Öffne Developer Mode erneut, schalte **Key Server** ein und notiere die IP-Adresse des Fernsehers und die angezeigte Passphrase.

## 2. Werkzeuge auf dem Computer installieren

Installiere [Node.js](https://nodejs.org) und führe dann dies in einem Terminal aus:

```
npm install -g @webos-tools/cli
```

## 3. Computer mit dem Fernseher verbinden

```
ares-setup-device --add tv --info "host=TV-IP port=9922 username=prisoner"
ares-novacom --device tv --getkey
```

Ersetze TV-IP durch die Adresse des Fernsehers. Gib auf Nachfrage die Passphrase aus der Developer-Mode-App ein.

## 4. Nyvy installieren

```
ares-install --device tv com.nyvy.tv_{{ site.app_version }}_all.ipk
```

Führe dies in dem Ordner aus, in dem die heruntergeladene Datei liegt. Danach findest du Nyvy bei den Apps des Fernsehers.

Lieber ein Programm mit Knöpfen? [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) kann dieselbe Datei installieren.

## Aktualisieren

Lade die neue Datei herunter und wiederhole Schritt 4. Konto, Favoriten und Einstellungen bleiben erhalten.

## Entwicklermodus aktiv halten

Der Entwicklermodus gilt für eine begrenzte Zeit, die in der Developer-Mode-App angezeigt wird. Öffne sie ab und zu und verlängere die Sitzung. Läuft die Zeit ab, werden so installierte Apps entfernt: Schalte den Entwicklermodus wieder ein und wiederhole Schritt 4.

</div>

<div class="platform" data-platform="android" markdown="1">

<h2 class="platform-title">Android TV / Google TV</h2>

<p class="lead">Nyvy läuft auf Android TV und Google TV, zum Beispiel auf einem Chromecast mit Google TV. Die App ist noch nicht bei Google Play, daher installierst du die Datei selbst. Videos laufen im Android-eigenen Player.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Nyvy {{ site.app_version }} herunterladen</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Neuerungen</a></p>

## Ohne Computer

1. Installiere am Fernseher die App **Downloader** aus Google Play.
2. Erlaube ihr, Apps zu installieren: Beim ersten Mal fragt der Fernseher; wähle **Einstellungen** und schalte **Downloader** ein. (Oder vorab: **Einstellungen → Apps → Spezieller App-Zugriff → Unbekannte Apps installieren**; bei manchen Modellen **Sicherheit & Einschränkungen → Unbekannte Herkunft**.)
3. Öffne Downloader und gib diese Adresse ein:

   `https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk`

4. Wenn der Download fertig ist, wähle **Installieren**. Nyvy erscheint dann bei den Apps des Fernsehers.

## Mit Computer

1. Öffne am Fernseher **Einstellungen → System → Info** und drücke siebenmal OK auf **Android TV OS-Build**. Die Entwickleroptionen sind jetzt eingeschaltet.
2. Öffne **Einstellungen → System → Entwickleroptionen** und schalte **Kabelloses Debugging** ein.
3. Installiere auf dem Computer die Android-[Plattform-Tools](https://developer.android.com/tools/releases/platform-tools) (adb).
4. Wähle unter Kabelloses Debugging **Gerät über einen Kopplungscode koppeln**. Führe dann dies in einem Terminal aus, im Ordner mit der heruntergeladenen Datei:

```
adb pair TV-IP:PAIRING-PORT CODE
adb connect TV-IP:PORT
adb install nyvy-{{ site.app_version }}-android.apk
```

Verwende, was der Fernseher anzeigt: den Kopplungsport und den Code auf dem Kopplungsbildschirm, den anderen Port auf dem Bildschirm Kabelloses Debugging. Ältere Modelle ohne Kabelloses Debugging: schalte **USB-Debugging** oder **Netzwerk-Debugging** ein, führe `adb connect TV-IP` aus und bestätige die Frage am Fernseher.

Die Menünamen können je nach Modell etwas abweichen.

## Aktualisieren

Installiere die neue Datei auf dieselbe Weise. Konto, Favoriten und Einstellungen bleiben erhalten. Falls Nyvy später zu Google Play kommt, deinstalliere diese Version einmal, bevor du jene installierst.

</div>

<div class="platform" data-platform="samsung" markdown="1">

<h2 class="platform-title">Samsung (beta)</h2>

<p class="lead"><strong>Das ist eine Beta.</strong> Nyvy lief bisher nur in Samsungs TV-Emulator, noch nie auf einem echten Samsung-Fernseher, und die folgenden Schritte wurden auf keinem ausprobiert. Sie ist für Tizen 7.0 und neuer: Fernseher ab 2023 und ältere, die Samsung aktualisiert hat. Im App-Store von Samsung gibt es sie nicht.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-samsung-unsigned.wgt">Nyvy {{ site.app_version }} herunterladen</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Neuerungen</a></p>

## 1. Entwicklermodus am Fernseher einschalten

1. Öffne **Apps** und gib mit der Fernbedienung **12345** ein.
2. Schalte **Developer mode** ein und gib die IP-Adresse deines Computers ein.
3. Starte den Fernseher neu: Halte die Ein/Aus-Taste gedrückt, bis das Samsung-Logo erscheint.

## 2. Nyvy installieren

Ein Samsung-Fernseher nimmt nur Apps an, die für genau diesen Fernseher signiert sind. Das erledigt [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest). Es ist ein kostenloses Programm für Windows, Mac und Linux, von anderen gemacht und nicht von Nyvy, und du meldest dich darin mit deinem Samsung-Konto an.

1. Lade das Programm herunter und starte es.
2. Gib unter **Connect to TV** die IP-Adresse des Fernsehers ein.
3. Wähle **Install from GitHub**, gib `newlund/nyvy-guide` ein und drücke die Eingabetaste. Das Programm holt sich das neueste Nyvy selbst.
4. Melde dich bei deinem Samsung-Konto an, wenn das Programm danach fragt. Führe danach Schritt 3 noch einmal aus: Die Installation geht nicht von selbst weiter.

Wenn du Samsungs Tizen Studio hast, kannst du die Datei oben stattdessen damit signieren und installieren. Behalte für Aktualisierungen dasselbe Zertifikat.

## Aktualisieren

Führe die Schritte 2 und 3 noch einmal aus, am selben Computer. Konten, Favoriten und Einstellungen bleiben erhalten.

**Verwende nicht „Select file to install“** in TizenBrew Installer. Dabei wird das Zertifikat gelöscht, das das Programm für dich erstellt hat, und der Fernseher lehnt dann die nächste Aktualisierung ab („Author certificate not match“). Passiert das, deinstalliere Nyvy am Fernseher und installiere es neu; Konten, Favoriten und Einstellungen gehen dabei verloren.

## Noch nicht dabei

Untertitel in Live-Sendungen und Vorschaubilder beim Spulen.

Hast du es ausprobiert? [Erzähl uns, wie es lief](https://github.com/newlund/nyvy-guide/issues) und welches TV-Modell du hast.

</div>
