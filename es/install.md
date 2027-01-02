---
layout: default
title: Instalar
lang: es
---

# Instalar Nyvy

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
  <button type="button" data-platform="samsung">Samsung (beta)</button>
</div>

<div class="platform" data-platform="lg" markdown="1">

<h2 class="platform-title">LG webOS</h2>

<p class="lead">Nyvy aún no está en la LG Content Store. Mientras tanto, la instalas tú mismo con el modo desarrollador del televisor, desde un ordenador en la misma red. La primera vez lleva unos 15 minutos.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/com.nyvy.tv_{{ site.app_version }}_all.ipk">Descargar Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Novedades</a></p>

## 1. Activa el modo desarrollador en el televisor

1. En un ordenador, crea una cuenta gratuita de desarrollador de LG en [webostv.developer.lge.com](https://webostv.developer.lge.com).
2. En el televisor, instala la app **Developer Mode** desde la LG Content Store e inicia sesión con esa cuenta.
3. Activa **Dev Mode Status**. El televisor se reinicia.
4. Abre Developer Mode de nuevo, activa **Key Server** y apunta la dirección IP del televisor y la frase de acceso que aparece.

## 2. Instala las herramientas en el ordenador

Instala [Node.js](https://nodejs.org) y luego ejecuta esto en un terminal:

```
npm install -g @webos-tools/cli
```

## 3. Conecta el ordenador al televisor

```
ares-setup-device --add tv --info "host=IP-TV port=9922 username=prisoner"
ares-novacom --device tv --getkey
```

Sustituye IP-TV por la dirección del televisor. Cuando te lo pida, escribe la frase de acceso de la app Developer Mode.

## 4. Instala Nyvy

```
ares-install --device tv com.nyvy.tv_{{ site.app_version }}_all.ipk
```

Ejecuta esto en la carpeta donde guardaste el archivo descargado. Después, Nyvy aparece entre las apps del televisor.

¿Prefieres un programa con botones? [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) puede instalar el mismo archivo.

## Actualizar

Descarga el archivo nuevo y repite el paso 4. Tu cuenta, favoritos y ajustes se conservan.

## Mantén activo el modo desarrollador

El modo desarrollador dura un tiempo limitado, que se muestra en la app Developer Mode. Ábrela de vez en cuando y amplía la sesión. Si se agota, las apps instaladas así se eliminan: vuelve a activar el modo desarrollador y repite el paso 4.

</div>

<div class="platform" data-platform="android" markdown="1">

<h2 class="platform-title">Android TV / Google TV</h2>

<p class="lead">Nyvy funciona en Android TV y Google TV, por ejemplo en un Chromecast con Google TV. Aún no está en Google Play, así que instalas el archivo tú mismo. El vídeo se reproduce en el reproductor propio de Android.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Descargar Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Novedades</a></p>

## Sin ordenador

1. En el televisor, instala la app **Downloader** desde Google Play.
2. Permítele instalar apps: la primera vez, el televisor lo pregunta; elige **Ajustes** y activa **Downloader**. (O antes: **Ajustes → Apps → Acceso especial de aplicaciones → Instalar aplicaciones desconocidas**; en algunos modelos **Seguridad y restricciones → Orígenes desconocidos**.)
3. Abre Downloader e introduce esta dirección:

   `https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk`

4. Cuando termine la descarga, elige **Instalar**. Nyvy aparecerá entre las apps del televisor.

## Con un ordenador

1. En el televisor, abre **Ajustes → Sistema → Información** y pulsa OK siete veces sobre **Compilación de Android TV OS**. Las opciones para desarrolladores quedan activadas.
2. Abre **Ajustes → Sistema → Opciones para desarrolladores** y activa **Depuración inalámbrica**.
3. En el ordenador, instala las [herramientas de plataforma](https://developer.android.com/tools/releases/platform-tools) de Android (adb).
4. En Depuración inalámbrica, elige **Vincular dispositivo con código de vinculación**. Luego ejecuta esto en un terminal, en la carpeta con el archivo descargado:

```
adb pair TV-IP:PAIRING-PORT CODE
adb connect TV-IP:PORT
adb install nyvy-{{ site.app_version }}-android.apk
```

Usa lo que muestra el televisor: el puerto de vinculación y el código en la pantalla de vinculación, el otro puerto en la pantalla de Depuración inalámbrica. Modelos antiguos sin Depuración inalámbrica: activa **Depuración USB** o **Depuración de red**, ejecuta `adb connect TV-IP` y acepta la pregunta en el televisor.

Los nombres de los menús pueden variar un poco según el modelo.

## Actualizar

Instala el archivo nuevo de la misma manera. Se conservan la cuenta, los favoritos y los ajustes. Si Nyvy llega más adelante a Google Play, desinstala esta versión una vez antes de instalar aquella.

</div>

<div class="platform" data-platform="samsung" markdown="1">

<h2 class="platform-title">Samsung (beta)</h2>

<p class="lead"><strong>Esta es una beta.</strong> Nyvy solo se ha ejecutado en el emulador de TV de Samsung, nunca en un televisor Samsung real, y los pasos siguientes no se han probado en ninguno. Es para Tizen 7.0 y posteriores: televisores de 2023 en adelante y otros más antiguos que Samsung ha actualizado. No está en la tienda de aplicaciones de Samsung.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-samsung-unsigned.wgt">Descargar Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Novedades</a></p>

## 1. Activa el modo desarrollador en el televisor

1. Abre **Apps** y escribe **12345** con el mando.
2. Activa **Developer mode** e introduce la dirección IP de tu ordenador.
3. Reinicia el televisor: mantén pulsado el botón de encendido hasta que aparezca el logotipo de Samsung.

## 2. Instala Nyvy

Un televisor Samsung solo acepta apps firmadas para ese mismo televisor. [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest) se encarga de ello. Es un programa gratuito para Windows, Mac y Linux, hecho por otros y no por Nyvy, y en él inicias sesión con tu cuenta de Samsung.

1. Descarga el programa y ábrelo.
2. En **Connect to TV**, introduce la dirección IP del televisor.
3. Elige **Install from GitHub**, escribe `newlund/nyvy-guide` y pulsa Intro. El programa descarga por sí mismo la última versión de Nyvy.
4. Inicia sesión en tu cuenta de Samsung cuando el programa lo pida. Después, repite el paso 3: la instalación no continúa sola.

Si tienes Tizen Studio de Samsung, puedes firmar e instalar con él el archivo de arriba. Conserva el mismo certificado para las actualizaciones.

## Actualizar

Repite los pasos 2 y 3 en el mismo ordenador. Se conservan las cuentas, los favoritos y los ajustes.

**No uses «Select file to install»** en TizenBrew Installer. Borra el certificado que el programa creó para ti, y entonces el televisor rechaza la siguiente actualización («Author certificate not match»). Si ocurre, desinstala Nyvy en el televisor e instálala de nuevo; en ese caso se pierden las cuentas, los favoritos y los ajustes.

## Aún no disponible

Los subtítulos en las emisiones en directo y las imágenes de vista previa al avanzar.

¿Lo has probado? [Cuéntanos cómo fue](https://github.com/newlund/nyvy-guide/issues) y qué modelo de televisor tienes.

</div>
