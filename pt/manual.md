---
layout: default
title: Manual
lang: pt
---

# Manual

<p class="lead">Tudo o que você precisa para começar com o Nyvy e aproveitar ao máximo.</p>

**Conteúdo:** [Primeiros passos](#getting-started) · [O controle remoto](#remote) · [TV ao vivo](#live-tv) · [Guia de TV e catch-up](#tv-guide) · [Filmes e séries](#films-series) · [Áudio e legendas](#audio-subtitles) · [Busca, favoritos e ordem](#search) · [Configurações](#settings) · [Dúvidas frequentes](#faq)

## Primeiros passos {#getting-started}

![Primeiros passos](../assets/screens/pt/login.jpg)

O Nyvy é um player de mídia para IPTV e Jellyfin. O app não tem canais, filmes nem séries próprios. Você precisa de uma assinatura com um provedor de IPTV, de um servidor Jellyfin seu ou dos dois.

### Entrar

Na primeira vez que abrir o Nyvy, escolha uma aba:

| Aba | O que você digita | O que você ganha |
|---|---|---|
| **IPTV** | O endereço ou link do seu provedor, e o usuário e a senha, se você os recebeu | TV ao vivo e guia de TV. Com usuário e senha, geralmente também catch-up, filmes e séries |
| **Jellyfin** | O endereço do seu servidor, e usuário e senha ou um código com o Quick Connect | Filmes e séries do servidor |

Depois de entrar, o Nyvy baixa o catálogo e o guia de TV. Na primeira vez pode levar um minuto; depois é rápido. Ao abrir o Nyvy, o catálogo e o guia são atualizados automaticamente se tiverem mais de 12 horas, e você sempre pode atualizar em *Configurações → Conta*.

Quer dar uma olhada primeiro? Escolha *Pular por enquanto*. Você pode adicionar seu provedor depois em *Configurações → Conta → Adicionar provedor*.

### IPTV

Digite o que você recebeu do provedor. O Nyvy descobre sozinho qual é o tipo da conta:

- **Endereço, usuário e senha:** preencha os três campos.
- **Só um link:** digite o link no campo do endereço e deixe o usuário e a senha vazios. Se o link já contiver um login, o Nyvy o usa, e assim você tem filmes e séries quando o provedor os oferece.

Se o link for uma lista M3U comum, você tem TV ao vivo, guia de TV, favoritos e busca, mas não filmes e séries.

### Jellyfin

O Nyvy mostra filmes e séries do seu próprio servidor Jellyfin, versão 10.9 ou mais recente. A TV precisa conseguir acessar o servidor.

- **Quick Connect:** escolha *Quick Connect* e o Nyvy mostra um código. Abra o menu do usuário em um app do Jellyfin em que você já entrou, escolha Quick Connect e digite o código. Assim você não precisa digitar a senha com o controle remoto.
- **Igual em todo lugar:** os favoritos, o que você já assistiu e onde parou ficam guardados no servidor e acompanham você nos outros apps do Jellyfin.
- **Áudio e imagem que a TV não consegue reproduzir:** o Nyvy pede ao servidor para converter o filme, se o seu usuário tiver permissão. Na primeira vez, um filme que o servidor converte pode levar até cerca de um minuto para começar em um servidor pequeno.

A TV ao vivo e as músicas do Jellyfin não aparecem no Nyvy.

### Várias contas

Você pode ter várias contas ao mesmo tempo, por exemplo um provedor de IPTV e um servidor Jellyfin. Adicione outras em *Configurações → Conta → Adicionar provedor* e, se quiser, dê um nome a elas.

- **Nas listas**, cada conta tem seu próprio título com suas categorias. OK no título recolhe ou abre a conta.
- **Na busca e em Favoritos**, você vê de qual conta vem um título.
- **Os números dos canais** e a troca de canal ficam dentro da conta que você está assistindo.

## O controle remoto {#remote}

| Botão | Função |
|---|---|
| Setas e OK | Navegar e selecionar |
| Voltar | Voltar. No menu lateral: sair do Nyvy |
| Vermelho · Verde · Amarelo | Atalhos (veja abaixo) |
| CH+ / CH− | Trocar de canal · rolar listas |
| Play/Pausa | Pausar e continuar |
| Avançar/voltar | Pular 60 segundos |
| Info | Mostrar a barra de informações (TV ao vivo) |
| Números | Ir direto para um número de canal |

O Magic Remote também funciona: aponte para destacar, clique para selecionar e role com a roda.

**O seu controle não tem botões coloridos?** Muitos Magic Remote não têm, e você não precisa deles: tudo funciona com botões na tela. ☆ *Favorito* fica na página de detalhes de filmes e séries, à direita da lista de canais (pressione direita) e na barra de informações em tela cheia. *Ordenar* fica no topo das listas, e *Áudio e legendas* e *Canal anterior* na barra de informações. Se mesmo assim quiser os atalhos, pressione **123** no controle: um painel com os botões coloridos aparece na tela. Vermelho: favorito · Verde: ordenar, ou áudio e legendas enquanto assiste · Amarelo: canal anterior.

### O que Voltar faz

| Onde você está | Voltar |
|---|---|
| O menu lateral | Pergunta se você quer sair do Nyvy |
| Uma lista em *TV ao vivo*, *Filmes* ou *Séries* | Primeiro para as categorias, depois para o menu lateral |
| A busca ou as configurações | Para o menu lateral |
| A página de detalhes de um filme ou série | Volta para a lista |
| Um filme ou episódio sendo reproduzido | Primeiro esconde a barra de progresso e os botões; o próximo toque sai. O Nyvy lembra onde você parou |
| TV ao vivo em tela cheia | Na ordem: apaga um número de canal sendo digitado, sai da fileira de botões, esconde a barra de informações, sai da tela cheia |
| A lista de canais ou *Áudio e legendas* está aberta | Fecha |
| Uma caixa de diálogo, como o PIN | Fecha sem mudar nada |

## TV ao vivo {#live-tv}

![TV ao vivo](../assets/screens/pt/live.jpg)
![TV ao vivo](../assets/screens/pt/live-fullscreen.jpg)
![TV ao vivo](../assets/screens/pt/channel-list.jpg)

- **Escolher canal:** as categorias ficam à esquerda e os canais com o programa atual no meio. OK toca o canal na prévia; OK de novo abre em tela cheia.
- **Em tela cheia:**
  - Cima/baixo ou CH+/CH− trocam de canal.
  - OK seleciona os botões da barra de informações: *Canais*, *Áudio e legendas*, ☆ *Favorito*, *Canal anterior*, canal acima/abaixo e *Voltar*. Esquerda/direita alternam entre eles, OK seleciona.
  - Esquerda/direita ou Info mostram a barra de informações com agora e a seguir.
  - Números vão para um canal.
  - Voltar esconde primeiro a barra de informações; pressione Voltar de novo para sair da tela cheia.

### Mais sobre a TV ao vivo

- **Prévia:** OK em um canal da lista o reproduz no quadro à direita; OK de novo abre em tela cheia. Voltar da tela cheia leva à lista, e a prévia continua.
- **Trocar de canal em tela cheia:** pressione OK e escolha *Canais*, e a lista de canais abre sobre a imagem.
- **Números de canal:** digite os números no controle. O Nyvy troca depois de um instante.
- **Canal anterior:** o botão na barra de informações leva de volta ao canal que você via antes.
- **Marcações:** ↺ significa que o canal tem catch-up. A linha sob o programa mostra quanto já passou. No quadro à direita, *Catch-up · 2 dias* mostra até onde vai o arquivo.
- **Ordenar por qualidade:** o Nyvy lê HD e 4K nos nomes dos canais, então os melhores vêm primeiro.

## Guia de TV e catch-up {#tv-guide}

![Guia de TV e catch-up](../assets/screens/pt/guide.jpg)

- **O guia de TV** mostra a programação de todos os canais em uma grade com uma linha de "agora". OK em um programa em andamento abre o canal.
- **Catch-up:** canais com ↺ têm arquivo no provedor. Neles você pode voltar no guia, abrir um programa que já passou e avançar ou voltar nele.

### Navegar no guia

- Cima/baixo troca de canal, e CH+/CH− passa uma página de cada vez.
- Esquerda/direita anda no tempo, um programa de cada vez. Para frente, o guia vai até três dias. Para trás, só nos canais com catch-up, até onde vai o arquivo.
- OK em um programa no ar abre o canal em tela cheia. Em um programa futuro, o Nyvy mostra quando ele começa, por exemplo *Começa às 21:00*.

### Assistir a um programa que já passou

1. Abra *Guia de TV* e escolha um canal com ↺.
2. Pressione esquerda até chegar ao programa. Os programas que dá para ver depois são marcados com ↺, e a informação diz *Catch-up: OK para assistir do início*.
3. Pressione OK. O programa começa do início.
4. Avance ou volte com esquerda/direita (um minuto inteiro por toque), pause com OK e saia com Voltar. Em uma TV LG, o primeiro salto em um canal pode levar até 20 segundos; depois fica mais rápido.

## Filmes e séries {#films-series}

![Filmes e séries](../assets/screens/pt/films.jpg)
![Filmes e séries](../assets/screens/pt/film-details.jpg)
![Filmes e séries](../assets/screens/pt/series-details.jpg)

Filmes e séries estão disponíveis no Jellyfin e nas contas de IPTV em que o provedor os oferece. Uma lista M3U dá só TV ao vivo.

- **A página de detalhes** mostra sinopse, elenco, qualidade (por exemplo 4K ou Dolby Vision) e os botões *Assistir*, *Continuar* e *Favorito*. Se um filme tiver várias versões, elas aparecem como opções abaixo dos botões.
- **Séries:** escolha temporada e episódio. Quando um episódio termina, o próximo começa após uma contagem regressiva.
- **Assistindo:**
  - OK pausa.
  - Esquerda/direita pulam 10 segundos (segure para pulos maiores). Uma imagem de prévia mostra onde você vai cair, e OK pula para lá.
  - Cima mostra os botões na tela.
  - Voltar esconde primeiro a barra de progresso e os botões; pressione Voltar de novo para sair. O Nyvy lembra onde você parou.

### Versões

Os provedores costumam ter o mesmo filme em várias versões, por exemplo 4K, 1080p ou com outros idiomas e legendas. O Nyvy as agrupa: a página de detalhes as mostra em *Versões*, e durante a reprodução você troca em *Áudio e legendas* → *Versão*.

### Arquivos do Jellyfin

A página de detalhes de um filme do Jellyfin mostra o nome e o tamanho do arquivo e a pasta em que ele está no servidor. Na lista, o tamanho aparece embaixo do filme.

### Continuar assistindo e adicionados recentemente

No início de *Filmes* e *Séries* ficam seus favoritos, *Continuar assistindo* (o que você começou) e *Adicionados recentemente* (o que o provedor adicionou por último). A página de detalhes de algo que você começou mostra, por exemplo, *Continuar de 42:10*, com *Assistir do início* ao lado. Um filme pode começar até 15 segundos antes de onde você parou, porque assim ele inicia mais rápido.

### 4K, HDR e Dolby Vision

- **Marcações:** 4K, 1080p, 720p ou SD, às vezes com HDR ou DV (Dolby Vision). O Nyvy só mostra o que sabe com certeza, pelo título ou pela reprodução, então nem todo filme tem marcação.
- **Dolby Vision** é reproduzido como Dolby Vision quando a TV suporta. Alguns arquivos (cópias de Blu-ray com duas camadas de imagem) e TVs sem Dolby Vision mostram o filme em HDR10, na mesma resolução.

## Áudio e legendas {#audio-subtitles}

![Áudio e legendas](../assets/screens/pt/tracks.jpg)

- **Filmes e séries:** pressione baixo ou Verde para escolher a faixa de áudio, as legendas e a versão.
- **TV ao vivo:** escolha *Áudio e legendas* na barra de informações (ou pressione Verde) para ligar ou desligar as legendas da transmissão e escolher a faixa de áudio.
- **Padrões:** em *Configurações → Geral* você escolhe o idioma de áudio preferido, se as legendas ficam ligadas, os idiomas da legenda (1ª e 2ª opção) e o tamanho e estilo do texto.

### Legendas de texto e de imagem

- **Legendas de texto** (por exemplo SRT e ASS) são desenhadas pelo Nyvy, no tamanho e estilo que você escolher.
- **Legendas de imagem** (PGS, de Blu-ray) são imagens prontas e aparecem como são. Tamanho e estilo não as afetam. Em um filme do Jellyfin que o servidor converte, elas podem levar alguns minutos para ficar prontas na primeira vez. O Nyvy avisa enquanto você espera.
- **Legendas da transmissão** na TV ao vivo (DVB e teletexto) são desenhadas pela TV. No Nyvy você só as liga ou desliga.

### Procurar legendas com o Jellyfin

Para filmes e episódios do Jellyfin, você pode procurar legendas enquanto assiste: abra *Áudio e legendas* e escolha *Procurar legendas*. O Nyvy procura nos idiomas de legenda que você escolheu em *Configurações → Geral*. As que combinam melhor com o arquivo aparecem primeiro. O servidor baixa e guarda a que você escolher, e o Nyvy a mostra na hora.

Para isso, o servidor precisa de um plugin de legendas, por exemplo o OpenSubtitles, e o seu usuário precisa ter permissão para baixar legendas.

### Faixas que não podem ser reproduzidas

Uma faixa que a TV não consegue reproduzir aparece esmaecida com o texto *não reproduz neste aparelho*. As mais comuns são DTS e Dolby TrueHD. Se um filme só tem esse áudio, o Nyvy avisa ao começar, e o filme toca sem som: escolha outra versão, se houver. Nos filmes do Jellyfin, você ainda pode escolher uma faixa assim se aparecer *convertido pelo servidor*: o servidor então converte o áudio, se o seu usuário tiver permissão. *Configurações* → *Sobre* mostra quais formatos sua TV reproduz.

Se o som principal de um filme não puder ser reproduzido, mas outra faixa puder, o Nyvy reproduz essa e um aviso diz qual é. Faixas de comentário só são escolhidas quando nada mais pode ser reproduzido; você ainda pode escolhê-las.

### Audiodescrição e legendas forçadas

Uma faixa marcada como *Audiodescrição* tem uma voz que também descreve o que acontece na imagem. O Nyvy só a escolhe sozinho quando nada mais pode ser reproduzido; você ainda pode escolhê-la. Legendas marcadas como *Forçadas* geralmente cobrem só o que precisa de tradução, como placas e falas em outro idioma.

### Tamanho e estilo das legendas

Em *Configurações* → *Geral* você escolhe *Tamanho da legenda* (Pequeno, Médio, Grande ou Muito grande) e *Estilo da legenda* (Contorno ou Caixa de fundo). Uma prévia mostra como vai ficar.

*Brilho das legendas* deixa as legendas menos brancas se parecerem claras demais, em etapas até 10%. Vale para legendas de texto e de imagem, mas não para as legendas da transmissão na TV ao vivo, que a TV desenha.

## Busca, favoritos e ordem {#search}

![Busca, favoritos e ordem](../assets/screens/pt/search.jpg)

- **Busca:** digite com o teclado na tela ou com os números do controle. A busca encontra canais, filmes e séries e ignora acentos (*malmo* encontra *Malmö*). Os melhores resultados vêm primeiro. A busca tem sua própria ordenação: mudar a ordem ali não altera as outras listas.
- **Favoritos:** escolha ☆ *Favorito* na página de detalhes de um filme ou série, à direita da lista de canais ou na barra de informações em tela cheia (Vermelho é um atalho). Os favoritos aparecem primeiro em cada lista e em *Favoritos* no menu.
- **Ordem:** o botão *Ordem* no alto das listas (ou Verde). Canais podem ser ordenados por número, qualidade ou nome, e filmes e séries por, por exemplo, adicionados recentemente, ano, nota ou qualidade. As séries também podem ser ordenadas pela duração dos episódios.

### Adicionar e encontrar favoritos

- **Um canal:** selecione-o na lista de *TV ao vivo*, pressione direita e escolha ☆ *Favorito*. Em tela cheia, o mesmo botão está na barra de informações (pressione OK).
- **Um filme ou série:** escolha ☆ *Favorito* na página de detalhes.
- **Encontrar:** em *Favoritos* no menu, separados em canais, filmes e séries, e no início de cada lista.
- **Remover:** escolha ★ *Remover dos favoritos* no mesmo lugar.

## Configurações {#settings}

![Configurações](../assets/screens/pt/settings.jpg)
![Configurações](../assets/screens/pt/parental.jpg)
![Configurações](../assets/screens/pt/about.jpg)

- **Conta:**
  - À esquerda ficam suas contas e, à direita, os dados da que você destacou, quando o catálogo foi atualizado e o botão *Atualizar catálogo*.
  - **Adicionar provedor:** outra conta de IPTV ou um servidor Jellyfin.
  - **Mover para cima** e **Mover para baixo** mudam a ordem em que as contas aparecem.
  - **Editar dados:** novo endereço do servidor, nova senha, novo nome ou nova lista. Favoritos e pontos de retomada são mantidos enquanto for a mesma conta.
  - **Sair** remove da TV a conta destacada e os dados guardados dela. Suas outras contas não são afetadas, e o que está no seu servidor Jellyfin continua lá.
- **Geral:** idioma, formato de hora, áudio e legendas.
- **Controle dos pais:**
  - O conteúdo adulto fica oculto desde o início.
  - Com um PIN de quatro dígitos você pode mostrá-lo e bloquear ou ocultar categorias.
  - Categorias bloqueadas pedem o PIN. O mesmo PIN vale para todas as contas, mas as categorias são bloqueadas em cada conta separadamente.
- **Sobre:** versão, quais formatos sua TV reproduz e o link para esta página.

### Configurar o controle dos pais

1. Vá em *Configurações* → *Controle dos pais* e escolha *Configurar PIN dos pais*. Digite quatro números e depois os mesmos de novo.
2. *Mostrar conteúdo adulto*: o conteúdo adulto fica oculto desde o início, e mostrá-lo pede o PIN. Categorias que parecem adultas, por exemplo com XXX ou 18+ no nome, são marcadas automaticamente.
3. *Gerenciar categorias*: OK em uma categoria alterna entre *🔒 Bloqueado* (pede o PIN), *🔞 Adulto* (oculta enquanto o conteúdo adulto estiver oculto) e desligado.
4. Você abre uma categoria bloqueada com OK e o PIN. Ela fica desbloqueada até você fechar o Nyvy.
5. *Alterar PIN* e *Remover PIN* ficam na mesma página.

### Se você esquecer o PIN

O PIN não pode ser redefinido no Nyvy, de propósito, porque senão uma criança poderia contorná-lo. *Sair* também pede o PIN. O que resta é remover o Nyvy da TV e instalá-lo de novo. Aí você entra de novo, e favoritos, pontos onde parou e configurações se perdem.

### Privacidade

Tudo o que o Nyvy guarda fica na sua TV: os dados da conta (criptografados), o catálogo, o guia de TV, os favoritos, onde você parou e as configurações. Nada é enviado ao Nyvy. No Jellyfin, os favoritos e onde você parou também ficam guardados no seu próprio servidor. *Sair* remove a conta e os dados dela da TV. Saiba mais na página [Privacidade](privacy.html).

## Dúvidas frequentes {#faq}

### "Este canal não está transmitindo agora"
A transmissão do provedor caiu ou o canal só transmite em certos eventos. Tente mais tarde ou escolha outro canal. OK tenta de novo.

### "O provedor não permite mais conexões agora"
Muitas assinaturas permitem só uma transmissão por vez. Feche o app em outros aparelhos que usam a mesma conta, espere um pouco e tente de novo.

### "O provedor não está respondendo"
Verifique a conexão de internet da TV. Se estiver funcionando, o problema provavelmente é do provedor.

### Um filme está sem som
Provavelmente o filme só tem áudio em DTS ou Dolby TrueHD, que as TVs LG não reproduzem em apps. Escolha outra faixa de áudio ou outra versão do filme, se houver.

### Ouço um comentário em vez do filme
O som principal do filme (muitas vezes DTS) não pode ser reproduzido na TV, então o Nyvy reproduz a única faixa possível, às vezes um comentário. O aviso no início diz qual é. Escolha outra versão do filme, se houver.

### O guia de TV está vazio (M3U)
Nem toda lista indica um guia. Peça ao seu provedor o endereço de um guia XMLTV e digite em *Configurações → Conta → Editar dados*.

### Não vejo filmes nem séries (M3U)
No Nyvy, listas dão só TV ao vivo. Se o provedor passou um usuário e uma senha, entre com eles em vez do link para ter filmes e séries, se o provedor os oferecer.

### "Não há nenhuma lista nesse endereço"
O endereço está errado ou é preciso fazer login. Se você recebeu usuário e senha, preencha-os também.

### "O Jellyfin desconectou esta TV"
O servidor não aceita mais o login, por exemplo porque o aparelho foi removido no servidor. Vá em *Configurações → Conta → Editar dados* e entre novamente.

### Não consigo acessar meu servidor Jellyfin
Verifique se o servidor está ligado, se a TV está na mesma rede ou se o servidor pode ser acessado de fora, e se o endereço está certo, por exemplo `192.168.1.5:8096`. O servidor precisa ter a versão 10.9 ou mais recente.

### Como saio do Nyvy?
Pressione Voltar até o menu lateral ficar selecionado, pressione Voltar de novo e escolha *Sair*.

### “Tentando de novo… (2/3)”
O início travou, e o Nyvy tenta de novo sozinho, até três vezes. Geralmente é um problema temporário do provedor. Se a terceira tentativa também falhar, o Nyvy mostra o que há de errado.

### “Conexão perdida, tentando de novo…”
A conexão com o provedor caiu no meio de um filme ou episódio. O Nyvy continua tentando por um tempo e segue do mesmo ponto quando a conexão volta. Se ele desistir, pressione OK para continuar de onde estava. Se acontecer com frequência, verifique a rede.

### “Este título não está disponível no provedor”
O provedor lista o título, mas não tem mais o arquivo. Isso não pode ser corrigido no Nyvy. Escolha outra versão, se houver.

### “Não foi possível carregar os detalhes”
O provedor não respondeu quando o Nyvy pediu os detalhes do filme ou da série. Escolha *Tentar de novo*. Se não resolver, espere um momento e tente outra vez.

### A imagem trava ou fica carregando
Verifique a rede. O 4K precisa de cerca de 25 Mbit/s estáveis, e uma conexão a cabo é mais confiável que o Wi-Fi. Se só um canal ou filme trava, o problema geralmente é do provedor. Quando a imagem de um filme para esperando dados, aparece um indicador de carregamento sobre ela até continuar. Se a imagem para várias vezes, o Nyvy mostra de vez em quando "Ligação lenta: o vídeo está à espera de dados", para você saber que o app não travou.

### A imagem fica preta por um instante logo depois que um filme começa (LG)
Isso é proposital. Em filmes 4K de 50–60 quadros por segundo, algumas TVs LG podem mostrar riscos finos na borda superior da imagem. O Nyvy tira a imagem por um quinto de segundo, cerca de 2 segundos depois do início, e os riscos desaparecem. O som continua normalmente.

### "Mudou para o leitor da própria TV para que o filme seja reproduzido sem interrupções"
Alguns poucos filmes 4K com taxa de bits muito alta têm trechos grandes demais para o reprodutor do Nyvy na TV. O Nyvy então continua no reprodutor da própria TV a partir do mesmo ponto, para que o filme siga. A legenda que você escolheu passa a ser desenhada pela TV no estilo dela e pode ficar diferente das suas configurações.

### As configurações mostram "Download stalled"
O provedor parou de enviar a playlist ou o guia de TV no meio, e o Nyvy desistiu após 30 segundos. O que você já tinha é mantido. Tente de novo mais tarde: *Configurações* → *Conta* → *Atualizar catálogo*.

### As legendas não aparecem
Verifique se a faixa certa está escolhida em *Áudio e legendas*. Algumas faixas só têm texto para falas em outros idiomas, e nada aparece em cenas silenciosas. Legendas da transmissão na TV ao vivo só existem quando o canal as envia.

### Os horários do guia de TV estão errados
Verifique a hora e o fuso horário nas configurações da própria TV. Se estiverem certos, os dados do guia do provedor estão errados.

### Um canal não tem informações de programa (M3U)
O Nyvy associa os canais ao guia de TV pelo tvg-id, ou então pelo nome do canal. Se um canal não tem nenhum dos dois, ou o nome é diferente, a associação falha. O provedor pode corrigir isso na lista.

### O catálogo parece desatualizado
O Nyvy atualiza o catálogo e o guia de TV ao abrir o app, se tiverem mais de 12 horas. Para atualizar na hora: *Configurações* → *Conta* → *Atualizar catálogo*.

### "Carregando seu catálogo de novo"
A TV pode apagar os dados salvos de um app quando fica com pouco espaço. O Nyvy então baixa de novo os canais, filmes, séries e o guia de TV, o que leva um ou dois minutos. Seu login, seus favoritos e Continuar assistindo são mantidos, então você não precisa fazer nada.

### Não encontrou a resposta?
Informe um problema ou sugira uma melhoria no [GitHub](https://github.com/newlund/nyvy-guide/issues) (é preciso uma conta gratuita do GitHub). Diga qual versão você tem (*Configurações* → *Sobre*) e o que aconteceu.

## Glossário

- **Jellyfin:** um servidor de mídia gratuito que você mesmo mantém, por exemplo em um computador ou NAS em casa, com seus próprios filmes e séries.
- **Quick Connect:** login no Jellyfin com um código que você aprova em outro app, em vez de uma senha.
- **Xtream Codes:** uma forma comum de provedores de IPTV oferecerem canais, filmes e séries, com um endereço de servidor, um usuário e uma senha. No Nyvy, você digita esses dados na aba *IPTV*.
- **M3U:** uma lista de reprodução: uma longa lista de canais e seus endereços. Oferece TV ao vivo, mas não filmes e séries no Nyvy.
- **EPG / XMLTV:** dados do guia de TV: o que passa e quando. XMLTV é o formato do arquivo.
- **Catch-up:** assistir a programas que já passaram, do arquivo do provedor (marcados com ↺).
- **4K:** uma imagem de 3840×2160 pontos, quatro vezes mais que Full HD (1080p).
- **HDR:** uma faixa de contraste e cores maior que a de uma imagem comum. HDR10 é a variante mais comum.
- **Dolby Vision:** uma variante de HDR em que a imagem é ajustada cena a cena.
- **Dolby Digital / Dolby Digital Plus:** formatos comuns de som surround que a TV reproduz.
- **DTS / Dolby TrueHD:** formatos de áudio de cinema e Blu-ray que as TVs LG não reproduzem em apps.
