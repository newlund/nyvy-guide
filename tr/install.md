---
layout: default
title: Kurulum
lang: tr
---

# Nyvy’yi kurun

<div class="platform-switch" role="group" aria-label="{{ site.data.i18n[page.lang].choose_tv }}" hidden>
  <button type="button" data-platform="lg">LG webOS</button>
  <button type="button" data-platform="android">Android TV / Google TV</button>
  <button type="button" data-platform="samsung">Samsung (beta)</button>
</div>

<div class="platform" data-platform="lg" markdown="1">

<h2 class="platform-title">LG webOS</h2>

<p class="lead">Nyvy henüz LG Content Store’da yok. O zamana kadar uygulamayı aynı ağdaki bir bilgisayardan, televizyonun geliştirici modunu kullanarak kendiniz kurarsınız. İlk seferde yaklaşık 15 dakika sürer.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/com.nyvy.tv_{{ site.app_version }}_all.ipk">Nyvy {{ site.app_version }} indir</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Yenilikler</a></p>

## 1. Televizyonda geliştirici modunu açın

1. Bir bilgisayardan [webostv.developer.lge.com](https://webostv.developer.lge.com) adresinde ücretsiz bir LG geliştirici hesabı oluşturun.
2. Televizyona LG Content Store’dan **Developer Mode** uygulamasını kurun ve bu hesapla oturum açın.
3. **Dev Mode Status** seçeneğini açın. Televizyon yeniden başlar.
4. Developer Mode’u yeniden açın, **Key Server** seçeneğini açın ve televizyonun IP adresini ve gösterilen parolayı not edin.

## 2. Araçları bilgisayara kurun

[Node.js](https://nodejs.org) kurun, ardından bir terminalde şunu çalıştırın:

```
npm install -g @webos-tools/cli
```

## 3. Bilgisayarı televizyona bağlayın

```
ares-setup-device --add tv --info "host=TV-IP port=9922 username=prisoner"
ares-novacom --device tv --getkey
```

TV-IP yerine televizyonun adresini yazın. İstendiğinde Developer Mode uygulamasındaki parolayı girin.

## 4. Nyvy’yi kurun

```
ares-install --device tv com.nyvy.tv_{{ site.app_version }}_all.ipk
```

Bunu indirilen dosyayı kaydettiğiniz klasörde çalıştırın. Ardından Nyvy televizyonun uygulamaları arasında görünür.

Düğmeli bir program mı tercih edersiniz? [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) aynı dosyayı kurabilir.

## Güncelleme

Yeni dosyayı indirin ve 4. adımı tekrarlayın. Hesabınız, favorileriniz ve ayarlarınız korunur.

## Geliştirici modunu açık tutun

Geliştirici modu, Developer Mode uygulamasında gösterilen sınırlı bir süre boyunca açık kalır. Uygulamayı ara sıra açıp oturumu uzatın. Süre dolarsa bu şekilde kurulan uygulamalar kaldırılır: geliştirici modunu yeniden açın ve 4. adımı tekrarlayın.

</div>

<div class="platform" data-platform="android" markdown="1">

<h2 class="platform-title">Android TV / Google TV</h2>

<p class="lead">Nyvy, Android TV ve Google TV’de çalışır; örneğin Google TV’li bir Chromecast’te. Henüz Google Play’de değil, bu yüzden dosyayı kendiniz yüklersiniz. Video, Android’in kendi oynatıcısında oynatılır.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk">Nyvy {{ site.app_version }} indir</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Yenilikler</a></p>

## Bilgisayarsız

1. TV’de Google Play’den **Downloader** uygulamasını yükleyin.
2. Uygulama yüklemesine izin verin: ilk seferde TV sorar; **Ayarlar**’ı seçin ve **Downloader**’ı açın. (Veya önceden: **Ayarlar → Uygulamalar → Özel uygulama erişimi → Bilinmeyen uygulamaları yükle**; bazı modellerde **Güvenlik ve kısıtlamalar → Bilinmeyen kaynaklar**.)
3. Downloader’ı açın ve bu adresi girin:

   `https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-android.apk`

4. İndirme bitince **Yükle**’yi seçin. Nyvy ardından TV’nin uygulamaları arasında görünür.

## Bilgisayarla

1. TV’de **Ayarlar → Sistem → Hakkında**’yı açın ve **Android TV OS derlemesi** üzerinde yedi kez OK’a basın. Geliştirici seçenekleri artık açık.
2. **Ayarlar → Sistem → Geliştirici seçenekleri**’ni açın ve **Kablosuz hata ayıklama**’yı açın.
3. Bilgisayara Android’in [platform araçlarını](https://developer.android.com/tools/releases/platform-tools) (adb) yükleyin.
4. Kablosuz hata ayıklama’da **Cihazı eşleme koduyla eşle**’yi seçin. Ardından indirilen dosyanın bulunduğu klasörde bir terminalde şunu çalıştırın:

```
adb pair TV-IP:PAIRING-PORT CODE
adb connect TV-IP:PORT
adb install nyvy-{{ site.app_version }}-android.apk
```

TV’nin gösterdiklerini kullanın: eşleme ekranındaki eşleme bağlantı noktası ve kod, Kablosuz hata ayıklama ekranındaki diğer bağlantı noktası. Kablosuz hata ayıklaması olmayan eski modeller: **USB hata ayıklama** veya **Ağ hata ayıklama**’yı açın, `adb connect TV-IP` çalıştırın ve TV’deki soruyu onaylayın.

Menü adları modele göre biraz farklı olabilir.

## Güncelleme

Yeni dosyayı aynı şekilde yükleyin. Hesap, favoriler ve ayarlar korunur. Nyvy ileride Google Play’e gelirse, onu yüklemeden önce bu sürümü bir kez kaldırın.

</div>

<div class="platform" data-platform="samsung" markdown="1">

<h2 class="platform-title">Samsung (beta)</h2>

<p class="lead"><strong>Bu bir beta sürümüdür.</strong> Nyvy yalnızca Samsung’un TV emülatöründe çalıştırıldı, hiçbir zaman gerçek bir Samsung televizyonda çalıştırılmadı; aşağıdaki adımlar da gerçek bir televizyonda denenmedi. Tizen 7.0 ve sonrası içindir: 2023 ve sonrası televizyonlar ile Samsung’un yükselttiği daha eski modeller. Samsung’un uygulama mağazasında yoktur.</p>

<p><a class="button" href="https://github.com/newlund/nyvy-guide/releases/download/v{{ site.app_version }}/nyvy-{{ site.app_version }}-samsung-unsigned.wgt">Nyvy {{ site.app_version }} indir</a> <a class="button secondary" href="https://github.com/newlund/nyvy-guide/releases/tag/v{{ site.app_version }}">Yenilikler</a></p>

## 1. Televizyonda geliştirici modunu açın

1. **Apps** bölümünü açın ve kumandayla **12345** yazın.
2. **Developer mode** seçeneğini açın ve bilgisayarınızın IP adresini girin.
3. Televizyonu yeniden başlatın: Samsung logosu görünene kadar güç düğmesini basılı tutun.

## 2. Nyvy’yi kurun

Samsung televizyonlar yalnızca o televizyon için imzalanmış uygulamaları kabul eder. Bunu [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller/releases/latest) yapar. Windows, Mac ve Linux için ücretsiz bir programdır; Nyvy tarafından değil, başkaları tarafından yapılmıştır ve bu programda Samsung hesabınıza giriş yaparsınız.

1. Programı indirin ve başlatın.
2. **Connect to TV** altına televizyonun IP adresini girin.
3. **Install from GitHub** seçeneğini seçin, `newlund/nyvy-guide` yazın ve Enter tuşuna basın. Program en yeni Nyvy sürümünü kendisi indirir.
4. Program istediğinde Samsung hesabınıza giriş yapın. Ardından 3. adımı bir kez daha yapın: kurulum kendiliğinden devam etmez.

Samsung’un Tizen Studio programı varsa yukarıdaki dosyayı onunla da imzalayıp kurabilirsiniz. Güncellemeler için aynı sertifikayı kullanın.

## Güncelleme

Aynı bilgisayarda 2. ve 3. adımları yeniden yapın. Hesaplar, favoriler ve ayarlar korunur.

TizenBrew Installer’da **“Select file to install” seçeneğini kullanmayın**. Bu seçenek, programın sizin için oluşturduğu sertifikayı siler ve televizyon bir sonraki güncellemeyi reddeder (“Author certificate not match”). Böyle olursa Nyvy’yi televizyondan kaldırıp yeniden kurun; bu durumda hesaplar, favoriler ve ayarlar silinir.

## Henüz yok

Canlı yayınlarda altyazılar ve ileri sararken önizleme görüntüleri.

Denediniz mi? [Nasıl gittiğini](https://github.com/newlund/nyvy-guide/issues) ve televizyonunuzun modelini bize yazın.

</div>
