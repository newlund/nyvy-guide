---
layout: default
title: Privatliv
lang: da
---

# Privatliv

<p class="lead">Kort sagt: alt, hvad Nyvy gemmer, bliver på dit tv. Der er ingen Nyvy-server, ingen konto hos os og ingen statistik over, hvordan du bruger appen.</p>

## Det gemmes, på dit tv

| Hvad | Hvorfor |
|---|---|
| Dine kontooplysninger (server, brugernavn og adgangskode eller adressen til playlisten) | For at logge ind hos din udbyder. De gemmes **krypteret** med en nøgle, der oprettes på tv'et og ikke kan læses ud. For Jellyfin gemmes adgangskoden ikke, kun en loginnøgle fra serveren. |
| Udvalget og tv-guiden | Så lister og guide vises hurtigt uden at blive hentet hver gang |
| Favoritter, hvor du nåede til og dine indstillinger | Så appen husker dine valg |
| Pinkoden til forældrekontrol og låste kategorier | For at beskytte indhold |

**Log ud** under *Indstillinger → Konto* fjerner kontoen og dens gemte data fra tv'et.

## Det sendes, og hvorhen

- **Til din udbyder:** login, hentning af udvalget og tv-guiden og de streams, du ser. Udbyderen behandler dem efter sine egne vilkår.
- **Til din Jellyfin-server**, hvis du har en: login, hvad du afspiller, og hvor langt du er nået, hvad du har set, dine favoritter, hvilken slags enhed du ser på, og dine søgninger efter undertekster. Serveren er din egen.
- **Til adresser, du selv angiver** (playliste og tv-guide).
- **Til billedservere:** plakater og kanallogoer hentes fra de adresser, udbyderen angiver, nogle gange en billedtjeneste som TMDB.
- **Intet til Nyvy** eller andre: ingen statistik, ingen reklamer, ingen sporing.

## Dette websted

Webstedet ligger på GitHub Pages og bruger ingen cookies eller analyseværktøjer. GitHub kan logge besøg i henhold til [GitHubs privatlivserklæring](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Indhold

Nyvy indeholder ingen tv-kanaler, film eller serier og sælger ingen abonnementer. Alt, hvad du ser, kommer fra din egen udbyder eller din egen server.
