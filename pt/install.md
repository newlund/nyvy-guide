---
layout: default
title: Instalar
lang: pt
---

# Instalar o Nyvy

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
  <button type="button" data-platform="samsung">Samsung (beta)</button>
</div>

<div class="platform" data-platform="lg" markdown="1">

<h2 class="platform-title">LG webOS</h2>

<p class="lead">O Nyvy ainda não está na LG Content Store. Até lá, você mesmo o instala com o modo de desenvolvedor da TV, a partir de um computador na mesma rede. Na primeira vez leva cerca de 15 minutos.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/com.nyvy.tv_{{ site.app_version }}_all.ipk">Baixar o Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Novidades</a></p>

## 1. Ative o modo de desenvolvedor na TV

1. Em um computador, crie uma conta gratuita de desenvolvedor LG em [webostv.developer.lge.com](https://webostv.developer.lge.com).
2. Na TV, instale o app **Developer Mode** pela LG Content Store e entre com essa conta.
3. Ative **Dev Mode Status**. A TV reinicia.
4. Abra o Developer Mode de novo, ative **Key Server** e anote o endereço IP da TV e a frase-senha exibida.

## 2. Instale as ferramentas no computador

Instale o [Node.js](https://nodejs.org) e depois execute isto em um terminal:

```
npm install -g @webos-tools/cli
```

## 3. Conecte o computador à TV

```
ares-setup-device --add tv --info "host=IP-TV port=9922 username=prisoner"
ares-novacom --device tv --getkey
```

Troque IP-TV pelo endereço da TV. Quando for pedido, digite a frase-senha do app Developer Mode.

## 4. Instale o Nyvy

```
ares-install --device tv com.nyvy.tv_{{ site.app_version }}_all.ipk
```

Execute isto na pasta onde você salvou o arquivo baixado. Depois, o Nyvy aparece entre os apps da TV.

Prefere um programa com botões? O [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) instala o mesmo arquivo.

## Atualizar

Baixe o novo arquivo e repita o passo 4. Sua conta, favoritos e configurações são mantidos.

## Mantenha o modo de desenvolvedor ativo

O modo de desenvolvedor dura um tempo limitado, mostrado no app Developer Mode. Abra-o de vez em quando e estenda a sessão. Se o tempo acabar, os apps instalados assim são removidos: ative o modo de desenvolvedor de novo e repita o passo 4.

</div>

<div class="platform" data-platform="android" markdown="1">

<h2 class="platform-title">Android TV / Google TV</h2>

<p class="lead">O Nyvy funciona no Android TV e no Google TV, por exemplo num Chromecast com Google TV. Ainda não está no Google Play, então você instala o arquivo por conta própria. O vídeo é reproduzido no player do próprio Android.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Baixar o Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Novidades</a></p>

## Sem computador

1. Na TV, instale o app **Downloader** pelo Google Play.
2. Permita que ele instale apps: na primeira vez, a TV pergunta; escolha **Configurações** e ative o **Downloader**. (Ou antes: **Configurações → Apps → Acesso especial a apps → Instalar apps desconhecidos**; em alguns modelos **Segurança e restrições → Fontes desconhecidas**.)
3. Abra o Downloader e digite este endereço:

   `https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk`

4. Quando o download terminar, escolha **Instalar**. O Nyvy aparece então entre os apps da TV.

## Com um computador

1. Na TV, abra **Configurações → Sistema → Sobre** e pressione OK sete vezes em **Versão do Android TV OS**. As opções do desenvolvedor estão ativadas.
2. Abra **Configurações → Sistema → Opções do desenvolvedor** e ative **Depuração por Wi-Fi**.
3. No computador, instale as [ferramentas da plataforma](https://developer.android.com/tools/releases/platform-tools) do Android (adb).
4. Em Depuração por Wi-Fi, escolha **Parear o dispositivo com um código de pareamento**. Depois execute isto num terminal, na pasta com o arquivo baixado:

```
adb pair TV-IP:PAIRING-PORT CODE
adb connect TV-IP:PORT
adb install nyvy-{{ site.app_version }}-android.apk
```

Use o que a TV mostra: a porta de pareamento e o código na tela de pareamento, a outra porta na tela Depuração por Wi-Fi. Modelos mais antigos sem Depuração por Wi-Fi: ative **Depuração USB** ou **Depuração de rede**, execute `adb connect TV-IP` e aceite a pergunta na TV.

Os nomes dos menus podem variar um pouco entre modelos.

## Atualizar

Instale o arquivo novo da mesma forma. A conta, os favoritos e as configurações são mantidos. Se o Nyvy chegar mais tarde ao Google Play, desinstale esta versão uma vez antes de instalar aquela.

</div>

<div class="platform" data-platform="samsung" markdown="1">

<h2 class="platform-title">Samsung (beta)</h2>

<p class="lead"><strong>Esta é uma versão beta.</strong> O Nyvy só foi executado no emulador de TV da Samsung, nunca em uma TV Samsung de verdade, e os passos abaixo não foram testados em nenhuma. É para o Tizen 7.0 e posteriores: TVs de 2023 em diante e outras mais antigas que a Samsung atualizou. Não está na loja de apps da Samsung.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-samsung-unsigned.wgt">Baixar o Nyvy {{ site.app_version }}</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Novidades</a></p>

## 1. Ative o modo de desenvolvedor na TV

1. Abra **Apps** e digite **12345** com o controle remoto.
2. Ative **Developer mode** e informe o endereço IP do seu computador.
3. Reinicie a TV: segure o botão liga/desliga até aparecer o logotipo da Samsung.

## 2. Instale o Nyvy

Uma TV Samsung só aceita apps assinados para aquela TV específica. O [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest) faz isso. É um programa gratuito para Windows, Mac e Linux, feito por outros e não pelo Nyvy, e nele você entra na sua conta Samsung.

1. Baixe o programa e abra-o.
2. Em **Connect to TV**, informe o endereço IP da TV.
3. Escolha **Install from GitHub**, digite `newlund/nyvy-guide` e pressione Enter. O programa baixa sozinho a versão mais recente do Nyvy.
4. Entre na sua conta Samsung quando o programa pedir. Depois, repita o passo 3: a instalação não continua sozinha.

Se você tem o Tizen Studio da Samsung, pode assinar e instalar o arquivo acima com ele. Mantenha o mesmo certificado para as atualizações.

## Atualizar

Repita os passos 2 e 3, no mesmo computador. As contas, os favoritos e as configurações são mantidos.

**Não use “Select file to install”** no TizenBrew Installer. Isso apaga o certificado que o programa criou para você, e a TV recusa a próxima atualização (“Author certificate not match”). Se acontecer, desinstale o Nyvy na TV e instale de novo; as contas, os favoritos e as configurações são perdidos.

## Ainda não disponível

Legendas em transmissões ao vivo e imagens de prévia ao avançar.

Já testou? [Conte como foi](https://github.com/newlund/nyvy-guide/issues) e qual é o modelo da sua TV.

</div>
