---
layout: default
title: Instalacja
lang: pl
---

# Instalacja Nyvy

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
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

<p class="lead">Nyvy działa też na Android TV i Google TV, na przykład na Chromecaście z Google TV. Nie ma jej jeszcze w Google Play, więc instalujesz plik samodzielnie. Wideo odtwarza wbudowany odtwarzacz Androida; obrazy podglądu przy przewijaniu nie są tam jeszcze dostępne.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Pobierz Nyvy {{ site.app_version }} na Android TV</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Co nowego</a></p>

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
