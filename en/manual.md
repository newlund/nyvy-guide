---
layout: default
title: Manual
lang: en
---

# Manual

<p class="lead">Everything you need to get started with Nyvy and get the most out of it.</p>

**Contents:** [Getting started](#getting-started) · [The remote](#the-remote) · [Live TV](#live-tv) · [TV Guide and catch-up](#tv-guide-and-catch-up) · [Films and series](#films-and-series) · [Audio and subtitles](#audio-and-subtitles) · [Search, favorites and sorting](#search-favorites-and-sorting) · [Settings](#settings) · [Common questions](#common-questions)

## Getting started

![Getting started](../assets/screens/en/login.jpg)

Nyvy is a media player for IPTV and Jellyfin. The app contains no channels, films or series itself. You need a subscription with an IPTV provider, a Jellyfin server of your own, or both.

### Sign in

The first time you start Nyvy, choose a tab:

| Tab | What you enter | What you get |
|---|---|---|
| **IPTV** | The address or link from your provider, and the username and password if you were given them | Live TV and TV Guide. With a username and password usually also catch-up, films and series |
| **Jellyfin** | The address of your server, and a username and password or a code with Quick Connect | Films and series from the server |

After signing in, Nyvy downloads the catalogue and the TV Guide. The first time can take a minute; after that it's quick. When you start Nyvy, the catalogue and guide are updated automatically if they are more than 12 hours old, and you can always update them yourself under *Settings → Account*.

Want to look around first? Choose *Skip for now*. You can add your provider later under *Settings → Account → Add provider*.

### IPTV

Enter what your provider gave you. Nyvy finds out what kind of account it is:

- **Address, username and password:** fill in all three fields.
- **Only a link:** enter the link in the address field and leave the username and password empty. If the link already contains a login, Nyvy uses it, so you get films and series when the provider has them.

If the link is an ordinary M3U playlist you get live TV, TV Guide, favorites and search, but no films or series.

### Jellyfin

Nyvy shows films and series from your own Jellyfin server, version 10.9 or later. The TV must be able to reach the server.

- **Quick Connect:** choose *Quick Connect* and Nyvy shows a code. Open the user menu in a Jellyfin app where you are already signed in, choose Quick Connect and enter the code. That saves you typing the password with the remote.
- **The same everywhere:** favorites, what you have watched and where you stopped are kept on the server and follow you to your other Jellyfin apps.
- **Sound and picture the TV can't play:** Nyvy asks the server to convert the film, if your user is allowed to. The first time, a film the server converts can take up to a minute or so to start on a small server.

Live TV and music from Jellyfin aren't shown in Nyvy.

### Several accounts

You can have several accounts at once, for example an IPTV provider and a Jellyfin server. Add more under *Settings → Account → Add provider*, and give them a name if you like.

- **In the lists** each account has its own heading with its categories. OK on the heading folds it away or opens it.
- **In search and under Favorites** you can see which account a title comes from.
- **Channel numbers** and channel changes stay within the account you are watching.

## The remote

| Button | Does |
|---|---|
| Arrows and OK | Move and select |
| Back | Go back. On the side menu: exit Nyvy |
| Red · Green · Yellow | Shortcuts (see below) |
| CH+ / CH− | Switch channel · page through lists |
| Play/Pause | Pause and resume |
| Fast forward/rewind | Jump 60 seconds |
| Info | Show the info bar (live TV) |
| Digits | Go straight to a channel number |

The Magic Remote works too: point to highlight, click to select and scroll with the wheel.

**No coloured buttons on your remote?** Many Magic Remotes don't have them, and you don't need them: everything works with buttons on screen. ☆ *Favorite* is on the details page of films and series, to the right of the channel list (press right) and in the info bar in full screen. *Sort* is at the top of the lists, and *Audio and subtitles* and *Previous channel* are in the info bar. If you want the shortcuts anyway, press **123** on the remote: a panel with the coloured buttons appears on screen. Red: favorite · Green: sort, or audio and subtitles while watching · Yellow: previous channel.

### What Back does

| Where you are | Back |
|---|---|
| The side menu | Asks whether to exit Nyvy |
| A list in *Live TV*, *Movies* or *Series* | First to the categories, then to the side menu |
| Search or settings | To the side menu |
| A film's or series' details page | Back to the list |
| A film or episode playing | First hides the seek bar and buttons; the next press exits. Nyvy remembers where you were |
| Full-screen live TV | In turn: clears a channel number being typed, leaves the button row, hides the info bar, leaves full screen |
| The channel list or *Audio and subtitles* is open | Closes it |
| A dialog, such as the PIN | Closes it without changing anything |

## Live TV

![Live TV](../assets/screens/en/live.jpg)
![Live TV](../assets/screens/en/live-fullscreen.jpg)
![Live TV](../assets/screens/en/channel-list.jpg)

- **Choose a channel:** categories are on the left, channels with the current programme in the middle. OK plays the channel in the preview pane; OK again goes full screen.
- **In full screen:**
  - Up/down or CH+/CH− switch channel.
  - OK selects the info bar's buttons: *Channels*, *Audio and subtitles*, ☆ *Favorite*, *Previous channel*, channel up/down and *Back*. Left/right move between them, OK selects.
  - Left/right or Info show the info bar with now and next.
  - Digits go to a channel number.
  - Back first hides the info bar; press Back again to leave full screen.

### More about live TV

- **Preview:** OK on a channel in the list plays it in the pane on the right; OK again goes full screen. Back from full screen takes you to the list, and the preview keeps playing.
- **Changing channel in full screen:** press OK and choose *Channels*, and the channel list opens over the picture.
- **Channel numbers:** type the digits on the remote. Nyvy switches after a moment.
- **Previous channel:** the button in the info bar takes you back to the channel you watched before.
- **Markers:** ↺ means the channel has catch-up. The line under the programme shows how far it has got. In the pane on the right, *Catch-up · 2 days* shows how far back the archive goes.
- **Sorting by quality:** Nyvy reads HD and 4K from the channel names, so the best channels come first.

## TV Guide and catch-up

![TV Guide and catch-up](../assets/screens/en/guide.jpg)

- **The TV Guide** shows the programmes for all channels in a grid with a "now" line. OK on a running programme starts the channel.
- **Catch-up:** channels marked ↺ have an archive with the provider. There you can go back in the guide, start a programme that has already aired, and seek in it.

### Moving around the guide

- Up/down change channel, and CH+/CH− page through a screenful at a time.
- Left/right move in time, one programme at a time. Forward, the guide reaches three days ahead. Back in time only works on catch-up channels, as far as the archive goes.
- OK on a programme that is on now starts the channel in full screen. On a programme still to come, Nyvy shows when it starts, for example *Starts at 21:00*.

### Watching a programme that has already aired

1. Open *TV Guide* and choose a channel marked ↺.
2. Press left until you reach the programme. Programmes you can watch afterwards are marked ↺, and the info says *Catch-up: OK to watch from the start*.
3. Press OK. The programme starts from the beginning.
4. Seek with left/right (a whole minute per press), pause with OK and exit with Back. On an LG TV the first jump on a channel can take up to 20 seconds; after that it's quicker.

## Films and series

![Films and series](../assets/screens/en/films.jpg)
![Films and series](../assets/screens/en/film-details.jpg)
![Films and series](../assets/screens/en/series-details.jpg)

Films and series are available for Jellyfin, and for IPTV accounts where the provider offers them. An M3U playlist gives live TV only.

- **The details page** shows the plot, cast, quality (for example 4K or Dolby Vision) and the *Play*, *Continue* and *Favorite* buttons. If a film exists in several versions, they're shown as choices below the buttons.
- **Series:** pick a season and an episode. When an episode ends, the next one starts after a countdown.
- **While watching:**
  - OK pauses.
  - Left/right jump 10 seconds (hold for longer jumps). A preview picture shows where you'll land, and OK jumps there.
  - Up shows the on-screen buttons.
  - Back first hides the seek bar and buttons; press Back again to exit. Nyvy remembers where you were.

### Versions

Providers often have the same film in several versions, for example 4K, 1080p, or with other languages and subtitles. Nyvy groups them: the details page lists them under *Versions*, and while the film plays you switch under *Audio and subtitles* → *Version*.

### Files from Jellyfin

The details page of a film from Jellyfin shows the file's name and size and the folder it is in on the server. In the list, the size is shown below the film.

### Continue watching and recently added

First in *Movies* and *Series* come your favorites, *Continue watching* (what you have started) and *Recently added* (what the provider added last). The details page of something you have started says, for example, *Resume from 42:10*, with *Play from start* next to it. A film can begin up to 15 seconds before where you stopped, because that starts faster.

### 4K, HDR and Dolby Vision

- **Markers:** 4K, 1080p, 720p or SD, sometimes with HDR or DV (Dolby Vision). Nyvy only shows what it knows for sure, from the title or from playing the film, so not every film has a marker.
- **Dolby Vision** plays as Dolby Vision when the TV supports it. Some files (Blu-ray copies with two picture layers) and TVs without Dolby Vision show the film in HDR10 instead, at the same resolution.

## Audio and subtitles

![Audio and subtitles](../assets/screens/en/tracks.jpg)

- **Films and series:** press down or Green to choose the audio track, subtitles and version.
- **Live TV:** choose *Audio and subtitles* in the info bar (or press Green) to turn the broadcast's subtitles on or off (for example SVT's Swedish subtitles) and choose the audio track.
- **Defaults:** under *Settings → Preferences* you choose the preferred audio language, whether subtitles are on, first and second choice subtitle languages, and the text size and style.

### Text and picture subtitles

- **Text subtitles** (for example SRT and ASS) are drawn by Nyvy, in the size and style you choose.
- **Picture subtitles** (PGS, from Blu-ray) are ready-made images and are shown as they are. Size and style don't affect them. In a Jellyfin film the server converts, they can take a few minutes to prepare the first time; Nyvy says so while you wait.
- **Broadcast subtitles** in live TV (DVB and teletext) are drawn by the TV. In Nyvy you only turn them on or off.

### Search for subtitles with Jellyfin

For films and episodes from Jellyfin you can search for subtitles while you watch: open *Audio and subtitles* and choose *Search for subtitles*. Nyvy searches in the subtitle languages you have chosen under *Settings → Preferences*. Those that suit the file best come first. The server downloads and saves the one you choose, and Nyvy shows it right away.

This needs a subtitle plugin on the server, for example OpenSubtitles, and that your user is allowed to download subtitles.

### Tracks that can't be played

A track the TV can't play is greyed out with the text *not playable on this device*. The most common are DTS and Dolby TrueHD. If a film only has such audio, Nyvy says so when it starts and the film plays without sound: choose another version if there is one. In films from Jellyfin you can still choose such a track if it says *converted by the server*: the server then converts the sound, if your user is allowed to. *Settings* → *About* shows which formats your TV can play.

If a film's main audio can't be played but another track can, Nyvy plays that one and a notice names it. Commentary tracks are only chosen when nothing else can be played; you can still pick them yourself.

### Audio description and forced subtitles

A track marked *Audio description* has a voice that also describes what happens in the picture. Nyvy only chooses it by itself when nothing else can be played; you can still pick it yourself. Subtitles marked *Forced* usually only cover what needs translating, such as signs and lines in another language.

### Subtitle size and style

Under *Settings* → *Preferences* you choose *Subtitle size* (Small, Medium, Large or Extra large) and *Subtitle style* (Outline or Background box). A preview shows how it will look.

*Subtitle brightness* makes subtitles less white if they feel too bright, in steps down to 10%. It applies to text and picture subtitles, but not to broadcast subtitles in live TV, which the TV draws.

## Search, favorites and sorting

![Search, favorites and sorting](../assets/screens/en/search.jpg)

- **Search:** type with the on-screen keyboard or the remote's digits. Search finds channels, films and series, and ignores accents (*malmo* finds *Malmö*). The best matches come first. Search has its own sort order, so changing it there doesn't affect your other lists.
- **Favorites:** choose ☆ *Favorite* on the details page of a film or series, to the right of the channel list, or in the info bar in full screen (Red is a shortcut). Favorites come first in every list and under *Favorites* in the menu.
- **Sorting:** the *Sort* button at the top of lists (or Green). Channels can be sorted by number, quality or name, and films and series by, for example, recently added, year, rating or quality. Series can also be sorted by episode length.

### Adding and finding favorites

- **A channel:** highlight it in the list in *Live TV*, press right and choose ☆ *Favorite*. In full screen the same button is in the info bar (press OK).
- **A film or series:** choose ☆ *Favorite* on the details page.
- **Finding them:** under *Favorites* in the menu, split into channels, films and series, and first in every list.
- **Removing:** choose ★ *Remove favorite* in the same place.

## Settings

![Settings](../assets/screens/en/settings.jpg)
![Settings](../assets/screens/en/parental.jpg)
![Settings](../assets/screens/en/about.jpg)

- **Account:**
  - Your accounts are on the left. On the right are the details of the one you have highlighted, when the catalogue was updated and the *Refresh catalogue* button.
  - **Add provider:** another IPTV account or a Jellyfin server.
  - **Move up** and **Move down** change the order the accounts are shown in.
  - **Edit details:** a new server address, password, name or playlist. Favorites and resume points are kept as long as it's the same account.
  - **Sign out** removes the highlighted account and its stored data from the TV. Your other accounts aren't affected, and what is on your Jellyfin server stays there.
- **Preferences:** language, time format, audio and subtitles.
- **Parental control:**
  - Adult content is hidden from the start.
  - With a four-digit PIN you can show it, and lock or hide individual categories.
  - Locked categories need the PIN. The same PIN covers all accounts, but you lock categories for each account separately.
- **About:** version, which formats your TV can play, and the link to this page.

### Setting up parental control

1. Go to *Settings* → *Parental control* and choose *Set up parental PIN*. Enter four digits, then the same digits again.
2. *Show adult content*: adult content is hidden from the start, and showing it needs the PIN. Categories that look adult, for example with XXX or 18+ in the name, are marked automatically.
3. *Manage categories*: press OK on a category to switch between *🔒 Locked* (needs the PIN), *🔞 Adult* (hidden while adult content is hidden) and off.
4. You open a locked category with OK and the PIN. It then stays unlocked until you close Nyvy.
5. *Change PIN* and *Remove PIN* are on the same page.

### If you forget the PIN

The PIN can't be reset in Nyvy, on purpose, since otherwise a child could get around it. *Sign out* needs the PIN too. What remains is to remove Nyvy from the TV and install it again. You then sign in again, and favorites, resume points and settings are gone.

### Privacy

Everything Nyvy stores stays on your TV: your account details (encrypted), the catalogue, the TV guide, favorites, resume points and settings. Nothing is sent to Nyvy. For Jellyfin, favorites and resume points are also kept on your own server. *Sign out* removes the account and its data from the TV. More on the [Privacy](privacy.html) page.

## Common questions

### "This channel is not broadcasting right now"
The provider's stream is down, or the channel only broadcasts during certain events. Try again later or choose another channel. Press OK to try again.

### "The provider allows no more connections right now"
Many subscriptions allow only one stream at a time. Close the app on other devices that use the same account, wait a moment and try again.

### "The provider is not responding"
Check the TV's internet connection. If it works, the problem is most likely with the provider.

### A film has no sound
The film most likely has audio only in DTS or Dolby TrueHD, which LG TVs can't play through apps. Choose another audio track, or another version of the film if there is one.

### I hear a commentary instead of the film
The film's main audio (often DTS) can't be played on the TV, so Nyvy plays the only track that can, sometimes a commentary. The notice at the start says which. Choose another version of the film if there is one.

### The TV Guide is empty (M3U)
Not every playlist names a TV Guide. Ask your provider for the address of an XMLTV guide and enter it under *Settings → Account → Edit details*.

### I don't see films and series (M3U)
Playlists give live TV only in Nyvy. If your provider gave you a username and password, sign in with them instead of the link to get films and series, if the provider has them.

### "There is no playlist at that address"
The address is wrong, or a login is needed. If you were given a username and password, fill them in too.

### "Jellyfin has signed this TV out"
The server no longer accepts the sign-in, for example because the device was removed on the server. Go to *Settings → Account → Edit details* and sign in again.

### I can't reach my Jellyfin server
Check that the server is running, that the TV is on the same network or the server can be reached from outside, and that the address is right, for example `192.168.1.5:8096`. The server must be version 10.9 or later.

### How do I exit Nyvy?
Press Back until the side menu is highlighted, press Back again and choose *Exit*.

### "Retrying… (2/3)"
The start got stuck, and Nyvy tries again by itself, up to three times. Usually it's a temporary problem at the provider. If the third try fails too, Nyvy shows what is wrong.

### "Connection lost, trying again…"
The connection to the provider went down in the middle of a film or episode. Nyvy keeps trying for a while and goes on from the same spot when the connection is back. If it gives up, press OK to continue where you were. If it happens often, check the network.

### "This title is not available from the provider"
The provider lists the title but no longer has the file. This can't be fixed in Nyvy. Choose another version if there is one.

### "Couldn't load the details"
The provider didn't answer when Nyvy asked about the film or series. Choose *Retry*. If that doesn't help, wait a moment and try again.

### The picture stutters or keeps loading
Check the network. 4K needs about 25 Mbit/s steadily, and a wired connection is more reliable than Wi-Fi. If only one channel or film stutters, the problem is usually at the provider. When a film's picture stops to wait for data, a spinner shows on it until it continues. If the picture keeps stopping, Nyvy now and then shows "Slow connection: the video is waiting for data", so you know the app hasn't hung.

### The picture goes black for a moment just after a film starts (LG)
This is on purpose. In 4K films at 50–60 frames per second, some LG TVs can show thin streaks along the top of the picture. Nyvy takes the picture away for a fifth of a second, about 2 seconds after the start, and that clears them. The sound goes on meanwhile.

### "Switched to the TV's own player to keep this film playing smoothly"
A few very high-bitrate 4K films have stretches that are too large for Nyvy's player on the TV. Nyvy then continues in the TV's own player from the same spot, so the film keeps playing. A subtitle you have chosen is then drawn by the TV in its own style, so it can look different from your settings.

### Settings shows "Download stalled"
The provider stopped sending the playlist or TV guide halfway, and Nyvy gave up after 30 seconds. What you already had is kept. Try again later: *Settings* → *Account* → *Refresh catalogue*.

### Subtitles don't appear
Check that the right track is chosen under *Audio and subtitles*. Some tracks only have text for lines in other languages, and nothing shows in quiet scenes. Broadcast subtitles in live TV are only there when the channel sends them.

### The times in the TV guide are wrong
Check the time and time zone in the TV's own settings. If they're right, the provider's guide data is off.

### A channel has no programme information (M3U)
Nyvy matches channels to the TV guide by tvg-id, otherwise by the channel name. If a channel has neither, or the name differs, it can't be matched. The provider can fix it in the playlist.

### The catalogue looks out of date
Nyvy updates the catalogue and the TV guide when you start the app, if they are more than 12 hours old. To update right away: *Settings* → *Account* → *Refresh catalogue*.

### "Loading your catalogue again"
The TV can clear an app's saved data when it runs low on storage. Nyvy then fetches the channels, films, series and TV guide again, which takes a minute or two. Your login, favorites and Continue watching are kept, so you don't need to do anything.

### Didn't find the answer?
Report a problem or suggest an improvement on [GitHub](https://github.com/newlund/nyvy-guide/issues) (you need a free GitHub account). Say which version you have (*Settings* → *About*) and what happened.

## Glossary

- **Jellyfin:** a free media server you run yourself, for example on a computer or NAS at home, with your own films and series.
- **Quick Connect:** signing in to Jellyfin with a code you approve in another app, instead of a password.
- **Xtream Codes:** a common way for IPTV providers to deliver channels, films and series, with a server address, a username and a password. In Nyvy you enter these on the *IPTV* tab.
- **M3U:** a playlist: a long list of channels and their addresses. Gives live TV, but not films and series in Nyvy.
- **EPG / XMLTV:** TV guide data: what is on when. XMLTV is the file format.
- **Catch-up:** watching programmes that have already aired, from the provider's archive (marked ↺).
- **4K:** a picture of 3840×2160 pixels, four times as many as Full HD (1080p).
- **HDR:** a wider range of contrast and colour than a regular picture. HDR10 is the most common kind.
- **Dolby Vision:** a kind of HDR where the picture is adjusted scene by scene.
- **Dolby Digital / Dolby Digital Plus:** common surround sound formats the TV can play.
- **DTS / Dolby TrueHD:** cinema and Blu-ray audio formats that LG TVs can't play in apps.
