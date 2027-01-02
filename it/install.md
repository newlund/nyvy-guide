---
layout: default
title: Installa
lang: it
---

# Installare Nyvy

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
  <button type="button" data-platform="samsung">Samsung (beta)</button>
</div>

<div class="platform" data-platform="lg" markdown="1">

<h2 class="platform-title">LG webOS</h2>

<p class="lead">Nyvy non è ancora nel LG Content Store. Nel frattempo la installi tu con la modalità sviluppatore del televisore, da un computer sulla stessa rete. La prima volta richiede circa 15 minuti.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/com.nyvy.tv_{{ site.app_version }}_all.ipk">Scarica Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Novità</a></p>

## 1. Attiva la modalità sviluppatore sul televisore

1. Da un computer, crea un account sviluppatore LG gratuito su [webostv.developer.lge.com](https://webostv.developer.lge.com).
2. Sul televisore, installa l’app **Developer Mode** dal LG Content Store e accedi con quell’account.
3. Attiva **Dev Mode Status**. Il televisore si riavvia.
4. Riapri Developer Mode, attiva **Key Server** e annota l’indirizzo IP del televisore e la passphrase mostrata.

## 2. Installa gli strumenti sul computer

Installa [Node.js](https://nodejs.org), poi esegui questo in un terminale:

```
npm install -g @webos-tools/cli
```

## 3. Collega il computer al televisore

```
ares-setup-device --add tv --info "host=IP-TV port=9922 username=prisoner"
ares-novacom --device tv --getkey
```

Sostituisci IP-TV con l’indirizzo del televisore. Quando richiesto, digita la passphrase dell’app Developer Mode.

## 4. Installa Nyvy

```
ares-install --device tv com.nyvy.tv_{{ site.app_version }}_all.ipk
```

Esegui questo nella cartella in cui hai salvato il file scaricato. Poi Nyvy compare tra le app del televisore.

Preferisci un programma con i pulsanti? [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) può installare lo stesso file.

## Aggiornare

Scarica il nuovo file e ripeti il passo 4. Account, preferiti e impostazioni restano.

## Mantieni attiva la modalità sviluppatore

La modalità sviluppatore dura un tempo limitato, indicato nell’app Developer Mode. Aprila ogni tanto e prolunga la sessione. Se scade, le app installate in questo modo vengono rimosse: riattiva la modalità sviluppatore e ripeti il passo 4.

</div>

<div class="platform" data-platform="android" markdown="1">

<h2 class="platform-title">Android TV / Google TV</h2>

<p class="lead">Nyvy funziona su Android TV e Google TV, per esempio su un Chromecast con Google TV. Non è ancora su Google Play, quindi installi il file da solo. I video vengono riprodotti nel lettore di Android.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Scarica Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Novità</a></p>

## Senza computer

1. Sul televisore, installa l’app **Downloader** da Google Play.
2. Consentile di installare app: la prima volta il televisore lo chiede; scegli **Impostazioni** e attiva **Downloader**. (Oppure prima: **Impostazioni → App → Accesso speciale per le app → Installa app sconosciute**; su alcuni modelli **Sicurezza e limitazioni → Origini sconosciute**.)
3. Apri Downloader e inserisci questo indirizzo:

   `https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk`

4. Al termine del download, scegli **Installa**. Nyvy compare poi tra le app del televisore.

## Con un computer

1. Sul televisore, apri **Impostazioni → Sistema → Informazioni** e premi OK sette volte su **Build sistema operativo Android TV**. Le opzioni sviluppatore sono ora attive.
2. Apri **Impostazioni → Sistema → Opzioni sviluppatore** e attiva **Debug wireless**.
3. Sul computer, installa gli [strumenti della piattaforma](https://developer.android.com/tools/releases/platform-tools) Android (adb).
4. In Debug wireless, scegli **Accoppia dispositivo con codice di accoppiamento**. Poi esegui questo in un terminale, nella cartella con il file scaricato:

```
adb pair TV-IP:PAIRING-PORT CODE
adb connect TV-IP:PORT
adb install nyvy-{{ site.app_version }}-android.apk
```

Usa ciò che mostra il televisore: la porta di accoppiamento e il codice nella schermata di accoppiamento, l’altra porta nella schermata Debug wireless. Modelli più vecchi senza Debug wireless: attiva **Debug USB** o **Debug di rete**, esegui `adb connect TV-IP` e accetta la richiesta sul televisore.

I nomi dei menu possono variare leggermente da un modello all’altro.

## Aggiornare

Installa il nuovo file nello stesso modo. Account, preferiti e impostazioni restano. Se Nyvy arriverà in seguito su Google Play, disinstalla questa versione una volta prima di installare quella.

</div>

<div class="platform" data-platform="samsung" markdown="1">

<h2 class="platform-title">Samsung (beta)</h2>

<p class="lead"><strong>Questa è una beta.</strong> Nyvy è stata eseguita solo nell’emulatore TV di Samsung, mai su un vero televisore Samsung, e i passaggi qui sotto non sono stati provati su nessuno. È per Tizen 7.0 e versioni successive: televisori dal 2023 in poi, e altri più vecchi che Samsung ha aggiornato. Non è nello store di app di Samsung.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-samsung-unsigned.wgt">Scarica Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Novità</a></p>

## 1. Attiva la modalità sviluppatore sul televisore

1. Apri **Apps** e digita **12345** con il telecomando.
2. Attiva **Developer mode** e inserisci l’indirizzo IP del computer.
3. Riavvia il televisore: tieni premuto il tasto di accensione finché non appare il logo Samsung.

## 2. Installa Nyvy

Un televisore Samsung accetta solo app firmate proprio per quel televisore. Se ne occupa [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest). È un programma gratuito per Windows, Mac e Linux, fatto da altri e non da Nyvy, e in esso accedi al tuo account Samsung.

1. Scarica il programma e avvialo.
2. In **Connect to TV**, inserisci l’indirizzo IP del televisore.
3. Scegli **Install from GitHub**, digita `newlund/nyvy-guide` e premi Invio. Il programma scarica da solo l’ultima versione di Nyvy.
4. Accedi al tuo account Samsung quando il programma lo chiede. Poi ripeti il passaggio 3: l’installazione non prosegue da sola.

Se hai Tizen Studio di Samsung, puoi firmare e installare con quello il file qui sopra. Conserva lo stesso certificato per gli aggiornamenti.

## Aggiornare

Ripeti i passaggi 2 e 3, sullo stesso computer. Account, preferiti e impostazioni restano.

**Non usare «Select file to install»** in TizenBrew Installer. Elimina il certificato che il programma ha creato per te, e il televisore rifiuta poi l’aggiornamento successivo («Author certificate not match»). Se succede, disinstalla Nyvy dal televisore e installala di nuovo; account, preferiti e impostazioni vanno allora persi.

## Non ancora disponibile

I sottotitoli nelle trasmissioni in diretta e le immagini di anteprima durante l’avanzamento.

L’hai provata? [Raccontaci com’è andata](https://github.com/newlund/nyvy-guide/issues) e quale modello di televisore hai.

</div>
