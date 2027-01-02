---
layout: default
title: Install
lang: en
---

# Install Nyvy

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
  <button type="button" data-platform="samsung">Samsung (beta)</button>
</div>

<div class="platform" data-platform="lg" markdown="1">

<h2 class="platform-title">LG webOS</h2>

<p class="lead">Nyvy isn't in the LG Content Store yet. Until then you install it yourself with the TV's Developer Mode, from a computer on the same network. The first time takes about 15 minutes.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/com.nyvy.tv_{{ site.app_version }}_all.ipk">Download Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">What's new</a></p>

## 1. Turn on Developer Mode on the TV

1. On a computer, create a free LG developer account at [webostv.developer.lge.com](https://webostv.developer.lge.com).
2. On the TV, install the **Developer Mode** app from the LG Content Store and sign in with that account.
3. Turn on **Dev Mode Status**. The TV restarts.
4. Open Developer Mode again, turn on **Key Server** and note the TV's IP address and the passphrase shown.

## 2. Install the tools on the computer

Install [Node.js](https://nodejs.org), then run this in a terminal:

```
npm install -g @webos-tools/cli
```

## 3. Connect the computer to the TV

```
ares-setup-device --add tv --info "host=TV-IP port=9922 username=prisoner"
ares-novacom --device tv --getkey
```

Replace TV-IP with the TV's address. When asked, type the passphrase from the Developer Mode app.

## 4. Install Nyvy

```
ares-install --device tv com.nyvy.tv_{{ site.app_version }}_all.ipk
```

Run this in the folder where you saved the downloaded file. Nyvy then appears among the TV's apps.

Prefer a program with buttons? [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) can install the same file.

## Updating

Download the new file and repeat step 4. Your account, favorites and settings are kept.

## Keep Developer Mode on

Developer Mode runs for a limited time, shown in the Developer Mode app. Open it now and then and extend the session. If it runs out, apps installed this way are removed: turn Developer Mode on again and repeat step 4.

</div>

<div class="platform" data-platform="android" markdown="1">

<h2 class="platform-title">Android TV / Google TV</h2>

<p class="lead">Nyvy runs on Android TV and Google TV, for example a Chromecast with Google TV. It isn't in Google Play yet, so you install the file yourself. Video plays in Android's own player.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Download Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">What's new</a></p>

## Without a computer

1. On the TV, install the **Downloader** app from Google Play.
2. Let it install apps: the first time, the TV asks; choose **Settings** and turn on **Downloader**. (Or beforehand: **Settings → Apps → Special app access → Install unknown apps**; on some models **Security & restrictions → Unknown sources**.)
3. Open Downloader and enter this address:

   `https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk`

4. When the download is done, choose **Install**. Nyvy then appears among the TV's apps.

## With a computer

1. On the TV, open **Settings → System → About** and press OK on **Android TV OS build** seven times. Developer options are now on.
2. Open **Settings → System → Developer options** and turn on **Wireless debugging**.
3. On the computer, install Android's [platform tools](https://developer.android.com/tools/releases/platform-tools) (adb).
4. In Wireless debugging, choose **Pair device with pairing code**. Then run this in a terminal, in the folder with the downloaded file:

```
adb pair TV-IP:PAIRING-PORT CODE
adb connect TV-IP:PORT
adb install nyvy-{{ site.app_version }}-android.apk
```

Use what the TV shows: the pairing port and code on the pairing screen, the other port on the Wireless debugging screen. Older models without Wireless debugging: turn on **USB debugging** or **Network debugging**, run `adb connect TV-IP` and accept the question on the TV.

The menu names can differ a little between models.

## Updating

Install the new file the same way. Your account, favorites and settings are kept. If Nyvy later comes to Google Play, uninstall this version once before installing that one.

</div>

<div class="platform" data-platform="samsung" markdown="1">

<h2 class="platform-title">Samsung (beta)</h2>

<p class="lead"><strong>This is a beta.</strong> Nyvy has only run in Samsung’s TV emulator, never on a real Samsung TV, and the steps below haven’t been tried on one. It is for Tizen 7.0 and later: TVs from 2023 and on, and older ones that Samsung has upgraded. It isn’t in Samsung’s app store.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-samsung-unsigned.wgt">Download Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">What's new</a></p>

## 1. Turn on Developer Mode on the TV

1. Open **Apps** and type **12345** with the remote.
2. Turn on **Developer mode** and enter your computer’s IP address.
3. Restart the TV: hold the power button until the Samsung logo appears.

## 2. Install Nyvy

A Samsung TV only takes apps that are signed for that very TV. [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest) does that. It is a free program for Windows, Mac and Linux, made by others and not by Nyvy, and you sign in to your Samsung account with it.

1. Download the program and start it.
2. Under **Connect to TV**, enter the TV’s IP address.
3. Choose **Install from GitHub**, type `newlund/nyvy-guide` and press Enter. The program fetches the latest Nyvy itself.
4. Sign in to your Samsung account when the program asks. Then do step 3 once more: the installation doesn’t continue by itself.

If you have Samsung’s Tizen Studio, you can sign and install the file above with that instead. Keep the same certificate for updates.

## Updating

Do steps 2 and 3 again, on the same computer. Your accounts, favorites and settings are kept.

**Don’t use “Select file to install”** in TizenBrew Installer. It deletes the certificate the program made for you, and the TV then refuses the next update (“Author certificate not match”). If that happens, uninstall Nyvy on the TV and install it again; accounts, favorites and settings are then lost.

## Not there yet

Subtitles in live broadcasts, and preview pictures while seeking.

Have you tried it? [Tell us how it went](https://github.com/newlund/nyvy-guide/issues), and which TV model you have.

</div>
