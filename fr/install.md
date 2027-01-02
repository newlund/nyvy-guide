---
layout: default
title: Installer
lang: fr
---

# Installer Nyvy

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
  <button type="button" data-platform="samsung">Samsung (beta)</button>
</div>

<div class="platform" data-platform="lg" markdown="1">

<h2 class="platform-title">LG webOS</h2>

<p class="lead">Nyvy n’est pas encore sur le LG Content Store. En attendant, tu l’installes toi-même grâce au mode développeur du téléviseur, depuis un ordinateur sur le même réseau. La première fois prend environ 15 minutes.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/com.nyvy.tv_{{ site.app_version }}_all.ipk">Télécharger Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Nouveautés</a></p>

## 1. Activer le mode développeur sur le téléviseur

1. Sur un ordinateur, crée un compte développeur LG gratuit sur [webostv.developer.lge.com](https://webostv.developer.lge.com).
2. Sur le téléviseur, installe l’app **Developer Mode** depuis le LG Content Store et connecte-toi avec ce compte.
3. Active **Dev Mode Status**. Le téléviseur redémarre.
4. Rouvre Developer Mode, active **Key Server** et note l’adresse IP du téléviseur et la phrase secrète affichée.

## 2. Installer les outils sur l’ordinateur

Installe [Node.js](https://nodejs.org), puis lance ceci dans un terminal :

```
npm install -g @webos-tools/cli
```

## 3. Relier l’ordinateur au téléviseur

```
ares-setup-device --add tv --info "host=IP-TV port=9922 username=prisoner"
ares-novacom --device tv --getkey
```

Remplace IP-TV par l’adresse du téléviseur. Quand on te le demande, tape la phrase secrète de l’app Developer Mode.

## 4. Installer Nyvy

```
ares-install --device tv com.nyvy.tv_{{ site.app_version }}_all.ipk
```

Lance ceci dans le dossier où tu as enregistré le fichier téléchargé. Nyvy apparaît ensuite parmi les apps du téléviseur.

Tu préfères un programme avec des boutons ? [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) peut installer le même fichier.

## Mettre à jour

Télécharge le nouveau fichier et refais l’étape 4. Ton compte, tes favoris et tes réglages sont conservés.

## Garder le mode développeur actif

Le mode développeur dure un temps limité, affiché dans l’app Developer Mode. Ouvre-la de temps en temps et prolonge la session. Si le temps expire, les apps installées de cette façon sont supprimées : réactive le mode développeur et refais l’étape 4.

</div>

<div class="platform" data-platform="android" markdown="1">

<h2 class="platform-title">Android TV / Google TV</h2>

<p class="lead">Nyvy fonctionne sur Android TV et Google TV, par exemple un Chromecast avec Google TV. L’app n’est pas encore sur Google Play : tu installes donc le fichier toi-même. La vidéo est lue par le lecteur d’Android.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Télécharger Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Nouveautés</a></p>

## Sans ordinateur

1. Sur le téléviseur, installe l’app **Downloader** depuis Google Play.
2. Autorise-la à installer des apps : la première fois, le téléviseur le demande ; choisis **Paramètres** et active **Downloader**. (Ou à l’avance : **Paramètres → Applications → Accès spéciaux des applications → Installer des applis inconnues** ; sur certains modèles **Sécurité et restrictions → Sources inconnues**.)
3. Ouvre Downloader et saisis cette adresse :

   `https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk`

4. Une fois le téléchargement terminé, choisis **Installer**. Nyvy apparaît ensuite parmi les apps du téléviseur.

## Avec un ordinateur

1. Sur le téléviseur, ouvre **Paramètres → Système → À propos** et appuie sept fois sur OK sur **Build de l’OS Android TV**. Les options pour les développeurs sont activées.
2. Ouvre **Paramètres → Système → Options pour les développeurs** et active **Débogage sans fil**.
3. Sur l’ordinateur, installe les [outils de plateforme](https://developer.android.com/tools/releases/platform-tools) d’Android (adb).
4. Dans Débogage sans fil, choisis **Associer l’appareil avec un code d’association**. Puis lance ceci dans un terminal, dans le dossier contenant le fichier téléchargé :

```
adb pair TV-IP:PAIRING-PORT CODE
adb connect TV-IP:PORT
adb install nyvy-{{ site.app_version }}-android.apk
```

Utilise ce qu’affiche le téléviseur : le port d’association et le code sur l’écran d’association, l’autre port sur l’écran Débogage sans fil. Modèles plus anciens sans Débogage sans fil : active **Débogage USB** ou **Débogage réseau**, lance `adb connect TV-IP` et accepte la question sur le téléviseur.

Les noms des menus peuvent varier un peu selon le modèle.

## Mettre à jour

Installe le nouveau fichier de la même façon. Le compte, les favoris et les réglages sont conservés. Si Nyvy arrive plus tard sur Google Play, désinstalle cette version une fois avant d’installer celle-là.

</div>

<div class="platform" data-platform="samsung" markdown="1">

<h2 class="platform-title">Samsung (beta)</h2>

<p class="lead"><strong>C’est une version bêta.</strong> Nyvy n’a tourné que dans l’émulateur TV de Samsung, jamais sur un vrai téléviseur Samsung, et les étapes ci-dessous n’y ont pas été essayées. Elle est prévue pour Tizen 7.0 et versions ultérieures : les téléviseurs à partir de 2023, et les plus anciens que Samsung a mis à jour. Elle n’est pas dans la boutique d’applications de Samsung.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-samsung-unsigned.wgt">Télécharger Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Nouveautés</a></p>

## 1. Activer le mode développeur sur le téléviseur

1. Ouvre **Apps** et tape **12345** avec la télécommande.
2. Active **Developer mode** et saisis l’adresse IP de ton ordinateur.
3. Redémarre le téléviseur : maintiens le bouton d’alimentation enfoncé jusqu’à ce que le logo Samsung apparaisse.

## 2. Installer Nyvy

Un téléviseur Samsung n’accepte que les apps signées pour ce téléviseur précis. [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest) s’en charge. C’est un programme gratuit pour Windows, Mac et Linux, créé par d’autres et non par Nyvy, et tu t’y connectes à ton compte Samsung.

1. Télécharge le programme et lance-le.
2. Sous **Connect to TV**, saisis l’adresse IP du téléviseur.
3. Choisis **Install from GitHub**, tape `newlund/nyvy-guide` et appuie sur Entrée. Le programme récupère lui-même la dernière version de Nyvy.
4. Connecte-toi à ton compte Samsung quand le programme le demande. Refais ensuite l’étape 3 : l’installation ne continue pas toute seule.

Si tu as Tizen Studio de Samsung, tu peux signer et installer le fichier ci-dessus avec lui. Garde le même certificat pour les mises à jour.

## Mettre à jour

Refais les étapes 2 et 3, sur le même ordinateur. Les comptes, les favoris et les réglages sont conservés.

**N’utilise pas « Select file to install »** dans TizenBrew Installer. Cela supprime le certificat que le programme a créé pour toi, et le téléviseur refuse alors la mise à jour suivante (« Author certificate not match »). Si cela arrive, désinstalle Nyvy sur le téléviseur et réinstalle-la ; les comptes, les favoris et les réglages sont alors perdus.

## Pas encore disponible

Les sous-titres dans les émissions en direct et les images d’aperçu pendant l’avance rapide.

Tu as essayé ? [Dis-nous comment ça s’est passé](https://github.com/newlund/nyvy-guide/issues) et quel modèle de téléviseur tu as.

</div>
