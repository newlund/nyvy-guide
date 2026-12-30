---
layout: default
title: Anleitung
lang: de
---

# Anleitung

<p class="lead">Alles, was du für den Einstieg in Nyvy brauchst, und wie du das Beste aus der App holst.</p>

**Inhalt:** [Erste Schritte](#getting-started) · [Fernbedienung](#remote) · [Live-TV](#live-tv) · [TV-Programm und Catch-up](#tv-guide) · [Filme und Serien](#films-series) · [Ton und Untertitel](#audio-subtitles) · [Suche, Favoriten und Sortierung](#search) · [Einstellungen](#settings) · [Häufige Fragen](#faq)

## Erste Schritte {#getting-started}

![Erste Schritte](../assets/screens/de/login.jpg)

Nyvy ist ein Mediaplayer für IPTV und Jellyfin. Die App enthält selbst keine Sender, Filme oder Serien. Du brauchst ein Abonnement bei einem IPTV-Anbieter, einen eigenen Jellyfin-Server oder beides.

### Anmelden

Beim ersten Start wählst du einen Tab:

| Tab | Das gibst du ein | Das bekommst du |
|---|---|---|
| **IPTV** | Die Adresse oder den Link von deinem Anbieter sowie Benutzername und Passwort, falls du sie bekommen hast | Live-TV und TV-Programm. Mit Benutzername und Passwort meist auch Catch-up, Filme und Serien |
| **Jellyfin** | Die Adresse deines Servers sowie Benutzername und Passwort oder einen Code mit Quick Connect | Filme und Serien vom Server |

Nach der Anmeldung lädt Nyvy das Angebot und das TV-Programm. Beim ersten Mal kann das eine Minute dauern, danach geht es schnell. Beim Start von Nyvy werden Angebot und TV-Programm automatisch aktualisiert, wenn sie älter als 12 Stunden sind. Du kannst sie jederzeit selbst unter *Einstellungen → Konto* aktualisieren.

Möchtest du dich erst umsehen? Wähle *Überspringen*. Deinen Anbieter kannst du später unter *Einstellungen → Konto → Anbieter hinzufügen* eintragen.

### IPTV

Gib ein, was du von deinem Anbieter bekommen hast. Nyvy findet selbst heraus, um welche Art von Konto es sich handelt:

- **Adresse, Benutzername und Passwort:** Fülle alle drei Felder aus.
- **Nur ein Link:** Gib den Link in das Adressfeld ein und lass Benutzername und Passwort leer. Enthält der Link schon Anmeldedaten, nutzt Nyvy sie, sodass du Filme und Serien bekommst, wenn der Anbieter sie hat.

Ist der Link eine gewöhnliche M3U-Playlist, bekommst du Live-TV, TV-Programm, Favoriten und Suche, aber keine Filme und Serien.

### Jellyfin

Nyvy zeigt Filme und Serien von deinem eigenen Jellyfin-Server, Version 10.9 oder neuer. Der Fernseher muss den Server erreichen können.

- **Quick Connect:** Wähle *Quick Connect*, dann zeigt Nyvy einen Code. Öffne das Benutzermenü in einer Jellyfin-App, in der du schon angemeldet bist, wähle Quick Connect und gib den Code ein. So musst du das Passwort nicht mit der Fernbedienung eintippen.
- **Überall gleich:** Favoriten, was du gesehen hast und wo du aufgehört hast, werden auf dem Server gespeichert und sind auch in deinen anderen Jellyfin-Apps da.
- **Ton und Bild, die der Fernseher nicht abspielen kann:** Nyvy bittet den Server, den Film umzuwandeln, wenn dein Benutzer das darf. Beim ersten Mal kann ein Film, den der Server umwandelt, auf einem kleinen Server bis zu etwa einer Minute zum Starten brauchen.

Live-TV und Musik von Jellyfin werden in Nyvy nicht angezeigt.

### Mehrere Konten

Du kannst mehrere Konten gleichzeitig haben, zum Beispiel einen IPTV-Anbieter und einen Jellyfin-Server. Weitere fügst du unter *Einstellungen → Konto → Anbieter hinzufügen* hinzu. Gib ihnen am besten einen Namen.

- **In den Listen** hat jedes Konto eine eigene Überschrift mit seinen Kategorien. OK auf der Überschrift klappt sie zu oder auf.
- **In der Suche und unter Favoriten** siehst du, aus welchem Konto ein Titel stammt.
- **Sendernummern** und Umschalten bleiben innerhalb des Kontos, das du gerade ansiehst.

## Fernbedienung {#remote}

| Taste | Funktion |
|---|---|
| Pfeile und OK | Bewegen und auswählen |
| Zurück | Zurück. Im Seitenmenü: Nyvy beenden |
| Rot · Grün · Gelb | Kurzwahl (siehe unten) |
| CH+ / CH− | Sender wechseln · in Listen blättern |
| Play/Pause | Pausieren und fortsetzen |
| Vor-/Zurückspulen | 60 Sekunden springen |
| Info | Infoleiste anzeigen (Live-TV) |
| Ziffern | Direkt zu einer Sendernummer |

Die Magic Remote funktioniert auch: zeigen zum Markieren, klicken zum Auswählen und mit dem Rad scrollen.

**Keine Farbtasten auf der Fernbedienung?** Vielen Magic Remotes fehlen sie, und du brauchst sie nicht: Alles funktioniert mit Tasten auf dem Bildschirm. ☆ *Favorit* findest du auf der Detailseite von Filmen und Serien, rechts neben der Senderliste (rechts drücken) und in der Infoleiste im Vollbild. *Sortierung* steht oben in den Listen, *Ton und Untertitel* und *Vorheriger Sender* in der Infoleiste. Möchtest du die Kurzwahl trotzdem nutzen, drücke **123** auf der Fernbedienung: Ein Feld mit den Farbtasten erscheint auf dem Bildschirm. Rot: Favorit · Grün: Sortierung, oder Ton und Untertitel beim Schauen · Gelb: vorheriger Sender.

### Was Zurück macht

| Wo du bist | Zurück |
|---|---|
| Das Seitenmenü | Fragt, ob du Nyvy beenden möchtest |
| Eine Liste in *Live-TV*, *Filme* oder *Serien* | Zuerst zu den Kategorien, dann zum Seitenmenü |
| Suche oder Einstellungen | Zum Seitenmenü |
| Die Detailseite eines Films oder einer Serie | Zurück zur Liste |
| Ein Film oder eine Folge läuft | Blendet zuerst die Spulleiste und die Tasten aus; der nächste Druck beendet. Nyvy merkt sich, wo du warst |
| Live-TV im Vollbild | Der Reihe nach: löscht eine angefangene Sendernummer, verlässt die Tastenreihe, blendet die Infoleiste aus, verlässt das Vollbild |
| Die Senderliste oder *Ton und Untertitel* ist offen | Schließt sie |
| Ein Dialog, zum Beispiel die PIN | Schließt ihn, ohne etwas zu ändern |

## Live-TV {#live-tv}

![Live-TV](../assets/screens/de/live.jpg)
![Live-TV](../assets/screens/de/live-fullscreen.jpg)
![Live-TV](../assets/screens/de/channel-list.jpg)

- **Sender wählen:** links die Kategorien, in der Mitte die Sender mit der laufenden Sendung. OK spielt den Sender im Vorschaufenster ab, ein weiteres OK schaltet auf Vollbild.
- **Im Vollbild:**
  - Hoch/runter oder CH+/CH− wechseln den Sender.
  - OK wählt die Tasten der Infoleiste: *Sender*, *Ton und Untertitel*, ☆ *Favorit*, *Vorheriger Sender*, Sender hoch/runter und *Zurück*. Links/rechts wechseln zwischen ihnen, OK wählt aus.
  - Links/rechts oder Info zeigen die Infoleiste mit Jetzt und Danach.
  - Ziffern wählen eine Sendernummer.
  - Zurück blendet zuerst die Infoleiste aus; ein weiteres Zurück verlässt das Vollbild.

### Mehr zu Live-TV

- **Vorschau:** OK auf einem Sender in der Liste spielt ihn im Feld rechts ab; noch einmal OK zeigt ihn im Vollbild. Zurück aus dem Vollbild führt zur Liste, und die Vorschau läuft weiter.
- **Sender wechseln im Vollbild:** OK drücken und *Sender* wählen, dann öffnet sich die Senderliste über dem Bild.
- **Sendernummern:** die Ziffern auf der Fernbedienung eingeben. Nyvy wechselt nach einem Moment.
- **Vorheriger Sender:** die Taste in der Infoleiste bringt dich zum Sender zurück, den du vorher gesehen hast.
- **Markierungen:** ↺ bedeutet, dass der Sender Catch-up hat. Der Strich unter der Sendung zeigt, wie weit sie fortgeschritten ist. Im Feld rechts zeigt *Catch-up · 2 Tage*, wie weit das Archiv zurückreicht.
- **Nach Qualität sortieren:** Nyvy liest HD und 4K aus den Sendernamen, sodass die besten Sender zuerst kommen.

## TV-Programm und Catch-up {#tv-guide}

![TV-Programm und Catch-up](../assets/screens/de/guide.jpg)

- **Das TV-Programm** zeigt die Sendungen aller Sender in einem Raster mit einer Linie für „jetzt“. OK auf einer laufenden Sendung startet den Sender.
- **Catch-up:** Sender mit ↺ haben ein Archiv beim Anbieter. Dort kannst du im TV-Programm zurückblättern, eine bereits gelaufene Sendung starten und darin spulen.

### Im TV-Programm bewegen

- Hoch/runter wechseln den Sender, CH+/CH− blättern eine Seite weiter.
- Links/rechts bewegen sich in der Zeit, eine Sendung nach der anderen. Nach vorn reicht das Programm drei Tage. Zurück geht es nur bei Sendern mit Catch-up, so weit das Archiv reicht.
- OK auf einer laufenden Sendung startet den Sender im Vollbild. Bei einer kommenden Sendung zeigt Nyvy, wann sie beginnt, zum Beispiel *Beginnt um 21:00*.

### Eine bereits gesendete Sendung ansehen

1. *TV-Programm* öffnen und einen Sender mit ↺ wählen.
2. Links drücken, bis du bei der Sendung bist. Sendungen, die du nachträglich ansehen kannst, sind mit ↺ markiert, und die Info zeigt *Catch-up: OK zum Ansehen von Anfang an*.
3. OK drücken. Die Sendung beginnt von vorn.
4. Mit links/rechts spulen (eine ganze Minute pro Druck), mit OK pausieren und mit Zurück beenden. Auf einem LG-Fernseher kann der erste Sprung auf einem Sender bis zu 20 Sekunden dauern; danach geht es schneller.

## Filme und Serien {#films-series}

![Filme und Serien](../assets/screens/de/films.jpg)
![Filme und Serien](../assets/screens/de/film-details.jpg)
![Filme und Serien](../assets/screens/de/series-details.jpg)

Filme und Serien gibt es bei Jellyfin und bei IPTV-Konten, deren Anbieter sie bereitstellt. Eine M3U-Playlist liefert nur Live-TV.

- **Die Detailseite** zeigt Handlung, Besetzung, Qualität (zum Beispiel 4K oder Dolby Vision) und die Tasten *Abspielen*, *Fortsetzen* und *Favorit*. Gibt es einen Film in mehreren Versionen, werden sie unter den Tasten zur Auswahl angezeigt.
- **Serien:** Staffel und Folge wählen. Wenn eine Folge endet, startet die nächste nach einem Countdown.
- **Beim Ansehen:**
  - OK pausiert.
  - Links/rechts springen 10 Sekunden (gedrückt halten für größere Sprünge). Ein Vorschaubild zeigt, wo du landest, und OK springt dorthin.
  - Hoch zeigt die Tasten auf dem Bildschirm.
  - Zurück blendet zuerst die Zeitleiste und die Tasten aus; ein weiteres Zurück beendet die Wiedergabe. Nyvy merkt sich die Stelle.

### Versionen

Anbieter haben denselben Film oft in mehreren Versionen, zum Beispiel 4K, 1080p oder mit anderen Sprachen und Untertiteln. Nyvy fasst sie zusammen: Die Detailseite zeigt sie unter *Versionen*, und während der Film läuft, wechselst du unter *Ton und Untertitel* → *Version*.

### Dateien von Jellyfin

Die Detailseite eines Films von Jellyfin zeigt Name und Größe der Datei und den Ordner, in dem sie auf dem Server liegt. In der Liste steht die Größe unter dem Film.

### Weiterschauen und zuletzt hinzugefügt

Am Anfang von *Filme* und *Serien* stehen deine Favoriten, *Weiterschauen* (was du angefangen hast) und *Zuletzt hinzugefügt* (was der Anbieter zuletzt hinzugefügt hat). Auf der Detailseite von etwas Angefangenem steht zum Beispiel *Fortsetzen ab 42:10*, daneben *Von Anfang an*. Ein Film kann bis zu 15 Sekunden vor der Stelle beginnen, an der du aufgehört hast, weil er so schneller startet.

### 4K, HDR und Dolby Vision

- **Markierungen:** 4K, 1080p, 720p oder SD, manchmal mit HDR oder DV (Dolby Vision). Nyvy zeigt nur, was es sicher weiß, aus dem Titel oder vom Abspielen, daher hat nicht jeder Film eine Markierung.
- **Dolby Vision** wird als Dolby Vision abgespielt, wenn der Fernseher es unterstützt. Manche Dateien (Blu-ray-Kopien mit zwei Bildebenen) und Fernseher ohne Dolby Vision zeigen den Film stattdessen in HDR10, in derselben Auflösung.

## Ton und Untertitel {#audio-subtitles}

![Ton und Untertitel](../assets/screens/de/tracks.jpg)

- **Filme und Serien:** runter oder Grün drücken, um Tonspur, Untertitel und Version zu wählen.
- **Live-TV:** *Ton und Untertitel* in der Infoleiste wählen (oder Grün drücken), um die Untertitel der Sendung ein- oder auszuschalten und die Tonspur zu wählen.
- **Standards:** unter *Einstellungen → Allgemein* wählst du die bevorzugte Tonsprache, ob Untertitel an sind, die Untertitelsprachen (1. und 2. Wahl) sowie Größe und Stil.

### Text- und Bilduntertitel

- **Textuntertitel** (zum Beispiel SRT und ASS) zeichnet Nyvy selbst, in der Größe und dem Stil, die du wählst.
- **Bilduntertitel** (PGS, von Blu-ray) sind fertige Bilder und werden unverändert gezeigt. Größe und Stil wirken sich nicht auf sie aus. Bei einem Jellyfin-Film, den der Server umwandelt, kann die Vorbereitung beim ersten Mal ein paar Minuten dauern. Nyvy sagt es dir, während du wartest.
- **Untertitel der Sendung** im Live-TV (DVB und Videotext) zeichnet der Fernseher. In Nyvy schaltest du sie nur ein oder aus.

### Untertitel mit Jellyfin suchen

Zu Filmen und Folgen von Jellyfin kannst du während des Ansehens Untertitel suchen: Öffne *Ton und Untertitel* und wähle *Untertitel suchen*. Nyvy sucht in den Untertitelsprachen, die du unter *Einstellungen → Allgemein* gewählt hast. Die am besten zur Datei passenden stehen zuerst. Der Server lädt den gewählten Untertitel herunter und speichert ihn, und Nyvy zeigt ihn sofort an.

Dafür braucht der Server ein Plugin für Untertitel, zum Beispiel OpenSubtitles, und dein Benutzer muss Untertitel herunterladen dürfen.

### Spuren, die nicht abgespielt werden können

Eine Spur, die der Fernseher nicht abspielen kann, ist ausgegraut und mit *auf diesem Gerät nicht abspielbar* gekennzeichnet. Am häufigsten sind das DTS und Dolby TrueHD. Hat ein Film nur solchen Ton, sagt Nyvy das beim Start, und der Film läuft ohne Ton: Wähle eine andere Version, falls vorhanden. Bei Filmen von Jellyfin kannst du eine solche Spur trotzdem wählen, wenn dort *wird vom Server umgewandelt* steht: Dann wandelt der Server den Ton um, sofern dein Benutzer das darf. Unter *Einstellungen* → *Info* siehst du, welche Formate dein Fernseher abspielen kann.

Kann der Hauptton eines Films nicht abgespielt werden, eine andere Spur aber schon, spielt Nyvy diese ab, und ein Hinweis nennt sie. Kommentarspuren werden nur gewählt, wenn sonst nichts abspielbar ist; du kannst sie trotzdem selbst wählen.

### Audiodeskription und erzwungene Untertitel

Eine Spur mit der Kennzeichnung *Audiodeskription* hat eine Stimme, die auch beschreibt, was im Bild geschieht. Nyvy wählt sie nur dann von selbst, wenn sonst nichts abspielbar ist; du kannst sie trotzdem selbst wählen. Untertitel mit der Kennzeichnung *Erzwungen* decken meist nur ab, was übersetzt werden muss, etwa Schilder und Dialoge in einer anderen Sprache.

### Größe und Stil der Untertitel

Unter *Einstellungen* → *Allgemein* wählst du *Untertitelgröße* (Klein, Mittel, Groß oder Sehr groß) und *Untertitelstil* (Kontur oder Hintergrundbox). Eine Vorschau zeigt, wie es aussieht.

*Helligkeit der Untertitel* macht Untertitel weniger weiß, wenn sie zu hell wirken, in Stufen bis 10 %. Das gilt für Text- und Bilduntertitel, nicht aber für die Untertitel der Sendung im Live-TV, die der Fernseher zeichnet.

## Suche, Favoriten und Sortierung {#search}

![Suche, Favoriten und Sortierung](../assets/screens/de/search.jpg)

- **Suche:** mit der Bildschirmtastatur oder den Ziffern der Fernbedienung tippen. Die Suche findet Sender, Filme und Serien und ignoriert Akzente (*malmo* findet *Malmö*). Die besten Treffer stehen oben. Die Suche hat ihre eigene Sortierung: Änderst du sie dort, bleiben deine anderen Listen unverändert.
- **Favoriten:** ☆ *Favorit* auf der Detailseite eines Films oder einer Serie, rechts neben der Senderliste oder in der Infoleiste im Vollbild wählen (Rot ist eine Kurzwahl). Favoriten stehen in jeder Liste ganz oben und unter *Favoriten* im Menü.
- **Sortierung:** die Taste *Sortierung* oben in den Listen (oder Grün). Sender lassen sich nach Nummer, Qualität oder Name sortieren, Filme und Serien zum Beispiel nach zuletzt hinzugefügt, Jahr, Bewertung oder Qualität. Serien lassen sich außerdem nach der Länge der Folgen sortieren.

### Favoriten hinzufügen und finden

- **Ein Sender:** in der Liste in *Live-TV* markieren, rechts drücken und ☆ *Favorit* wählen. Im Vollbild ist dieselbe Taste in der Infoleiste (OK drücken).
- **Ein Film oder eine Serie:** ☆ *Favorit* auf der Detailseite wählen.
- **Finden:** unter *Favoriten* im Menü, aufgeteilt in Sender, Filme und Serien, und ganz oben in jeder Liste.
- **Entfernen:** ★ *Favorit entfernen* an derselben Stelle wählen.

## Einstellungen {#settings}

![Einstellungen](../assets/screens/de/settings.jpg)
![Einstellungen](../assets/screens/de/parental.jpg)
![Einstellungen](../assets/screens/de/about.jpg)

- **Konto:**
  - Links stehen deine Konten, rechts die Daten des markierten Kontos, wann das Angebot aktualisiert wurde, und die Taste *Angebot aktualisieren*.
  - **Anbieter hinzufügen:** ein weiteres IPTV-Konto oder einen Jellyfin-Server.
  - **Nach oben** und **Nach unten** ändern die Reihenfolge, in der die Konten angezeigt werden.
  - **Daten ändern:** neue Server-Adresse, neues Passwort, neuer Name oder neue Playlist. Favoriten und Wiedergabepositionen bleiben, solange es dasselbe Konto ist.
  - **Abmelden** entfernt das markierte Konto und seine gespeicherten Daten vom Fernseher. Deine anderen Konten sind nicht betroffen, und was auf deinem Jellyfin-Server liegt, bleibt dort.
- **Allgemein:** Sprache, Zeitformat, Ton und Untertitel.
- **Jugendschutz:**
  - Inhalte für Erwachsene sind von Anfang an ausgeblendet.
  - Mit einer vierstelligen PIN kannst du sie anzeigen und einzelne Kategorien sperren oder ausblenden.
  - Gesperrte Kategorien brauchen die PIN. Dieselbe PIN gilt für alle Konten, aber Kategorien sperrst du für jedes Konto einzeln.
- **Info:** Version, welche Formate dein Fernseher abspielen kann, und der Link zu dieser Seite.

### Kindersicherung einrichten

1. Gehe zu *Einstellungen* → *Jugendschutz* und wähle *Jugendschutz-PIN einrichten*. Gib vier Ziffern ein und dann dieselben Ziffern noch einmal.
2. *Inhalte für Erwachsene anzeigen*: Inhalte für Erwachsene sind von Anfang an ausgeblendet, und sie anzuzeigen erfordert die PIN. Kategorien, die nach Erwachseneninhalten aussehen, zum Beispiel mit XXX oder 18+ im Namen, werden automatisch markiert.
3. *Kategorien verwalten*: OK auf einer Kategorie wechselt zwischen *🔒 Gesperrt* (erfordert die PIN), *🔞 Erwachsene* (ausgeblendet, solange Inhalte für Erwachsene ausgeblendet sind) und aus.
4. Eine gesperrte Kategorie öffnest du mit OK und der PIN. Sie bleibt dann entsperrt, bis du Nyvy schließt.
5. *PIN ändern* und *PIN entfernen* findest du auf derselben Seite.

### Wenn du die PIN vergisst

Die PIN lässt sich in Nyvy nicht zurücksetzen, mit Absicht, denn sonst könnte ein Kind sie umgehen. Auch *Abmelden* erfordert die PIN. Es bleibt, Nyvy vom Fernseher zu entfernen und neu zu installieren. Dann meldest du dich erneut an, und Favoriten, Fortsetzungspunkte und Einstellungen sind weg.

### Datenschutz

Alles, was Nyvy speichert, bleibt auf deinem Fernseher: deine Kontodaten (verschlüsselt), das Angebot, das TV-Programm, Favoriten, Fortsetzungspunkte und Einstellungen. Nichts wird an Nyvy gesendet. Bei Jellyfin werden Favoriten und Fortsetzungspunkte auch auf deinem eigenen Server gespeichert. *Abmelden* entfernt das Konto und seine Daten vom Fernseher. Mehr auf der Seite [Datenschutz](privacy.html).

## Häufige Fragen {#faq}

### „Dieser Sender sendet gerade nicht“
Der Stream des Anbieters ist ausgefallen, oder der Sender sendet nur bei bestimmten Ereignissen. Versuche es später noch einmal oder wähle einen anderen Sender. OK versucht es erneut.

### „Der Anbieter erlaubt gerade keine weiteren Verbindungen“
Viele Abonnements erlauben nur einen Stream gleichzeitig. Schließe die App auf anderen Geräten mit demselben Konto, warte kurz und versuche es erneut.

### „Der Anbieter antwortet nicht“
Prüfe die Internetverbindung des Fernsehers. Funktioniert sie, liegt das Problem wahrscheinlich beim Anbieter.

### Ein Film hat keinen Ton
Der Film hat wahrscheinlich nur Ton in DTS oder Dolby TrueHD, den LG-Fernseher in Apps nicht abspielen können. Wähle eine andere Tonspur oder eine andere Version des Films, falls vorhanden.

### Ich höre einen Kommentar statt des Films
Der Hauptton des Films (oft DTS) kann auf dem Fernseher nicht abgespielt werden, also spielt Nyvy die einzige Spur, die geht, manchmal einen Kommentar. Der Hinweis zu Beginn nennt sie. Wähle eine andere Version des Films, falls es eine gibt.

### Das TV-Programm ist leer (M3U)
Nicht jede Playlist gibt ein TV-Programm an. Frag deinen Anbieter nach der Adresse eines XMLTV-Programms und trage sie unter *Einstellungen → Konto → Daten ändern* ein.

### Ich sehe keine Filme und Serien (M3U)
Playlists liefern in Nyvy nur Live-TV. Wenn du von deinem Anbieter Benutzername und Passwort bekommen hast, melde dich damit statt mit dem Link an, um Filme und Serien zu bekommen, falls der Anbieter sie hat.

### „Unter dieser Adresse gibt es keine Playlist“
Die Adresse stimmt nicht, oder es ist eine Anmeldung nötig. Wenn du Benutzername und Passwort bekommen hast, gib sie auch ein.

### „Jellyfin hat diesen Fernseher abgemeldet“
Der Server akzeptiert die Anmeldung nicht mehr, zum Beispiel weil das Gerät auf dem Server entfernt wurde. Gehe zu *Einstellungen → Konto → Daten ändern* und melde dich neu an.

### Ich erreiche meinen Jellyfin-Server nicht
Prüfe, ob der Server läuft, ob der Fernseher im selben Netzwerk ist oder der Server von außen erreichbar ist und ob die Adresse stimmt, zum Beispiel `192.168.1.5:8096`. Der Server braucht Version 10.9 oder neuer.

### Wie beende ich Nyvy?
Drücke Zurück, bis das Seitenmenü markiert ist, drücke noch einmal Zurück und wähle *Beenden*.

### „Neuer Versuch… (2/3)“
Der Start ist hängen geblieben, und Nyvy versucht es selbst bis zu dreimal erneut. Meist ist es ein vorübergehendes Problem beim Anbieter. Klappt auch der dritte Versuch nicht, zeigt Nyvy, was nicht stimmt.

### „Verbindung unterbrochen, neuer Versuch…“
Die Verbindung zum Anbieter ist mitten in einem Film oder einer Folge abgebrochen. Nyvy versucht es eine Weile weiter und macht an derselben Stelle weiter, sobald die Verbindung wieder da ist. Gibt Nyvy auf, drücke OK, um dort fortzufahren, wo du warst. Passiert das oft, prüfe das Netzwerk.

### „Dieser Titel ist beim Anbieter nicht verfügbar“
Der Anbieter führt den Titel, hat die Datei aber nicht mehr. Das lässt sich in Nyvy nicht beheben. Wähle eine andere Version, falls vorhanden.

### „Die Details konnten nicht geladen werden“
Der Anbieter hat nicht geantwortet, als Nyvy die Angaben zum Film oder zur Serie abgefragt hat. Wähle *Erneut versuchen*. Hilft das nicht, warte einen Moment und versuche es noch einmal.

### Das Bild ruckelt oder lädt ständig
Prüfe das Netzwerk. 4K braucht etwa 25 Mbit/s stabil, und eine Kabelverbindung ist zuverlässiger als WLAN. Ruckelt nur ein Sender oder Film, liegt das Problem meist beim Anbieter. Wenn das Bild eines Films anhält, weil es auf Daten wartet, erscheint ein Ladekreis darauf, bis es weiterläuft. Bleibt das Bild immer wieder stehen, zeigt Nyvy ab und zu „Langsame Verbindung: Das Video wartet auf Daten“ an, damit du weißt, dass die App nicht hängt.

### Das Bild wird kurz nach dem Start eines Films einen Moment schwarz (LG)
Das ist Absicht. Bei 4K-Filmen mit 50–60 Bildern pro Sekunde können manche LG-Fernseher dünne Streifen am oberen Bildrand zeigen. Nyvy blendet das Bild etwa 2 Sekunden nach dem Start für eine Fünftelsekunde aus, dann verschwinden die Streifen. Der Ton läuft dabei weiter.

### „Zum eigenen Player des Fernsehers gewechselt, damit der Film ohne Unterbrechung läuft“
Einige wenige 4K-Filme mit sehr hoher Bitrate haben Abschnitte, die für Nyvys Player auf dem Fernseher zu groß sind. Nyvy spielt dann an derselben Stelle im eigenen Player des Fernsehers weiter, damit der Film weiterläuft. Ein gewählter Untertitel wird dann vom Fernseher in dessen eigenem Stil gezeichnet und kann anders aussehen als in deinen Einstellungen.

### Die Einstellungen zeigen „Download stalled“
Der Anbieter hat die Playlist oder das TV-Programm mittendrin nicht mehr gesendet, und Nyvy hat nach 30 Sekunden aufgegeben. Was du schon hattest, bleibt erhalten. Versuche es später erneut: *Einstellungen* → *Konto* → *Angebot aktualisieren*.

### Untertitel erscheinen nicht
Prüfe, ob unter *Ton und Untertitel* die richtige Spur gewählt ist. Manche Spuren enthalten nur Text für Dialoge in anderen Sprachen, und in leisen Szenen erscheint nichts. Untertitel der Sendung im Live-TV gibt es nur, wenn der Sender sie ausstrahlt.

### Die Zeiten im TV-Programm stimmen nicht
Prüfe Uhrzeit und Zeitzone in den Einstellungen des Fernsehers. Stimmen sie, sind die Programmdaten des Anbieters falsch.

### Ein Sender hat keine Programminfos (M3U)
Nyvy ordnet Sender dem TV-Programm über die tvg-id zu, sonst über den Sendernamen. Hat ein Sender beides nicht oder weicht der Name ab, klappt die Zuordnung nicht. Der Anbieter kann das in der Playlist korrigieren.

### Das Angebot wirkt veraltet
Nyvy aktualisiert Angebot und TV-Programm beim Start der App, wenn sie älter als 12 Stunden sind. Sofort aktualisieren: *Einstellungen* → *Konto* → *Angebot aktualisieren*.

### „Dein Angebot wird erneut geladen“
Der Fernseher kann die gespeicherten Daten einer App löschen, wenn der Speicher knapp wird. Nyvy lädt dann Sender, Filme, Serien und den TV-Guide erneut, was ein bis zwei Minuten dauert. Anmeldung, Favoriten und Weiterschauen bleiben erhalten, du musst also nichts tun.

### Keine Antwort gefunden?
Melde ein Problem oder schlage eine Verbesserung auf [GitHub](https://github.com/newlund/nyvy-guide/issues) vor (du brauchst ein kostenloses GitHub-Konto). Gib an, welche Version du hast (*Einstellungen* → *Info*), und was passiert ist.

## Glossar

- **Jellyfin:** ein kostenloser Medienserver, den du selbst betreibst, zum Beispiel auf einem Computer oder NAS zu Hause, mit deinen eigenen Filmen und Serien.
- **Quick Connect:** Anmeldung bei Jellyfin mit einem Code, den du in einer anderen App bestätigst, statt mit einem Passwort.
- **Xtream Codes:** eine verbreitete Art, wie IPTV-Anbieter Sender, Filme und Serien liefern, mit Serveradresse, Benutzername und Passwort. In Nyvy gibst du das im Tab *IPTV* ein.
- **M3U:** eine Playlist: eine lange Liste von Sendern und ihren Adressen. Liefert Live-TV, in Nyvy aber keine Filme und Serien.
- **EPG / XMLTV:** TV-Programmdaten, also was wann läuft. XMLTV ist das Dateiformat.
- **Catch-up:** bereits gesendete Sendungen aus dem Archiv des Anbieters ansehen (mit ↺ markiert).
- **4K:** ein Bild mit 3840×2160 Bildpunkten, viermal so viele wie Full HD (1080p).
- **HDR:** ein größerer Kontrast- und Farbumfang als bei einem normalen Bild. HDR10 ist die häufigste Variante.
- **Dolby Vision:** eine HDR-Variante, bei der das Bild Szene für Szene angepasst wird.
- **Dolby Digital / Dolby Digital Plus:** verbreitete Surround-Formate, die der Fernseher abspielen kann.
- **DTS / Dolby TrueHD:** Tonformate aus Kino und Blu-ray, die LG-Fernseher in Apps nicht abspielen können.
