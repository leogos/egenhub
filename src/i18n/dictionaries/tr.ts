import type { Dictionary } from "./types";

export const tr: Dictionary = {
  header: {
    homeLabel: "eGenHub ana sayfa",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    menuLabel: "Menü",
    closeLabel: "Kapat",
    navigationLabel: "Ana menü",
    languageSwitchLabel: "Switch to English",
    liveLabel: "Hemen ulaşın",
    callLabel: "Ara",
    menuItems: [
      { number: "01", label: "Ana Sayfa", route: "/" },
      { number: "02", label: "Hizmetler", route: "/services" },
      {
        number: "03",
        label: "Paketler",
        overview: { label: "Tüm Paketler", route: "/packages" },
        children: [
          { label: "Web Tasarım", route: "/websites" },
          { label: "Sosyal Medya", route: "/social-media" },
          { label: "SEO-GEO", route: "/seo-geo" },
        ],
      },
      { number: "04", label: "Referanslar", route: "/references" },
      { number: "05", label: "Hakkımızda", route: "/about" },
      { number: "06", label: "SSS", route: "/faq" },
      { number: "07", label: "Blog", route: "/blog" },
      { number: "08", label: "İletişim", route: "/contact" },
    ],
  },
  floatingBar: {
    navigationLabel: "Hızlı iletişim",
    phoneLabel: "Bizi arayın",
    whatsappLabel: "WhatsApp ile yazın",
    meeting: "Görüşme Talep Et",
    meetingLabel: "Görüşme Talep Et: online görüşme formuna git",
    quote: "Teklif Al",
    quoteLabel: "Teklif Al: proje formuna git",
  },
  hero: {
    eyebrow: "Dijital Pazarlama Ajansı | İzmir'den dünyaya",
    titleLine: "Markaların Geleceğini Tasarlayan",
    titleHighlight: "Entegre Dijital Çözümler",
    description:
      "Strateji, tasarım ve teknolojinin bir bütün olarak çalıştığı markalar, platformlar ve dijital deneyimler tasarlıyoruz.",
    contact: "İletişim",
    explore: "Hizmetlerimizi Keşfedin",
    scrollLabel: "Kaydır",
    scrollAriaLabel: "Kaydır ve keşfet",
  },
  featured: {
    heading: "eGenHub hakkında öne çıkanlar",
    stats: [
      { label: "Proje Deneyimi", valueLabel: "150 üzeri" },
      { label: "Farklı Sektör", valueLabel: "20 üzeri" },
      { label: "Dijital Çözüm", valueLabel: "360 derece" },
      { label: "Özgün Yaklaşım", valueLabel: "yüzde 100" },
      { label: "Yaratıcı Olasılık", valueLabel: "Sonsuz yaratıcı olasılık" },
    ],
    action: "Tüm Projeleri Keşfet",
  },
  work: {
    heading: "Hizmetler",
    description:
      "eGenHub olarak web tasarımı, SEO-GEO ve sosyal medya yönetimi alanlarında markanıza özel çözümler sunuyoruz.",
    projects: [
      {
        title: "Web Tasarımı & Geliştirme",
        imageAlt: "Web sitesi tasarımı ve geliştirme çalışmasını gösteren görsel",
        description:
          "Markaların ihtiyaçlarına uygun, kullanıcı odaklı ve performans odaklı web siteleri tasarlayıp geliştiriyoruz.",
      },
      {
        title: "SEO-GEO",
        imageAlt: "Arama sonuçlarında ve yapay zekâ cevaplarında görünürlüğü anlatan SEO-GEO illüstrasyonu",
        description:
          "Web sitenizin arama motorlarında ve yapay zekâ cevaplarında doğru anlatılması için SEO ve GEO çalışmaları yapıyor, süreci raporlarla paylaşıyoruz.",
      },
      {
        title: "Sosyal Medya Yönetimi",
        imageAlt: "Sosyal medya yönetimi çalışmasını gösteren görsel",
        description:
          "Markaların sosyal medya platformlarında etkili içerik stratejileri geliştiriyor ve uyguluyoruz.",
      },
      {
        title: "Dijitalde Daha Fazlası",
        imageAlt: "",
        description:
          "Web tasarımı, SEO-GEO ve sosyal medyanın yanında e-ticaret kurulumu, içerik üretimi, reklam yönetimi, fotoğraf ve tanıtım filmi çekimi, marka kimliği ile marka danışmanlığı dahil tüm dijital hizmetlerimizi keşfedin.",
      },
    ],
    exploreProject: "{title} hizmetini incele",
    allServices: "Hizmetleri Keşfet",
  },
  customers: {
    eyebrow: "SEÇİLMİŞ İŞLER",
    title: "Tamamlanmış Projeler",
    description: "eGenHub tarafından geliştirilmiş tüm işlere göz atın.",
    cta: "Birlikte Çalışalım",
    logoAlt: "{name} logosu",
    categories: {
      brandIdentity: "Marka Kimliği",
      socialMedia: "Sosyal Medya Yönetimi",
      website: "Web Sitesi",
    },
  },
  testimonials: {
    eyebrow: "MÜŞTERİ YORUMLARI",
    title: "Birlikte çalıştıklarımız anlatıyor.",
    listLabel: "Müşteri yorumları",
    previous: "Önceki yorum",
    next: "Sonraki yorum",
  },
  faq: {
    eyebrow: "Sıkça Sorulan Sorular",
    title: "Merak ettiklerinizi netleştirelim.",
    description:
      "Birlikte çalışmaya başlamadan önce süreç, kapsam ve teknik detaylarla ilgili bilmeniz gerekenler.",
    items: [
      {
        question: "Bir web sitesi projesinin fiyatı nasıl belirleniyor?",
        answer:
          "Hazır web sitesi paketlerimiz var; fiyatları paketler sayfasında yer alıyor. Paketlerin kapsamadığı veya daha özel bir ihtiyacınız varsa, sayfa sayısı, tasarım gereksinimleri, özel işlevler, CMS entegrasyonu ve içerik ihtiyaçları değerlendirilerek projeye özel bir teklif hazırlıyoruz. Önce ihtiyaçlarınızı netleştiriyor, ardından kapsamı ve maliyeti şeffaf biçimde paylaşıyoruz.",
      },
      {
        question: "Bir web sitesi ne kadar sürede tamamlanır?",
        answer:
          "Küçük ve orta ölçekli kurumsal web sitelerinde genellikle 2–4 haftalık bir planlama aralığı öngörülebilir. Sayfa sayısı, özel geliştirmeler, entegrasyonlar ve içeriklerin hazır olma durumu bu süreyi değiştirebilir. Proje başlangıcında aşamaları ve tahmini teslim tarihini birlikte belirliyoruz.",
      },
      {
        question: "Proje süreci nasıl ilerliyor?",
        answer:
          "İlk olarak markanızı, hedeflerinizi ve ihtiyaçlarınızı anlamak için bir keşif görüşmesi yapıyoruz. Ardından kapsam ve teklif netleşiyor. Tasarım aşamasında görsel yapıyı oluşturuyor, onay sonrasında geliştirmeye geçiyoruz. Son kontroller, performans ve mobil uyumluluk testlerinin ardından projeyi yayına alıyor ve teslim ediyoruz.",
      },
      {
        question: "Hangi alanlarda hizmet veriyorsunuz?",
        answer:
          "Web tasarımı ve geliştirme, e-ticaret kurulumu, SEO ve GEO, sosyal medya yönetimi, içerik üretimi, reklam yönetimi, fotoğraf ve tanıtım filmi çekimi, marka kimliği ile marka danışmanlığı ve strateji alanlarında hizmet veriyoruz. Hizmetlerimizin tamamını hizmetler sayfamızda bulabilirsiniz. Projenizin ihtiyacına göre bu hizmetleri tek başına veya bütünleşik bir dijital çözüm olarak sunabiliyoruz.",
      },
      {
        question: "Hangi teknolojileri ve platformları kullanıyorsunuz?",
        answer:
          "Özel web projelerimizde ağırlıklı olarak Next.js, React ve TypeScript kullanıyoruz. HTML, CSS ve JavaScript ile performanslı, erişilebilir ve farklı ekranlara uyum sağlayan arayüzler geliştiriyoruz. CMS, analiz araçları, üçüncü taraf servisler ve sosyal medya platformları ise projenin ihtiyaçlarına göre belirleniyor.",
      },
      {
        question: "Ne zaman sonuç almaya başlarım?",
        answer:
          "Bu, çalışmanın türüne ve hedefinize bağlıdır. Web sitesi yayına alındığında dijital varlığınız erişilebilir hâle gelir; organik arama görünürlüğü ve trafik ise zaman içinde gelişir. Reklam çalışmalarında ilk performans verileri kampanya başladıktan sonraki haftalarda izlenebilir. SEO çalışmalarında anlamlı değişimler genellikle daha uzun bir süre gerektirir. Hiçbir çalışma için belirli bir sıralama veya satış sonucu garanti edilemez.",
      },
    ],
  },
  websites: {
    hero: {
      eyebrow: "Web Tasarım & Geliştirme",
      titleLines: ["İşinizi", "ileriye taşıyan", "web siteleri."],
      titleHighlight: "ileriye",
      titleEmphasis: "İşinizi",
      description:
        "Markanızın ihtiyaçlarına uygun web sitesi çözümleri. İster hızlı bir başlangıç ister tamamen özel bir dijital deneyim; doğru çözümü birlikte oluşturalım.",
      imageAlt: "Katmanlı web arayüzleri ve dijital tasarım illüstrasyonu",
    },
    benefits: [
      {
        title: "Hızlı Teslimat",
        text: "Projenizi planlanan sürede hayata geçiriyoruz.",
      },
      {
        title: "Esnek Çözümler",
        text: "İhtiyacınıza göre ölçeklenebilir paketler.",
      },
      {
        title: "Uzun Vadeli Destek",
        text: "Yayın sonrası da yanınızdayız.",
      },
    ],
    packages: {
      eyebrow: "Paketler",
      title: "İhtiyacınıza uygun çözümü seçin.",
      featuredLabel: "Popüler",
      featuresLabel: "Pakete dahil olanlar",
      action: "Teklif al",
      actionLabel: "{title} için teklif al",
      items: [
        {
          label: "Hızlı başlangıç",
          title: "Tek Sayfa Web Sitesi",
          description:
            "Tüm önemli bilgilerinizi tek bir akıcı sayfada sunan etkili bir dijital vitrin.",
          price: "7.000 ₺",
          priceNote: "+ KDV",
          features: [
            "Size özel sayfa tasarımı",
            "Tek sayfa, bölüm bazlı içerik yapısı",
            "Temel SEO ayarları",
            "Akıcı geçiş ve animasyonlar",
          ],
        },
        {
          label: "Yerel işletmeler",
          title: "Esnaf Web Sitesi",
          description:
            "Restoran, kuaför ve ürünlerini sergileyen işletmeler için sade ve işlevli bir dijital vitrin.",
          price: "11.000 ₺",
          priceNote: "+ KDV",
          features: [
            "İki sayfa: Tanıtım sayfası + Vitrin sayfası",
            "QR menü veya ürün ve hizmet kataloğu",
            "Temel SEO ayarları",
            "Randevu veya rezervasyon talebi formu ya da WhatsApp ile talep",
            "Google Haritalar ve WhatsApp butonu",
          ],
        },
        {
          label: "Markanızı tanıtın",
          title: "Tanıtım Web Sitesi",
          description:
            "Markanızı, hizmetlerinizi ve hikâyenizi profesyonel bir web sitesiyle anlatın.",
          price: "15.000 ₺",
          priceNote: "+ KDV",
          features: [
            "Profesyonel tasarım",
            "Çok sayfalı yapı",
            "SEO başlangıç seviyesi",
            "Blog altyapısı",
            "Blog için içerik yönetim paneli (CMS)",
            "İçerik ve görsel yerleşimi",
          ],
        },
        {
          label: "Sınırları kaldırın",
          title: "Gelişmiş Web Sitesi",
          description:
            "Sıfırdan, size özel tasarlanan arayüzle ihtiyaçlarınıza ve marka kimliğinize özel, özgün bir dijital deneyim.",
          price: "26.000 ₺",
          priceNote: "+ KDV",
          features: [
            "Özgün arayüz tasarımı",
            "Gelişmiş animasyonlar",
            "11 sayfaya kadar",
            "Gelişmiş SEO",
            "Blog altyapısı",
            "Blog için içerik yönetim paneli (CMS)",
            "Özel fonksiyon ve entegrasyonlar",
            "Ölçeklenebilir altyapı",
          ],
        },
        {
          label: "Online satış",
          title: "E-Ticaret Web Sitesi",
          description:
            "Ürünlerinizi çevrimiçi ortamda sergileyin, yönetin ve satışa dönüştürün.",
          price: "Projeye özel fiyat",
          features: [
            "Gelişmiş SEO",
            "Blog altyapısı",
            "Ürün ve kategori yönetimi",
            "Sepet ve sipariş altyapısı",
            "Ödeme sistemi entegrasyonu",
            "Kargo ve teslimat ayarları",
          ],
        },
      ],
    },
    included: {
      eyebrow: "Teknik altyapı",
      title: "Tüm paketlere dahil",
      items: [
        "Alan adı danışmanlığı",
        "Hosting (ilk yıl)",
        "SSL sertifikası",
        "Mobil uyumlu tasarım",
        "Hız optimizasyonu",
        "Google Analytics ve Search Console kurulumu",
        "Google İşletme Profili danışmanlığı",
        "KVKK ve çerez metinleri",
        "Güvenli altyapı ve sürüm yedekleme",
        "Küçük değişiklikler için sürekli destek",
      ],
      note: "Hosting ilk yıl dahildir; sonraki yıllarda yenileme müşteriye aittir. Alan adı müşterinin kendi adına alınır.",
    },
    contact: {
      eyebrow: "Birlikte başlayalım",
      title: "Projeniz için doğru çözümü bulalım.",
      description:
        "İhtiyaçlarınızı konuşalım, markanız için en doğru web sitesi çözümünü birlikte belirleyelim.",
      action: "İletişime geç",
    },
    faq: {
      eyebrow: "Web Sitesi Paketleri",
      title: "Web sitesi paketleri hakkında merak edilenler.",
      description:
        "Paketler, mobil uyumlu tasarım, temel SEO ve yayın sonrası destekle ilgili bilmeniz gerekenler.",
      items: [
        {
          question: "Hangi web sitesi paketlerini sunuyorsunuz?",
          answer:
            "Tek Sayfa, Esnaf, Tanıtım, Gelişmiş ve E-Ticaret olmak üzere beş web sitesi paketi sunuyoruz. İster hızlı bir başlangıç ister tamamen özel bir dijital deneyim; doğru çözümü birlikte belirleyelim.",
        },
        {
          question: "Web siteleri mobil uyumlu mu?",
          answer:
            "Evet. Mobil uyumlu tasarım tüm paketlere dahildir.",
        },
        {
          question: "Paketlerde SEO çalışması var mı?",
          answer:
            "Tek Sayfa, Esnaf ve Tanıtım paketlerinde temel SEO ayarları yer alır. Gelişmiş ve E-Ticaret paketlerinde gelişmiş SEO bulunur.",
        },
        {
          question: "Online satış için hangi paketi seçmeliyim?",
          answer:
            "E-Ticaret Web Sitesi paketi; ürün ve kategori yönetimi, sepet ve sipariş altyapısı, ödeme sistemi entegrasyonu ile kargo ve teslimat ayarlarını içerir.",
        },
        {
          question: "Yayın sonrası destek veriyor musunuz?",
          answer:
            "Evet. Uzun vadeli destek sunuyoruz; yayın sonrası da yanınızdayız.",
        },
      ],
    },
  },
  socialMedia: {
    hero: {
      eyebrow: "Sosyal Medya Yönetimi",
      titleLines: ["Markanızı", "sosyal medyada", "görünür kılın."],
      titleHighlight: "görünür",
      titleEmphasis: "sosyal medyada",
      description:
        "Strateji, içerik ve yayın planını sizin için yönetiyoruz. Markanıza uygun bir dille düzenli ve tutarlı paylaşımlar yapın.",
      imageAlt: "Sosyal medya hesaplarını ve içerik akışını gösteren illüstrasyon",
    },
    benefits: [
      {
        title: "İçerik Planı",
        text: "Markanıza özel aylık içerik takvimi.",
      },
      {
        title: "Tutarlı Görünüm",
        text: "Tüm paylaşımlarda tek bir marka dili.",
      },
      {
        title: "Düzenli Raporlama",
        text: "Sonuçları sade raporlarla takip edin.",
      },
    ],
    packages: {
      eyebrow: "Paketler",
      title: "Markanıza uygun sosyal medya paketini seçin.",
      featuredLabel: "Öne çıkan",
      featuresLabel: "Pakete dahil olanlar",
      action: "Teklif al",
      actionLabel: "{title} paketi için teklif al",
      note: "Tüm paketler aylıktır. Reels içerikleri sizden gelen ham görüntülerle hazırlanır (kurgu, altyazı ve müzik dahil); çekim hizmeti pakete dahil değildir. Premium pakette reklam yönetimi yer alır; reklam bütçesi size aittir ve pakete dahil değildir.",
      items: [
        {
          label: "Aylık paket",
          title: "Başlangıç",
          description:
            "Düzenli ve tutarlı paylaşıma başlamak isteyen markalar için temel içerik paketi.",
          price: "9.000 ₺",
          priceNote: "+ KDV / ay",
          features: [
            "6 gönderi",
            "1 reels",
            "5 story",
            "Öne çıkan hikaye ikonları tasarımı",
            "Instagram profil optimizasyonu",
          ],
        },
        {
          label: "Aylık paket",
          title: "Standart",
          description:
            "Daha sık paylaşım ve planlı bir içerik akışı isteyen markalar için dengeli paket.",
          price: "14.000 ₺",
          priceNote: "+ KDV / ay",
          features: [
            "9 gönderi",
            "3 reels",
            "10 story",
            "İçerik takvimi",
            "Öne çıkan hikaye ikonları tasarımı",
            "Instagram profil optimizasyonu",
          ],
        },
        {
          label: "Aylık paket",
          title: "Premium",
          description:
            "Yoğun içerik üretimi, analiz ve strateji desteği isteyen markalar için kapsamlı paket.",
          price: "19.000 ₺",
          priceNote: "+ KDV / ay",
          features: [
            "12 gönderi",
            "5 reels",
            "15 story",
            "Standart paketteki her şey",
            "Aylık performans raporu ve iyileştirme önerileri",
            "Rakip ve içerik analizi",
            "Aylık 1 online strateji toplantısı",
            "Öncelikli revizyon",
            "Reklam için hazır görsel seti",
            "Reklam yönetimi (reklam bütçesi müşteriye aittir)",
          ],
        },
      ],
    },
    process: {
      eyebrow: "Süreç",
      title: "Sosyal medya yönetiminde nasıl çalışıyoruz",
      items: [
        {
          title: "Tanışma ve brief",
          text: "Markanızı, hedef kitlenizi ve hedeflerinizi dinliyoruz. Profilinizi ve rakiplerinizi kısaca inceliyoruz.",
        },
        {
          title: "İlk 7 gün kurulumu",
          text: "Instagram profilinizi optimize ediyor, öne çıkan hikaye ikonlarınızı tasarlıyoruz. Hesabınız içerik yayınına hazır hale geliyor.",
        },
        {
          title: "İçerik planı",
          text: "Aylık içerik takvimini post, reels ve story dağılımıyla hazırlayıp sizinle paylaşıyoruz.",
        },
        {
          title: "Üretim ve onay",
          text: "Tasarımları ve montajları hazırlıyoruz. Reels'ler sizden gelen ham görüntülerle hazırlanır. Yayın öncesi onayınıza sunuyor, revizeleri uyguluyor, planlanan günlerde paylaşıyoruz.",
        },
        {
          title: "Rapor ve iyileştirme",
          text: "Aylık performans raporunda neyin işe yaradığını gösteriyor, sonraki ay için önerilerimizi paylaşıyoruz.",
        },
      ],
    },
    contact: {
      eyebrow: "Birlikte başlayalım",
      title: "Markanız için doğru sosyal medya paketini seçelim.",
      description:
        "İhtiyaçlarınızı konuşalım, işletmenize uygun paketi ve içerik planını birlikte belirleyelim.",
      action: "İletişime geç",
    },
    faq: {
      eyebrow: "Sosyal Medya Yönetimi",
      title: "Sosyal medya paketleri hakkında merak edilenler.",
      description:
        "Paketler, fiyatlar, içerik onayı ve çalışma şeklimizle ilgili bilmeniz gerekenler.",
      items: [
        {
          question: "Hangi platformlar için hizmet veriyorsunuz?",
          answer:
            "Hazırladığımız içerikleri dilerseniz Instagram dışındaki platformlarda da kullanabilirsiniz. Profil optimizasyonu ve öne çıkan hikaye ikonları Instagram hesabınız için yapılır.",
        },
        {
          question: "Paketler arasındaki fark nedir?",
          answer:
            "Paketler aylıktır ve işletmenizin büyüklüğüne ve içerik ihtiyacına göre seçilir. Başlangıç paketi (6 gönderi, 1 reels, 5 story) düzenli ve sade bir sosyal medya görünümü isteyen küçük işletmeler için uygundur. Standart paket (9 gönderi, 3 reels, 10 story) içerik takvimiyle daha sık paylaşım yapmak isteyen büyüyen işletmelere uygundur. Premium paket (12 gönderi, 5 reels, 15 story) yoğun içerik ihtiyacı olan ve performans takibi, analiz ile reklam desteğini bir arada isteyen işletmeler içindir.",
        },
        {
          question: "Reels için benden ne gerekiyor?",
          answer:
            "Reels içerikleri sizden gelen ham görüntülerle hazırlanır. Biz montaj, altyazı ve müzik tarafını üstleniriz; çekim hizmeti pakete dahil değildir. Çalışma uzaktan yürütülür.",
        },
        {
          question: "İçerikler yayınlanmadan önce onayıma sunuluyor mu?",
          answer:
            "Evet. Tüm içerikler yayın öncesinde onayınıza sunulur, istediğiniz revizeler uygulanır ve içerikler planlanan günlerde paylaşılır. Premium pakette revizeler öncelikli ilerler.",
        },
        {
          question: "Reklam yönetimi pakete dahil mi?",
          answer:
            "Evet, reklam yönetimi Premium pakette yer alır. Reklam bütçesi size aittir ve pakete dahil değildir; Başlangıç ve Standart paketlerde reklam yönetimi bulunmaz.",
        },
        {
          question: "Süreci nasıl başlatırım?",
          answer:
            "İletişim sayfasındaki formu doldurarak ya da paket kartlarındaki teklif al düğmesiyle bize ulaşabilirsiniz. Süreç tanışma ve brief ile başlar, ilk 7 günde hesabınız içerik yayınına hazırlanır.",
        },
      ],
    },
  },
  seoGeo: {
    hero: {
      eyebrow: "SEO ve GEO Paketleri",
      titleLines: ["Markanız aramalarda", "ve yapay zekâda", "doğru anlatılsın."],
      titleHighlight: "doğru",
      titleEmphasis: "yapay zekâda",
      description:
        "Web sitenizi arama motorları ve yapay zekâ cevapları için düzenliyor, yaptığımız işleri raporlarla paylaşıyoruz. İhtiyacınıza uygun paketi seçin.",
      imageAlt:
        "Arama çubuğu, harita konumu, işletme yorumları ve büyüme grafiğini gösteren illüstrasyon",
    },
    intro: {
      eyebrow: "Kısaca",
      title: "SEO ve GEO nedir?",
      text: "SEO, web sitenizin Google gibi arama motorlarında bulunabilir ve anlaşılır olması için yapılan çalışmaların bütünüdür. GEO ise markanızın yapay zekâ destekli cevaplarda doğru ve tutarlı anılması için içeriğin net, yapılandırılmış ve güvenilir hazırlanmasıdır. İkisi birlikte hem arayan kişinin hem de yapay zekâ araçlarının sizi doğru anlamasına yardımcı olur.",
    },
    packages: {
      eyebrow: "Paketler",
      title: "İşletmenize uygun SEO ve GEO paketini seçin.",
      featuredLabel: "Popüler",
      featuresLabel: "Pakete dahil olanlar",
      action: "Teklif al",
      actionLabel: "{title} için teklif al",
      note: "Tüm fiyatlara KDV eklenir. Aylık paketlerde en az 3 aylık çalışma önerilir. Çalışmalar yapılan işler ve raporlar üzerinden ilerler; arama sıralaması veya yapay zekâ cevaplarında yer alma garantisi verilmez.",
      items: [
        {
          label: "Tek seferlik paket",
          title: "Başlangıç",
          description:
            "Teknik ve temel SEO altyapısını bir kez düzenlemek isteyen işletmeler için.",
          price: "6.000 ₺",
          priceNote: "+ KDV · tek seferlik",
          features: [
            "Teknik SEO denetimi ve düzeltmeler",
            "Başlık, meta açıklama ve h1 düzeni",
            "Sitemap ve robots düzenlemesi",
            "Hız ve mobil uyum kontrolü",
            "Yapılandırılmış veri kurulumu",
            "Google Search Console ve Analytics kurulumu",
            "Google İşletme Profili optimizasyonu",
            "Kısa durum raporu",
          ],
        },
        {
          label: "Aylık paket",
          title: "Büyüme",
          description:
            "Düzenli içerik ve GEO çalışmasıyla görünürlüğünü adım adım geliştirmek isteyenler için.",
          price: "4.500 ₺",
          priceNote: "+ KDV / ay",
          features: [
            "Başlangıç kapsamı +",
            "Ayda 4 SEO uyumlu blog yazısı",
            "En fazla 3 temel sayfa için GEO optimizasyonu (ana sayfa, hakkımızda, iletişim gibi)",
            "Yerel SEO ve yorum yönetimi önerileri",
            "Mevcut içeriklerin güncellenmesi",
            "İç link düzeni",
            "Aylık rapor",
          ],
        },
        {
          label: "Aylık paket",
          title: "Atılım",
          description:
            "Daha derin içerik ve güçlü bir strateji isteyen, rekabetin yoğun olduğu işletmeler için.",
          price: "8.000 ₺",
          priceNote: "+ KDV / ay",
          features: [
            "Büyüme kapsamı +",
            "Ayda 8 blog yazısı",
            "Gelişmiş strateji",
            "Gerekirse yeni sayfa oluşturma ve içerik derinliği katma (ayda en fazla 2 yeni sayfa)",
            "Konu kümeleri stratejisi",
            "Rakip boşluk analizi",
            "Dönüşüm odaklı sayfa iyileştirmeleri",
            "Kısa cevap ve SSS blokları ile 10 sayfaya kadar geniş GEO",
            "Aylık strateji görüşmesi",
          ],
        },
        {
          label: "Aylık paket",
          title: "Kapsamlı",
          description:
            "Tüm sitede kapsamlı çalışma, marka takibi ve itibar desteği isteyen işletmeler için.",
          price: "13.000 ₺",
          priceNote: "+ KDV / ay",
          features: [
            "Atılım kapsamı +",
            "Ayda 12 blog yazısı",
            "Tüm sitede GEO optimizasyonu",
            "Yapay zekâ aramalarında marka görünürlüğü takibi",
            "İtibar ve dış kaynak çalışması (dizin ve profil kayıtları, yorum akışı, konuk yazı önerileri)",
            "Çok dilli SEO",
            "Aylık strateji görüşmesi",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "Birlikte başlayalım",
      title: "Markanız için doğru SEO ve GEO paketini seçelim.",
      description:
        "Web sitenizin mevcut durumunu konuşalım, ihtiyacınıza uygun paketi ve çalışma planını birlikte belirleyelim.",
      action: "İletişime geç",
    },
    faq: {
      eyebrow: "SEO ve GEO",
      title: "SEO ve GEO paketleri hakkında merak edilenler.",
      description:
        "Kapsam, süre, onay süreci ve sözleşme düzeniyle ilgili bilmeniz gerekenler.",
      items: [
        {
          question: "SEO ile GEO arasındaki fark nedir?",
          answer:
            "SEO, sitenizin Google gibi arama motorlarında bulunabilir olması için yapılan teknik, içerik ve bağlantı çalışmalarıdır. GEO ise aynı içeriğin yapay zekâ destekli cevap araçlarında markanız hakkında doğru ve tutarlı bilgi verebilmesi için net, yapılandırılmış ve güvenilir hazırlanmasıdır. İkisi birbirini tamamlar; sağlam bir SEO temeli GEO çalışmasını da kolaylaştırır.",
        },
        {
          question: "Çalışmaların etkisi ne kadar sürede görülür?",
          answer:
            "Süre; sitenizin mevcut durumuna, sektörünüzdeki rekabete ve içeriklerin yayına alınma hızına göre değişir. Teknik düzeltmeler kısa sürede tamamlanır, ancak arama motorlarının içerikleri değerlendirmesi genellikle haftalar ve aylar alır. Bu yüzden aylık paketlerde en az 3 aylık çalışma öneriyoruz.",
        },
        {
          question: "Sıralama veya yapay zekâ cevaplarında yer alma garantisi veriyor musunuz?",
          answer:
            "Hayır. Arama sıralamaları ve yapay zekâ cevapları arama motorlarının ve yapay zekâ araçlarının kontrolündedir; bu nedenle sıralama, trafik veya yapay zekâ cevaplarında yer alma garantisi verilmez. Biz yaptığımız işleri ve takip ettiğimiz göstergeleri raporlarla açık biçimde paylaşırız.",
        },
        {
          question: "Blog yazılarını kim onaylar?",
          answer:
            "Yazılar yayından önce onayınıza sunulur. Konu başlıklarını birlikte belirler, taslakları sizinle paylaşır, istediğiniz revizeleri uygular ve onayınızdan sonra yayına alırız. İşletmenize özgü bilgileri doğruluk için sizinle teyit ederiz.",
        },
        {
          question: "Paketler arasında geçiş yapabilir miyim, sözleşme süresi nedir?",
          answer:
            "İhtiyaçlarınız değiştikçe paket geçişi konuşulabilir ve çalışma dönemi başında planlanır. Aylık paketlerde en az 3 aylık çalışma önerilir; sözleşme süresi ve koşulları teklif aşamasında netleştirilir.",
        },
      ],
    },
  },
  faqPage: {
    hero: {
      eyebrow: "SSS",
      title: "Sıkça sorulan sorular",
      description:
        "Süreç, paketler ve çalışma şeklimizle ilgili merak ettiklerinizin cevapları burada.",
    },
    navLabel: "Soru kategorileri",
    categories: {
      egenhub: "eGenHub",
      services: "Hizmetler",
      websites: "Web Tasarım",
      socialMedia: "Sosyal Medya",
      seoGeo: "SEO-GEO",
      about: "Hakkımızda",
      contact: "İletişim",
    },
  },
  packagesPage: {
    faq: {
      eyebrow: "Paketler",
      title: "Paketler hakkında merak edilenler.",
      description:
        "Paket seçimi, kapsam ve projeye özel teklifler hakkında bilmeniz gerekenler.",
      items: [
        {
          question: "Kaç çeşit paketiniz var ve nelerdir?",
          answer:
            "Üç paket grubumuz var: Web Tasarım, Sosyal Medya Yönetimi ve SEO ve GEO. Her grubun kendi sayfasında birden fazla paket seçeneği ve fiyatları yer alır.",
        },
        {
          question: "Paketler arasında nasıl seçim yapmalıyım?",
          answer:
            "Seçim ihtiyacınıza bağlıdır: yeni bir web sitesine mi, düzenli sosyal medya yönetimine mi, yoksa arama motoru ve yapay zekâ görünürlüğüne mi öncelik veriyorsunuz? Her paket sayfasında kapsamı inceleyebilir, emin değilseniz bize ulaşarak doğru paketi birlikte belirleyebiliriz.",
        },
        {
          question: "Paketleri birlikte (bütünleşik) alabilir miyim?",
          answer:
            "Evet. Web tasarım, sosyal medya yönetimi ve SEO-GEO paketlerini tek başına ya da birlikte planlayabilirsiniz; markanızın ihtiyacına göre bütünleşik bir çözüm oluşturuyoruz.",
        },
        {
          question: "Fiyatlara neler dahil?",
          answer:
            "Her paketin kapsamı kendi sayfasında (Web Tasarım, Sosyal Medya, SEO ve GEO) detaylı olarak listelenir. Örneğin web sitesi paketlerinde hosting, SSL sertifikası, mobil uyumlu tasarım ve temel SEO gibi teknik altyapı dahildir; sosyal medya paketleri aylıktır ve belirli sayıda gönderi, reels ve story içerir.",
        },
        {
          question: "Paketler dışında projeye özel teklif alabilir miyim?",
          answer:
            "Evet. Özel bir projeniz varsa görüşebiliriz; ihtiyacınızı birlikte netleştirip size özel bir teklif hazırlayalım.",
        },
      ],
    },
  },
  about: {
    faq: {
      eyebrow: "Sıkça Sorulan Sorular",
      title: "eGenHub hakkında merak edilenler",
      description:
        "Ajansımız ve çalışma şeklimiz hakkında en çok sorulan soruların kısa yanıtları.",
      items: [
        {
          question: "eGenHub kimdir, ne yapar?",
          answer:
            "eGenHub, çok uluslu şirketlerde edinilen deneyimi Türkiye'ye taşıyan bir dijital ajanstır. Web tasarım, sosyal medya, SEO ve haritalar gibi çözümleri tek strateji altında sunuyoruz.",
        },
        {
          question: "Yurt dışı deneyiminiz işime nasıl fayda sağlar?",
          answer:
            "Amerika, Avrupa, Peru, Mısır ve Filipinler'de birçok dilde destek veren ekiplerde çalıştık. Bu deneyimi, müşteri davranışını doğru okuyan bir stratejiye dönüştürüyoruz.",
        },
        {
          question: "Hangi sektörlerle çalışıyorsunuz?",
          answer:
            "20'den fazla sektörde, 150'den fazla projede deneyim kazandık. Her işletmenin ihtiyacı farklı olduğu için çözümü sektörünüze ve hedefinize göre şekillendiriyoruz.",
        },
        {
          question: "Entegre dijital çözüm ne demek?",
          answer:
            "İşletmenizin yalnızca bir tarafını güçlendirmek yerine onu dijital dünyaya bütünüyle bağlamak demektir. Web siteniz, SEO, sosyal medya ve haritalar aynı mesajı anlattığında işletmeniz hem bulunur hem akılda kalır.",
        },
        {
          question: "eGenHub'ı diğer ajanslardan ayıran nedir?",
          answer:
            "Müşteri davranışı odağıyla başlıyor, uzman ekiple çalışıyor ve çalışmalarımızı varsayımlara değil veriye endeksliyoruz. Çözümü de işletmenizin zamanı ve bütçesiyle uyumlu bir yolda kuruyoruz.",
        },
      ],
    },
    cta: {
      eyebrow: "Birlikte başlayalım",
      title: "Deneyimi markanızın dijital büyümesine birlikte taşıyalım.",
      description:
        "İhtiyaçlarınızı konuşalım; işletmenize uygun entegre dijital stratejiyi birlikte planlayalım.",
      action: "İletişime geç",
    },
    vision: {
      eyebrow: "Vizyon ve Misyon",
      items: [
        {
          label: "Vizyonumuz",
          lead: [
            {
              text: "Dünyanın deneyimini, her ölçekten işletmenin dijital büyümesine taşımak.",
            },
          ],
          text: "Deneyimi sadece büyük markalara değil, her işletmeye ulaştırmak istiyoruz.",
        },
        {
          label: "Misyonumuz",
          lead: [
            { text: "Her ölçekten işletmenin dijital varlığını " },
            { text: "entegre bir stratejiyle", tone: "highlight" },
            { text: " kurup büyütüyoruz." },
          ],
          text: "Sadece Instagram'da hoş görünmek yetmez; SEO, sosyal medya ve haritalar aynı mesajı anlattığında işletme gerçekten bulunur ve akılda kalır.",
        },
      ],
    },
    why: {
      eyebrow: "Neden Biz",
      lead: "Farkımız sahada oluşumuz.",
      items: [
        {
          title: "Müşteri Davranışı Odağı",
          text: "Gerçek müşterilerin davranışlarına ulaşarak sürece başlarız.",
        },
        {
          title: "Uzman Ekip",
          text: "Deneyimli yazılımcı, pazarlamacı, tasarımcı, grafikerler.",
        },
        {
          title: "Verisel Büyüme",
          text: "Çalışmalarımızı varsayımlara değil veriye endeksleriz.",
        },
        {
          title: "İşletmeye Uygun Çözüm",
          text: "Değerli vakti ve bütçeyi işletmeyle uyumlu yolda değerlendiririz.",
        },
      ],
    },
    who: {
      eyebrow: "Biz Kimiz",
      lead: "Dünyanın zenginliklerini Türkiye'de sunuyoruz.",
      paragraphs: [
        "Amerika, Avrupa, Peru, Mısır, Filipinler bölgelerinde İngilizce, Türkçe, Fransızca, Almanca, İtalyanca, Arapça dillerinde destek veren ekiplerdeki çalışmalarımızı Türkiye'ye taşıdık.",
        "Halen çok kültürlü hizmetlerimizle dünyanın farklı bölgelerine destek veriyoruz.",
      ],
      founder: {
        quote:
          "Bir işletmenin sunduğu değerleri müşterilerine ulaştırabilmesi için önce işletmeyi içselleştirmek sonra müşterinin hayatını yaşamak gerekir. Ancak bu sayede doğru kurguyla başarılı kampanyalar tasarlayabiliriz.",
        initials: "LO",
        name: "A. Leo OLSEN",
        role: "Kurucu",
      },
    },
    hero: {
      eyebrow: "Hakkımızda",
      titleParts: [
        { text: "Çok uluslu deneyimi" },
        { text: "büyümeye", tone: "highlight" },
        { text: "dönüştürüyoruz.", tone: "emphasis" },
      ],
      description:
        "Çok uluslu şirketlerde edindiğimiz deneyimi, markanızın hedeflerine uygun bir dijital stratejiyle birleştiriyoruz. Web tasarımından sosyal medyaya tüm çözümleri tek çatı altında sunuyoruz.",
      primaryAction: "İletişime Geçin",
      secondaryAction: "Hizmetlerimiz",
      imageAlt:
        "Hedefe giden yolu ve büyümeyi anlatan illüstrasyon: hedef tahtası, yükselen grafik ve bayrak",
      statsLabel: "Rakamlarla eGenHub",
      stats: [
        { value: "150+", label: "Proje Deneyimi" },
        { value: "20+", label: "Farklı Sektör" },
        { value: "360°", label: "Dijital Çözüm" },
      ],
    },
  },
  services: {
    hero: {
      eyebrow: "Hizmetler",
      titleLines: ["Markanızı büyüten", "dijital hizmetler,", "tek ekipte."],
      titleHighlight: "büyüten",
      titleEmphasis: "Markanızı",
      description:
        "Web sitesinden pazaryeri mağazasına, SEO'dan sosyal medyaya, çekimden marka stratejisine kadar markanızın dijitaldeki ihtiyaçlarını tek ekiple planlıyor ve yönetiyoruz.",
      indexLabel: "Hizmet listesi",
      scrollPrevious: "Önceki hizmetler",
      scrollNext: "Sonraki hizmetler",
    },
    benefits: [
      {
        title: "Tek Ekip",
        text: "Strateji, tasarım ve teknoloji aynı çatı altında.",
      },
      {
        title: "Markaya Özel",
        text: "Her çalışma markanızın hedeflerine göre şekillenir.",
      },
      {
        title: "Bütünleşik Süreç",
        text: "Hizmetler ayrı ayrı ya da birlikte planlanabilir.",
      },
    ],
    list: {
      eyebrow: "Neler yapıyoruz",
      title: "İhtiyacınız olan hizmeti seçin.",
      description:
        "Dokuz hizmet alanının her birini tek başına alabilir ya da bütünleşik bir dijital çözümde birleştirebilirsiniz.",
      featuresLabel: "Kapsamda",
      action: "Teklif al",
      actionLabel: "{title} için teklif al",
      packagesAction: "Paketleri incele",
      packagesActionLabel: "{title} paketlerini incele",
      imageAlt: "{title} hizmetini anlatan illüstrasyon",
      items: [
        {
          slug: "web-design",
          label: "Web",
          title: "Web Tasarım ve Geliştirme",
          shortTitle: "Web Tasarım",
          description:
            "Markanıza özel, hızlı, mobil uyumlu ve arama motorlarına hazır web siteleri tasarlayıp geliştiriyoruz.",
          features: [
            "Kullanıcı odaklı arayüz tasarımı",
            "Mobil uyumlu ve hızlı altyapı",
            "İçerik yönetim paneli",
            "Temel SEO yapılandırması",
          ],
        },
        {
          slug: "social-media",
          label: "Topluluk",
          title: "Sosyal Medya Yönetimi",
          shortTitle: "Sosyal Medya",
          description:
            "Markanızın sosyal medya hesaplarını strateji, içerik planı ve düzenli paylaşımla yönetiyoruz.",
          features: [
            "Platforma uygun içerik stratejisi",
            "Aylık içerik takvimi",
            "Paylaşım ve hesap yönetimi",
            "Performans raporlaması",
          ],
        },
        {
          slug: "e-commerce",
          label: "Online satış",
          title: "E-Ticaret Kurulumu",
          shortTitle: "E-Ticaret",
          description:
            "Kendi e-ticaret sitenizi kuruyor; n11, Hepsiburada, Trendyol, PTTAVM ve Pazarama gibi pazaryerlerinde mağazanızı açıp yönetiyoruz.",
          features: [
            "E-ticaret sitesi kurulumu",
            "Pazaryeri mağaza açılışı",
            "Ürün listeleme ve içerik düzeni",
            "Mağaza yönetimi ve takibi",
          ],
        },
        {
          slug: "seo-geo",
          label: "Görünürlük",
          title: "SEO ve GEO",
          shortTitle: "SEO ve GEO",
          description:
            "Sitenizi arama motorlarında ve yapay zekâ destekli arama sonuçlarında daha görünür ve anlaşılır hâle getiriyoruz.",
          features: [
            "Teknik SEO analizi ve iyileştirme",
            "Anahtar kelime ve içerik planı",
            "Yapılandırılmış veri",
            "Yapay zekâ aramaları için içerik düzeni",
          ],
        },
        {
          slug: "content-production",
          label: "İçerik",
          title: "İçerik Üretimi",
          shortTitle: "İçerik",
          description:
            "Markanızın sesine uygun metinler, grafikler ve sosyal medya tasarımları üretiyoruz.",
          features: [
            "Web ve sosyal medya metinleri",
            "Grafik tasarım",
            "Sosyal medya gönderi tasarımları",
            "Marka diline uygun içerik",
          ],
        },
        {
          slug: "advertising",
          label: "Reklam",
          title: "Reklam Yönetimi",
          shortTitle: "Reklam",
          description:
            "Sosyal medya reklamlarını ve Google Ads kampanyalarını hedefinize göre kuruyor, izliyor ve iyileştiriyoruz.",
          features: [
            "Sosyal medya reklamcılığı",
            "Google Ads kampanyaları",
            "Hedef kitle ve bütçe planlama",
            "Kampanya takibi ve raporlama",
          ],
        },
        {
          slug: "photo-video",
          label: "Prodüksiyon",
          title: "Fotoğraf ve Tanıtım Filmi Çekimi",
          shortTitle: "Fotoğraf ve Video",
          description:
            "Ürün, mekân ve marka çekimlerinden drone görüntülerine, kurgusu tamamlanmış tanıtım filmlerine kadar görsel içerik üretiyoruz.",
          features: [
            "Ürün ve mekân fotoğrafçılığı",
            "Tanıtım filmi çekimi",
            "Drone çekimi",
            "Kurgu ve son düzenleme",
          ],
        },
        {
          slug: "brand-identity",
          label: "Kimlik",
          title: "Marka Kimliği",
          shortTitle: "Marka Kimliği",
          description:
            "Logodan kurumsal kimliğe, markanızın her yerde tutarlı ve tanınır görünmesini sağlayan görsel sistemi tasarlıyoruz.",
          features: [
            "Logo tasarımı",
            "Renk ve tipografi sistemi",
            "Kurumsal kimlik uygulamaları",
            "Marka kullanım kılavuzu",
          ],
        },
        {
          slug: "brand-strategy",
          label: "Strateji",
          title: "Marka Danışmanlığı ve Strateji",
          shortTitle: "Marka Stratejisi",
          description:
            "Markanızın konumunu, hedef kitlesini ve iletişim dilini netleştirerek dijitaldeki yol haritasını birlikte çiziyoruz.",
          features: [
            "Marka ve pazar analizi",
            "Konumlandırma ve hedef kitle",
            "İletişim dili ve mesaj",
            "Dijital yol haritası",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "Birlikte başlayalım",
      title: "Markanız için doğru hizmetleri birlikte belirleyelim.",
      description:
        "İhtiyaçlarınızı konuşalım; hangi hizmetlerin markanıza en çok katkı sağlayacağını birlikte planlayalım.",
      action: "İletişime geç",
    },
    faq: {
      eyebrow: "Hizmetler",
      title: "Hizmetlerimiz hakkında merak edilenler.",
      description:
        "Kapsam, pazaryerleri, SEO ve GEO, çekimler ve fiyatlandırma hakkında bilmeniz gerekenler.",
      items: [
        {
          question: "Hangi hizmetleri sunuyorsunuz?",
          answer:
            "Web tasarım ve geliştirme, e-ticaret kurulumu, SEO ve GEO, sosyal medya yönetimi, içerik üretimi, reklam yönetimi, fotoğraf ve tanıtım filmi çekimi, marka kimliği ile marka danışmanlığı ve strateji hizmetleri sunuyoruz.",
        },
        {
          question: "Hizmetleri ayrı ayrı alabilir miyim?",
          answer:
            "Evet. Her hizmeti tek başına alabilir ya da birkaç hizmeti bütünleşik bir dijital çözümde birleştirebilirsiniz. Kapsamı ihtiyaçlarınıza göre birlikte belirliyoruz.",
        },
        {
          question: "Hangi pazaryerlerinde mağaza kurulumu yapıyorsunuz?",
          answer:
            "n11, Hepsiburada, Trendyol, PTTAVM ve Pazarama gibi pazaryerlerinde mağaza kurulumu ve yönetimi yapıyoruz. Dilerseniz kendi e-ticaret sitenizi de kurup pazaryeri mağazalarınızla birlikte planlayabiliriz.",
        },
        {
          question: "SEO ile GEO arasındaki fark nedir?",
          answer:
            "SEO, sitenizin Google gibi arama motorlarında daha görünür olmasını hedefler. GEO ise içeriğinizin yapay zekâ destekli arama ve asistan yanıtlarında doğru anlaşılmasına ve kaynak olarak gösterilebilmesine odaklanır. İki çalışmayı birlikte planlıyoruz; hiçbir arama motorunda veya yapay zekâ aracında belirli bir sıralama garanti edilemez.",
        },
        {
          question: "Fotoğraf ve video çekimlerine drone ve kurgu dahil mi?",
          answer:
            "İhtiyaca göre drone çekimi ve kurgu, çekim kapsamına eklenebilir. Drone çekimleri, çekim yapılacak yerin izin koşullarına uygun şekilde planlanır.",
        },
        {
          question: "Fiyatlandırma nasıl belirleniyor?",
          answer:
            "Her markanın ihtiyacı farklı olduğu için fiyatlandırmayı kapsam özelinde yapıyoruz. Seçilen hizmetler, iş hacmi ve süreklilik değerlendirilerek teklif hazırlıyor, kapsamı ve maliyeti şeffaf biçimde paylaşıyoruz.",
        },
      ],
    },
  },
  contact: {
    hero: {
      eyebrow: "İletişim",
      titleLines: ["Bir fikirle başlayın,", "gerisini birlikte kuralım."],
      titleHighlight: "birlikte",
      titleEmphasis: "fikirle",
      description:
        "Markanız, web siteniz ya da yeni bir kampanyanız için aklınızdakileri paylaşın. Formu doldurun, arayın ya da WhatsApp'tan yazın; ihtiyacınıza en uygun yolu birlikte belirleyelim.",
    },
    info: {
      eyebrow: "Bize ulaşın",
      title: "İletişim bilgileri",
      description: "Size en kolay gelen kanaldan bize ulaşabilirsiniz.",
      addressLabel: "Adres",
      phoneLabel: "Telefon",
      emailLabel: "E-posta",
      addressNote: "Ziyaretler yalnızca randevuyla gerçekleşir.",
      copyLabel: "{label} bilgisini kopyala",
      copied: "{label} panoya kopyalandı",
      whatsapp: {
        eyebrow: "Hızlı iletişim",
        title: "WhatsApp'tan yazın",
        text: "Kısa bir sorunuz mu var? Mesajınızı doğrudan WhatsApp üzerinden iletebilirsiniz.",
        action: "WhatsApp'ta yazışmaya başla",
        actionLabel: "WhatsApp'ta yazışmaya başla, yeni sekmede açılır",
        message: "Merhaba eGenHub, web sitenizden ulaşıyorum.",
      },
    },
    form: {
      eyebrow: "Talep formu",
      title: "Talebinizi iletin",
      description:
        "Online görüşmeyi herkes talep edebilir, ziyaret yalnızca İzmir içindir. Tercih ettiğiniz günü yazın, kesin saati sizinle konuşarak belirleyelim. Fiyat için kısa bir teklif talebi de bırakabilirsiniz.",
      channel: {
        legend: "Talebiniz nedir?",
        intro:
          "Online görüşmeyi herkes talep edebilir. Ziyaret talebi yalnızca İzmir içindir. Fiyat için Teklif Al seçeneğini kullanın.",
        visit: {
          title: "Ziyaret Talep Et",
          description: "Yalnızca İzmir içi. Sizi ziyaret edelim.",
          info: "Yalnızca İzmir içi: ofisimize gelmeniz gerekmez, biz size geliriz.",
        },
        online: {
          title: "Online Görüşme Talep Et",
          description: "Herkes için. Google Meet, telefon veya WhatsApp.",
          info: "Her yerden: Google Meet, telefon veya WhatsApp ile görüşürüz.",
        },
        quote: {
          title: "Teklif Al",
          description: "Kısa bir formla fiyat teklifi isteyin.",
          info: "Mesajınızı bırakın, size teklifle dönüş yapalım.",
        },
      },
      visit: {
        legend: "Ziyaret bilgileri",
        districtLabel: "İlçe",
        districtPlaceholder: "İlçe seçin",
        addressLabel: "Adres notu",
        addressPlaceholder: "Mahalle, cadde veya işletme adı",
        addressHint: "Ziyaret için kesin adresi görüşmede netleştiririz.",
      },
      online: {
        legend: "Görüşme platformu",
        platforms: {
          meet: "Google Meet",
          phone: "Telefon",
          whatsapp: "WhatsApp",
        },
      },
      schedule: {
        legend: "Tercih ettiğiniz zaman",
        dateLabel: "Tercih edilen gün",
        dateHint: "Geçmiş tarih seçilemez.",
        periodLegend: "Zaman dilimi",
        periods: { morning: "Sabah", noon: "Öğle", evening: "Akşam" },
        note: "Kesin saati size e-posta veya telefonla dönüş yaparak onaylayacağız.",
      },
      quote: {
        serviceLabel: "İlgilendiğiniz hizmet",
        servicePlaceholder: "Hizmet seçin",
        services: {
          other: "Diğer",
        },
        noteLabel: "Mesajınız",
        notePlaceholder: "İhtiyacınızı bir iki cümleyle yazın.",
        noteHint: "İsteğe bağlı, en fazla {max} karakter.",
        successText: "Talebinizi aldık. Size e-posta veya telefonla teklifle dönüş yapacağız.",
      },
      detailsLegend: "Bilgileriniz ve mesajınız",
      fields: {
        name: { label: "Ad soyad", placeholder: "Adınız ve soyadınız" },
        phone: {
          label: "Telefon",
          placeholder: "+90 5xx xxx xx xx",
          hint: "Türkiye veya uluslararası formatta yazabilirsiniz.",
        },
        email: { label: "E-posta", placeholder: "ornek@firma.com" },
        business: { label: "İşletme adı", placeholder: "Şirketinizin veya markanızın adı" },
        sector: { label: "Sektör", placeholder: "Örneğin turizm, sağlık, e-ticaret" },
        message: {
          label: "Mesajınız",
          placeholder:
            "Projenizden, hedeflerinizden ve görüşmede konuşmak istediklerinizden kısaca bahsedin.",
          hint: "En az {min}, en fazla {max} karakter.",
          counter: "{count} / {max}",
        },
      },
      optional: "İsteğe bağlı",
      consent: {
        label:
          "Kişisel verilerimin, talebime yanıt verilmesi amacıyla KVKK kapsamında işlenmesine açık rıza veriyorum.",
        summaryTitle: "Aydınlatma metni özeti",
        summary:
          "Formda paylaştığınız ad soyad, telefon, e-posta, işletme adı, sektör, ilçe, adres notu, tercih ettiğiniz gün ve mesaj bilgileriniz, 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında yalnızca talebinizi değerlendirmek ve sizinle iletişime geçmek amacıyla işlenir. Bu bilgiler başka bir amaçla kullanılmaz. Kanunun 11. maddesindeki haklarınız için {email} adresine yazabilirsiniz.",
        linkLabel: "Gizlilik politikasını oku",
      },
      honeypot: "Bu alanı boş bırakın",
      submit: "Talebi gönder",
      sending: "Gönderiliyor",
      errors: {
        required: "Bu alan zorunludur.",
        channel: "Ziyaret veya online görüşme seçeneklerinden birini seçin.",
        district: "Listeden bir ilçe seçin.",
        platform: "Bir görüşme platformu seçin.",
        service: "Listeden bir hizmet seçin.",
        date: "Geçerli bir tarih seçin.",
        datePast: "Geçmiş bir tarih seçilemez.",
        dateFar: "Lütfen daha yakın bir tarih seçin.",
        period: "Listeden bir zaman dilimi seçin.",
        name: "Lütfen adınızı ve soyadınızı yazın.",
        phone: "Geçerli bir telefon numarası yazın, örneğin +90 532 123 45 67.",
        email: "Geçerli bir e-posta adresi yazın, örneğin ad@firma.com.",
        messageShort: "Mesajınız en az {min} karakter olmalı.",
        messageLong: "Mesajınız en fazla {max} karakter olabilir.",
        tooLong: "Bu alan çok uzun.",
        consent: "Göndermek için açık rıza onayı gereklidir.",
        server:
          "Talebiniz şu anda gönderilemedi. Girdikleriniz korunuyor, lütfen biraz sonra tekrar deneyin.",
        rateLimited:
          "Kısa sürede çok fazla deneme yapıldı. Lütfen birkaç dakika sonra tekrar deneyin.",
        invalid: "Form gönderilemedi. Lütfen alanları kontrol edip tekrar deneyin.",
        unavailable:
          "Form şu anda kullanılamıyor. Lütfen bizi telefonla ya da e-posta ile arayın.",
      },
      success: {
        title: "Talebiniz bize ulaştı, teşekkürler",
        text: "Kesin saati onaylayıp size e-posta veya telefonla dönüş yapacağız.",
        again: "Yeni talep gönder",
      },
    },
    faq: {
      eyebrow: "İletişim",
      title: "İletişim hakkında merak edilenler.",
      description:
        "Bize nasıl ulaşabileceğiniz ve formun nasıl çalıştığı hakkında bilmeniz gerekenler.",
      items: [
        {
          question: "Size hangi kanallardan ulaşabilirim?",
          answer:
            "Bu sayfadaki formu doldurabilir, {phone} numarasını arayabilir, aynı numaraya WhatsApp'tan yazabilir ya da {email} adresine e-posta gönderebilirsiniz.",
        },
        {
          question: "Ofisiniz nerede?",
          answer:
            "Ofisimiz {address} adresinde. Ziyaretler yalnızca randevuyla gerçekleşir; İzmir içindeyseniz formdan ziyaret talep edebilirsiniz.",
        },
        {
          question: "Formda hangi bilgileri paylaşmam gerekiyor?",
          answer:
            "Talep türünü, ad soyad, telefon, e-posta, işletme adı ve sektör paylaşmanız yeterli. Teklif için ilgilendiğiniz hizmet ve isteğe bağlı mesaj, görüşme için mesaj ve tercih ettiğiniz gün istenir. Ziyaret için ilçe, online görüşme için platform seçilir; tercih ettiğiniz gün ve zaman dilimi isteğe bağlıdır.",
        },
        {
          question: "Ziyaret mi online görüşme mi talep etmeliyim?",
          answer:
            "Online görüşmeyi İzmir içi ve dışı herkes talep edebilir; Google Meet, telefon veya WhatsApp üzerinden görüşürüz. Ziyaret talebi yalnızca İzmir içindir; ziyaret seçerseniz ilçenizi belirtmeniz yeterli. Yalnızca fiyat öğrenmek istiyorsanız Teklif Al seçeneğiyle kısa bir form doldurmanız yeterli.",
        },
        {
          question: "Görüşme saatini nasıl belirliyoruz?",
          answer:
            "Formda tercih ettiğiniz günü ve sabah, öğle ya da akşam zaman dilimini seçersiniz. Kesin saati size e-posta veya telefonla dönüş yaparak onaylarız.",
        },
        {
          question: "Formda paylaştığım bilgiler nasıl kullanılıyor?",
          answer:
            "Bilgileriniz, KVKK kapsamında verdiğiniz açık rızaya dayanarak yalnızca talebinizi değerlendirmek ve sizinle iletişime geçmek için kullanılır.",
        },
      ],
    },
  },
  notFound: {
    eyebrow: "Hata 404",
    title: "Aradığınız sayfayı bulamadık",
    description:
      "Sayfa taşınmış, adı değişmiş ya da hiç var olmamış olabilir. Ana sayfaya dönebilir veya bizimle iletişime geçebilirsiniz.",
    home: "Ana sayfaya dön",
    contact: "İletişim",
    metaTitle: "Sayfa bulunamadı | eGenHub",
  },
};
