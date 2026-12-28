// Tek içerik kaynağı. Sayfalar, sitemap ve JSON-LD buradan üretilir.
export const SITE = {
  ad: 'DK Dijital Media',
  url: 'https://www.dkdijitalmedia.com',
  slogan: 'Bakılan değil, akılda kalan.',
  eposta: 'info@dkdijitalmedia.com',
  telefon: '+90 552 409 75 29',
  telefonHref: 'tel:+905524097529',
  whatsapp: 'https://wa.me/905524097529',
  bolgeler: ['İstanbul', 'Kocaeli'],
  gscDogrulama: '',
  kurucu: 'Doğukan Kaygusuz',
  kurucular: [
    { ad: 'Doğukan Kaygusuz', unvan: 'Kurucu Ortak', odak: 'Strateji · Reklam · Teknoloji', foto: '/img/kurucu-dogukan.webp', renk: '#FF5E33', koyu: true },
    { ad: 'Sinem Kaygusuz', unvan: 'Kurucu Ortak', odak: 'İçerik · Kreatif · Marka', foto: '/img/kurucu-sinem.webp', renk: '#FF3DA6', koyu: false },
  ],
  sosyal: {
    instagram: 'https://www.instagram.com/dkdijitalmedia/',
    tiktok: 'https://www.tiktok.com/@dkdijitalmedia',
    facebook: 'https://www.facebook.com/profile.php?id=61588977197331',
    linkedin: 'https://www.linkedin.com/in/do%C4%9Fukan-kaygusuz-41bb27110',
  },
};

export const HIZMETLER = [
  {
    slug: 'sosyal-medya-yonetimi',
    no: '01',
    ad: 'Sosyal Medya Yönetimi',
    kisa: 'Kaydırmayı durduran içerik takvimi, topluluk yönetimi ve aylık raporlama.',
    baslik: 'Sosyal Medya Yönetimi',
    seoBaslik: 'Sosyal Medya Yönetimi Ajansı | DK Dijital Media',
    seoAciklama: 'Instagram, TikTok ve Facebook için strateji, içerik takvimi, Reels üretimi, topluluk yönetimi ve aylık rapor. Markanız akışta görünür olsun.',
    giris: 'Markanızın akıştaki sesini tek elden yönetiyoruz: ne paylaşılacağına veriyle karar veriyor, her içeriği ilk saniyesinde dikkat çekecek şekilde tasarlıyor ve sonucu her ay şeffafça raporluyoruz.',
    neler: [
      ['Strateji ve içerik takvimi', 'Hedef kitlenize, sektörünüze ve rakiplerinize göre aylık plan. Hangi gün, hangi format, hangi mesaj.'],
      ['Reels ve carousel üretimi', 'Kanca odaklı Reels kurgusu, kaydırmalı carousel ve story tasarımları; hepsi marka dilinize uygun.'],
      ['Topluluk yönetimi', 'Yorum ve mesajlara zamanında, marka tonunda dönüş. Sorulara hazır cevap kütüphanesi.'],
      ['Profil ve öne çıkanlar', 'Biyografi, öne çıkan hikâyeler ve kapak düzeni: profile gelen kişinin 5 saniyede ne yaptığınızı anlaması.'],
      ['Aylık rapor', 'Erişim, etkileşim, takipçi ve mesaj sayıları; neyin işe yaradığı ve gelecek ay ne değişeceği.'],
    ],
    platformlar: ['Instagram', 'TikTok', 'Facebook', 'LinkedIn', 'YouTube Shorts'],
    is: 'fy-lig',
    vaka: 'fanyemek',
  },
  {
    slug: 'reklam-yonetimi',
    no: '02',
    ad: 'Performans Reklamları',
    kisa: 'Meta, Google ve TikTok reklamlarında bütçenizi ölçülebilir sonuca çeviriyoruz.',
    baslik: 'Reklam Yönetimi: Meta, Google ve TikTok',
    seoBaslik: 'Meta, Google ve TikTok Reklam Yönetimi | DK Dijital Media',
    seoAciklama: 'Meta, Google Ads ve TikTok reklam yönetimi: hesap denetimi, piksel ve dönüşüm kurulumu, kreatif test, haftalık optimizasyon ve şeffaf rapor.',
    giris: 'Reklam bütçesi çoğu zaman yanlış kitleye, yanlış kreatife ya da ölçülemeyen bir kampanyaya gider. Önce ölçümü düzeltiyor, sonra kreatifleri test edip kazananı büyütüyoruz.',
    neler: [
      ['Hesap ve ölçüm denetimi', 'Piksel ve dönüşüm API kurulu mu, gerçekten veri gönderiyor mu? Reddedilen reklamlar, bütçe dağılımı, hedefleme.'],
      ['Kampanya kurgusu', 'Hedefinize göre yapı: mesaj, form, satış, ziyaret ya da arama. Hedef maliyet baştan belirlenir.'],
      ['Kreatif üretim ve test', 'Aynı mesajın farklı kancalarla birkaç versiyonu; veriler kazananı seçer.'],
      ['Haftalık optimizasyon', 'Sayıyla kanıtlanmayan hiçbir değişiklik yapılmaz. Her karar raporda gerekçesiyle yazılır.'],
      ['Şeffaf raporlama', 'Harcama, sonuç başı maliyet ve getiri tek sayfada. Hesap her zaman sizin adınıza kalır.'],
    ],
    platformlar: ['Meta Ads', 'Google Ads', 'TikTok Ads', 'Google Haritalar'],
    is: 'dk-r6',
  },
  {
    slug: 'video-produksiyon',
    no: '03',
    ad: 'Video ve Çekim',
    kisa: 'İşletmenizde çekim, Reels kurgusu, marka filmi ve dijital ikiz videoları.',
    baslik: 'Video Prodüksiyon, Çekim ve Reels Kurgusu',
    seoBaslik: 'Reels Video Prodüksiyon ve Reklam Filmi | DK Dijital Media',
    seoAciklama: 'Reels kurgusu, sinematik marka filmi, animasyon reklam ve dijital ikiz videoları. Altyazı, kinetik tipografi ve ses tasarımıyla 9:16 teslim.',
    giris: 'İlk saniyede durduran, sonuna kadar izlenen videolar. Kamerayı işletmenize kendimiz getiriyor, çekiyor ve kurguluyoruz; ya da ham çekiminizi alıp altyazı, grafik ve ses tasarımıyla Reels’e çeviriyoruz.',
    neler: [
      ['Yerinde çekim', 'İşletmenizde, ürününüzde ya da ekibinizle dikey Reels, ürün, mekân ve röportaj çekimi: planlama ve çekim listesi dahil.'],
      ['Reels kurgusu', 'Ham telefon çekiminden kelime kelime altyazı, zoom ritmi, bilgi kartı ve kapanış kartlı profesyonel edit.'],
      ['Marka ve tanıtım filmi', 'İşletmenizi, ofisinizi ya da ürününüzü anlatan sinematik kısa film.'],
      ['Animasyon reklam filmi', 'Karakterli, hikâyeli animasyon reklamlar: kampanyanın akılda kalan yüzü.'],
      ['Dijital ikiz videoları', 'Kamera karşısına her hafta geçmeden, kendi görünüm ve sesinizle konuşan videolar. Yazılı onayınızla kurulur.'],
      ['Ses ve altyazı', 'Konuşmalar temizlenir, görüntüye bağlı efekt sesleri eklenir, altyazılar marka fontunuzla yazılır.'],
    ],
    platformlar: ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'Meta reklamları'],
    is: 'as-led',
    vaka: 'reels',
  },
  {
    slug: 'web-tasarim',
    no: '04',
    ad: 'Web Tasarım',
    kisa: 'Hızlı, SEO uyumlu, akıcı animasyonlu ve size ait bir web sitesi.',
    baslik: 'Web Tasarım ve SEO Uyumlu Site',
    seoBaslik: 'SEO Uyumlu Profesyonel Web Tasarım | DK Dijital Media',
    seoAciklama: 'Hızlı açılan, mobil öncelikli, SEO uyumlu ve akıcı animasyonlu web siteleri. Alan adı, yayın, Google Search Console ve yönetim paneli kurulumu dahil.',
    giris: 'Web siteniz Google aramasında ve reklamlarınızda ilk temas noktası. Hızlı açılan, telefonda kusursuz çalışan, aranınca bulunan ve ziyaretçiyi müşteriye çeviren siteler kuruyoruz.',
    neler: [
      ['Strateji ve içerik', 'Hangi sayfalar, hangi aramalar, hangi çağrılar. Metinler arama niyetine göre yazılır.'],
      ['Tasarım ve animasyon', 'Markanıza özel tasarım, Framer Motion ile akıcı ve ölçülü animasyonlar.'],
      ['Teknik SEO', 'Önceden oluşturulmuş HTML, yapılandırılmış veri, site haritası, hızlı yükleme ve doğru başlık hiyerarşisi.'],
      ['Yayın ve alan adı', 'Alan adı, SSL, hızlı barındırma ve Google Search Console kurulumu.'],
      ['Panel ve bakım', 'İsterseniz kendi içeriğinizi güncelleyebileceğiniz bir yönetim paneli ve aylık bakım.'],
    ],
    platformlar: ['Kurumsal site', 'Hizmet sayfaları', 'Kampanya sayfası', 'Yönetim paneli'],
    is: 'web',
    vaka: 'lumicraft',
  },
  {
    slug: 'yapay-zeka-otomasyonlari',
    no: '05',
    ad: 'Yapay Zeka Otomasyonları',
    kisa: '7/24 sizin adınıza çalışan mesaj, randevu ve raporlama otomasyonları.',
    baslik: 'Yapay Zeka Otomasyonları ve Ajanlar',
    seoBaslik: 'Yapay Zeka Otomasyonu ve AI Ajanları | DK Dijital Media',
    seoAciklama: 'Instagram ve WhatsApp mesaj otomasyonu, randevu ve teklif akışları, raporlama botları ve işletmenize özel yapay zeka ajanları.',
    giris: 'Gün içinde tekrar eden işler (aynı soruya verilen cevaplar, randevu hatırlatmaları, raporlar) ekibinizin zamanını yer. Bunları sizin kurallarınızla çalışan otomasyonlara devrediyoruz.',
    neler: [
      ['Mesaj otomasyonu', 'Instagram ve WhatsApp’ta sık sorulan sorulara anında, marka tonunda cevap; gerektiğinde ekibinize devir.'],
      ['Randevu ve teklif akışları', 'Formdan gelen talebi karşılayan, hatırlatan ve takvime işleyen akışlar.'],
      ['Raporlama botları', 'Reklam ve sosyal medya sayıları her sabah tek mesajda.'],
      ['İşletmeye özel ajanlar', 'Kendi bilgilerinizle çalışan, sınırları sizin belirlediğiniz yapay zeka asistanları.'],
      ['Onay kapısı', 'Para harcayan ya da müşteriye giden her işlem insan onayından geçecek şekilde kurulur.'],
    ],
    platformlar: ['Instagram', 'WhatsApp', 'Telegram', 'Google Sheets', 'CRM'],
    is: 'ikiz',
    gorsel: '/vaka/ofis-yakin.webp',
    vaka: 'ofis',
  },
  {
    slug: 'marka-stratejisi',
    no: '06',
    ad: 'Marka Stratejisi',
    kisa: 'Konumlandırma, ses tonu ve görsel kimlik: rakiplerden ayrışan bir marka.',
    baslik: 'Marka Stratejisi ve Konumlandırma',
    seoBaslik: 'Marka Stratejisi ve Konumlandırma | DK Dijital Media',
    seoAciklama: 'Rakip analizi, konumlandırma, marka sesi, görsel kimlik kılavuzu ve kampanya fikri. Markanızın neden seçilmesi gerektiğini tek cümlede anlatın.',
    giris: 'İyi içerik, neyi neden söylediğini bilen bir markadan çıkar. Rakiplerinizi inceliyor, sizi ayıran tek fikri buluyor ve bunu ses tonundan renk paletine kadar her yere taşıyoruz.',
    neler: [
      ['Rakip ve pazar analizi', 'Rakipleriniz ne söylüyor, nerede boşluk var, kitleniz neye tepki veriyor.'],
      ['Konumlandırma', 'Markanızın neden seçilmesi gerektiğini anlatan tek cümle ve onu destekleyen kanıtlar.'],
      ['Marka sesi', 'Nasıl konuşursunuz, neyi asla söylemezsiniz: ekibin ve ajansın ortak dili.'],
      ['Görsel kimlik kılavuzu', 'Logo kullanımı, renkler, yazı tipleri ve sosyal medya şablon kuralları.'],
      ['Kampanya fikri', 'Lansman ya da dönem kampanyası için merkez fikir ve içerik planı.'],
    ],
    platformlar: ['Konumlandırma', 'Marka sesi', 'Kimlik kılavuzu', 'Kampanya'],
    is: 'fy-maskot',
    vaka: 'fanyemek',
  },
];

export const ISLER = [
  { k: 'fy-maskot', ad: 'Burger Usta', tur: 'FanYemek · Maskot Reels', not: 'Markanın maskotuyla stadyumdan mutfağa uzanan kısa hikâye. 247 bin izlenme.' },
  { k: 'as-led', ad: 'Işıkla Bakım', tur: 'Asil Güzellik · Reels', not: 'Lazer ve cilt bakımı seanslarını sakin, premium bir ritimle anlatan seri.' },
  { k: 'fy-mutfak', ad: 'Mutfaktan Tribüne', tur: 'FanYemek · Reels', not: 'Restoran mutfağından maç akşamına uzanan iştah açıcı kurgu. 174 bin izlenme.' },
  { k: 'dk-r1', ad: 'Keşfette Neden Yoksun?', tur: 'DK Reels · Eğitim', not: 'En çok izlenen DK videosu: keşfete düşmeyen hesapların ortak hatası.' },
  { k: 'as-tirnak', ad: 'Protez Tırnak', tur: 'Asil Güzellik · Çekim', not: 'Salonda çekilen, detaya inen yakın planlarla hizmet tanıtımı.' },
  { k: 'fy-lig', ad: 'FanYemek Ligi', tur: 'FanYemek · Uygulama tanıtımı', not: 'Uygulamanın lig ve ödül sistemini adım adım anlatan ekran kurgusu. 79 bin izlenme.' },
  { k: 'as-turuncu', ad: 'Bakım Değil İhtiyaç', tur: 'Asil Güzellik · Marka filmi', not: 'Sıcak ışık, yavaş tempo: güzellik merkezinin duygusunu anlatan kısa film.' },
  { k: 'fy-kapi', ad: 'Kapıda Sürpriz', tur: 'FanYemek · Skeç', not: 'Maç izleyen ekibin kapısına gelen maskotla biten mini skeç.' },
  { k: 'dk-r3', ad: 'Yapay Zekâ Seni Önerir mi?', tur: 'DK Reels · Eğitim', not: 'Arama alışkanlığı değişirken markaların görünür kalma yolu.' },
  { k: 'fy-pide', ad: 'Bir Şehir, Bir Sevda', tur: 'FanYemek · Şehir filmi', not: 'Şehrin sokaklarından fırına, fırından kapıya. 86 bin izlenme.' },
  { k: 'ikiz', ad: 'Dijital İkiz', tur: 'Avatar video', not: 'Kamera karşısına geçmeden çekilen, şehir şehir gezen konuşan video.' },
  { k: 'galeri', ad: 'Arden Galeri', tur: 'Otomotiv · Tanıtım filmi', not: 'Karanlık showroom ışığında ağır çekim, premium bir otomobil galerisi tanıtımı.' },
];

// "Sektör fark etmez" bölümü: kaydırdıkça değişen sektörler
export const SEKTORLER = [
  { ad: 'Restoran', gorsel: '/work/fy-mutfak.webp', renk: '#FF5E33' },
  { ad: 'Güzellik', gorsel: '/work/as-led.webp', renk: '#FF3DA6' },
  { ad: 'El yapımı', gorsel: '/work/web-lumi.webp', renk: '#F2B866' },
  { ad: 'Uygulama', gorsel: '/work/fy-lig.webp', renk: '#22E4FF' },
  { ad: 'Otomotiv', gorsel: '/work/galeri.webp', renk: '#C6FF3D' },
  { ad: 'Sağlık', gorsel: '/work/as-serum.webp', renk: '#8B7CFF' },
  { ad: 'Sigorta', gorsel: '/work/sigorta.webp', renk: '#3DA9FF' },
  { ad: 'Eğitim', gorsel: '/work/kres.webp', renk: '#FFD23D' },
];

// Instagram'dan gerçek izlenme sayıları (27 Aralık 2026 itibarıyla)
export const REELS = [
  { k: 'fy-maskot', marka: 'FanYemek', ad: 'Burger Usta', n: 247374, url: 'https://www.instagram.com/fanyemek/' },
  { k: 'fy-mutfak', marka: 'FanYemek', ad: 'Mutfaktan Tribüne', n: 174771, url: 'https://www.instagram.com/fanyemek/' },
  { k: 'fy-pide', marka: 'FanYemek', ad: 'Bir Şehir, Bir Sevda', n: 86154, url: 'https://www.instagram.com/fanyemek/' },
  { k: 'fy-lig', marka: 'FanYemek', ad: 'FanYemek Ligi', n: 79188, url: 'https://www.instagram.com/fanyemek/' },
  { k: 'dk-r1', marka: 'DK Dijital Media', ad: 'Keşfette neden yoksun?', n: 2938, url: 'https://www.instagram.com/reel/Dd1ecXkRWSD/' },
  { k: 'dk-r2', marka: 'DK Dijital Media', ad: 'Abi senin için ölecem', n: 1830, url: 'https://www.instagram.com/reel/DhbHopJxPHd/' },
  { k: 'dk-r3', marka: 'DK Dijital Media', ad: 'Yapay zekâ seni önerir mi?', n: 1811, url: 'https://www.instagram.com/reel/DcOrLAfDZB7/' },
  { k: 'dk-r4', marka: 'DK Dijital Media', ad: '10 bin takipçi, sıfır müşteri?', n: 1518, url: 'https://www.instagram.com/reel/DcRFYGPRl2b/' },
  { k: 'dk-r5', marka: 'DK Dijital Media', ad: 'A mı B mi, hangisi satar?', n: 1349, url: 'https://www.instagram.com/reel/Dd_Ix8IRM5w/' },
  { k: 'dk-r6', marka: 'DK Dijital Media', ad: 'Google mı Meta mı?', n: 1154, url: 'https://www.instagram.com/reel/Dde4VsjxyFt/' },
];

export const SAYILAR = [
  { n: 247374, ek: '', ad: 'izlenme', not: 'Tek bir FanYemek Reels’i' },
  { n: 174771, ek: '', ad: 'izlenme', not: 'Mutfaktan tribüne kurgusu' },
  { n: 60, ek: '+', ad: 'paylaşım', not: 'FanYemek için üretilen post ve Reels' },
  { n: 3, ek: '', ad: 'web sitesi', not: 'Yayında: DK, Asil Güzellik, LumiCraft' },
];

// Vaka çalışmaları (ana sayfadaki üst üste binen kartlar ve hizmet sayfaları)
export const VAKALAR = {
  fanyemek: {
    no: '01', marka: 'FanYemek', hizmet: 'Marka stratejisi · Sosyal medya', renk: '#E31E24',
    baslik: 'Futbol ve yemek: tek fikir, her paylaşımda.',
    metin: 'Kulüpler üstü bir yemek uygulaması için konumlandırmayı “Lezzetin Taraftarı Ol” fikri üzerine kurduk. Marka kılavuzu, ses tonu, kampanya fikirleri ve her hafta tribün dilinde konuşan post ve Reels serileri.',
    maddeler: ['Konumlandırma ve slogan', 'Marka kılavuzu: renk, yazı, ses', '247 bin izlenen maskot Reels’i', 'Post, carousel ve Reels üretimi'],
    gorseller: ['/vaka/fy-i50.webp', '/vaka/fy-i1.webp', '/vaka/fy-i22.webp'],
    alt: ['FanYemek pizza paylaşımı', 'FanYemek “Tribün ne istediğini bilir” paylaşımı', 'FanYemek mantı paylaşımı'],
    logo: '/vaka/fy-logo-beyaz.png', link: '/hizmetler/marka-stratejisi/', dis: 'https://www.instagram.com/fanyemek/',
  },
  asil: {
    no: '02', marka: 'Asil Güzellik ve Yaşam Merkezi', hizmet: 'Web tasarım · Reels · Çekim', renk: '#1B1418',
    baslik: 'Aynada gördüğünüz kişiyle barışın.',
    metin: 'Bir güzellik ve yaşam merkezi için premium bir web sitesi, kendi fotoğraflarını yükleyebildikleri yönetim paneli ve salonda çekilen Reels serisi. Sakin, altın tonlu, güven veren tek bir dil.',
    maddeler: ['SEO uyumlu web sitesi ve panel', 'Salonda Reels çekimi', 'Hizmet tanıtım kurguları', 'Instagram içerik dili'],
    site: 'web-asil', video: 'as-led', alt1: 'asilguzellikveyasammerkezi.com kaydırılırken', alt2: 'Asil Güzellik lazer bakım Reels’i',
    adres: 'asilguzellikveyasammerkezi.com', link: '/hizmetler/web-tasarim/', dis: 'https://asilguzellikveyasammerkezi.com/',
  },
  lumicraft: {
    no: '03', marka: 'LumiCraft Handmade', hizmet: 'Web tasarım · Katalog · Panel', renk: '#EDE3D3',
    baslik: 'Her dikiş, bir zamanın izi.',
    metin: 'El yapımı deri ürünler için zanaatı ön plana çıkaran bir katalog sitesi. Ürün sayfaları WhatsApp siparişine bağlı; atölye sahibi kendi ürününü şifreyle girdiği panelden tek dokunuşla yayınlıyor.',
    maddeler: ['Katalog ve ürün sayfaları', 'Şifreli yönetim paneli', 'WhatsApp sipariş akışı', 'Hızlı, SEO uyumlu altyapı'],
    site: 'web-lumi', adres: 'lumicraftt.com', acik: true, link: '/hizmetler/web-tasarim/', dis: 'https://www.lumicraftt.com/',
  },
  ofis: {
    no: '04', marka: 'Pazarlama Ofisi', hizmet: 'Yapay zeka otomasyonu', renk: '#2B3A67',
    baslik: 'Kendi ofisimizi önce kendimize kurduk.',
    metin: 'Brif alan, işi doğru masaya dağıtan, anlaşmaları ve eksikleri hatırlatan, bütçe aşımında uyaran bir dijital ofis. Ekip her işin hangi aşamada olduğunu canlı görüyor. Aynı altyapıyı işletmenize, sizin kurallarınızla kuruyoruz.',
    maddeler: ['Tek panelden iş verme ve takip', 'Anlaşma ve eksik hatırlatmaları', 'Reklam bütçesi alarmı', 'Para harcayan her adımda insan onayı'],
    gorseller: ['/vaka/ofis-genis.webp', '/vaka/ofis-yakin.webp', '/vaka/ofis-studyo.webp'],
    link: '/hizmetler/yapay-zeka-otomasyonlari/',
  },
  reels: {
    no: '05', marka: 'DK Reels', hizmet: 'Video · Çekim · Kurgu', renk: '#1A1033',
    baslik: 'Kamerayı da biz tutuyoruz.',
    metin: 'Konuşan kafa videolarından salon çekimlerine: senaryoyu yazıyor, çekiyor, kelime kelime altyazı, zoom ritmi ve ses tasarımıyla kurguluyoruz. Kendi hesabımızda denediğimizi müşterilerimize uyguluyoruz.',
    maddeler: ['Senaryo ve kanca', 'Yerinde çekim', 'Altyazı, grafik ve ses', 'Kapak ve paylaşım metni'],
    video: 'dk-r1', video2: 'as-tirnak', alt1: '“Keşfette neden yoksun?” DK Reels videosu', alt2: 'Asil Güzellik protez tırnak çekimi', link: '/hizmetler/video-produksiyon/',
  },
};

export const SUREC = [
  { no: '01', ad: 'Dinle ve ölç', metin: 'Ücretsiz ön görüşmede hedefinizi, bütçenizi ve bugünkü durumu konuşuruz. Hesaplarınızı ve rakiplerinizi inceleriz.' },
  { no: '02', ad: 'Planla', metin: 'Neyi, hangi kanalda, hangi sırayla yapacağımızı yazılı bir plana dökeriz. Hedef sayılar baştan belirlenir.' },
  { no: '03', ad: 'Üret ve yayınla', metin: 'İçerik, reklam, video, site ya da otomasyon: üretim sizin onayınızdan geçer, sonra yayına çıkar.' },
  { no: '04', ad: 'Ölç ve büyüt', metin: 'Her ay sayılarla raporlarız. İşe yarayanı büyütür, yaramayanı keseriz.' },
];

export const SSS = [
  ['Hangi hizmetleri veriyorsunuz?', 'Sosyal medya yönetimi, Meta/Google/TikTok reklam yönetimi, Reels ve video prodüksiyon, web tasarım, yapay zeka otomasyonları ve marka stratejisi. İhtiyacınıza göre tek hizmet ya da paket olarak çalışabiliriz.'],
  ['Fiyatlarınız nasıl belirleniyor?', 'Fiyat; hizmetin kapsamına, aylık içerik sayısına ve reklam bütçesine göre değişir. Ön görüşmeden sonra kapsamı ve fiyatı yazılı teklif olarak iletiriz.'],
  ['Hangi sektörlerle çalışıyorsunuz?', 'Sektör fark etmez. Yemek uygulamasından güzellik merkezine, el yapımı deri ürünlerden otomotive kadar farklı alanlarda iş ürettik. Her sektörde aynı soruyu soruyoruz: bu markanın müşterisi akışta neyi görünce durur?'],
  ['Çekim de yapıyor musunuz?', 'Evet. İşletmenizde Reels, ürün, mekân ve röportaj çekimlerini planlıyor, çekiyor ve kurguluyoruz. İsterseniz kendi çektiğiniz ham görüntülerden de kurgu yapabiliriz.'],
  ['Hangi şehirlerde hizmet veriyorsunuz?', 'Öncelikli bölgemiz İstanbul ve Kocaeli; bu iki ilde tanışma toplantısı ve çekim için işletmenize geliyoruz. Strateji, reklam ve kurgu işlerini uzaktan yürüttüğümüz için Türkiye’nin her yerinden markalarla da çalışıyoruz.'],
  ['Reklam hesapları kimin adına açılıyor?', 'Reklam hesapları, sayfalar ve web sitesi her zaman sizin adınıza kalır. Biz yalnızca iş ortağı erişimiyle yönetiriz; çalışma bittiğinde erişimi kaldırmanız yeterlidir.'],
  ['Sonuçları nasıl takip edeceğim?', 'Her ay erişim, etkileşim, reklam harcaması ve sonuç başı maliyeti içeren bir rapor gönderiyoruz. Rapor, gelecek ay neyi değiştireceğimizi de içerir.'],
  ['Yapay zeka otomasyonu işletmeme ne kazandırır?', 'Tekrar eden mesaj, randevu ve raporlama işlerini otomatiğe bağlayarak ekibinizin zamanını geri kazandırır. Müşteriye giden ya da para harcayan işlemler insan onayıyla çalışacak şekilde kurulur.'],
  ['Bir web sitesi ne kadar sürede hazır olur?', 'Kapsama bağlıdır; tek sayfalık bir tanıtım sitesi genellikle birkaç gün, çok sayfalı kurumsal bir site birkaç hafta sürer. Takvimi teklifte netleştiririz.'],
];

// Yerel SEO: öncelikli şehir sayfaları (/istanbul-sosyal-medya-ajansi/ vb.)
export const SEHIRLER = [
  {
    slug: 'istanbul-sosyal-medya-ajansi',
    il: 'İstanbul',
    seoBaslik: 'İstanbul Sosyal Medya Ajansı | Reklam, Reels ve Web | DK Dijital Media',
    seoAciklama: 'İstanbul’da işletmeler için sosyal medya yönetimi, Meta ve Google reklamları, Reels çekim ve kurgu, web tasarım ve yapay zeka otomasyonları. Ücretsiz ön görüşme.',
    baslik: 'İstanbul sosyal medya ve reklam ajansı',
    giris: 'İstanbul’da her sokakta bir rakip var ve hepsi aynı akışta yer kapmaya çalışıyor. Markanızı o akışta durduran içeriği üretiyor, reklam bütçenizi ölçülebilir müşteriye çeviriyor ve Google’da aranınca bulunmanızı sağlıyoruz.',
    ilceler: ['Kadıköy', 'Beşiktaş', 'Şişli', 'Üsküdar', 'Ataşehir', 'Maltepe', 'Kartal', 'Pendik', 'Tuzla', 'Bakırköy', 'Beylikdüzü', 'Sarıyer'],
    neden: [
      ['Yerinde çekim', 'Reels, ürün, mekân ve röportaj çekimi için İstanbul’un iki yakasında işletmenize geliyoruz; çekim, kurgu ve paylaşım tek ekipte.'],
      ['Semte göre hedefleme', 'Meta ve Google reklamlarını işletmenizin çevresindeki semtlere ve doğru yaş grubuna göre kuruyor, bütçeyi uzağa harcatmıyoruz.'],
      ['Google Haritalar görünürlüğü', '“Yakınımdaki …” aramalarında çıkmanız için Google İşletme Profili, yorum akışı ve yerel SEO düzenini kuruyoruz.'],
      ['Hızlı dönüş', 'Kampanya, açılış ya da özel gün içerikleri için aynı hafta içinde çekim ve yayın planı çıkarıyoruz.'],
    ],
    sss: [
      ['İstanbul’da yüz yüze görüşme yapıyor musunuz?', 'Evet. Ücretsiz ön görüşmeyi işletmenizde, ortak bir noktada ya da çevrim içi yapabiliriz.'],
      ['İstanbul’da sosyal medya yönetimi fiyatları nasıl belirleniyor?', 'Aylık içerik sayısına, çekim ihtiyacına ve reklam bütçesine göre değişir. Ön görüşmeden sonra kapsamı ve fiyatı yazılı teklif olarak iletiyoruz.'],
      ['Hangi sektörlerle çalışıyorsunuz?', 'Restoran ve kafe, güzellik ve sağlık merkezleri, otel, e-ticaret ve hizmet işletmeleri başta olmak üzere sektör fark etmeksizin çalışıyoruz.'],
    ],
  },
  {
    slug: 'kocaeli-sosyal-medya-ajansi',
    il: 'Kocaeli',
    seoBaslik: 'Kocaeli Sosyal Medya Ajansı | İzmit, Gebze Reklam ve Web | DK Dijital Media',
    seoAciklama: 'Kocaeli, İzmit ve Gebze’de işletmeler için sosyal medya yönetimi, Meta ve Google reklamları, Reels çekim ve kurgu, web tasarım ve yapay zeka otomasyonları.',
    baslik: 'Kocaeli sosyal medya ve reklam ajansı',
    giris: 'Kocaeli’de işletmeler büyüyor ama dijitalde çoğu hâlâ görünmüyor. İzmit’ten Gebze’ye, Kartepe’den Darıca’ya markanızı akışta öne çıkaran içeriği üretiyor, reklamlarınızı yakın çevrenizdeki müşteriye ulaştırıyoruz.',
    ilceler: ['İzmit', 'Gebze', 'Darıca', 'Çayırova', 'Dilovası', 'Körfez', 'Derince', 'Kartepe', 'Başiskele', 'Gölcük', 'Karamürsel', 'Kandıra'],
    neden: [
      ['Yerinde çekim', 'Reels, ürün, mekân ve tanıtım çekimleri için Kocaeli’nin tüm ilçelerinde işletmenize geliyoruz.'],
      ['Yerel reklam hedefleme', 'Meta ve Google reklamlarını ilçenize ve çevre ilçelere göre kurarak bütçenizi gerçekten gelebilecek müşteriye harcıyoruz.'],
      ['Google Haritalar görünürlüğü', '“İzmit’te …”, “Gebze’de …” gibi aramalarda çıkmanız için Google İşletme Profili ve yerel SEO düzenini kuruyoruz.'],
      ['Sanayi ve B2B markalar', 'Kocaeli’nin üretim ve hizmet firmaları için LinkedIn, kurumsal web sitesi ve tanıtım filmi hazırlıyoruz.'],
    ],
    sss: [
      ['Kocaeli’de yüz yüze görüşme yapıyor musunuz?', 'Evet. Ücretsiz ön görüşmeyi işletmenizde ya da çevrim içi yapabiliriz.'],
      ['Kocaeli’de sosyal medya yönetimi fiyatları nasıl belirleniyor?', 'Aylık içerik sayısına, çekim ihtiyacına ve reklam bütçesine göre değişir. Ön görüşmeden sonra yazılı teklif iletiyoruz.'],
      ['Kurumsal firmalarla da çalışıyor musunuz?', 'Evet. Üretim ve sanayi firmaları için kurumsal web sitesi, LinkedIn içerikleri ve tanıtım filmi hazırlıyoruz.'],
    ],
  },
];

// Ücretsiz Dijital Görünürlük Analizi (/ucretsiz-analiz/). İş akışı ve PDF şablonu da bu listeyi kullanır.
export const ANALIZ = {
  waMesaj: 'Merhaba, ücretsiz Dijital Görünürlük Analizi istiyorum.\nİşletme adı: \nInstagram: @\nWeb sitesi (varsa): \nİl / ilçe: ',
  sureIsGunu: 2,
  gunlukKapasite: 5,
  basliklar: [
    { no: '01', ad: 'Instagram profili', maddeler: [
      'Biyografi 5 saniyede ne yaptığınızı, nerede olduğunuzu ve nasıl ulaşılacağını anlatıyor mu?',
      'Profil bağlantısı, iletişim düğmeleri ve öne çıkan hikâyeler düzenli mi?',
      'Son paylaşım tarihi ve son 30 gündeki paylaşım sıklığı',
      'Reels, carousel ve tek görsel dengesi; ilk saniyede dikkat çeken kanca var mı?',
      'Görsel dil ve marka tutarlılığı (renk, yazı, logo kullanımı)',
      'Son 12 gönderinin görünen beğeni ve yorum ortalaması, yorumlara cevap veriliyor mu?',
    ] },
    { no: '02', ad: 'Google İşletme Profili', maddeler: [
      'Profil var mı, doğrulanmış mı?',
      'Kategori, çalışma saatleri, telefon ve web sitesi doğru mu?',
      'Fotoğrafların sayısı ve güncelliği',
      'Yorum sayısı, puan ve yorumlara verilen cevaplar',
    ] },
    { no: '03', ad: 'Web sitesi', maddeler: [
      'Site var mı, telefonda düzgün açılıyor mu?',
      'Mobil hız ölçümü (Google PageSpeed Insights)',
      'HTTPS, sayfa başlıkları ve Google açıklamaları',
      'İletişim, WhatsApp ve teklif/rezervasyon yolu kaç dokunuşta?',
    ] },
    { no: '04', ad: 'Google aramasında görünürlük', maddeler: [
      'İşletme adıyla aranınca ilk sayfada ne çıkıyor?',
      '“Hizmet + ilçe” aramasında (ör. “Kadıköy kuaför”) haritada görünüyor mu?',
      'Sitenin kaç sayfası Google dizininde?',
    ] },
    { no: '05', ad: 'Bilgi tutarlılığı', maddeler: [
      'İşletme adı, telefon ve adres Instagram, Google ve sitede aynı mı?',
      'Eski ya da kapanmış hesaplar, yinelenen profiller var mı?',
    ] },
    { no: '06', ad: 'Reklam ve rakip görünümü', maddeler: [
      'Meta Reklam Kütüphanesi’nde aktif reklamınız var mı?',
      'Bölgenizdeki 2 rakibin Instagram ve Google görünümüyle kısa karşılaştırma',
    ] },
  ],
  teslim: [
    'Tek sayfalık PDF: 6 başlıkta durum, her başlık için ✓ / ! / ✕ işareti',
    'Öne çıkan 3 güçlü yanınız',
    'Size müşteri kaybettiren 3 eksik',
    'Bu hafta kendiniz yapabileceğiniz 3 hızlı öneri',
  ],
  adimlar: [
    ['Yorum yazın ya da WhatsApp’tan yazın', 'Reels’in altına ANALİZ yazın ya da bu sayfadaki düğmeyle WhatsApp’tan bize ulaşın.'],
    ['Bilgilerinizi gönderin', 'İşletme adı, Instagram hesabı, varsa web sitesi ve ilçe. Başka hiçbir bilgi istemiyoruz.'],
    ['Sıraya alınırsınız', 'Talepler geliş sırasıyla hazırlanır. Size sıra numaranızı ve tahmini teslim gününü yazarız.'],
    ['2 iş günü içinde analiziniz gelir', 'PDF’iniz WhatsApp’tan gönderilir. İsterseniz sonuçları 15 dakikalık bir görüşmede birlikte konuşuruz.'],
  ],
  sss: [
    ['Analiz gerçekten ücretsiz mi?', 'Evet. Analiz için hiçbir ücret ya da taahhüt istemiyoruz. Sonuçlar sizindir; isterseniz önerileri kendiniz uygularsınız.'],
    ['Ne kadar sürede dönüyorsunuz?', 'Talepler geliş sırasıyla hazırlanır ve en geç 2 iş günü içinde (hafta içi 09:00–18:00) WhatsApp’tan gönderilir. Yoğun dönemlerde size sıra numaranızı ve tahmini teslim gününü önceden yazarız.'],
    ['Hesap şifremi ya da erişim istiyor musunuz?', 'Hayır. Analiz yalnızca herkese açık bilgilerle yapılır: Instagram profiliniz, Google’daki görünümünüz ve web siteniz.'],
    ['Hangi işletmeler başvurabilir?', 'Instagram hesabı olan her yerel işletme ve marka. Öncelikli bölgemiz İstanbul ve Kocaeli, ancak Türkiye’nin her yerinden başvuru kabul ediyoruz.'],
    ['Analizden sonra satış araması yapacak mısınız?', 'Hayır. Analizi gönderdikten sonra yalnızca bir kez “sorunuz var mı?” diye yazarız. Görüşmek isterseniz siz dönersiniz.'],
  ],
};
