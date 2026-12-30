---
layout: default
title: Handleiding
lang: nl
---

# Handleiding

<p class="lead">Alles wat je nodig hebt om met Nyvy aan de slag te gaan en er het meeste uit te halen.</p>

**Inhoud:** [Aan de slag](#getting-started) · [De afstandsbediening](#remote) · [Live tv](#live-tv) · [Tv-gids en terugkijken](#tv-guide) · [Films en series](#films-series) · [Audio en ondertiteling](#audio-subtitles) · [Zoeken, favorieten en sorteren](#search) · [Instellingen](#settings) · [Veelgestelde vragen](#faq)

## Aan de slag {#getting-started}

![Aan de slag](../assets/screens/nl/login.jpg)

Nyvy is een mediaspeler voor IPTV en Jellyfin. De app bevat zelf geen zenders, films of series. Je hebt een abonnement bij een IPTV-aanbieder nodig, een eigen Jellyfin-server, of allebei.

### Inloggen

De eerste keer dat je Nyvy start, kies je een tabblad:

| Tabblad | Wat je invult | Wat je krijgt |
|---|---|---|
| **IPTV** | Het adres of de link van je aanbieder, en de gebruikersnaam en het wachtwoord als je die hebt gekregen | Live tv en tv-gids. Met gebruikersnaam en wachtwoord meestal ook terugkijken, films en series |
| **Jellyfin** | Het adres van je server, en een gebruikersnaam en wachtwoord of een code met Quick Connect | Films en series van de server |

Na het inloggen haalt Nyvy het aanbod en de tv-gids op. De eerste keer kan dat een minuut duren, daarna gaat het snel. Bij het starten van Nyvy worden het aanbod en de gids automatisch bijgewerkt als ze ouder zijn dan 12 uur, en je kunt ze altijd zelf bijwerken via *Instellingen → Account*.

Wil je eerst rondkijken? Kies *Nu overslaan*. Je kunt je aanbieder later toevoegen via *Instellingen → Account → Aanbieder toevoegen*.

### IPTV

Vul in wat je van je aanbieder hebt gekregen. Nyvy zoekt zelf uit wat voor account het is:

- **Adres, gebruikersnaam en wachtwoord:** vul alle drie de velden in.
- **Alleen een link:** vul de link in het adresveld in en laat gebruikersnaam en wachtwoord leeg. Bevat de link al inloggegevens, dan gebruikt Nyvy die, zodat je films en series krijgt als de aanbieder ze heeft.

Is de link een gewone M3U-afspeellijst, dan krijg je live tv, tv-gids, favorieten en zoeken, maar geen films en series.

### Jellyfin

Nyvy toont films en series van je eigen Jellyfin-server, versie 10.9 of nieuwer. De tv moet de server kunnen bereiken.

- **Quick Connect:** kies *Quick Connect* en Nyvy toont een code. Open het gebruikersmenu in een Jellyfin-app waar je al bent ingelogd, kies Quick Connect en voer de code in. Zo hoef je het wachtwoord niet met de afstandsbediening te typen.
- **Overal hetzelfde:** favorieten, wat je hebt gezien en waar je was gebleven worden op de server bewaard en gaan mee naar je andere Jellyfin-apps.
- **Geluid en beeld die de tv niet kan afspelen:** dan vraagt Nyvy de server om de film om te zetten, als jouw gebruiker dat mag. De eerste keer kan een film die de server omzet op een kleine server tot ongeveer een minuut nodig hebben om te starten.

Live tv en muziek van Jellyfin worden niet getoond in Nyvy.

### Meerdere accounts

Je kunt meerdere accounts tegelijk hebben, bijvoorbeeld een IPTV-aanbieder en een Jellyfin-server. Voeg er meer toe onder *Instellingen → Account → Aanbieder toevoegen* en geef ze eventueel een naam.

- **In de lijsten** heeft elk account een eigen kop met zijn categorieën. OK op de kop klapt die in of uit.
- **Bij het zoeken en onder Favorieten** zie je van welk account een titel komt.
- **Zendernummers** en zappen blijven binnen het account dat je bekijkt.

## De afstandsbediening {#remote}

| Knop | Functie |
|---|---|
| Pijlen en OK | Bewegen en kiezen |
| Terug | Teruggaan. In het zijmenu: Nyvy afsluiten |
| Rood · Groen · Geel | Sneltoetsen (zie hieronder) |
| CH+ / CH− | Andere zender · bladeren in lijsten |
| Afspelen/pauze | Pauzeren en verdergaan |
| Vooruit-/terugspoelen | 60 seconden springen |
| Info | Infobalk tonen (live tv) |
| Cijfers | Direct naar een zendernummer |

De Magic Remote werkt ook: wijs aan om te markeren, klik om te kiezen en scrol met het wieltje.

**Geen kleurtoetsen op je afstandsbediening?** Veel Magic Remotes hebben ze niet, en je hebt ze niet nodig: alles werkt met knoppen op het scherm. ☆ *Favoriet* staat op de detailpagina van films en series, rechts van de zenderlijst (druk op rechts) en in de infobalk op volledig scherm. *Sortering* staat bovenaan de lijsten, *Audio en ondertiteling* en *Vorige zender* in de infobalk. Wil je toch de sneltoetsen, druk dan op **123** op de afstandsbediening: er verschijnt een paneel met de kleurtoetsen op het scherm. Rood: favoriet · Groen: sorteren, of audio en ondertiteling tijdens het kijken · Geel: vorige zender.

### Wat Terug doet

| Waar je bent | Terug |
|---|---|
| Het zijmenu | Vraagt of je Nyvy wilt afsluiten |
| Een lijst in *Live tv*, *Films* of *Series* | Eerst naar de categorieën, dan naar het zijmenu |
| Zoeken of instellingen | Naar het zijmenu |
| De detailpagina van een film of serie | Terug naar de lijst |
| Een film of aflevering die speelt | Verbergt eerst de voortgangsbalk en knoppen; de volgende druk sluit af. Nyvy onthoudt waar je was |
| Live tv op volledig scherm | Op volgorde: wist een half getypt zendernummer, verlaat de knoppenrij, verbergt de infobalk, verlaat volledig scherm |
| De zenderlijst of *Audio en ondertiteling* is open | Sluit die |
| Een dialoogvenster, zoals de pincode | Sluit het zonder iets te veranderen |

## Live tv {#live-tv}

![Live tv](../assets/screens/nl/live.jpg)
![Live tv](../assets/screens/nl/live-fullscreen.jpg)
![Live tv](../assets/screens/nl/channel-list.jpg)

- **Zender kiezen:** links staan de categorieën, in het midden de zenders met het huidige programma. OK speelt de zender af in het voorbeeldvenster, nog een keer OK geeft volledig scherm.
- **Op volledig scherm:**
  - Omhoog/omlaag of CH+/CH− kiezen een andere zender.
  - OK kiest de knoppen van de infobalk: *Zenders*, *Audio en ondertiteling*, ☆ *Favoriet*, *Vorige zender*, zender omhoog/omlaag en *Terug*. Links/rechts gaan ertussen, OK kiest.
  - Links/rechts of Info tonen de infobalk met nu en hierna.
  - Cijfers gaan naar een zendernummer.
  - Terug verbergt eerst de infobalk; druk nogmaals op Terug om het volledige scherm te verlaten.

### Meer over live tv

- **Voorbeeld:** OK op een zender in de lijst speelt die af in het vak rechts; nog eens OK geeft volledig scherm. Terug vanuit volledig scherm brengt je naar de lijst, en het voorbeeld speelt door.
- **Van zender wisselen op volledig scherm:** druk op OK en kies *Zenders*; de zenderlijst opent over het beeld.
- **Zendernummers:** typ de cijfers op de afstandsbediening. Nyvy wisselt na een ogenblik.
- **Vorige zender:** de knop in de infobalk brengt je terug naar de zender waar je eerder naar keek.
- **Markeringen:** ↺ betekent dat de zender terugkijken heeft. Het streepje onder het programma toont hoe ver het is. In het vak rechts toont *Terugkijken · 2 dagen* hoe ver het archief teruggaat.
- **Sorteren op kwaliteit:** Nyvy leest HD en 4K uit de zendernamen, zodat de beste zenders eerst komen.

## Tv-gids en terugkijken {#tv-guide}

![Tv-gids en terugkijken](../assets/screens/nl/guide.jpg)

- **De tv-gids** toont de programma's van alle zenders in een raster met een lijn voor "nu". OK op een lopend programma start de zender.
- **Terugkijken:** zenders met ↺ hebben een archief bij de aanbieder. Daar kun je terugbladeren in de gids, een programma starten dat al is uitgezonden en erin spoelen.

### Bewegen in de gids

- Omhoog/omlaag wisselt van zender, en CH+/CH− bladert een pagina tegelijk.
- Links/rechts gaat door de tijd, één programma tegelijk. Vooruit gaat de gids drie dagen. Terug kan alleen bij zenders met terugkijken, zo ver als het archief gaat.
- OK op een programma dat nu loopt, start de zender op volledig scherm. Bij een programma dat nog komt, toont Nyvy wanneer het begint, bijvoorbeeld *Begint om 21:00*.

### Een programma terugkijken

1. Open *Tv-gids* en kies een zender met ↺.
2. Druk op links tot je bij het programma bent. Programma’s die je kunt terugkijken, zijn gemarkeerd met ↺, en de info zegt *Terugkijken: OK om vanaf het begin te kijken*.
3. Druk op OK. Het programma begint vanaf het begin.
4. Spoel met links/rechts (een hele minuut per druk), pauzeer met OK en sluit af met Terug. Op een LG-tv kan de eerste sprong op een zender tot 20 seconden duren; daarna gaat het sneller.

## Films en series {#films-series}

![Films en series](../assets/screens/nl/films.jpg)
![Films en series](../assets/screens/nl/film-details.jpg)
![Films en series](../assets/screens/nl/series-details.jpg)

Films en series zijn beschikbaar voor Jellyfin, en voor IPTV-accounts waarvan de aanbieder ze aanbiedt. Een M3U-afspeellijst geeft alleen live tv.

- **De detailpagina** toont de inhoud, de cast, de kwaliteit (bijvoorbeeld 4K of Dolby Vision) en de knoppen *Afspelen*, *Verder* en *Favoriet*. Bestaat een film in meerdere versies, dan staan die als keuze onder de knoppen.
- **Series:** kies seizoen en aflevering. Als een aflevering afloopt, start de volgende na een aftelling.
- **Tijdens het kijken:**
  - OK pauzeert.
  - Links/rechts springen 10 seconden (ingedrukt houden voor grotere sprongen). Een voorbeeldbeeld laat zien waar je uitkomt, en OK springt erheen.
  - Omhoog toont de knoppen op het scherm.
  - Terug verbergt eerst de tijdbalk en de knoppen; druk nogmaals op Terug om te stoppen. Nyvy onthoudt waar je was.

### Versies

Aanbieders hebben dezelfde film vaak in meerdere versies, bijvoorbeeld 4K, 1080p of met andere talen en ondertitels. Nyvy groepeert ze: de detailpagina toont ze onder *Versies*, en tijdens het afspelen wissel je onder *Audio en ondertiteling* → *Versie*.

### Bestanden van Jellyfin

De detailpagina van een film van Jellyfin toont de naam en grootte van het bestand en de map waarin het op de server staat. In de lijst staat de grootte onder de film.

### Verder kijken en recent toegevoegd

Bovenaan *Films* en *Series* staan je favorieten, *Verder kijken* (wat je bent begonnen) en *Recent toegevoegd* (wat de aanbieder als laatste toevoegde). Op de detailpagina van iets wat je bent begonnen, staat bijvoorbeeld *Verder vanaf 42:10*, met *Vanaf het begin* ernaast. Een film kan tot 15 seconden vóór het punt beginnen waar je was gestopt, omdat hij dan sneller start.

### 4K, HDR en Dolby Vision

- **Markeringen:** 4K, 1080p, 720p of SD, soms met HDR of DV (Dolby Vision). Nyvy toont alleen wat het zeker weet, uit de titel of van het afspelen, dus niet elke film heeft een markering.
- **Dolby Vision** speelt als Dolby Vision als de tv het ondersteunt. Sommige bestanden (Blu-ray-kopieën met twee beeldlagen) en tv’s zonder Dolby Vision tonen de film in HDR10, met dezelfde resolutie.

## Audio en ondertiteling {#audio-subtitles}

![Audio en ondertiteling](../assets/screens/nl/tracks.jpg)

- **Films en series:** druk op omlaag of Groen om audiospoor, ondertiteling en versie te kiezen.
- **Live tv:** kies *Audio en ondertiteling* in de infobalk (of druk op Groen) om de ondertiteling van de uitzending aan of uit te zetten en het audiospoor te kiezen.
- **Standaardinstellingen:** onder *Instellingen → Algemeen* kies je de voorkeurstaal voor audio, of ondertiteling aan staat, de ondertiteltalen (1e en 2e keuze) en de grootte en stijl van de tekst.

### Tekst- en beeldondertitels

- **Tekstondertitels** (bijvoorbeeld SRT en ASS) tekent Nyvy zelf, in de grootte en stijl die je kiest.
- **Beeldondertitels** (PGS, van Blu-ray) zijn kant-en-klare afbeeldingen en worden getoond zoals ze zijn. Grootte en stijl hebben er geen invloed op. Bij een Jellyfin-film die de server omzet, kan het voorbereiden de eerste keer een paar minuten duren. Nyvy meldt dat terwijl je wacht.
- **Ondertitels van de uitzending** bij live tv (DVB en teletekst) tekent de tv. In Nyvy zet je ze alleen aan of uit.

### Ondertiteling zoeken met Jellyfin

Bij films en afleveringen van Jellyfin kun je tijdens het kijken ondertiteling zoeken: open *Audio en ondertiteling* en kies *Ondertiteling zoeken*. Nyvy zoekt in de ondertitelingstalen die je onder *Instellingen → Algemeen* hebt gekozen. Wat het best bij het bestand past, staat bovenaan. De server haalt de gekozen ondertiteling op en bewaart die, en Nyvy toont die meteen.

Daarvoor is een ondertitelingsplug-in op de server nodig, bijvoorbeeld OpenSubtitles, en jouw gebruiker moet ondertiteling mogen downloaden.

### Sporen die niet kunnen worden afgespeeld

Een spoor dat de tv niet kan afspelen, is grijs met de tekst *niet af te spelen op dit apparaat*. Het vaakst zijn dat DTS en Dolby TrueHD. Heeft een film alleen zulk geluid, dan meldt Nyvy dat bij het starten, en speelt de film zonder geluid: kies een andere versie als die er is. Bij films van Jellyfin kun je zo'n spoor toch kiezen als er *omgezet door de server* bij staat: de server zet het geluid dan om, als je gebruiker dat mag. *Instellingen* → *Over* toont welke formaten je tv kan afspelen.

Kan het hoofdgeluid van een film niet worden afgespeeld maar een ander spoor wel, dan speelt Nyvy dat spoor af en noemt een melding welk het is. Commentaarsporen worden alleen gekozen als niets anders kan worden afgespeeld; je kunt ze nog steeds zelf kiezen.

### Audiodescriptie en geforceerde ondertitels

Een spoor met de aanduiding *Audiodescriptie* heeft een stem die ook beschrijft wat er in beeld gebeurt. Nyvy kiest het alleen uit zichzelf als niets anders kan worden afgespeeld; je kunt het nog steeds zelf kiezen. Ondertitels met de aanduiding *Geforceerd* geven meestal alleen weer wat vertaald moet worden, zoals borden en zinnen in een andere taal.

### Grootte en stijl van ondertitels

Onder *Instellingen* → *Algemeen* kies je *Grootte ondertiteling* (Klein, Gemiddeld, Groot of Extra groot) en *Stijl ondertiteling* (Omlijning of Achtergrondvak). Een voorbeeld laat zien hoe het eruitziet.

*Helderheid van ondertitels* maakt ondertitels minder wit als ze te fel aanvoelen, in stappen tot 10%. Dat geldt voor tekst- en beeldondertitels, maar niet voor ondertitels van de uitzending bij live tv, die de tv tekent.

## Zoeken, favorieten en sorteren {#search}

![Zoeken, favorieten en sorteren](../assets/screens/nl/search.jpg)

- **Zoeken:** typ met het schermtoetsenbord of met de cijfers van de afstandsbediening. Zoeken vindt zenders, films en series en negeert accenten (*malmo* vindt *Malmö*). De beste resultaten staan bovenaan. Zoeken heeft een eigen sortering: als je die daar wijzigt, blijven je andere lijsten hetzelfde.
- **Favorieten:** kies ☆ *Favoriet* op de detailpagina van een film of serie, rechts van de zenderlijst of in de infobalk op volledig scherm (Rood is een sneltoets). Favorieten staan bovenaan in elke lijst en onder *Favorieten* in het menu.
- **Sorteren:** de knop *Sortering* bovenaan de lijsten (of Groen). Zenders kun je sorteren op nummer, kwaliteit of naam, films en series bijvoorbeeld op recent toegevoegd, jaar, beoordeling of kwaliteit. Series kun je ook sorteren op de lengte van de afleveringen.

### Favorieten toevoegen en terugvinden

- **Een zender:** selecteer hem in de lijst in *Live tv*, druk op rechts en kies ☆ *Favoriet*. Op volledig scherm zit dezelfde knop in de infobalk (druk op OK).
- **Een film of serie:** kies ☆ *Favoriet* op de detailpagina.
- **Terugvinden:** onder *Favorieten* in het menu, verdeeld in zenders, films en series, en bovenaan elke lijst.
- **Verwijderen:** kies ★ *Verwijder favoriet* op dezelfde plek.

## Instellingen {#settings}

![Instellingen](../assets/screens/nl/settings.jpg)
![Instellingen](../assets/screens/nl/parental.jpg)
![Instellingen](../assets/screens/nl/about.jpg)

- **Account:**
  - Links staan je accounts, rechts de gegevens van het gemarkeerde account, wanneer het aanbod is bijgewerkt en de knop *Aanbod bijwerken*.
  - **Aanbieder toevoegen:** nog een IPTV-account of een Jellyfin-server.
  - **Omhoog** en **Omlaag** veranderen de volgorde waarin de accounts worden getoond.
  - **Gegevens wijzigen:** nieuw serveradres, nieuw wachtwoord, nieuwe naam of nieuwe afspeellijst. Favorieten en hervatpunten blijven bewaard zolang het hetzelfde account is.
  - **Uitloggen** verwijdert het gemarkeerde account en de opgeslagen gegevens ervan van de tv. Je andere accounts blijven ongemoeid, en wat op je Jellyfin-server staat, blijft daar.
- **Algemeen:** taal, tijdnotatie, audio en ondertiteling.
- **Ouderlijk toezicht:**
  - Inhoud voor volwassenen is vanaf het begin verborgen.
  - Met een pincode van vier cijfers kun je die tonen en afzonderlijke categorieën vergrendelen of verbergen.
  - Vergrendelde categorieën vragen om de pincode. Dezelfde pincode geldt voor alle accounts, maar je vergrendelt categorieën per account.
- **Over:** versie, welke formaten je tv kan afspelen en de link naar deze pagina.

### Ouderlijk toezicht instellen

1. Ga naar *Instellingen* → *Ouderlijk toezicht* en kies *Pincode voor ouderlijk toezicht instellen*. Voer vier cijfers in en daarna dezelfde cijfers nog een keer.
2. *Inhoud voor volwassenen tonen*: inhoud voor volwassenen is vanaf het begin verborgen, en tonen vraagt de pincode. Categorieën die op inhoud voor volwassenen lijken, bijvoorbeeld met XXX of 18+ in de naam, worden automatisch gemarkeerd.
3. *Categorieën beheren*: OK op een categorie wisselt tussen *🔒 Vergrendeld* (vraagt de pincode), *🔞 Volwassenen* (verborgen zolang inhoud voor volwassenen verborgen is) en uit.
4. Een vergrendelde categorie open je met OK en de pincode. Ze blijft daarna ontgrendeld tot je Nyvy sluit.
5. *Pincode wijzigen* en *Pincode verwijderen* staan op dezelfde pagina.

### Als je de pincode vergeet

De pincode kan in Nyvy niet worden hersteld, met opzet, want anders kon een kind eromheen. Ook *Uitloggen* vraagt de pincode. Wat overblijft, is Nyvy van de tv verwijderen en opnieuw installeren. Dan meld je je opnieuw aan, en favorieten, waar je was gebleven en instellingen zijn weg.

### Privacy

Alles wat Nyvy bewaart, blijft op je tv: je accountgegevens (versleuteld), het aanbod, de tv-gids, favorieten, waar je was gebleven en instellingen. Er wordt niets naar Nyvy gestuurd. Voor Jellyfin worden favorieten en waar je was gebleven ook op je eigen server bewaard. *Uitloggen* verwijdert het account en de gegevens ervan van de tv. Meer op de pagina [Privacy](privacy.html).

## Veelgestelde vragen {#faq}

### "Deze zender zendt nu niet uit"
De stream van de aanbieder ligt eruit of de zender zendt alleen bij bepaalde evenementen uit. Probeer het later opnieuw of kies een andere zender. OK probeert het opnieuw.

### "De aanbieder staat nu geen extra verbindingen toe"
Veel abonnementen staan maar één stream tegelijk toe. Sluit de app op andere apparaten die hetzelfde account gebruiken, wacht even en probeer het opnieuw.

### "De aanbieder reageert niet"
Controleer de internetverbinding van de tv. Werkt die, dan ligt het probleem waarschijnlijk bij de aanbieder.

### Een film heeft geen geluid
De film heeft waarschijnlijk alleen geluid in DTS of Dolby TrueHD, dat LG-tv's niet in apps kunnen afspelen. Kies een ander audiospoor of een andere versie van de film als die er is.

### Ik hoor commentaar in plaats van de film
Het hoofdgeluid van de film (vaak DTS) kan niet worden afgespeeld op de tv, dus speelt Nyvy het enige spoor dat wel kan, soms een commentaarspoor. De melding bij het begin noemt welk. Kies een andere versie van de film als die er is.

### De tv-gids is leeg (M3U)
Niet elke afspeellijst noemt een tv-gids. Vraag je aanbieder om het adres van een XMLTV-gids en vul het in via *Instellingen → Account → Gegevens wijzigen*.

### Ik zie geen films en series (M3U)
Afspeellijsten geven in Nyvy alleen live tv. Heb je van je aanbieder een gebruikersnaam en wachtwoord gekregen, log daar dan mee in in plaats van met de link om films en series te krijgen, als de aanbieder ze heeft.

### "Op dat adres staat geen afspeellijst"
Het adres klopt niet, of er is een login nodig. Heb je een gebruikersnaam en wachtwoord gekregen, vul die dan ook in.

### "Jellyfin heeft deze tv uitgelogd"
De server accepteert de login niet meer, bijvoorbeeld omdat het apparaat op de server is verwijderd. Ga naar *Instellingen → Account → Gegevens wijzigen* en log opnieuw in.

### Ik kan mijn Jellyfin-server niet bereiken
Controleer of de server aanstaat, of de tv op hetzelfde netwerk zit of de server van buitenaf bereikbaar is, en of het adres klopt, bijvoorbeeld `192.168.1.5:8096`. De server moet versie 10.9 of nieuwer hebben.

### Hoe sluit ik Nyvy af?
Druk op Terug tot het zijmenu gemarkeerd is, druk nog een keer op Terug en kies *Afsluiten*.

### ‘Opnieuw proberen… (2/3)’
Het starten bleef hangen, en Nyvy probeert het zelf tot drie keer opnieuw. Meestal is het een tijdelijk probleem bij de aanbieder. Lukt ook de derde poging niet, dan toont Nyvy wat er mis is.

### ‘Verbinding verbroken, opnieuw proberen…’
De verbinding met de aanbieder viel weg midden in een film of aflevering. Nyvy blijft het een tijdje proberen en gaat verder vanaf dezelfde plek zodra de verbinding terug is. Geeft Nyvy het op, druk dan op OK om verder te gaan waar je was. Gebeurt het vaak, controleer dan het netwerk.

### ‘Deze titel is niet beschikbaar bij de aanbieder’
De aanbieder toont de titel, maar heeft het bestand niet meer. Dat kan in Nyvy niet worden opgelost. Kies een andere versie als die er is.

### ‘De details konden niet worden geladen’
De aanbieder antwoordde niet toen Nyvy de gegevens van de film of serie opvroeg. Kies *Opnieuw proberen*. Helpt dat niet, wacht dan even en probeer het opnieuw.

### Het beeld hapert of blijft laden
Controleer het netwerk. 4K heeft ongeveer 25 Mbit/s stabiel nodig, en een bekabelde verbinding is betrouwbaarder dan wifi. Hapert maar één zender of film, dan ligt het probleem meestal bij de aanbieder. Als het beeld van een film stilstaat omdat het op data wacht, verschijnt er een laadcirkel op tot het verdergaat. Staat het beeld steeds weer stil, dan toont Nyvy af en toe "Trage verbinding: de video wacht op gegevens", zodat je weet dat de app niet is vastgelopen.

### Het beeld wordt even zwart, vlak nadat een film is gestart (LG)
Dat is de bedoeling. Bij 4K-films met 50–60 beelden per seconde kunnen sommige LG-tv's dunne strepen langs de bovenrand van het beeld tonen. Nyvy haalt het beeld ongeveer 2 seconden na de start een vijfde seconde weg, en dan verdwijnen de strepen. Het geluid gaat gewoon door.

### "Overgeschakeld naar de eigen speler van de tv, zodat de film zonder onderbreking speelt"
Enkele 4K-films met een zeer hoge bitrate hebben stukken die te groot zijn voor de speler van Nyvy op de tv. Nyvy gaat dan op dezelfde plek verder in de eigen speler van de tv, zodat de film doorspeelt. Een gekozen ondertitel wordt dan door de tv in zijn eigen stijl getekend en kan er anders uitzien dan je instellingen.

### Instellingen toont "Download stalled"
De aanbieder stopte halverwege met het sturen van de playlist of tv-gids, en Nyvy gaf het na 30 seconden op. Wat je al had, blijft bewaard. Probeer het later opnieuw: *Instellingen* → *Account* → *Aanbod bijwerken*.

### Ondertitels verschijnen niet
Controleer of onder *Audio en ondertiteling* het juiste spoor gekozen is. Sommige sporen hebben alleen tekst voor zinnen in andere talen, en in stille scènes verschijnt niets. Ondertitels van de uitzending bij live tv zijn er alleen als de zender ze uitzendt.

### De tijden in de tv-gids kloppen niet
Controleer de tijd en tijdzone in de instellingen van de tv zelf. Kloppen die, dan zijn de gidsgegevens van de aanbieder niet juist.

### Een zender heeft geen programma-informatie (M3U)
Nyvy koppelt zenders aan de tv-gids via tvg-id, anders via de zendernaam. Heeft een zender geen van beide, of wijkt de naam af, dan lukt het koppelen niet. De aanbieder kan dat in de afspeellijst verbeteren.

### Het aanbod lijkt verouderd
Nyvy werkt het aanbod en de tv-gids bij als je de app start en ze ouder zijn dan 12 uur. Meteen bijwerken: *Instellingen* → *Account* → *Aanbod bijwerken*.

### "Je aanbod wordt opnieuw geladen"
De tv kan de opgeslagen gegevens van een app wissen als de opslag bijna vol is. Nyvy haalt dan de zenders, films, series en tv-gids opnieuw op, wat een minuut of twee duurt. Je login, favorieten en Verder kijken blijven bewaard, dus je hoeft niets te doen.

### Geen antwoord gevonden?
Meld een probleem of stel een verbetering voor op [GitHub](https://github.com/newlund/nyvy-guide/issues) (je hebt een gratis GitHub-account nodig). Vermeld welke versie je hebt (*Instellingen* → *Over*) en wat er gebeurde.

## Woordenlijst

- **Jellyfin:** een gratis mediaserver die je zelf draait, bijvoorbeeld op een computer of NAS thuis, met je eigen films en series.
- **Quick Connect:** inloggen bij Jellyfin met een code die je in een andere app goedkeurt, in plaats van met een wachtwoord.
- **Xtream Codes:** een veelgebruikte manier waarop iptv-aanbieders zenders, films en series leveren, met een serveradres, een gebruikersnaam en een wachtwoord. In Nyvy vul je dit in op het tabblad *IPTV*.
- **M3U:** een afspeellijst: een lange lijst met zenders en hun adressen. Geeft live tv, maar geen films en series in Nyvy.
- **EPG / XMLTV:** tv-gidsgegevens: wat er wanneer op tv is. XMLTV is het bestandsformaat.
- **Terugkijken (catch-up):** programma’s bekijken die al zijn uitgezonden, uit het archief van de aanbieder (gemarkeerd met ↺).
- **4K:** een beeld van 3840×2160 punten, vier keer zoveel als Full HD (1080p).
- **HDR:** een groter contrast- en kleurbereik dan een gewoon beeld. HDR10 is de meest voorkomende variant.
- **Dolby Vision:** een HDR-variant waarbij het beeld per scène wordt aangepast.
- **Dolby Digital / Dolby Digital Plus:** gangbare surroundgeluidsformaten die de tv kan afspelen.
- **DTS / Dolby TrueHD:** geluidsformaten uit de bioscoop en van Blu-ray die tv’s van LG niet in apps kunnen afspelen.
