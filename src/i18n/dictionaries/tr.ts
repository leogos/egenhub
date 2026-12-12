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
    menuItems: [
      { number: "01", label: "Stüdyo" },
      { number: "02", label: "Neler Yapıyoruz" },
      { number: "03", label: "Seçili İşler" },
      { number: "04", label: "İletişim", route: "/contact" },
    ],
  },
  floatingBar: {
    navigationLabel: "Hızlı iletişim",
    phoneLabel: "Bizi arayın",
    whatsappLabel: "WhatsApp ile yazın",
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
    action: "Projeleri Keşfet",
  },
  work: {
    heading: "Hizmetler",
    description:
      "eGenHub olarak web tasarımı, marka ve kimlik dizaynı, sosyal medya yönetimi gibi alanlarda markanıza özel çözümler sunuyoruz.",
    projects: [
      {
        title: "Web Tasarımı & Geliştirme",
        description:
          "Markaların ihtiyaçlarına uygun, kullanıcı odaklı ve performans odaklı web siteleri tasarlayıp geliştiriyoruz.",
      },
      {
        title: "Marka ve Kimlik Tasarımı",
        description:
          "Oluşturulan anlamlı görsel kimliklerle tutarlı ve tanınabilir dijital varlık yaratıyoruz.",
      },
      {
        title: "Sosyal Medya Yönetimi",
        description:
          "Markaların sosyal medya platformlarında etkili içerik stratejileri geliştiriyor ve uyguluyoruz.",
      },
      {
        title: "Etkileşimli Deneyimler",
        description:
          "Markaların dijital dünyada öne çıkmasını sağlayan yaratıcı ve etkili etkileşimli deneyimler tasarlıyoruz.",
      },
    ],
    exploreProject: "{title} hizmetini incele",
    allProjects: "Tüm Projeleri Keşfet",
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
          "Her projenin kapsamı ve ihtiyaçları farklı olduğu için fiyatlandırmayı proje özelinde yapıyoruz. Sayfa sayısı, tasarım gereksinimleri, özel işlevler, CMS entegrasyonu ve içerik ihtiyaçları değerlendirilerek teklif hazırlanıyor. Önce ihtiyaçlarınızı netleştiriyor, ardından kapsamı ve maliyeti şeffaf biçimde paylaşıyoruz.",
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
          "Web tasarımı ve geliştirme, marka ve görsel kimlik tasarımı, sosyal medya yönetimi ve etkileşimli dijital deneyimler alanlarında çalışıyoruz. Projenizin ihtiyacına göre bu hizmetleri tek başına veya bütünleşik bir dijital çözüm olarak sunabiliyoruz.",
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
      featuredLabel: "Öne çıkan",
      featuresLabel: "Pakete dahil olanlar",
      action: "Teklif al",
      actionLabel: "{title} için teklif al",
      items: [
        {
          label: "Hızlı başlangıç",
          title: "One Page Web Sitesi",
          description:
            "Tüm önemli bilgilerinizi tek bir akıcı sayfada sunan etkili bir dijital vitrin.",
          price: "9.999 ₺",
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
          price: "12.000 ₺",
          priceNote: "+ KDV",
          features: [
            "One Page tasarım",
            "QR menü veya ürün ve hizmet listesi",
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
          price: "16.000 ₺",
          priceNote: "+ KDV",
          features: [
            "Size özel tasarım",
            "Çok sayfalı yapı",
            "Gelişmiş SEO, SEO araştırmasıyla",
            "Blog altyapısı",
            "İçerik ve görsel yerleşimi",
          ],
        },
        {
          label: "Uzmanlık alanları",
          title: "Uzman Web Sitesi",
          description:
            "Avukat, doktor, klinik, diş hekimi ve psikologlar için uzmanlığınızı ve hizmet alanlarınızı net anlatan bir web sitesi.",
          price: "19.000 ₺",
          priceNote: "+ KDV",
          features: [
            "Uzman profil ve uzmanlık alanı sayfaları",
            "Gelişmiş SEO ve SEO araştırması",
            "5 onaylı blog yazısı, onayınızla yayınlanır",
            "Yerel SEO ve Google İşletme Profili kurulumu",
            "Randevu veya ön görüşme formu",
            "WhatsApp ve Google Haritalar",
            "KVKK ve mevzuata uygun içerik düzeni",
          ],
        },
        {
          label: "Sınırları kaldırın",
          title: "Özel Tasarım Web Sitesi",
          description:
            "İhtiyaçlarınıza ve marka kimliğinize özel, özgün bir dijital deneyim.",
          price: "26.000 ₺",
          priceNote: "+ KDV",
          features: [
            "Özgün arayüz tasarımı",
            "Gelişmiş animasyonlar",
            "11 sayfaya kadar",
            "Gelişmiş SEO",
            "Blog altyapısı",
            "Özel fonksiyon ve entegrasyonlar",
            "Ölçeklenebilir altyapı",
          ],
        },
        {
          label: "Online satış",
          title: "E-Ticaret Web Sitesi",
          description:
            "Ürünlerinizi çevrimiçi ortamda sergileyin, yönetin ve satışa dönüştürün.",
          price: "İhtiyaca özel fiyat",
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
        "İlk yıl ücretsiz alan adı",
        "Hosting (ilk yıl)",
        "SSL sertifikası",
        "Mobil uyumlu tasarım",
        "Hız optimizasyonu",
        "Google Analytics ve Search Console kurulumu",
        "Kurumsal e-posta",
        "KVKK ve çerez metinleri",
        "Yedekleme ve güvenlik",
      ],
      note: "Alan adı ve hosting ilk yıl dahildir; sonraki yıllarda yenileme müşteriye aittir.",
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
            "One Page, Esnaf, Tanıtım, Uzman, Özel Tasarım ve E-Ticaret olmak üzere altı web sitesi paketi sunuyoruz. İster hızlı bir başlangıç ister tamamen özel bir dijital deneyim; doğru çözümü birlikte belirleyelim.",
        },
        {
          question: "Web siteleri mobil uyumlu mu?",
          answer:
            "Evet. Mobil uyumlu tasarım tüm paketlere dahildir.",
        },
        {
          question: "Paketlerde SEO çalışması var mı?",
          answer:
            "One Page ve Esnaf paketlerinde temel SEO ayarları yer alır. Tanıtım, Uzman, Özel Tasarım ve E-Ticaret paketlerinde gelişmiş SEO bulunur; Tanıtım ve Uzman paketlerinde SEO araştırması da yapılır.",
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
      directions: "Yol tarifi al",
      directionsLabel: "Yol tarifi al, Google Haritalar yeni sekmede açılır",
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
      eyebrow: "Proje formu",
      title: "Projenizi anlatın",
      description:
        "Üç kısa adımda ihtiyacınızı bize iletin. Sayfayı yenileseniz bile girdikleriniz bu sekmede korunur, gönderdiğinizde silinir.",
      stepsLabel: "Form adımları",
      stepLabel: "Adım {current} / {total}",
      steps: ["İhtiyacınız", "Bilgileriniz", "Mesajınız"],
      stepHints: [
        "Size hangi konularda destek olabileceğimizi seçin.",
        "Size nasıl ulaşacağımızı bilelim.",
        "Projenizden kısaca bahsedin ve onayınızı verin.",
      ],
      services: {
        legend: "Neye ihtiyacınız var?",
        hint: "Birden fazla hizmet seçebilirsiniz.",
        none: "Hiçbiri / henüz emin değilim",
      },
      fields: {
        name: { label: "Ad soyad", placeholder: "Adınız ve soyadınız" },
        phone: {
          label: "Telefon",
          placeholder: "+90 5xx xxx xx xx",
          hint: "Türkiye veya uluslararası formatta yazabilirsiniz.",
        },
        email: { label: "E-posta", placeholder: "ornek@firma.com" },
        sector: {
          label: "Sektör",
          placeholder: "Sektör seçin",
          options: {
            ecommerce: "E-ticaret ve perakende",
            health: "Sağlık",
            tourism: "Turizm ve otelcilik",
            construction: "İnşaat ve gayrimenkul",
            education: "Eğitim",
            food: "Gıda ve restoran",
            technology: "Teknoloji ve yazılım",
            manufacturing: "Üretim ve sanayi",
            other: "Diğer",
          },
        },
        message: {
          label: "Mesajınız",
          placeholder:
            "Projenizden, hedeflerinizden ve zaman planınızdan kısaca bahsedin.",
          hint: "En az {min}, en fazla {max} karakter.",
          counter: "{count} / {max}",
        },
      },
      optional: "İsteğe bağlı",
      required: "Zorunlu",
      consent: {
        label:
          "Kişisel verilerimin, talebime yanıt verilmesi amacıyla KVKK kapsamında işlenmesine açık rıza veriyorum.",
        summaryTitle: "Aydınlatma metni özeti",
        summary:
          "Formda paylaştığınız ad soyad, telefon, e-posta, sektör ve mesaj bilgileriniz, 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında yalnızca talebinizi değerlendirmek ve sizinle iletişime geçmek amacıyla işlenir. Bu bilgiler başka bir amaçla kullanılmaz. Kanunun 11. maddesindeki haklarınız için {email} adresine yazabilirsiniz.",
      },
      honeypot: "Bu alanı boş bırakın",
      next: "Devam",
      back: "Geri",
      submit: "Gönder",
      sending: "Gönderiliyor",
      errors: {
        required: "Bu alan zorunludur.",
        name: "Lütfen adınızı ve soyadınızı yazın.",
        phone: "Geçerli bir telefon numarası yazın, örneğin +90 532 123 45 67.",
        email: "Geçerli bir e-posta adresi yazın, örneğin ad@firma.com.",
        services: "En az bir seçenek işaretleyin.",
        sector: "Listeden bir sektör seçin.",
        messageShort: "Mesajınız en az {min} karakter olmalı.",
        messageLong: "Mesajınız en fazla {max} karakter olabilir.",
        tooLong: "Bu alan çok uzun.",
        consent: "Göndermek için açık rıza onayı gereklidir.",
        server:
          "Mesajınız şu anda gönderilemedi. Girdikleriniz korunuyor, lütfen biraz sonra tekrar deneyin.",
        rateLimited:
          "Kısa sürede çok fazla deneme yapıldı. Lütfen birkaç dakika sonra tekrar deneyin.",
        invalid: "Form gönderilemedi. Lütfen alanları kontrol edip tekrar deneyin.",
      },
      success: {
        title: "Mesajınız bize ulaştı",
        text: "Teşekkürler. Talebinizi inceleyip paylaştığınız iletişim bilgileri üzerinden size dönüş yapacağız.",
        again: "Yeni mesaj gönder",
      },
      whatsapp: {
        action: "WhatsApp ile gönder",
        actionLabel: "Formu WhatsApp ile gönder, yeni sekmede açılır",
        greeting: "Merhaba, ben {name},",
        request:
          "{sector} sektöründeki faaliyetlerimiz için {services} hizmetlerine ihtiyacımız var.",
        requestNoSector: "faaliyetlerimiz için {services} hizmetlerine ihtiyacımız var.",
        unsure:
          "{sector} sektöründeki faaliyetlerimiz için hangi hizmetlerin uygun olacağı konusunda destek almak istiyoruz.",
        unsureNoSector:
          "faaliyetlerimiz için hangi hizmetlerin uygun olacağı konusunda destek almak istiyoruz.",
        closing: "Konu hakkında yardımcı olabilir misiniz?",
        listSeparator: ", ",
        listLastSeparator: " ve ",
        listLastSeparatorAlt: " ile ",
        services: {
          "web-design": "web tasarım",
          "e-commerce": "e-ticaret",
          "seo-geo": "SEO ve GEO",
          "social-media": "sosyal medya",
          "content-production": "içerik üretimi",
          advertising: "reklam",
          "photo-video": "fotoğraf ve video çekimi",
          "brand-identity": "marka kimliği",
          "brand-strategy": "marka stratejisi",
        },
        sectors: {
          ecommerce: "e-ticaret ve perakende",
          health: "sağlık",
          tourism: "turizm ve otelcilik",
          construction: "inşaat ve gayrimenkul",
          education: "eğitim",
          food: "gıda ve restoran",
          technology: "teknoloji ve yazılım",
          manufacturing: "üretim ve sanayi",
          other: "",
        },
        successTitle: "Mesajınız WhatsApp'ta hazır",
        successText:
          "Açılan WhatsApp penceresinde gönder tuşuna basarak mesajınızı bize iletebilirsiniz. Form bilgileri bu sayfadan silindi.",
      },
    },
    map: {
      eyebrow: "Ofis",
      title: "Ofisimizin konumu",
      description: "Ofisimiz İzmir Bayraklı'da, Folkart Towers'ta.",
      iframeTitle: "eGenHub ofisinin konumu, OpenStreetMap haritası",
      directions: "Yol tarifi al",
      directionsLabel: "Yol tarifi al, Google Haritalar yeni sekmede açılır",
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
            "Ofisimiz {address} adresinde. Harita bölümündeki Yol tarifi al bağlantısıyla konumumuza kolayca ulaşabilirsiniz.",
        },
        {
          question: "Formda hangi bilgileri paylaşmam gerekiyor?",
          answer:
            "Ad soyad, telefon, e-posta, ihtiyaç duyduğunuz hizmetler ve kısa bir mesaj yeterli. Sektör bilgisi isteğe bağlıdır ve talebinizi daha iyi anlamamıza yardımcı olur.",
        },
        {
          question: "Hangi hizmete ihtiyacım olduğundan emin değilim. Ne yapmalıyım?",
          answer:
            "Formdaki Hiçbiri / henüz emin değilim seçeneğini işaretleyip hedeflerinizi mesajınızda anlatmanız yeterli. Size uygun hizmetleri birlikte belirleriz.",
        },
        {
          question: "Birden fazla hizmet için tek formla başvurabilir miyim?",
          answer:
            "Evet. Formda birden fazla hizmeti aynı anda seçebilirsiniz; talebinizi bir bütün olarak değerlendiririz.",
        },
        {
          question: "Formda paylaştığım bilgiler nasıl kullanılıyor?",
          answer:
            "Bilgileriniz, KVKK kapsamında verdiğiniz açık rızaya dayanarak yalnızca talebinizi değerlendirmek ve sizinle iletişime geçmek için kullanılır. Formu doldururken girdikleriniz yalnızca bu tarayıcı sekmesinde geçici olarak tutulur ve gönderimden sonra silinir.",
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
