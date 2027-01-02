---
layout: default
title: Instalacja
lang: pl
---

# Instalacja Nyvy

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
  <button type="button" data-platform="samsung">Samsung (beta)</button>
</div>

<div class="platform" data-platform="lg" markdown="1">

<h2 class="platform-title">LG webOS</h2>

<p class="lead">Nyvy nie ma jeszcze w LG Content Store. Do tego czasu instalujesz aplikację samodzielnie w trybie dewelopera telewizora, z komputera w tej samej sieci. Za pierwszym razem zajmuje to około 15 minut.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/com.nyvy.tv_{{ site.app_version }}_all.ipk">Pobierz Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Co nowego</a></p>

## 1. Włącz tryb dewelopera w telewizorze

1. Na komputerze załóż bezpłatne konto dewelopera LG na [webostv.developer.lge.com](https://webostv.developer.lge.com).
2. Na telewizorze zainstaluj aplikację **Developer Mode** z LG Content Store i zaloguj się tym kontem.
3. Włącz **Dev Mode Status**. Telewizor uruchomi się ponownie.
4. Otwórz ponownie Developer Mode, włącz **Key Server** i zanotuj adres IP telewizora oraz wyświetlone hasło.

## 2. Zainstaluj narzędzia na komputerze

Zainstaluj [Node.js](https://nodejs.org), a potem uruchom to w terminalu:

```
npm install -g @webos-tools/cli
```

## 3. Połącz komputer z telewizorem

```
ares-setup-device --add tv --info "host=IP-TV port=9922 username=prisoner"
ares-novacom --device tv --getkey
```

Zastąp IP-TV adresem telewizora. Gdy pojawi się prośba, wpisz hasło z aplikacji Developer Mode.

## 4. Zainstaluj Nyvy

```
ares-install --device tv com.nyvy.tv_{{ site.app_version }}_all.ipk
```

Uruchom to w folderze, w którym zapisałeś pobrany plik. Potem Nyvy pojawi się wśród aplikacji telewizora.

Wolisz program z przyciskami? [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) zainstaluje ten sam plik.

## Aktualizacja

Pobierz nowy plik i powtórz krok 4. Konto, ulubione i ustawienia zostają zachowane.

## Utrzymuj tryb dewelopera

Tryb dewelopera działa przez ograniczony czas, widoczny w aplikacji Developer Mode. Otwieraj ją od czasu do czasu i przedłużaj sesję. Gdy czas minie, aplikacje zainstalowane w ten sposób zostaną usunięte: włącz ponownie tryb dewelopera i powtórz krok 4.

</div>

<div class="platform" data-platform="android" markdown="1">

<h2 class="platform-title">Android TV / Google TV</h2>

<p class="lead">Nyvy działa na Android TV i Google TV, na przykład na Chromecaście z Google TV. Nie ma jej jeszcze w Google Play, więc instalujesz plik samodzielnie. Wideo odtwarza wbudowany odtwarzacz Androida.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Pobierz Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Co nowego</a></p>

## Bez komputera

1. Zainstaluj na telewizorze aplikację **Downloader** z Google Play.
2. Pozwól jej instalować aplikacje: za pierwszym razem telewizor zapyta; wybierz **Ustawienia** i włącz **Downloader**. (Albo wcześniej: **Ustawienia → Aplikacje → Specjalny dostęp aplikacji → Instalowanie nieznanych aplikacji**; w niektórych modelach **Bezpieczeństwo i ograniczenia → Nieznane źródła**.)
3. Otwórz Downloader i wpisz ten adres:

   `https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk`

4. Po zakończeniu pobierania wybierz **Zainstaluj**. Nyvy pojawi się wśród aplikacji telewizora.

## Z komputerem

1. Na telewizorze otwórz **Ustawienia → System → Informacje** i naciśnij siedem razy OK na **Kompilacja systemu Android TV**. Opcje programisty są teraz włączone.
2. Otwórz **Ustawienia → System → Opcje programisty** i włącz **Debugowanie bezprzewodowe**.
3. Na komputerze zainstaluj [narzędzia platformy](https://developer.android.com/tools/releases/platform-tools) Androida (adb).
4. W Debugowaniu bezprzewodowym wybierz **Sparuj urządzenie za pomocą kodu parowania**. Następnie uruchom to w terminalu, w folderze z pobranym plikiem:

```
adb pair TV-IP:PAIRING-PORT CODE
adb connect TV-IP:PORT
adb install nyvy-{{ site.app_version }}-android.apk
```

Użyj tego, co pokazuje telewizor: portu parowania i kodu na ekranie parowania, drugiego portu na ekranie Debugowanie bezprzewodowe. Starsze modele bez Debugowania bezprzewodowego: włącz **Debugowanie USB** lub **Debugowanie sieciowe**, uruchom `adb connect TV-IP` i zaakceptuj pytanie na telewizorze.

Nazwy menu mogą się nieco różnić w zależności od modelu.

## Aktualizacja

Zainstaluj nowy plik w ten sam sposób. Konto, ulubione i ustawienia zostają zachowane. Jeśli Nyvy trafi później do Google Play, odinstaluj tę wersję jeden raz przed instalacją tamtej.

</div>

<div class="platform" data-platform="samsung" markdown="1">

<h2 class="platform-title">Samsung (beta)</h2>

<p class="lead"><strong>To jest wersja beta.</strong> Nyvy działała dotąd tylko w emulatorze telewizora firmy Samsung, nigdy na prawdziwym telewizorze Samsung, a poniższych kroków na żadnym nie wypróbowano. Jest przeznaczona dla systemu Tizen 7.0 i nowszych: telewizorów od 2023 roku oraz starszych, które Samsung zaktualizował. Nie ma jej w sklepie z aplikacjami Samsunga.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-samsung-unsigned.wgt">Pobierz Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Co nowego</a></p>

## 1. Włącz tryb dewelopera w telewizorze

1. Otwórz **Apps** i wpisz pilotem **12345**.
2. Włącz **Developer mode** i podaj adres IP komputera.
3. Uruchom telewizor ponownie: przytrzymaj przycisk zasilania, aż pojawi się logo Samsung.

## 2. Zainstaluj Nyvy

Telewizor Samsung przyjmuje tylko aplikacje podpisane dla tego konkretnego telewizora. Robi to [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest). To bezpłatny program dla systemów Windows, Mac i Linux, stworzony przez inne osoby, a nie przez Nyvy; logujesz się w nim na swoje konto Samsung.

1. Pobierz program i uruchom go.
2. W polu **Connect to TV** podaj adres IP telewizora.
3. Wybierz **Install from GitHub**, wpisz `newlund/nyvy-guide` i naciśnij Enter. Program sam pobierze najnowszą wersję Nyvy.
4. Zaloguj się na konto Samsung, gdy program o to poprosi. Następnie powtórz krok 3: instalacja nie ruszy dalej sama.

Jeśli masz Tizen Studio firmy Samsung, możesz za jego pomocą podpisać i zainstalować powyższy plik. Do aktualizacji używaj tego samego certyfikatu.

## Aktualizacja

Powtórz kroki 2 i 3 na tym samym komputerze. Konta, ulubione i ustawienia zostają zachowane.

**Nie używaj opcji „Select file to install”** w TizenBrew Installer. Usuwa ona certyfikat, który program dla Ciebie utworzył, a wtedy telewizor odrzuca następną aktualizację („Author certificate not match”). Jeśli tak się stanie, odinstaluj Nyvy z telewizora i zainstaluj ponownie; konta, ulubione i ustawienia wtedy przepadną.

## Jeszcze niedostępne

Napisy w transmisjach na żywo i obrazy podglądu przy przewijaniu.

Udało Ci się wypróbować? [Napisz, jak poszło](https://github.com/newlund/nyvy-guide/issues) i jaki masz model telewizora.

</div>
