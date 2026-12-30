---
layout: default
title: Manual
lang: es
---

# Manual

<p class="lead">Todo lo que necesitas para empezar con Nyvy y sacarle el máximo partido.</p>

**Contenido:** [Primeros pasos](#getting-started) · [El mando](#remote) · [TV en directo](#live-tv) · [Guía de TV y catch-up](#tv-guide) · [Películas y series](#films-series) · [Audio y subtítulos](#audio-subtitles) · [Buscar, favoritos y orden](#search) · [Ajustes](#settings) · [Preguntas frecuentes](#faq)

## Primeros pasos {#getting-started}

![Primeros pasos](../assets/screens/es/login.jpg)

Nyvy es un reproductor multimedia para IPTV y Jellyfin. La aplicación no incluye canales, películas ni series. Necesitas una suscripción con un proveedor de IPTV, un servidor Jellyfin propio o ambas cosas.

### Iniciar sesión

La primera vez que abres Nyvy, elige una pestaña:

| Pestaña | Qué introduces | Qué obtienes |
|---|---|---|
| **IPTV** | La dirección o el enlace de tu proveedor, y el usuario y la contraseña si te los dieron | TV en directo y guía de TV. Con usuario y contraseña, normalmente también catch-up, películas y series |
| **Jellyfin** | La dirección de tu servidor, y un usuario y una contraseña o un código con Quick Connect | Las películas y series del servidor |

Tras iniciar sesión, Nyvy descarga el catálogo y la guía de TV. La primera vez puede tardar un minuto; después va rápido. Al abrir Nyvy, el catálogo y la guía se actualizan solos si tienen más de 12 horas, y siempre puedes actualizarlos tú en *Ajustes → Cuenta*.

¿Quieres echar un vistazo primero? Elige *Omitir por ahora*. Puedes añadir tu proveedor más tarde en *Ajustes → Cuenta → Añadir proveedor*.

### IPTV

Introduce lo que te dio tu proveedor. Nyvy averigua por sí mismo qué tipo de cuenta es:

- **Dirección, usuario y contraseña:** rellena los tres campos.
- **Solo un enlace:** introduce el enlace en el campo de la dirección y deja vacíos el usuario y la contraseña. Si el enlace ya contiene los datos de acceso, Nyvy los usa, y así tienes películas y series cuando el proveedor las ofrece.

Si el enlace es una lista M3U normal, tienes TV en directo, guía de TV, favoritos y búsqueda, pero no películas ni series.

### Jellyfin

Nyvy muestra películas y series de tu propio servidor Jellyfin, versión 10.9 o posterior. El televisor debe poder conectarse al servidor.

- **Quick Connect:** elige *Quick Connect* y Nyvy muestra un código. Abre el menú de usuario en una aplicación de Jellyfin en la que ya hayas iniciado sesión, elige Quick Connect e introduce el código. Así no tienes que escribir la contraseña con el mando.
- **Igual en todas partes:** los favoritos, lo que has visto y dónde te quedaste se guardan en el servidor y te acompañan en tus otras aplicaciones de Jellyfin.
- **Audio e imagen que el televisor no puede reproducir:** Nyvy pide al servidor que convierta la película, si tu usuario tiene permiso. La primera vez, una película que convierte el servidor puede tardar hasta un minuto más o menos en empezar en un servidor pequeño.

La TV en directo y la música de Jellyfin no se muestran en Nyvy.

### Varias cuentas

Puedes tener varias cuentas a la vez, por ejemplo un proveedor de IPTV y un servidor Jellyfin. Añade más en *Ajustes → Cuenta → Añadir proveedor* y, si quieres, ponles un nombre.

- **En las listas**, cada cuenta tiene su propio encabezado con sus categorías. OK sobre el encabezado lo pliega o lo abre.
- **En la búsqueda y en Favoritos** ves de qué cuenta procede un título.
- **Los números de canal** y el cambio de canal se quedan dentro de la cuenta que estás viendo.

## El mando {#remote}

| Botón | Función |
|---|---|
| Flechas y OK | Moverse y seleccionar |
| Atrás | Volver. En el menú lateral: salir de Nyvy |
| Rojo · Verde · Amarillo | Atajos (ver abajo) |
| CH+ / CH− | Cambiar de canal · pasar páginas en listas |
| Reproducir/Pausa | Pausar y continuar |
| Avance/retroceso rápido | Saltar 60 segundos |
| Info | Mostrar la barra de información (TV en directo) |
| Números | Ir directamente a un número de canal |

El Magic Remote también funciona: apunta para marcar, haz clic para seleccionar y desplázate con la rueda.

**¿Tu mando no tiene botones de colores?** Muchos Magic Remote no los tienen, y no los necesitas: todo funciona con botones en pantalla. ☆ *Favorito* está en la página de detalles de películas y series, a la derecha de la lista de canales (pulsa derecha) y en la barra de información a pantalla completa. *Orden* está arriba en las listas, y *Audio y subtítulos* y *Canal anterior* en la barra de información. Si aun así quieres los atajos, pulsa **123** en el mando: aparece en pantalla un panel con los botones de colores. Rojo: favorito · Verde: ordenar, o audio y subtítulos mientras ves · Amarillo: canal anterior.

### Qué hace Atrás

| Dónde estás | Atrás |
|---|---|
| El menú lateral | Pregunta si quieres salir de Nyvy |
| Una lista en *TV en directo*, *Películas* o *Series* | Primero a las categorías, luego al menú lateral |
| La búsqueda o los ajustes | Al menú lateral |
| La página de detalles de una película o serie | Vuelve a la lista |
| Una película o un episodio en reproducción | Primero oculta la barra de avance y los botones; la siguiente pulsación sale. Nyvy recuerda dónde te quedaste |
| TV en directo a pantalla completa | Por orden: borra un número de canal a medio escribir, sale de la fila de botones, oculta la barra de información, sale de la pantalla completa |
| La lista de canales o *Audio y subtítulos* está abierta | La cierra |
| Un cuadro de diálogo, por ejemplo el PIN | Lo cierra sin cambiar nada |

## TV en directo {#live-tv}

![TV en directo](../assets/screens/es/live.jpg)
![TV en directo](../assets/screens/es/live-fullscreen.jpg)
![TV en directo](../assets/screens/es/channel-list.jpg)

- **Elegir canal:** a la izquierda están las categorías y en el centro los canales con el programa actual. OK reproduce el canal en la vista previa; OK otra vez pasa a pantalla completa.
- **A pantalla completa:**
  - Arriba/abajo o CH+/CH− cambian de canal.
  - OK selecciona los botones de la barra de información: *Canales*, *Audio y subtítulos*, ☆ *Favorito*, *Canal anterior*, canal arriba/abajo y *Atrás*. Izquierda/derecha se mueven entre ellos, OK selecciona.
  - Izquierda/derecha o Info muestran la barra de información con ahora y después.
  - Los números van a un canal.
  - Atrás oculta primero la barra de información; pulsa Atrás otra vez para salir de la pantalla completa.

### Más sobre la TV en directo

- **Vista previa:** OK sobre un canal de la lista lo reproduce en el recuadro de la derecha; otro OK lo pone a pantalla completa. Atrás desde la pantalla completa te lleva a la lista, y la vista previa sigue.
- **Cambiar de canal a pantalla completa:** pulsa OK y elige *Canales*, y la lista de canales se abre sobre la imagen.
- **Números de canal:** escribe los dígitos con el mando. Nyvy cambia tras un momento.
- **Canal anterior:** el botón de la barra de información te devuelve al canal que veías antes.
- **Marcas:** ↺ significa que el canal tiene catch-up. La línea bajo el programa muestra cuánto ha avanzado. En el recuadro de la derecha, *Catch-up · 2 días* indica hasta dónde llega el archivo.
- **Ordenar por calidad:** Nyvy lee HD y 4K en los nombres de los canales, así que los mejores van primero.

## Guía de TV y catch-up {#tv-guide}

![Guía de TV y catch-up](../assets/screens/es/guide.jpg)

- **La guía de TV** muestra los programas de todos los canales en una cuadrícula con una línea de «ahora». OK en un programa en emisión abre el canal.
- **Catch-up:** los canales con ↺ tienen archivo en el proveedor. En ellos puedes retroceder en la guía, abrir un programa ya emitido y avanzar o retroceder en él.

### Moverse por la guía

- Arriba/abajo cambia de canal, y CH+/CH− pasa una página cada vez.
- Izquierda/derecha avanza o retrocede en el tiempo, un programa cada vez. Hacia delante, la guía llega a tres días. Hacia atrás, solo en canales con catch-up, hasta donde llegue el archivo.
- OK sobre un programa en emisión abre el canal a pantalla completa. Sobre uno futuro, Nyvy muestra cuándo empieza, por ejemplo *Empieza a las 21:00*.

### Ver un programa que ya se emitió

1. Abre *Guía de TV* y elige un canal con ↺.
2. Pulsa izquierda hasta llegar al programa. Los programas que se pueden ver después están marcados con ↺, y la información dice *Catch-up: OK para verlo desde el principio*.
3. Pulsa OK. El programa empieza desde el principio.
4. Avanza o retrocede con izquierda/derecha (un minuto entero por pulsación), pausa con OK y sal con Atrás. En un televisor LG, el primer salto en un canal puede tardar hasta 20 segundos; después va más rápido.

## Películas y series {#films-series}

![Películas y series](../assets/screens/es/films.jpg)
![Películas y series](../assets/screens/es/film-details.jpg)
![Películas y series](../assets/screens/es/series-details.jpg)

Las películas y series están disponibles con Jellyfin y con las cuentas IPTV cuyo proveedor las ofrece. Una lista M3U solo da TV en directo.

- **La página de detalles** muestra la sinopsis, el reparto, la calidad (por ejemplo 4K o Dolby Vision) y los botones *Reproducir*, *Continuar* y *Favorito*. Si una película tiene varias versiones, aparecen como opciones debajo de los botones.
- **Series:** elige temporada y episodio. Cuando termina un episodio, el siguiente empieza tras una cuenta atrás.
- **Mientras ves:**
  - OK pausa.
  - Izquierda/derecha saltan 10 segundos (mantén pulsado para saltos más largos). Una imagen de vista previa muestra dónde caerás y OK salta allí.
  - Arriba muestra los botones en pantalla.
  - Atrás oculta primero la barra de progreso y los botones; pulsa Atrás otra vez para salir. Nyvy recuerda dónde te quedaste.

### Versiones

Los proveedores suelen tener la misma película en varias versiones, por ejemplo 4K, 1080p o con otros idiomas y subtítulos. Nyvy las agrupa: la página de detalles las muestra en *Versiones*, y durante la reproducción cambias en *Audio y subtítulos* → *Versión*.

### Archivos de Jellyfin

La página de detalles de una película de Jellyfin muestra el nombre y el tamaño del archivo y la carpeta del servidor en la que está. En la lista, el tamaño aparece debajo de la película.

### Seguir viendo y añadidos recientemente

Al principio de *Películas* y *Series* están tus favoritos, *Seguir viendo* (lo que has empezado) y *Añadidos recientemente* (lo último que añadió el proveedor). En la página de detalles de algo que has empezado pone, por ejemplo, *Continuar desde 42:10*, con *Desde el principio* al lado. Una película puede empezar hasta 15 segundos antes del punto donde la dejaste, porque así arranca más rápido.

### 4K, HDR y Dolby Vision

- **Marcas:** 4K, 1080p, 720p o SD, a veces con HDR o DV (Dolby Vision). Nyvy solo muestra lo que sabe con seguridad, por el título o por haberla reproducido, así que no todas las películas tienen marca.
- **Dolby Vision** se reproduce como Dolby Vision cuando el televisor lo admite. Algunos archivos (copias de Blu-ray con dos capas de imagen) y los televisores sin Dolby Vision muestran la película en HDR10, con la misma resolución.

## Audio y subtítulos {#audio-subtitles}

![Audio y subtítulos](../assets/screens/es/tracks.jpg)

- **Películas y series:** pulsa abajo o Verde para elegir pista de audio, subtítulos y versión.
- **TV en directo:** elige *Audio y subtítulos* en la barra de información (o pulsa Verde) para activar o desactivar los subtítulos de la emisión y elegir la pista de audio.
- **Valores predeterminados:** en *Ajustes → General* eliges el idioma de audio preferido, si los subtítulos están activados, los idiomas de subtítulos (1.ª y 2.ª opción) y el tamaño y estilo del texto.

### Subtítulos de texto y de imagen

- **Los subtítulos de texto** (por ejemplo SRT y ASS) los dibuja Nyvy, con el tamaño y estilo que elijas.
- **Los subtítulos de imagen** (PGS, de Blu-ray) son imágenes ya hechas y se muestran tal cual. El tamaño y el estilo no les afectan. En una película de Jellyfin que el servidor convierte, pueden tardar unos minutos en prepararse la primera vez. Nyvy lo indica mientras esperas.
- **Los subtítulos de la emisión** en directo (DVB y teletexto) los dibuja el televisor. En Nyvy solo los activas o desactivas.

### Buscar subtítulos con Jellyfin

Para las películas y episodios de Jellyfin puedes buscar subtítulos mientras miras: abre *Audio y subtítulos* y elige *Buscar subtítulos*. Nyvy busca en los idiomas de subtítulos que has elegido en *Ajustes → General*. Los que mejor encajan con el archivo aparecen primero. El servidor descarga y guarda el que elijas, y Nyvy lo muestra enseguida.

Para ello hace falta un complemento de subtítulos en el servidor, por ejemplo OpenSubtitles, y que tu usuario pueda descargar subtítulos.

### Pistas que no se pueden reproducir

Una pista que el televisor no puede reproducir aparece atenuada con el texto *no se puede reproducir en este dispositivo*. Las más comunes son DTS y Dolby TrueHD. Si una película solo tiene ese audio, Nyvy lo avisa al empezar y se reproduce sin sonido: elige otra versión si la hay. En las películas de Jellyfin puedes elegir igualmente una pista así si pone *convertido por el servidor*: el servidor convierte entonces el audio, si tu usuario tiene permiso. *Ajustes* → *Acerca de* muestra qué formatos admite tu televisor.

Si el sonido principal de una película no se puede reproducir pero otra pista sí, Nyvy reproduce esa y un aviso indica cuál. Las pistas de comentarios solo se eligen cuando no se puede reproducir nada más; puedes seguir eligiéndolas tú.

### Audiodescripción y subtítulos forzados

Una pista marcada como *Audiodescripción* tiene una voz que también describe lo que ocurre en la imagen. Nyvy solo la elige por sí mismo cuando no se puede reproducir nada más; puedes seguir eligiéndola tú. Los subtítulos marcados como *Forzados* suelen cubrir solo lo que hay que traducir, como carteles y frases en otro idioma.

### Tamaño y estilo de los subtítulos

En *Ajustes* → *General* eliges *Tamaño de subtítulos* (Pequeño, Mediano, Grande o Muy grande) y *Estilo de subtítulos* (Contorno o Caja de fondo). Una vista previa muestra cómo quedará.

*Brillo de los subtítulos* hace los subtítulos menos blancos si te parecen demasiado brillantes, por pasos hasta el 10 %. Se aplica a los subtítulos de texto y de imagen, pero no a los de la emisión en directo, que dibuja el televisor.

## Buscar, favoritos y orden {#search}

![Buscar, favoritos y orden](../assets/screens/es/search.jpg)

- **Buscar:** escribe con el teclado en pantalla o con los números del mando. La búsqueda encuentra canales, películas y series e ignora los acentos (*malmo* encuentra *Malmö*). Los mejores resultados aparecen primero. La búsqueda tiene su propio orden: si lo cambias ahí, tus otras listas no cambian.
- **Favoritos:** elige ☆ *Favorito* en la página de detalles de una película o serie, a la derecha de la lista de canales o en la barra de información a pantalla completa (Rojo es un atajo). Los favoritos aparecen primero en cada lista y en *Favoritos* en el menú.
- **Orden:** el botón *Orden* arriba en las listas (o Verde). Los canales se pueden ordenar por número, calidad o nombre, y las películas y series, por ejemplo, por añadidos recientemente, año, valoración o calidad. Las series también se pueden ordenar por la duración de los episodios.

### Añadir y encontrar favoritos

- **Un canal:** márcalo en la lista de *TV en directo*, pulsa derecha y elige ☆ *Favorito*. A pantalla completa, el mismo botón está en la barra de información (pulsa OK).
- **Una película o serie:** elige ☆ *Favorito* en la página de detalles.
- **Encontrarlos:** en *Favoritos* del menú, separados en canales, películas y series, y al principio de cada lista.
- **Quitar:** elige ★ *Quitar de favoritos* en el mismo sitio.

## Ajustes {#settings}

![Ajustes](../assets/screens/es/settings.jpg)
![Ajustes](../assets/screens/es/parental.jpg)
![Ajustes](../assets/screens/es/about.jpg)

- **Cuenta:**
  - A la izquierda están tus cuentas; a la derecha, los datos de la que has marcado, cuándo se actualizó el catálogo y el botón *Actualizar catálogo*.
  - **Añadir proveedor:** otra cuenta IPTV o un servidor Jellyfin.
  - **Subir** y **Bajar** cambian el orden en que se muestran las cuentas.
  - **Editar datos:** nueva dirección del servidor, nueva contraseña, nuevo nombre o nueva lista. Los favoritos y los puntos de reanudación se conservan mientras sea la misma cuenta.
  - **Cerrar sesión** elimina la cuenta marcada y sus datos guardados del televisor. Tus otras cuentas no se ven afectadas, y lo que hay en tu servidor Jellyfin se queda allí.
- **General:** idioma, formato de hora, audio y subtítulos.
- **Control parental:**
  - El contenido para adultos está oculto desde el principio.
  - Con un PIN de cuatro cifras puedes mostrarlo y bloquear u ocultar categorías concretas.
  - Las categorías bloqueadas requieren el PIN. El mismo PIN vale para todas las cuentas, pero las categorías se bloquean en cada cuenta por separado.
- **Acerca de:** versión, qué formatos puede reproducir tu televisor y el enlace a esta página.

### Configurar el control parental

1. Ve a *Ajustes* → *Control parental* y elige *Configurar PIN parental*. Escribe cuatro dígitos y luego los mismos otra vez.
2. *Mostrar contenido para adultos*: el contenido para adultos está oculto desde el principio, y mostrarlo pide el PIN. Las categorías que parecen para adultos, por ejemplo con XXX o 18+ en el nombre, se marcan automáticamente.
3. *Gestionar categorías*: OK sobre una categoría alterna entre *🔒 Bloqueado* (pide el PIN), *🔞 Adultos* (oculta mientras lo esté el contenido para adultos) y desactivado.
4. Una categoría bloqueada se abre con OK y el PIN. Después sigue desbloqueada hasta que cierres Nyvy.
5. *Cambiar PIN* y *Quitar PIN* están en la misma página.

### Si olvidas el PIN

El PIN no se puede restablecer en Nyvy, a propósito, porque si no un niño podría saltárselo. *Cerrar sesión* también pide el PIN. Lo que queda es eliminar Nyvy del televisor e instalarlo de nuevo. Entonces vuelves a iniciar sesión, y se pierden los favoritos, los puntos donde te quedaste y los ajustes.

### Privacidad

Todo lo que Nyvy guarda se queda en tu televisor: los datos de tu cuenta (cifrados), el catálogo, la guía de TV, los favoritos, dónde te quedaste y los ajustes. No se envía nada a Nyvy. En Jellyfin, los favoritos y dónde te quedaste se guardan también en tu propio servidor. *Cerrar sesión* elimina la cuenta y sus datos del televisor. Más en la página [Privacidad](privacy.html).

## Preguntas frecuentes {#faq}

### «Este canal no está emitiendo ahora»
La emisión del proveedor ha caído o el canal solo emite en eventos concretos. Vuelve a intentarlo más tarde o elige otro canal. OK lo intenta de nuevo.

### «El proveedor no permite más conexiones ahora»
Muchas suscripciones solo permiten una emisión a la vez. Cierra la app en otros dispositivos que usen la misma cuenta, espera un momento y vuelve a intentarlo.

### «El proveedor no responde»
Comprueba la conexión a internet del televisor. Si funciona, lo más probable es que el problema esté en el proveedor.

### Una película no tiene sonido
Lo más probable es que la película solo tenga audio en DTS o Dolby TrueHD, que los televisores LG no pueden reproducir en apps. Elige otra pista de audio u otra versión de la película si la hay.

### Oigo un comentario en lugar de la película
El sonido principal de la película (a menudo DTS) no se puede reproducir en el televisor, así que Nyvy reproduce la única pista posible, a veces un comentario. El aviso del inicio indica cuál. Elige otra versión de la película si la hay.

### La guía de TV está vacía (M3U)
No todas las listas indican una guía. Pide a tu proveedor la dirección de una guía XMLTV e introdúcela en *Ajustes → Cuenta → Editar datos*.

### No veo películas ni series (M3U)
En Nyvy las listas solo dan TV en directo. Si tu proveedor te dio un usuario y una contraseña, inicia sesión con ellos en lugar del enlace para tener películas y series, si el proveedor las ofrece.

### «No hay ninguna lista en esa dirección»
La dirección no es correcta o hace falta iniciar sesión. Si te dieron un usuario y una contraseña, introdúcelos también.

### «Jellyfin ha cerrado la sesión de este televisor»
El servidor ya no acepta el inicio de sesión, por ejemplo porque el dispositivo se eliminó en el servidor. Ve a *Ajustes → Cuenta → Editar datos* e inicia sesión de nuevo.

### No puedo conectarme a mi servidor Jellyfin
Comprueba que el servidor está en marcha, que el televisor está en la misma red o que se puede llegar al servidor desde fuera, y que la dirección es correcta, por ejemplo `192.168.1.5:8096`. El servidor debe tener la versión 10.9 o posterior.

### ¿Cómo salgo de Nyvy?
Pulsa Atrás hasta que el menú lateral esté seleccionado, pulsa Atrás otra vez y elige *Salir*.

### «Reintentando… (2/3)»
El inicio se atascó, y Nyvy lo vuelve a intentar solo, hasta tres veces. Normalmente es un problema temporal del proveedor. Si el tercer intento también falla, Nyvy muestra qué ocurre.

### «Conexión perdida, reintentando…»
La conexión con el proveedor se cortó en mitad de una película o un episodio. Nyvy sigue intentándolo un rato y continúa desde el mismo punto cuando vuelve la conexión. Si se rinde, pulsa OK para continuar donde estabas. Si ocurre a menudo, revisa la red.

### «Este título no está disponible en el proveedor»
El proveedor muestra el título pero ya no tiene el archivo. No se puede arreglar en Nyvy. Elige otra versión si la hay.

### «No se pudieron cargar los detalles»
El proveedor no respondió cuando Nyvy pidió los datos de la película o la serie. Elige *Reintentar*. Si no funciona, espera un momento e inténtalo de nuevo.

### La imagen se entrecorta o se queda cargando
Revisa la red. El 4K necesita unos 25 Mbit/s estables, y una conexión por cable es más fiable que el wifi. Si solo falla un canal o una película, el problema suele estar en el proveedor. Cuando la imagen de una película se detiene esperando datos, aparece un indicador de carga sobre ella hasta que continúa. Si la imagen se detiene una y otra vez, Nyvy muestra de vez en cuando «Conexión lenta: el vídeo está esperando datos», para que sepas que la aplicación no se ha colgado.

### La imagen se queda en negro un instante justo después de empezar una película (LG)
Es intencionado. En películas 4K de 50–60 fotogramas por segundo, algunos televisores LG pueden mostrar rayas finas en el borde superior de la imagen. Nyvy quita la imagen durante una quinta parte de segundo, unos 2 segundos después del inicio, y las rayas desaparecen. El sonido continúa mientras tanto.

### «Se cambió al reproductor propio del televisor para que la película se reproduzca sin cortes»
Unas pocas películas 4K con una tasa de bits muy alta tienen tramos demasiado grandes para el reproductor de Nyvy en el televisor. Entonces Nyvy continúa en el reproductor propio del televisor desde el mismo punto, para que la película siga. Los subtítulos que hayas elegido los dibuja entonces el televisor con su propio estilo, así que pueden verse distintos de tus ajustes.

### Ajustes muestra «Download stalled»
El proveedor dejó de enviar la lista o la guía de TV a mitad de camino, y Nyvy se rindió tras 30 segundos. Lo que ya tenías se conserva. Inténtalo más tarde: *Ajustes* → *Cuenta* → *Actualizar catálogo*.

### No aparecen los subtítulos
Comprueba que la pista correcta está elegida en *Audio y subtítulos*. Algunas pistas solo tienen texto para diálogos en otros idiomas, y en escenas silenciosas no aparece nada. Los subtítulos de la emisión en directo solo existen si el canal los envía.

### Las horas de la guía de TV no cuadran
Comprueba la hora y la zona horaria en los ajustes del propio televisor. Si son correctas, los datos de la guía del proveedor están mal.

### Un canal no tiene información de programas (M3U)
Nyvy asocia los canales con la guía de TV por tvg-id, o si no por el nombre del canal. Si un canal no tiene ninguno de los dos, o el nombre es distinto, no se puede asociar. El proveedor puede corregirlo en la lista.

### El catálogo parece desactualizado
Nyvy actualiza el catálogo y la guía de TV al abrir la app, si tienen más de 12 horas. Para actualizar al momento: *Ajustes* → *Cuenta* → *Actualizar catálogo*.

### «Cargando tu catálogo de nuevo»
El televisor puede borrar los datos guardados de una app cuando le queda poco espacio. Nyvy vuelve entonces a descargar los canales, películas, series y la guía de TV, lo que tarda uno o dos minutos. Tu inicio de sesión, tus favoritos y Seguir viendo se conservan, así que no tienes que hacer nada.

### ¿No encontraste la respuesta?
Informa de un problema o sugiere una mejora en [GitHub](https://github.com/newlund/nyvy-guide/issues) (necesitas una cuenta gratuita de GitHub). Indica qué versión tienes (*Ajustes* → *Acerca de*) y qué pasó.

## Glosario

- **Jellyfin:** un servidor multimedia gratuito que gestionas tú, por ejemplo en un ordenador o NAS en casa, con tus propias películas y series.
- **Quick Connect:** inicio de sesión en Jellyfin con un código que apruebas en otra aplicación, en lugar de una contraseña.
- **Xtream Codes:** una forma habitual de que los proveedores de IPTV ofrezcan canales, películas y series, con una dirección de servidor, un usuario y una contraseña. En Nyvy los introduces en la pestaña *IPTV*.
- **M3U:** una lista de reproducción: una larga lista de canales y sus direcciones. Ofrece TV en directo, pero no películas ni series en Nyvy.
- **EPG / XMLTV:** datos de la guía de TV: qué se emite y cuándo. XMLTV es el formato de archivo.
- **Catch-up:** ver programas que ya se emitieron, desde el archivo del proveedor (marcados con ↺).
- **4K:** una imagen de 3840×2160 puntos, cuatro veces más que Full HD (1080p).
- **HDR:** un rango de contraste y color más amplio que una imagen normal. HDR10 es la variante más común.
- **Dolby Vision:** una variante de HDR en la que la imagen se ajusta escena a escena.
- **Dolby Digital / Dolby Digital Plus:** formatos de sonido envolvente habituales que el televisor puede reproducir.
- **DTS / Dolby TrueHD:** formatos de audio de cine y Blu-ray que los televisores LG no pueden reproducir en apps.
