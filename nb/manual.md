---
layout: default
title: Brukerveiledning
lang: nb
---

# Brukerveiledning

<p class="lead">Alt du trenger for å komme i gang med Nyvy og få mest mulig ut av appen.</p>

**Innhold:** [Kom i gang](#getting-started) · [Fjernkontrollen](#remote) · [Direkte-TV](#live-tv) · [TV-guide og catch-up](#tv-guide) · [Filmer og serier](#films-series) · [Lyd og undertekster](#audio-subtitles) · [Søk, favoritter og sortering](#search) · [Innstillinger](#settings) · [Vanlige spørsmål](#faq)

## Kom i gang {#getting-started}

![Kom i gang](../assets/screens/nb/login.jpg)

Nyvy er en mediespiller for IPTV og Jellyfin. Appen inneholder ingen kanaler, filmer eller serier selv. Du trenger et abonnement hos en IPTV-leverandør, en egen Jellyfin-server eller begge deler.

### Logg inn

Første gang du starter Nyvy, velger du en fane:

| Fane | Dette fyller du inn | Dette får du |
|---|---|---|
| **IPTV** | Adressen eller lenken fra leverandøren, og brukernavn og passord hvis du har fått det | Direkte-TV og TV-guide. Med brukernavn og passord som oftest også catch-up, filmer og serier |
| **Jellyfin** | Adressen til serveren din, og brukernavn og passord eller en kode med Quick Connect | Filmer og serier fra serveren |

Etter innloggingen henter Nyvy utvalget og TV-guiden. Første gang kan det ta et minutt, deretter går det fort. Når du starter Nyvy, oppdateres utvalget og guiden automatisk hvis de er eldre enn 12 timer, og du kan alltid oppdatere selv under *Innstillinger → Konto*.

Vil du se deg rundt først? Velg *Hopp over*. Du kan legge til leverandøren senere under *Innstillinger → Konto → Legg til leverandør*.

### IPTV

Skriv det du har fått av leverandøren. Nyvy finner selv ut hva slags konto det er:

- **Adresse, brukernavn og passord:** fyll inn alle tre feltene.
- **Bare en lenke:** skriv lenken i adressefeltet og la brukernavn og passord stå tomme. Inneholder lenken allerede en innlogging, bruker Nyvy den, slik at du får filmer og serier når leverandøren har dem.

Er lenken en vanlig M3U-spilleliste, får du direkte-TV, TV-guide, favoritter og søk, men ikke filmer og serier.

### Jellyfin

Nyvy viser filmer og serier fra din egen Jellyfin-server, versjon 10.9 eller nyere. TV-en må kunne nå serveren.

- **Quick Connect:** velg *Quick Connect*, så viser Nyvy en kode. Åpne brukermenyen i en Jellyfin-app der du allerede er logget inn, velg Quick Connect og skriv inn koden. Da slipper du å skrive passordet med fjernkontrollen.
- **Det samme overalt:** favoritter, hva du har sett og hvor du slapp, lagres på serveren og følger med til de andre Jellyfin-appene dine.
- **Lyd og bilde som TV-en ikke kan spille av:** da ber Nyvy serveren om å konvertere filmen, hvis brukeren din har lov til det. Første gang kan en film som serveren konverterer, bruke opptil et minutts tid på å starte på en liten server.

Direkte-TV og musikk fra Jellyfin vises ikke i Nyvy.

### Flere kontoer

Du kan ha flere kontoer samtidig, for eksempel en IPTV-leverandør og en Jellyfin-server. Legg til flere under *Innstillinger → Konto → Legg til leverandør*, og gi dem gjerne et navn.

- **I listene** har hver konto sin egen overskrift med kategoriene sine. OK på overskriften folder den sammen eller åpner den.
- **I søket og under Favoritter** ser du hvilken konto en tittel kommer fra.
- **Kanalnumre** og kanalbytte holder seg innenfor kontoen du ser på.

## Fjernkontrollen {#remote}

| Knapp | Gjør |
|---|---|
| Piler og OK | Flytte og velge |
| Tilbake | Gå tilbake. I sidemenyen: avslutt Nyvy |
| Rød · Grønn · Gul | Snarveier (se nedenfor) |
| CH+ / CH− | Bytt kanal · bla i lister |
| Spill av/pause | Pause og fortsette |
| Spol fram/tilbake | Hopp 60 sekunder |
| Info | Vis informasjonslinjen (direkte-TV) |
| Tall | Gå rett til et kanalnummer |

Magic Remote fungerer også: pek for å markere, klikk for å velge og rull med hjulet.

**Ingen fargeknapper på fjernkontrollen?** Mange Magic Remote mangler dem, og du trenger dem ikke: alt fungerer med knapper på skjermen. ☆ *Favoritt* finnes på detaljsiden for filmer og serier, til høyre for kanallisten (trykk høyre) og i informasjonslinjen i fullskjerm. *Sortering* finnes øverst i listene, og *Lyd og undertekster* og *Forrige kanal* i informasjonslinjen. Vil du likevel bruke snarveiene, trykk **123** på fjernkontrollen: et panel med fargeknappene vises på skjermen. Rød: favoritt · Grønn: sortering, eller lyd og undertekster mens du ser · Gul: forrige kanal.

### Hva Tilbake gjør

| Der du er | Tilbake |
|---|---|
| Sidemenyen | Spør om du vil avslutte Nyvy |
| En liste i *Direkte-TV*, *Filmer* eller *Serier* | Først til kategoriene, deretter til sidemenyen |
| Søk eller innstillinger | Til sidemenyen |
| Detaljsiden for en film eller serie | Tilbake til listen |
| Film eller episode som spilles | Skjuler først spolelinjen og knappene; neste trykk avslutter. Nyvy husker hvor du var |
| Direkte-TV i fullskjerm | I rekkefølge: tømmer et kanalnummer du holder på å taste, forlater knapperaden, skjuler informasjonslinjen, forlater fullskjerm |
| Kanallisten eller *Lyd og undertekster* er åpen | Lukker den |
| En dialogboks, for eksempel PIN-koden | Lukker den uten å endre noe |

## Direkte-TV {#live-tv}

![Direkte-TV](../assets/screens/nb/live.jpg)
![Direkte-TV](../assets/screens/nb/live-fullscreen.jpg)
![Direkte-TV](../assets/screens/nb/channel-list.jpg)

- **Velg kanal:** til venstre er kategoriene, i midten kanalene med programmet som går. OK spiller kanalen i forhåndsvisningen, OK igjen gir fullskjerm.
- **I fullskjerm:**
  - Opp/ned eller CH+/CH− bytter kanal.
  - OK velger informasjonslinjens knapper: *Kanaler*, *Lyd og undertekster*, ☆ *Favoritt*, *Forrige kanal*, kanal opp/ned og *Tilbake*. Venstre/høyre flytter mellom dem, OK velger.
  - Venstre/høyre eller Info viser informasjonslinjen med nå og deretter.
  - Tall går til et kanalnummer.
  - Tilbake skjuler først informasjonslinjen; trykk Tilbake igjen for å gå ut av fullskjerm.

### Mer om direkte-TV

- **Forhåndsvisning:** OK på en kanal i listen spiller den i ruten til høyre; OK igjen gir fullskjerm. Tilbake fra fullskjerm tar deg til listen, og forhåndsvisningen fortsetter.
- **Bytte kanal i fullskjerm:** trykk OK og velg *Kanaler*, så åpnes kanallisten over bildet.
- **Kanalnumre:** tast sifrene på fjernkontrollen. Nyvy bytter etter et øyeblikk.
- **Forrige kanal:** knappen i informasjonslinjen tar deg tilbake til kanalen du så på før.
- **Merker:** ↺ betyr at kanalen har catch-up. Streken under programmet viser hvor langt det har kommet. I ruten til høyre viser *Catch-up · 2 dager* hvor langt tilbake arkivet rekker.
- **Sortere etter kvalitet:** Nyvy leser HD og 4K i kanalnavnene, så de beste kanalene kommer først.

## TV-guide og catch-up {#tv-guide}

![TV-guide og catch-up](../assets/screens/nb/guide.jpg)

- **TV-guiden** viser programmene for alle kanaler i et rutenett med en linje for «nå». OK på et program som går, starter kanalen.
- **Catch-up:** kanaler med ↺ har arkiv hos leverandøren. Der kan du bla bakover i guiden, starte et program som allerede er sendt, og spole i det.

### Gå rundt i guiden

- Opp/ned bytter kanal, og CH+/CH− blar en side om gangen.
- Venstre/høyre flytter i tid, ett program om gangen. Framover rekker guiden tre dager. Bakover går bare på kanaler med catch-up, så langt arkivet rekker.
- OK på et program som går nå, starter kanalen i fullskjerm. På et kommende program viser Nyvy når det starter, for eksempel *Starter 21:00*.

### Se et program som allerede er sendt

1. Åpne *TV-guide* og velg en kanal med ↺.
2. Trykk venstre til du kommer til programmet. Programmer du kan se i ettertid, er merket ↺, og informasjonen sier *Catch-up: OK for å se fra starten*.
3. Trykk OK. Programmet starter fra begynnelsen.
4. Spol med venstre/høyre (ett helt minutt per trykk), sett på pause med OK og avslutt med Tilbake. På en LG-TV kan det første hoppet på en kanal ta opptil 20 sekunder; etter det går det raskere.

## Filmer og serier {#films-series}

![Filmer og serier](../assets/screens/nb/films.jpg)
![Filmer og serier](../assets/screens/nb/film-details.jpg)
![Filmer og serier](../assets/screens/nb/series-details.jpg)

Filmer og serier finnes for Jellyfin, og for IPTV-kontoer der leverandøren tilbyr dem. En M3U-spilleliste gir bare direkte-TV.

- **Detaljsiden** viser handling, skuespillere, kvalitet (for eksempel 4K eller Dolby Vision) og knappene *Spill av*, *Fortsett* og *Favoritt*. Finnes filmen i flere versjoner, vises de som valg under knappene.
- **Serier:** velg sesong og episode. Når en episode er slutt, starter neste etter en nedtelling.
- **Når du ser på:**
  - OK setter på pause.
  - Venstre/høyre hopper 10 sekunder (hold inne for lengre hopp). Et forhåndsbilde viser hvor du havner, og OK hopper dit.
  - Opp viser knappene på skjermen.
  - Tilbake skjuler først tidslinjen og knappene; trykk Tilbake igjen for å avslutte. Nyvy husker hvor du var.

### Versjoner

Leverandører har ofte samme film i flere versjoner, for eksempel 4K, 1080p eller med andre språk og undertekster. Nyvy samler dem: detaljsiden viser dem under *Versjoner*, og mens filmen spilles, bytter du under *Lyd og undertekster* → *Versjon*.

### Filer fra Jellyfin

På detaljsiden for en film fra Jellyfin vises filens navn og størrelse og mappen den ligger i på serveren. I listen vises størrelsen under filmen.

### Fortsett å se og sist lagt til

Først i *Filmer* og *Serier* kommer favorittene dine, *Fortsett å se* (det du har begynt på) og *Nylig lagt til* (det leverandøren la til sist). På detaljsiden for noe du har begynt på, står det for eksempel *Fortsett fra 42:10*, med *Spill av fra start* ved siden av. En film kan begynne opptil 15 sekunder før stedet der du stoppet, fordi den da starter raskere.

### 4K, HDR og Dolby Vision

- **Merker:** 4K, 1080p, 720p eller SD, noen ganger med HDR eller DV (Dolby Vision). Nyvy viser bare det den vet sikkert, fra tittelen eller fra avspilling, så ikke alle filmer har et merke.
- **Dolby Vision** spilles som Dolby Vision når TV-en støtter det. Noen filer (Blu-ray-kopier med to bildelag) og TV-er uten Dolby Vision viser i stedet filmen i HDR10, med samme oppløsning.

## Lyd og undertekster {#audio-subtitles}

![Lyd og undertekster](../assets/screens/nb/tracks.jpg)

- **Filmer og serier:** trykk ned eller Grønn for å velge lydspor, undertekster og versjon.
- **Direkte-TV:** velg *Lyd og undertekster* i informasjonslinjen (eller trykk Grønn) for å slå sendingens undertekster av eller på og velge lydspor.
- **Standardvalg:** under *Innstillinger → Generelt* velger du foretrukket lydspråk, om undertekster skal være på, første- og andrevalg for undertekstspråk, samt tekststørrelse og stil.

### Tekst- og bildeundertekster

- **Tekstundertekster** (for eksempel SRT og ASS) tegner Nyvy selv, i den størrelsen og stilen du velger.
- **Bildeundertekster** (PGS, fra Blu-ray) er ferdige bilder og vises som de er. Størrelse og stil påvirker dem ikke. I en Jellyfin-film som serveren konverterer, kan de ta noen minutter å forberede første gang. Nyvy sier fra mens du venter.
- **Sendingens undertekster** i direkte-TV (DVB og tekst-TV) tegnes av TV-en. I Nyvy slår du dem bare av eller på.

### Søk etter undertekster med Jellyfin

Til filmer og episoder fra Jellyfin kan du søke etter undertekster mens du ser på: åpne *Lyd og undertekster* og velg *Søk etter undertekster*. Nyvy søker på undertekstspråkene du har valgt under *Innstillinger → Generelt*. De som passer best til filen, står først. Serveren henter og lagrer den du velger, og Nyvy viser den med en gang.

Det krever et tillegg for undertekster på serveren, for eksempel OpenSubtitles, og at brukeren din har lov til å hente undertekster.

### Spor som ikke kan spilles

Et spor TV-en ikke kan spille, vises nedtonet med teksten *kan ikke spilles av på denne enheten*. Vanligst er DTS og Dolby TrueHD. Har en film bare slik lyd, sier Nyvy fra når den starter, og filmen spilles uten lyd: velg en annen versjon hvis det finnes. I filmer fra Jellyfin kan du likevel velge et slikt spor hvis det står *konverteres av serveren*: da konverterer serveren lyden, hvis brukeren din har lov til det. Under *Innstillinger* → *Om* ser du hvilke formater TV-en din kan spille.

Kan ikke filmens hovedlyd spilles av, men et annet spor kan, spiller Nyvy det sporet, og en melding sier hvilket. Kommentarspor velges bare når ingenting annet kan spilles; du kan fortsatt velge dem selv.

### Synstolking og tvungne undertekster

Et spor merket *Synstolking* har en stemme som også beskriver hva som skjer i bildet. Nyvy velger det bare selv når ingenting annet kan spilles; du kan fortsatt velge det selv. Undertekster merket *Tvungen* dekker som regel bare det som må oversettes, for eksempel skilt og replikker på et annet språk.

### Undertekstenes størrelse og stil

Under *Innstillinger* → *Generelt* velger du *Undertekststørrelse* (Liten, Middels, Stor eller Ekstra stor) og *Undertekststil* (Kontur eller Bakgrunnsboks). En forhåndsvisning viser hvordan det blir.

*Undertekstenes lysstyrke* gjør undertekstene mindre hvite hvis de føles for skarpe, i trinn ned til 10 %. Det gjelder tekst- og bildeundertekster, men ikke sendingens undertekster i direkte-TV, som TV-en tegner.

## Søk, favoritter og sortering {#search}

![Søk, favoritter og sortering](../assets/screens/nb/search.jpg)

- **Søk:** skriv med tastaturet på skjermen eller med fjernkontrollens tall. Søket finner kanaler, filmer og serier og bryr seg ikke om aksenter (*malmo* finner *Malmö*). De beste treffene kommer først. Søket har sin egen sortering, så de andre listene dine påvirkes ikke om du endrer den der.
- **Favoritter:** velg ☆ *Favoritt* på detaljsiden for en film eller serie, til høyre for kanallisten eller i informasjonslinjen i fullskjerm (Rød er en snarvei). Favorittene ligger først i hver liste og under *Favoritter* i menyen.
- **Sortering:** knappen *Sortering* øverst i listene (eller Grønn). Kanaler kan sorteres etter nummer, kvalitet eller navn, og filmer og serier for eksempel etter nylig lagt til, år, vurdering eller kvalitet. Serier kan også sorteres etter episodenes lengde.

### Legge til og finne favoritter

- **En kanal:** marker den i listen i *Direkte-TV*, trykk høyre og velg ☆ *Favoritt*. I fullskjerm finnes samme knapp i informasjonslinjen (trykk OK).
- **En film eller serie:** velg ☆ *Favoritt* på detaljsiden.
- **Finne dem:** under *Favoritter* i menyen, delt i kanaler, filmer og serier, og først i hver liste.
- **Fjerne:** velg ★ *Fjern favoritt* på samme sted.

## Innstillinger {#settings}

![Innstillinger](../assets/screens/nb/settings.jpg)
![Innstillinger](../assets/screens/nb/parental.jpg)
![Innstillinger](../assets/screens/nb/about.jpg)

- **Konto:**
  - Til venstre er kontoene dine, til høyre opplysningene for den du har markert, når utvalget ble oppdatert, og knappen *Oppdater utvalget*.
  - **Legg til leverandør:** enda en IPTV-konto eller en Jellyfin-server.
  - **Flytt opp** og **Flytt ned** endrer rekkefølgen kontoene vises i.
  - **Endre opplysninger:** ny serveradresse, nytt passord, nytt navn eller ny spilleliste. Favoritter og hvor du slapp beholdes så lenge det er samme konto.
  - **Logg ut** fjerner den markerte kontoen og de lagrede dataene dens fra TV-en. De andre kontoene dine påvirkes ikke, og det som ligger på Jellyfin-serveren din, blir der.
- **Generelt:** språk, tidsformat, lyd og undertekster.
- **Foreldrekontroll:**
  - Voksent innhold er skjult fra start.
  - Med en firesifret PIN-kode kan du vise det, og låse eller skjule enkelte kategorier.
  - Låste kategorier krever PIN-koden. Den samme PIN-koden gjelder alle kontoer, men du låser kategorier for hver konto for seg.
- **Om:** versjon, hvilke formater TV-en din kan spille av, og lenken til denne siden.

### Sette opp foreldrekontroll

1. Gå til *Innstillinger* → *Foreldrekontroll* og velg *Opprett PIN-kode for foreldrekontroll*. Skriv inn fire sifre, og de samme sifrene en gang til.
2. *Vis voksent innhold*: voksenindhold er skjult fra start, og å vise det krever PIN-koden. Kategorier som ser ut til å være for voksne, for eksempel med XXX eller 18+ i navnet, merkes automatisk.
3. *Administrer kategorier*: trykk OK på en kategori for å veksle mellom *🔒 Låst* (krever PIN-koden), *🔞 Voksen* (skjult når voksenindhold er skjult) og av.
4. En låst kategori åpner du med OK og PIN-koden. Den er deretter låst opp til du lukker Nyvy.
5. *Endre PIN-kode* og *Fjern PIN-kode* finnes på samme side.

### Hvis du glemmer PIN-koden

PIN-koden kan ikke tilbakestilles i Nyvy, med vilje, siden et barn ellers kunne komme forbi den. Også *Logg ut* krever PIN-koden. Det som gjenstår, er å fjerne Nyvy fra TV-en og installere appen på nytt. Da logger du inn igjen, og favoritter, hvor du slapp og innstillinger forsvinner.

### Personvern

Alt Nyvy lagrer, blir på TV-en din: kontoopplysningene (kryptert), utvalget, TV-guiden, favoritter, hvor du slapp og innstillinger. Ingenting sendes til Nyvy. For Jellyfin lagres favoritter og hvor du slapp også på din egen server. *Logg ut* fjerner kontoen og dataene dens fra TV-en. Les mer på siden [Personvern](privacy.html).

## Vanlige spørsmål {#faq}

### «Kanalen sender ikke akkurat nå»
Leverandørens sending er nede, eller kanalen sender bare under bestemte arrangementer. Prøv igjen senere eller velg en annen kanal. OK prøver på nytt.

### «Leverandøren tillater ikke flere tilkoblinger akkurat nå»
Mange abonnementer tillater bare én strøm om gangen. Lukk appen på andre enheter som bruker samme konto, vent litt og prøv igjen.

### «Leverandøren svarer ikke»
Sjekk TV-ens internettilkobling. Fungerer den, ligger feilen trolig hos leverandøren.

### En film har ikke lyd
Filmen har trolig bare lyd i DTS eller Dolby TrueHD, som LG-TV ikke kan spille av i apper. Velg et annet lydspor eller en annen versjon av filmen hvis det finnes.

### Jeg hører en kommentar i stedet for filmen
Filmens hovedlyd (ofte DTS) kan ikke spilles av på TV-en, så Nyvy spiller det eneste sporet som kan, noen ganger et kommentarspor. Meldingen når filmen starter, sier hvilket. Velg en annen versjon av filmen hvis det finnes.

### TV-guiden er tom (M3U)
Ikke alle spillelister oppgir en TV-guide. Spør leverandøren om adressen til en XMLTV-guide og fyll den inn under *Innstillinger → Konto → Endre opplysninger*.

### Jeg ser ikke filmer og serier (M3U)
Spillelister gir bare direkte-TV i Nyvy. Har du fått brukernavn og passord av leverandøren, logger du inn med dem i stedet for lenken for å få filmer og serier, hvis leverandøren har dem.

### «Det finnes ingen spilleliste på den adressen»
Adressen er feil, eller så kreves det innlogging. Har du fått brukernavn og passord, fyller du inn dem også.

### «Jellyfin har logget ut denne TV-en»
Serveren godtar ikke lenger innloggingen, for eksempel fordi enheten er fjernet på serveren. Gå til *Innstillinger → Konto → Endre opplysninger* og logg inn igjen.

### Jeg når ikke Jellyfin-serveren min
Kontroller at serveren er i gang, at TV-en er på samme nettverk eller at serveren kan nås utenfra, og at adressen stemmer, for eksempel `192.168.1.5:8096`. Serveren må ha versjon 10.9 eller nyere.

### Hvordan avslutter jeg Nyvy?
Trykk Tilbake til sidemenyen er markert, trykk Tilbake igjen og velg *Avslutt*.

### «Prøver igjen… (2/3)»
Starten satte seg fast, og Nyvy prøver selv igjen opptil tre ganger. Som regel er det et midlertidig problem hos leverandøren. Mislykkes også tredje forsøk, viser Nyvy hva som er galt.

### «Tilkoblingen ble brutt, prøver igjen…»
Tilkoblingen til leverandøren ble brutt midt i en film eller en episode. Nyvy prøver videre en stund og fortsetter fra samme sted når tilkoblingen er tilbake. Hvis Nyvy gir opp, trykker du på OK for å fortsette der du var. Skjer det ofte, sjekk nettverket.

### «Tittelen finnes ikke hos leverandøren»
Leverandøren viser tittelen, men har ikke filen lenger. Det kan ikke rettes i Nyvy. Velg en annen versjon hvis det finnes.

### «Kunne ikke hente informasjonen»
Leverandøren svarte ikke da Nyvy spurte om filmen eller serien. Velg *Prøv igjen*. Hjelper ikke det, vent litt og prøv igjen.

### Bildet hakker eller laster hele tiden
Sjekk nettverket. 4K trenger omtrent 25 Mbit/s stabilt, og kablet tilkobling er mer pålitelig enn wifi. Hakker bare én kanal eller film, ligger problemet som regel hos leverandøren. Når bildet i en film står stille og venter på data, vises et ventehjul på det til det fortsetter. Står bildet stille igjen og igjen, viser Nyvy av og til «Treg tilkobling: videoen venter på data», så du vet at appen ikke har hengt seg.

### Bildet blir svart et øyeblikk rett etter at en film har startet (LG)
Det er meningen. I 4K-filmer med 50–60 bilder i sekundet kan noen LG-TV-er vise tynne striper langs bildets øvre kant. Nyvy tar bort bildet i en femdels sekund, omtrent 2 sekunder etter starten, og da forsvinner stripene. Lyden fortsetter hele tiden.

### «Byttet til TV-ens egen spiller slik at filmen spilles av uten avbrudd»
Noen få 4K-filmer med svært høy bitrate har partier som er for store for Nyvys spiller på TV-en. Da fortsetter Nyvy i TV-ens egen spiller fra samme sted, så filmen spilles videre. En undertekst du har valgt, tegnes da av TV-en i dens egen stil og kan se annerledes ut enn innstillingene dine.

### Innstillinger viser «Download stalled»
Leverandøren sluttet å sende spillelisten eller TV-guiden halvveis, og Nyvy ga opp etter 30 sekunder. Det du allerede hadde, beholdes. Prøv igjen senere: *Innstillinger* → *Konto* → *Oppdater utvalget*.

### Undertekstene vises ikke
Sjekk at riktig spor er valgt under *Lyd og undertekster*. Noen spor har bare tekst for replikker på andre språk, og i stille scener vises ingenting. Sendingens undertekster i direkte-TV finnes bare når kanalen sender dem.

### Tidene i TV-guiden stemmer ikke
Sjekk tid og tidssone i TV-ens egne innstillinger. Stemmer de, er det leverandørens guidedata som er feil.

### En kanal mangler programinformasjon (M3U)
Nyvy matcher kanaler mot TV-guiden med tvg-id, ellers med kanalnavnet. Mangler kanalen begge, eller er navnet annerledes, kan den ikke matches. Leverandøren kan rette det i spillelisten.

### Utvalget virker gammelt
Nyvy oppdaterer utvalget og TV-guiden når du starter appen, hvis de er eldre enn 12 timer. Oppdatere med en gang: *Innstillinger* → *Konto* → *Oppdater utvalget*.

### «Laster inn utvalget ditt på nytt»
TV-en kan slette en apps lagrede data når lagringsplassen blir knapp. Nyvy henter da kanalene, filmene, seriene og TV-guiden på nytt, noe som tar et minutt eller to. Innloggingen, favorittene og Fortsett å se er tatt vare på, så du trenger ikke gjøre noe.

### Fant du ikke svaret?
Rapporter et problem eller foreslå en forbedring på [GitHub](https://github.com/newlund/nyvy-guide/issues) (du trenger en gratis GitHub-konto). Skriv hvilken versjon du har (*Innstillinger* → *Om*) og hva som skjedde.

## Ordliste

- **Jellyfin:** en gratis medieserver du kjører selv, for eksempel på en datamaskin eller NAS hjemme, med dine egne filmer og serier.
- **Quick Connect:** innlogging i Jellyfin med en kode du godkjenner i en annen app, i stedet for et passord.
- **Xtream Codes:** en vanlig måte for IPTV-leverandører å levere kanaler, filmer og serier på, med en serveradresse, et brukernavn og et passord. I Nyvy fyller du inn dette på fanen *IPTV*.
- **M3U:** en spilleliste: en lang liste med kanaler og adressene deres. Gir direkte-TV, men ikke filmer og serier i Nyvy.
- **EPG / XMLTV:** TV-guidedata, altså hva som sendes når. XMLTV er filformatet.
- **Catch-up:** å se programmer som allerede er sendt, fra leverandørens arkiv (merket ↺).
- **4K:** et bilde på 3840×2160 punkter, fire ganger så mange som Full HD (1080p).
- **HDR:** større kontrast- og fargeomfang enn et vanlig bilde. HDR10 er den vanligste varianten.
- **Dolby Vision:** en HDR-variant der bildet justeres scene for scene.
- **Dolby Digital / Dolby Digital Plus:** vanlige surroundformater som TV-en kan spille.
- **DTS / Dolby TrueHD:** lydformater fra kino og Blu-ray som LG-TV-er ikke kan spille i apper.
