import { blogSlugs } from "./blog.slugs";

const postId = "advertising-rules-professionals";
const psychologistPostId = "psychologist-advertising-rules";
const seoAgencyPostId = "choose-seo-agency";

export type BlogLocale = "tr" | "en";

export type BlogPost = {
  id: string;
  lang: BlogLocale;
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  cover?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    og?: { src: string; width: number; height: number };
  };
  showUpdated?: boolean;
  body: string;
};

const coverSize = { width: 1734, height: 907 };
const ogSize = { width: 1200, height: 630 };

const professionsCover = {
  src: "/images/reklamyasak.avif",
  ...coverSize,
  og: { src: "/images/reklamyasak.jpg", ...ogSize },
};

const psychologistCover = {
  src: "/images/psikologreklamyasak.avif",
  ...coverSize,
  og: { src: "/images/psikologreklamyasak.jpg", ...ogSize },
};

const seoAgencyCover = {
  src: "/images/seoizmirv2.avif",
  ...coverSize,
};

export const blogPosts: readonly BlogPost[] = [
  {
    id: postId,
    lang: "tr",
    slug: blogSlugs[postId].tr,
    cover: { ...professionsCover, alt: "Koyu zeminde ince bir ışık çizgisiyle ikiye bölünen çerçeve" },
    title: "Reklam Yasağı Olan Meslekler Rehberi",
    seoTitle: "Reklam Yasağı Olan Meslekler: Avukat, Hekim, Psikolog",
    description:
      "Avukat, hekim, psikolog ve muhasebeci için reklam yasağının sınırları ve bu sınırlar içinde web sitesi ve içerikle görünür olma yolları.",
    category: "Reklam Kuralları",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    body: `Bazı mesleklerde reklam yasaktır ama görünür olmak yasak değildir. Bu yazı avukatların, sağlık meslek mensuplarının, psikologların ve serbest muhasebeci mali müşavirlerin neyi yapamayacağını ve hangi yollarla öne çıkabileceğini toplar. Her bölümün sonunda dayanak maddeleri verilmiştir. Bu yazı hukuki tavsiye değildir.

## Genel ticari reklam kuralları {#genel-kurallar}

Mesleğe özel bir yasak olmasa bile her tanıtım Ticaret Bakanlığı'nın ticari reklam kurallarına tabidir. Dayanak 6502 sayılı Tüketicinin Korunması Hakkında Kanun'un 61. maddesi ve Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği'dir. Meslek kuralı bulunan alanlarda bu kurallar, meslek kurallarına ek olarak işler.

### Yapılamayanlar

- Reklam doğru ve dürüst olmalıdır. Hizmetin özelliği, fiyatı veya sonucu hakkında tüketiciyi yanıltan ifade kullanılamaz (Yön. md. 7).
- Araştırma sonuçları ve istatistikler çarpıtılamaz (md. 7/8).
- Reklamın reklam olduğu açıkça anlaşılmalıdır. Reklam, editoryal içerikten ayırt edilebilmelidir (md. 6).
- Reklam olduğu belirtilmeden marka veya unvanın tanıtıcı biçimde yer aldığı yazı ve içerikler örtülü reklam sayılır (md. 4/k).

### Yaptırımlar

Reklam Kurulu, kanunun 61. maddesine aykırı reklamlar için reklamın durdurulmasına, düzeltilmesine, idari para cezasına ve gerekirse üç aya kadar tedbiren durdurmaya karar verebilir. Şikâyeti tüketiciler, kamu kurumları ve rakipler yapabilir, Kurul kendiliğinden de inceleme açabilir.

### Çözüm önerisi

Sitedeki her iddiayı kanıtlanabilir tutun, sonuç vaadinden ve karşılaştırmadan kaçının, sponsorlu veya iş birliği içeriklerini açıkça belirtin. Aşağıdaki meslek kuralları bu genel çerçevenin üstüne eklenir.

## Avukatlar {#avukatlar}

Avukatlar için reklam yasağının dayanağı 1136 sayılı Avukatlık Kanunu'nun 55. maddesi ve Türkiye Barolar Birliği Reklam Yasağı Yönetmeliği'dir. Yönetmelik 9 Ağustos 2024'te değiştirilmiştir.

### Avukatların yapamadıkları

- Kişisel yaşam, kazanç ve mesleki faaliyet hakkında reklam niteliğinde paylaşım yapamaz (md. 7/b).
- Üzerinde çalıştığı davayı veya işi öne çıkaramaz, taraf sözcüsü gibi davranamaz (md. 7/c).
- Katıldığı yayınlarda reklam sayılabilecek davranışta bulunamaz (md. 7/ç).
- İnternet sitesinde müvekkil veya referans bilgisi paylaşamaz (md. 7/d).
- Arama motoru optimizasyonu, anahtar sözcük kullanımı ve çevrimiçi reklam verme yasaktır (md. 7/e).
- Tabelada ışıklı pano kullanamaz, en fazla iki renk ve tek tabela kullanabilir (md. 5).
- "İrtibat bürosu", "çözüm ortakları" gibi kalıcı iş birliği izlenimi veren adlandırma yapamaz (md. 4).

### Çözüm önerisi

Yönetmelik internet sitesi açmaya izin verir. Ad, unvan, fotoğraf, sicil numarası, mezun olunan üniversite, yabancı dil, büro adresi ve iletişim bilgileri ile faaliyet alanlarını uzmanlık iddiası olmadan anlatan bir site kurulabilir (md. 7/d). Hukuki gelişmeleri ve mevzuatı anlatan genel bilgilendirme içerikleri, dava veya müvekkil öne çıkarmadığı sürece mesleğin saygınlığına uygun bir görünürlük sağlar. Sosyal medyada da aynı ölçü geçerlidir: kişisel yaşam, kazanç ve dava paylaşımı değil, mevzuat ve bilgilendirme. Güvenli, hızlı ve mobil uyumlu bir altyapı reklam değildir. Kurulum için [web sitesi paketlerimize](/tr/web-tasarim), sosyal medya yönetimi için [sosyal medya hizmetimize](/tr/sosyal-medya-yonetimi) bakabilirsiniz.

## Hekimler, diş hekimleri ve özel sağlık hizmet birimleri {#saglik}

Sağlık Bakanlığı'nın "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik"i 12 Kasım 2025 tarihli ve 33075 sayılı Resmî Gazete'de yayımlanmış, 2023 tarihli yönetmeliğin yerini almıştır. Kapsamı sağlık meslek mensupları, özel sağlık kuruluşları ve sağlık turizmi aracı kuruluşlarıdır.

### Yapamadıkları

- Açık veya örtülü reklam yapamaz (md. 5/1).
- Ücret, indirim, kampanya ve promosyon bilgisi paylaşamaz (md. 5/1-m).
- Hasta teşekkür ve memnuniyet ifadeleriyle reklam yapamaz (md. 5/1-e).
- Ücretli sponsorlu paylaşım ve öne çıkarma yapamaz (md. 5/1-i). Açılıştan sonraki ilk ay için istisna vardır (md. 5/1-j).
- Rızası olmayan kişilere telefon, e-posta veya mesajla tanıtım gönderemez (md. 5/1-k).
- Ana dal ve yan dal dışında uzmanlık unvanı kullanamaz (md. 5/1-d).
- Öncesi-sonrası görselleri düzenleyemez, ameliyat anı ve mahrem bölge görüntüsü paylaşamaz, görsel için hastaya indirim veremez (md. 7).
- Sosyal medya ve internet paylaşımları aynı kurallara tabidir, paylaşılan içerikten de sorumlu olunur (md. 5/2).

### Çözüm önerisi

Bilgilendirme serbesttir, reklam serbest değildir. İnternet sitesinde son güncelleme tarihi ve editör iletişim bilgisi bulunmalıdır (md. 5/1-ı). Hastalık ve tedavi süreçlerini anlatan tarafsız içerikler, ücretsiz işletme profili kayıtları ve organik sosyal medya paylaşımları yönetmelikle uyumlu bir zemin sunar. Sonuç vaadi, fiyat ve hasta yorumu kullanılmaz. İçerik ve arama görünürlüğü için [SEO ve GEO hizmetimize](/tr/seo-hizmeti) bakabilirsiniz; arama motoru anahtar kelimelerinin de yönetmeliğe uyması gerekir (md. 5/1-i).

Eczacılar da yönetmeliğin meslek mensubu tanımında yer alır (md. 4/1-f).

## Psikologlar {#psikologlar}

Tanıtım kuralları, psikoloğun klinik psikolog olup olmamasına ve çalıştığı kuruma göre değişir.

### Klinik psikologlar

Klinik psikologlar 1219 sayılı Tababet ve Şuabatı Sanatlarının Tarzı İcrasına Dair Kanun'un ek 13. maddesi kapsamında sağlık meslek mensubu olarak çalışır. Sağlık Bakanlığı'na bağlı özel sağlık kuruluşunda veya sağlık meslek hizmet biriminde çalışan klinik psikolog için Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik uygulanır. Yukarıdaki sağlık kuralları aynen geçerlidir: fiyat, kampanya, danışan yorumu ve sponsorlu paylaşım yasaktır.

Bir fark vardır. Md. 12/1-ç'ye göre hekim ve diş hekimi dışındaki sağlık meslek mensuplarından mesleğini serbest icra etmeyenler hakkında ihlal, Ticaret Bakanlığı'na bildirilir ve 6502 sayılı Kanun kapsamında Reklam Kurulu'nda değerlendirilir. Hekimlerde yaptırım yolu sağlık mevzuatı üzerinden işler.

### Psikologlar

Klinik psikolog unvanı taşımayan psikologlar için sağlık meslek mensuplarına özgü yönetmelik yerine, çalıştıkları kuruma ve genel ticari reklam kuralları uygulanır.

- **Aile danışma merkezinde çalışanlar:** 7 Kasım 2026 tarihli ve 33423 sayılı Resmî Gazete'de yayımlanan Aile Danışma Merkezleri Yönetmeliği'nin 14. maddesi geçerlidir. Merkez açılış, hizmet alanları ve hizmetlerini tanıtabilir. Yanıltıcı ve bilimsel olarak doğrulanmamış uygulamalara dayalı tanıtım, "aile danışmanı" dışında bir unvanla tanıtım ve haksız rekabet yasaktır. İnternet sitesi ve sosyal medya hesapları il müdürlüğüne bildirilmelidir. Bildirilmemiş hesaptan tanıtım yapılamaz.
- **Diğer durumlarda:** Yukarıdaki genel ticari reklam kuralları (6502 sayılı Kanun md. 61 ve Ticari Reklam Yönetmeliği) uygulanır. Yanıltıcı ve abartılı ifade, sonuç vaadi ve örtülü reklam yasaktır.

### Her iki grupta ortak yasaklar

- Yanıltıcı veya bilimsel dayanağı olmayan iddia kullanamaz.
- Danışan mahremiyeti ve kişisel veri (6698 sayılı Kişisel Verilerin Korunması Kanunu) kuralları geçerlidir.
- Unvanı eksik veya fazla yazamaz.

### Çözüm önerisi

Unvanı doğru yazan, danışan yorumu ve sonuç vaadi içermeyen bir site kurun. Bilgilendirici içerik (psikolojik kavramlar, ne zaman destek alınmalı gibi) ve organik sosyal medya paylaşımları tüm gruplarda uygundur. Aile danışma merkezindeyseniz hesaplarınızı il müdürlüğüne bildirin. Tanıtımı bu çerçevede kurmak için [sosyal medya hizmetimize](/tr/sosyal-medya-yonetimi) ve [web sitesi paketlerimize](/tr/web-tasarim) göz atın.

## Serbest muhasebeci mali müşavirler {#muhasebeciler}

Dayanak, 3568 sayılı Serbest Muhasebeci Mali Müşavirlik ve Yeminli Mali Müşavirlik Kanunu ve Serbest Muhasebecilik, Serbest Muhasebeci Mali Müşavirlik ve Yeminli Mali Müşavirlik Mesleklerine İlişkin Haksız Rekabet ve Reklam Yasağı Yönetmeliği'dir (21 Kasım 2007, 26707 sayılı Resmî Gazete; sonradan değiştirilmiştir).

### Yapamadıkları

- Reklam yasağına uymak zorundadır (md. 12).
- Büro açılışını basın ve yayın yoluyla duyuramaz, reklam niteliğinde demeç veremez (md. 21).
- Tabelada slogan, resim ve yabancı dil ifadesi kullanamaz (md. 14).
- Kartvizitte reklam niteliğinde bilgi ve geçmiş kamu veya özel görevlerini belirtemez (md. 15).
- Müşteri isimlerini broşür veya sirkülerde kullanamaz (md. 18).

### Serbest olanlar

- İşi ve kendisi hakkında nesnel ve meslekle ilgili açıklama yapabilir (md. 13).
- Seminer ve eğitim düzenleyebilir (basın ve yayınla duyuramaz).
- Mevcut müşterilere sirküler ve bilgilendirme gönderebilir (md. 18).
- Kitap ve makale yayımlayabilir (md. 19).
- İnternet sitesi açabilir. Sitede kimlik ve iletişim bilgileri bulunmalıdır (md. 22).

### Çözüm önerisi

Mevzuat özetleri, vergi takvimi ve bilgilendirici makaleler nesnel bilgi kapsamında yer alabilir. İletişim bilgileri ve hizmet alanları net bir [kurumsal web sitesi](/tr/web-tasarim) ile başlayın, içeriği sirküler ve makale ile destekleyin. Anahtar kelime ve yönlendirme kısayollarında md. 22 sınır koyar, içeriği buna göre kurun.

## Ortak yol haritası {#ortak-yol}

1. Bağlı olduğunuz mevzuatı netleştirin.
2. Kimlik, unvan, sicil ve iletişim bilgilerini içeren sade bir site kurun.
3. Reklam değil bilgilendirme yapın: fiyat, kampanya, müvekkil, hasta veya danışan yorumu kullanmayın.
4. İçerikte sonuç vaat etmeyin, mevzuata ve bilimsel dayanağa atıf yapın.
5. Gerekiyorsa hesaplarınızı ilgili kuruma bildirin.

Mesleğinize uygun bir site, içerik ve sosyal medya planı için [iletişim sayfamızdaki talep formunu](/tr/iletisim#contact-form) doldurun, meslek kurallarınızı göz önünde bulundurarak size dönelim.

## Kaynaklar {#kaynaklar}

- [1136 sayılı Avukatlık Kanunu, md. 55](https://av-saimincekas.com/kanun/avukatlik-kanunu/madde-55-avk/)
- [Türkiye Barolar Birliği Reklam Yasağı Yönetmeliği](https://www.mevzuat.gov.tr/mevzuatmetin/yonetmelik/7.5.8111.pdf)
- [TBB Reklam Yasağı Yönetmeliği değişikliği, 9 Ağustos 2024, RG 32627](https://resmigazete.gov.tr/eskiler/2024/08/20240809-1.htm)
- [Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik, 12 Kasım 2025, RG 33075](https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm)
- [Aile Danışma Merkezleri Yönetmeliği, 7 Kasım 2026, RG 33423](https://www.alomaliye.com/2026/11/07/aile-danisma-merkezleri-yonetmeligi/)
- [6502 sayılı Tüketicinin Korunması Hakkında Kanun, md. 61 ve Reklam Kurulu](https://ticaret.gov.tr/tuketici/ticari-reklamlar/reklam-kuruluna-nasil-basvurulur)
- [Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği](https://www.alomaliye.com/?p=2702)
- [SMMM ve YMM Haksız Rekabet ve Reklam Yasağı Yönetmeliği, RG 26707](https://www.alomaliye.com/2007/11/21/serbest-muhasebecilik-serbest-muhasebeci-mali-musavirlik-ve-yeminli-mali-musavirlik-mesleklerine-iliskin-haksiz-rekabet-ve-reklam-yasagi-yonetmeligi/)
`,
  },
  {
    id: postId,
    lang: "en",
    slug: blogSlugs[postId].en,
    cover: { ...professionsCover, alt: "A frame split in two by a thin line of light on a dark background" },
    title: "Advertising Rules for Professionals in Turkey",
    description:
      "What lawyers, doctors, psychologists and accountants in Turkey can and cannot advertise, and how to stay visible online within those limits.",
    category: "Advertising Rules",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    body: `In Turkey, some professions cannot advertise but can still be visible. This guide explains what lawyers, healthcare professionals, psychologists and certified public accountants cannot do, and which channels they can use. Each section ends with the legal basis. This article is not legal advice.

## General commercial advertising rules {#general-rules}

Even when a profession has no specific ban, the Ministry of Trade's (Ticaret Bakanlığı) advertising rules cover every promotion in Turkey. Article 61 of the Consumer Protection Law No. 6502 (Tüketicinin Korunması Hakkında Kanun) and the Regulation on Commercial Advertising and Unfair Commercial Practices (Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği) set these rules. If your profession has its own rules, you follow both.

### What is not allowed

- You cannot mislead consumers about a service's features, price or results. Advertising must be truthful and honest (Regulation Art. 7).
- You cannot distort research results or statistics (Art. 7/8).
- You must make it clear that an advertisement is an advertisement, and keep it separate from editorial content (Art. 6).
- You cannot promote a brand or business name inside other content without saying it is advertising. That counts as covert advertising (Art. 4/k).

### Sanctions

The Advertising Board (Reklam Kurulu) can order you to stop or correct an ad, fine you, and suspend the ad for up to three months if needed. Consumers, public bodies and competitors can file complaints. The Board can also open a review on its own.

### What to do

Make sure you can prove every claim. Do not promise outcomes or compare yourself with competitors. Label sponsored and partnership content clearly. The profession-specific rules below come on top of this baseline.

## Lawyers {#lawyers}

Article 55 of the Attorneyship Law No. 1136 (Avukatlık Kanunu) and the Union of Turkish Bar Associations (Türkiye Barolar Birliği, TBB) Advertising Ban Regulation (Türkiye Barolar Birliği Reklam Yasağı Yönetmeliği) (Reklam Yasağı Yönetmeliği) set the rules. The regulation was amended on 9 August 2024.

### What lawyers cannot do

- Share advertising-style content about their personal life, income or professional activity (Art. 7/b).
- Highlight a case or ongoing work, or act as a party's spokesperson (Art. 7/c).
- Behave in a promotional way in broadcasts they take part in (Art. 7/ç).
- Share client or reference information on a website (Art. 7/d).
- Use search engine optimization, keyword targeting or paid online advertising (Art. 7/e).
- Use illuminated signs, more than two colors or more than one sign (Art. 5).
- Use names like "liaison office" or "solution partners" that suggest a permanent business partnership (Art. 4).

### What to do

The regulation lets lawyers run a website. You can publish your name, title, photo, bar registration number, university, languages, office address and contact details. You can also describe your practice areas, as long as you do not claim to be a specialist (Art. 7/d). General information about legal developments, without cases or clients, builds visibility in a way that suits the profession. The same standard applies on social media: post information, not personal life, earnings or cases. A secure, fast, mobile-friendly site is not advertising. See our [website packages](/en/web-design) for setup and our [social media service](/en/social-media-management) for managed accounts.

## Doctors, dentists and private healthcare units {#healthcare}

The Ministry of Health (Sağlık Bakanlığı) published the Regulation on Promotion and Information Activities in Healthcare Services (Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik) in the Official Gazette (Resmî Gazete) No. 33075 on 12 November 2025. It replaced the 2023 regulation. It covers healthcare professionals, private healthcare institutions and health tourism intermediaries.

### What they cannot do

- Run open or implied advertising (Art. 5/1).
- Share prices, discounts, campaigns or promotions (Art. 5/1-m).
- Use patient thank-you or satisfaction statements for advertising (Art. 5/1-e).
- Pay for sponsored posts or promoted placement (Art. 5/1-i). A one-month exception applies after opening (Art. 5/1-j).
- Send promotions by phone, email or message to people who have not consented (Art. 5/1-k).
- Use specialist titles beyond main and sub-branch specialties (Art. 5/1-d).
- Edit before-and-after photos, share images of surgery or intimate areas, or give patients a discount in return for images (Art. 7).
- Treat social media differently. The same rules apply, and you are responsible for the content you share (Art. 5/2).

### What to do

You can inform, but you cannot advertise. Your website must show its last update date and an editor's contact details (Art. 5/1-ı). Neutral content that explains conditions and treatment processes fits the regulation, as do free business-profile listings and organic social posts. Avoid outcome promises, prices and patient reviews. For content and search visibility, see our [SEO and GEO service](/en/seo-services). Your search keywords must also follow the regulation (Art. 5/1-i).

The regulation also counts pharmacists as healthcare professionals (Art. 4/1-f).

## Psychologists {#psychologists}

The rules depend on whether you are a clinical psychologist and where you work.

### Clinical psychologists

Clinical psychologists work as healthcare professionals under Additional Article 13 of Law No. 1219 on the Practice of Medicine and Allied Arts (Tababet ve Şuabatı Sanatlarının Tarzı İcrasına Dair Kanun). If you work in a private healthcare institution or a health professional service unit under the Ministry of Health, the healthcare promotion regulation above applies to you. You cannot share prices, campaigns, client reviews or sponsored posts.

One difference matters. Under Art. 12/1-ç, healthcare professionals other than doctors and dentists who do not practice independently are reported to the Ministry of Trade, and the Advertising Board reviews the case under Consumer Protection Law No. 6502. For doctors, enforcement runs through health legislation.

### Psychologists

If you are a psychologist without the clinical title, your workplace rules and the general commercial advertising rules apply. The healthcare professional regulation does not.

- **Family counseling center:** Article 14 of the Family Counseling Centers Regulation (Aile Danışma Merkezleri Yönetmeliği) applies. It was published in the Official Gazette No. 33423 on 7 November 2026. A center can promote its opening, areas of work and services. It cannot run misleading promotion, promote methods that science has not verified, use any title other than "family counselor", or compete unfairly. It must report its websites and social media accounts to the provincial directorate, and it cannot promote from an unreported account.
- **Other settings:** The general commercial advertising rules above (Law No. 6502 Art. 61 and the Commercial Advertising Regulation) apply. You cannot make misleading or exaggerated claims, promise outcomes or run covert advertising.

### Prohibited for both groups

- Misleading claims, or claims with no scientific basis.
- Breaching client confidentiality and personal data rules (Personal Data Protection Law No. 6698, KVKK).
- Using an incorrect or inflated title.

### What to do

Build a site that states your title accurately and carries no client reviews or outcome promises. Informational content works for every group, for example a guide on when to seek support, and so do organic social posts. If you work in a family counseling center, report your accounts to the provincial directorate. See our [social media service](/en/social-media-management) and [website packages](/en/web-design).

## Certified public accountants {#accountants}

Law No. 3568 on Certified Public Accountancy (Serbest Muhasebeci Mali Müşavirlik ve Yeminli Mali Müşavirlik Kanunu) and the Regulation on Unfair Competition and the Advertising Ban for the Accounting Professions (Serbest Muhasebecilik, Serbest Muhasebeci Mali Müşavirlik ve Yeminli Mali Müşavirlik Mesleklerine İlişkin Haksız Rekabet ve Reklam Yasağı Yönetmeliği) set the rules. The regulation appeared in the Official Gazette No. 26707 on 21 November 2007 and has been amended since.

### What they cannot do

- Break the advertising ban (Art. 12).
- Announce an office opening in the press or media, or give promotional statements (Art. 21).
- Use slogans, pictures or foreign-language phrases on signage (Art. 14).
- Put promotional details or past public or private roles on business cards (Art. 15).
- Use client names in brochures or circulars (Art. 18).

### What is allowed

- Objective, profession-related statements about their work (Art. 13).
- Seminars and training, as long as they do not announce them in the press or media.
- Circulars and information for existing clients (Art. 18).
- Books and articles (Art. 19).
- A website with identity and contact details (Art. 22).

### What to do

Legislation summaries, tax calendars and informational articles count as objective information. Start with a clear [corporate website](/en/web-design) that lists your contact details and services, then add circulars and articles. Article 22 limits keywords and redirect shortcuts, so write your content with that in mind.

## A shared roadmap {#roadmap}

1. Find out which rules apply to you.
2. Build a simple site with your identity, title, registration number and contact details.
3. Inform, do not advertise. Skip prices, campaigns, and client, patient or customer reviews.
4. Do not promise outcomes. Cite legislation and scientific evidence.
5. Report your accounts to the relevant authority where required.

Want a site, content and social media plan that fits your profession? Fill in the [request form on our contact page](/en/contact#contact-form). We will get back to you with your profession's rules in mind.

## Sources {#sources}

- [Attorneyship Law No. 1136, Art. 55](https://av-saimincekas.com/kanun/avukatlik-kanunu/madde-55-avk/)
- [TBB Advertising Ban Regulation](https://www.mevzuat.gov.tr/mevzuatmetin/yonetmelik/7.5.8111.pdf)
- [TBB regulation amendment, 9 August 2024, OG 32627](https://resmigazete.gov.tr/eskiler/2024/08/20240809-1.htm)
- [Regulation on Promotion and Information Activities in Healthcare Services, 12 November 2025, OG 33075](https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm)
- [Family Counseling Centers Regulation, 7 November 2026, OG 33423](https://www.alomaliye.com/2026/11/07/aile-danisma-merkezleri-yonetmeligi/)
- [Consumer Protection Law No. 6502, Art. 61 and the Advertising Board](https://ticaret.gov.tr/tuketici/ticari-reklamlar/reklam-kuruluna-nasil-basvurulur)
- [Regulation on Commercial Advertising and Unfair Commercial Practices](https://www.alomaliye.com/?p=2702)
- [Regulation on Unfair Competition and Advertising Ban for Accounting Professions, OG 26707](https://www.alomaliye.com/2007/11/21/serbest-muhasebecilik-serbest-muhasebeci-mali-musavirlik-ve-yeminli-mali-musavirlik-mesleklerine-iliskin-haksiz-rekabet-ve-reklam-yasagi-yonetmeligi/)
`,
  },
  {
    id: psychologistPostId,
    lang: "tr",
    slug: blogSlugs[psychologistPostId].tr,
    cover: { ...psychologistCover, alt: "Aralarında ince bir ışık çizgisi olan iki boş koltuk" },
    title: "Psikologlar İçin Reklam Yasağı Rehberi",
    seoTitle: "Psikolog Reklam Yasağı: Web Sitesi, Sosyal Medya, Yorum",
    description:
      "Psikolog reklam yasağında çalıştığınız yere göre web sitesi, sosyal medya, yorum ve ücret konusunda nelerin serbest, nelerin yasak olduğunu öğrenin.",
    category: "Reklam Kuralları",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    body: `Psikologlar için kurallar, çalıştığınız yere ve klinik psikolog olup olmadığınıza göre değişir. Bu rehber her durumda neyi yapabileceğinizi, neyi yapamayacağınızı kısa maddelerle verir. Yazının sonunda mevzuat ve resmî kaynaklar listelenmiştir. Bu yazı hukuki tavsiye değildir.

*Bu yazı Klinik Psikolog <a href="https://www.pinarolsen.com" rel="noopener">Pınar Olsen</a> danışmanlığında yazılmıştır.*

## Hangi kural sizin için geçerli? {#hangi-kural}

Önce kendinize şu soruyu sorun: Nerede ve hangi sıfatla hizmet veriyorsunuz?

- Sağlık Bakanlığına bağlı özel sağlık kuruluşunda veya sağlık meslek hizmet biriminde çalışıyorsanız [sağlık kuruluşu kuralları](#saglik-kurulusu) geçerlidir.
- Aile ve Sosyal Hizmetler Bakanlığına bağlı Aile Danışma Merkezinde çalışıyorsanız [Aile Danışma Merkezleri Yönetmeliği](#aile-danisma) geçerlidir.
- İkisi de değilse [genel ticari reklam kuralları](#diger-durumlar) geçerlidir.

Her durumda danışan mahremiyeti ve kişisel veri kuralları da geçerlidir.

## Sağlık Bakanlığına bağlı özel sağlık kuruluşunda çalışanlar {#saglik-kurulusu}

12 Kasım 2025 tarihli ve 33075 sayılı Resmî Gazete'de yayımlanan Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik, sağlık meslek mensuplarını, özel sağlık kuruluşlarını ve sağlık turizmi aracı kuruluşlarını kapsar. Klinik psikologlar sağlık meslek mensubudur ve bu yönetmeliğe tabidir. Temel ilke şudur: reklam yasaktır, bilgilendirme serbesttir (md. 5/1). Paylaşımı kim yaparsa yapsın, paylaşan ve paylaştıran aynı derecede sorumludur (md. 5/2). Ajansa veya sosyal medya yöneticisine yaptırdığınız paylaşım da sizin sorumluluğunuzdadır.

### Web sitesi

**Yapabilirsiniz**

- Ad, unvan, eğitim, sertifika, üyelik ve yayın bilgilerinizi yazabilirsiniz.
- Adres, iletişim bilgisi ve çalışma saatlerini yazabilirsiniz.
- Çalışma alanlarınızı ve hizmet türlerinizi anlatabilirsiniz.
- Ruh sağlığı hakkında tarafsız bilgilendirme yazıları yayımlayabilirsiniz.

**Yapamazsınız**

- Sitede son güncelleme tarihini ve editöre ulaşılacak iletişim bilgisini eksik bırakamazsınız (md. 5/1-ı).
- Bilimsel olarak kanıtlanmamış yöntemleri tanıtamazsınız (md. 5/1-ç).
- Üstünlük algısı yaratan ve güveni istismar eden ifade kullanamazsınız (md. 5/1-h).
- Yanıltıcı bilimsel veri ve istatistik kullanamazsınız (md. 5/1-ğ).
- Diğer meslektaşları veya kurumları kötüleyemez, danışanı belirli bir kişiye veya kuruluşa yönlendiremezsiniz (md. 5/1-c, f, g).
- Ana dal ve yan dal uzmanlığı dışında sertifikaya dayalı uzmanlık unvanı yazamazsınız (md. 5/1-d).

### Sosyal medya ve sponsorlu içerik

**Yapabilirsiniz**

- Bilgilendirici ve eğitici paylaşım yapabilirsiniz.
- Organik, yani ücretsiz paylaşım yapabilirsiniz.

**Yapamazsınız**

- Ücretli sponsorlu paylaşım ve öne çıkarma yapamazsınız (md. 5/1-i). Kuruluşlar için açılıştan sonraki ilk ay istisnadır (md. 5/1-j).
- Arama motorlarında ve sosyal medyada anahtar kelime ve sonuç sayfası düzenlemesini bu kurallara aykırı kuramazsınız (md. 5/1-i).
- Rızası olmayan kişilere telefon, mesaj veya e-posta ile tanıtım gönderemezsiniz (md. 5/1-k).
- Hizmetinizi çekiliş veya hediye konusu yapamazsınız (md. 5/1-l).

### Google işletme profili

**Yapabilirsiniz**

- Ücretsiz işletme profili kaydı oluşturabilirsiniz. Ad, unvan, adres, iletişim ve çalışma saatlerini yazabilirsiniz.

**Yapamazsınız**

- Profilde ücret, indirim veya kampanya bilgisi paylaşamazsınız (md. 5/1-m).
- Profili ücretli reklam veya öne çıkarma ile destekleyemezsiniz (md. 5/1-i).
- Profilde danışan teşekkür ve memnuniyet ifadelerini reklam olarak paylaşamaz ve öne çıkaramazsınız (md. 5/1-e).

### Fotoğraf ve görseller

**Yapabilirsiniz**

- Kendi fotoğrafınızı, çalışma ortamınızı ve kuruluşunuzu gerçeğe uygun biçimde gösterebilirsiniz.
- Danışan görseli için yazılı veya elektronik açık rıza alırsanız ilgili kurallar çerçevesinde kullanabilirsiniz (md. 7).

**Yapamazsınız**

- Gerçeğe aykırı düzeltme yapılmış, yanıltıcı veya istismar edici görsel kullanamazsınız (md. 7).
- Danışana görsel rızası karşılığında ödeme, hediye veya indirim veremezsiniz (md. 7).
- Görsellerde teşekkür ve memnuniyet ifadelerini reklam amacıyla kullanamazsınız. Yorum, beğeni ve yeniden paylaşım özelliklerini kapatmanız gerekir (md. 7).
- Görsel paylaşımı sponsorlu veya ücretli yapamazsınız (md. 7).

### Danışan yorumu ve danışan hikâyesi

**Yapabilirsiniz**

- Kimliği belirlenemeyen, kurgusal veya genel örneklerle ruh sağlığını anlatabilirsiniz.

**Yapamazsınız**

- Danışan veya yakınlarının teşekkür ve memnuniyet ifadelerini reklam niteliğinde paylaşamazsınız (md. 5/1-e).
- Danışan hikâyesini kimliği belirlenebilir biçimde anlatamazsınız. Mahremiyet ve kişisel veri kuralları geçerlidir (md. 6).

### Ücret ve kampanya

**Yapamazsınız**

- Ücret, indirim, kampanya ve promosyon bilgisini yayımlayamazsınız (md. 5/1-m).
- Hizmetinizi hediye veya özendirme konusu yapamazsınız (md. 5/1-l).

### İhlalin sonucu

Kuruluşlara 3359 sayılı Kanun kapsamında idari para cezası uygulanır. Hekim ve diş hekimi dışındaki, mesleğini serbest icra etmeyen sağlık meslek mensuplarının ihlali Ticaret Bakanlığına bildirilir ve 6502 sayılı Kanun kapsamında Reklam Kurulunda değerlendirilir (md. 12/1-ç). Denetim; basın, sosyal medya ve internet sitelerinin düzenli taranması, ihbar ve şikâyet yoluyla yürür (md. 11).

## Aile Danışma Merkezinde çalışanlar {#aile-danisma}

7 Kasım 2026 tarihli ve 33423 sayılı Resmî Gazete'de yayımlanan Aile Danışma Merkezleri Yönetmeliği'nin 14. maddesi tanıtımı düzenler.

**Yapabilirsiniz**

- Merkezin açılışını, hizmet alanlarını ve sunduğu hizmetleri tanıtabilir, ilan verebilirsiniz.
- Ailelere koruyucu ve önleyici bilgilendirme yapabilirsiniz.

**Yapamazsınız**

- Etik dışı, yanıltıcı veya bilimsel olarak doğrulanmamış uygulamalara dayalı tanıtım yapamazsınız.
- "Aile danışmanı" dışında bir unvanla tanıtım yapamazsınız.
- Diğer merkezler aleyhine haksız rekabete yol açacak tanıtım yapamazsınız.
- İnternet sitenizi ve sosyal medya hesaplarınızı il müdürlüğüne bildirmeden bu hesaplardan tanıtım yapamazsınız.

Tanıtımda 6698 sayılı Kişisel Verilerin Korunması Kanunu çerçevesinde gerekli önlemleri almanız gerekir. Merkezlerde ücretleri il ücret tespit komisyonu belirler. Komisyonun belirlediği ücretlerin dışında ücret alamazsınız (md. 20).

## Diğer durumlar {#diger-durumlar}

Klinik psikolog değilseniz ve Sağlık Bakanlığına bağlı bir kuruluşta veya Aile Danışma Merkezinde çalışmıyorsanız, sağlık tanıtım yönetmeliği uygulanmaz. Bu durumda 6502 sayılı Tüketicinin Korunması Hakkında Kanun'un 61. maddesi ve Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği geçerlidir.

**Yapabilirsiniz**

- Doğru unvanınızla web sitesi ve sosyal medya hesabı kurabilirsiniz.
- Hizmetlerinizi ve çalışma alanlarınızı anlatabilirsiniz.
- Bilgilendirici içerik yayımlayabilirsiniz.

**Yapamazsınız**

- Yanıltıcı ve abartılı ifade kullanamazsınız (Yönetmelik md. 7).
- İstatistik ve araştırma sonuçlarını çarpıtamazsınız.
- Reklam olduğunu belirtmeden sponsorlu veya iş birliği içeriği yayımlayamazsınız. Örtülü reklam yasaktır (md. 4/k, 6).
- Sonuç vaat edemezsiniz.
- Danışan bilgisini ve görselini rızasız paylaşamazsınız.

Reklam Kurulu aykırı reklam için durdurma, düzeltme ve idari para cezası verebilir. Şikâyeti tüketiciler, kamu kurumları ve rakipler yapabilir.

## Klinik psikolog ve psikolog farkı {#klinik-fark}

Klinik psikologlar 1219 sayılı Kanun'un ek 13. maddesi kapsamında sağlık meslek mensubu olarak çalışır. Bu yüzden Sağlık Bakanlığına bağlı kuruluşta çalışan klinik psikolog, sağlık tanıtım yönetmeliğinin tüm yasaklarına tabidir. Klinik psikolog unvanı taşımayan psikolog için bu yönetmelik değil, çalıştığı kuruma göre Aile Danışma Merkezleri Yönetmeliği veya genel ticari reklam kuralları uygulanır.

- Unvanınızı olduğu gibi yazın. Klinik psikolog değilseniz "klinik psikolog" yazamazsınız.
- Uzmanlık unvanı yerine eğitim ve sertifika bilgisini ayrı bir bölümde verin.

## Her durumda geçerli ortak kurallar {#ortak-kurallar}

- Yanıltıcı veya bilimsel dayanağı olmayan iddia kullanamazsınız.
- Danışan bilgisini rızası olmadan paylaşamazsınız (6698 sayılı Kanun).
- Unvanı eksik veya fazla yazamazsınız.
- Paylaşımı kim yaparsa yapsın sorumluluk sizdedir.

## Kurallara uygun görünür olmak için yol haritası {#yol-haritasi}

Reklam yasağı görünmez olmak anlamına gelmez. Bilgilendirme serbesttir ve düzenli, doğru içerik güven oluşturur.

1. Bağlı olduğunuz mevzuatı netleştirin.
2. Unvanınızı, eğitiminizi ve iletişim bilgilerinizi içeren sade bir [web sitesi](/tr/web-tasarim) kurun. Sitede son güncelleme tarihi ve editör iletişimi bulunsun.
3. Fiyat, kampanya ve danışan yorumu yerine ruh sağlığı bilgilendirmesi paylaşın. [Sosyal medya yönetimi](/tr/sosyal-medya-yonetimi) bu çerçevede organik içerikle kurulabilir.
4. Arama sonuçlarında bilgilendirici içerikle görünür olun. [SEO ve GEO hizmeti](/tr/seo-hizmeti) reklam vermeden, içerik ve teknik yapı üzerinden çalışır.
5. Ajansla çalışıyorsanız paylaşımların yönetmeliğe uygunluğunu birlikte kontrol edin.
6. Aile Danışma Merkezindeyseniz hesaplarınızı il müdürlüğüne bildirin.

Mesleğinize uygun bir site, içerik ve sosyal medya planı için [iletişim sayfamızdaki talep formunu](/tr/iletisim#contact-form) doldurun, kurallarınızı göz önünde bulundurarak size dönelim.

## Kaynaklar {#kaynaklar}

- [Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik, 12 Kasım 2025, RG 33075 (md. 5, 6, 7, 11, 12)](https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm)
- [Aynı yönetmeliğin metni (Alomaliye)](https://www.alomaliye.com/2025/11/12/saglik-hizmetlerinde-tanitim-ve-bilgilendirme-faaliyetleri-hakkinda-yonetmelik-2025/)
- [Aile Danışma Merkezleri Yönetmeliği, 7 Kasım 2026, RG 33423 (md. 14, 20)](https://www.alomaliye.com/2026/11/07/aile-danisma-merkezleri-yonetmeligi/)
- [1219 sayılı Tababet ve Şuabatı Sanatlarının Tarzı İcrasına Dair Kanun, ek md. 13](https://www.mevzuat.gov.tr)
- [6502 sayılı Tüketicinin Korunması Hakkında Kanun, md. 61 ve Reklam Kurulu (Ticaret Bakanlığı)](https://ticaret.gov.tr/tuketici/ticari-reklamlar/reklam-kuruluna-nasil-basvurulur)
- [Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği](https://www.alomaliye.com/?p=2702)
- [6698 sayılı Kişisel Verilerin Korunması Kanunu](https://www.mevzuat.gov.tr)
- [3359 sayılı Sağlık Hizmetleri Temel Kanunu](https://www.mevzuat.gov.tr)
`,
  },
  {
    id: psychologistPostId,
    lang: "en",
    slug: blogSlugs[psychologistPostId].en,
    cover: { ...psychologistCover, alt: "Two empty chairs with a thin line of light between them" },
    title: "Advertising Rules for Psychologists in Turkey",
    description:
      "Psychologists in Turkey: see what you can and cannot do on your website, social media, Google profile, reviews and pricing, by workplace.",
    category: "Advertising Rules",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    body: `The rules for psychologists in Turkey depend on where you work and whether you are a clinical psychologist. This guide lists what you can and cannot do in each case, in short points. The sources are at the end. This article is not legal advice.

*This article was written with the advice of Clinical Psychologist <a href="https://www.pinarolsen.com" rel="noopener">Pınar Olsen</a>.*

## Which rules apply to you? {#which-rules}

Ask yourself where you work and in what capacity.

- You work in a private healthcare institution or a health professional service unit under the Ministry of Health (Sağlık Bakanlığı). The [healthcare institution rules](#healthcare-institution) apply.
- You work in a Family Counseling Center under the Ministry of Family and Social Services (Aile ve Sosyal Hizmetler Bakanlığı). The [Family Counseling Centers Regulation](#family-counseling) applies.
- You work in neither. The [general commercial advertising rules](#other-settings) apply.

Client confidentiality and personal data rules apply in every case.

## Private healthcare institutions under the Ministry of Health {#healthcare-institution}

The Regulation on Promotion and Information Activities in Healthcare Services (Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik) appeared in the Official Gazette of the Republic of Turkey (Resmî Gazete) No. 33075 on 12 November 2025. It covers healthcare professionals, private healthcare institutions and health tourism intermediaries. Clinical psychologists are healthcare professionals, so the regulation applies to them. The main principle is simple: advertising is banned, information is allowed (Art. 5/1). Whoever posts the content, the person who posts it and the person who has it posted carry the same responsibility (Art. 5/2). If an agency or a social media manager posts for you, you remain responsible.

### Website

**You can**

- State your name, title, education, certificates, memberships and publications.
- Give your address, contact details and working hours.
- Describe your areas of work and the types of service you offer.
- Publish neutral articles about mental health.

**You cannot**

- Leave out the last update date and an editor contact on your site (Art. 5/1-ı).
- Promote methods that science has not proven (Art. 5/1-ç).
- Use wording that suggests you are superior or that exploits trust (Art. 5/1-h).
- Present research or statistics in a misleading way (Art. 5/1-ğ).
- Disparage colleagues or institutions, or direct clients to a specific person or institution (Art. 5/1-c, f, g).
- Use a certificate-based specialist title outside your main and sub specialties (Art. 5/1-d).

### Social media and sponsored content

**You can**

- Share informative and educational posts.
- Post organic, unpaid content.

**You cannot**

- Run sponsored or paid boosted posts (Art. 5/1-i). Institutions may do so only in the first month after opening (Art. 5/1-j).
- Set up search engine and social media keywords or result pages against these rules (Art. 5/1-i).
- Send promotions by phone, message or email to people who did not consent (Art. 5/1-k).
- Turn your service into a giveaway or a gift (Art. 5/1-l).

### Google business profile

**You can**

- Create a free business profile. Add your name, title, address, contact details and working hours.

**You cannot**

- Share prices, discounts or campaigns on the profile (Art. 5/1-m).
- Support the profile with paid ads or paid promotion (Art. 5/1-i).
- Share or highlight client thanks and satisfaction messages as advertising (Art. 5/1-e).

### Photos and images

**You can**

- Show your own photo, your workspace and your institution as they really are.
- Use a client image if you have the client's written or electronic consent (Art. 7).

**You cannot**

- Use misleading or exploitative images, or images edited to misrepresent reality (Art. 7).
- Pay, gift or discount a client in return for consent to use an image (Art. 7).
- Use thanks and satisfaction messages in images as advertising. You must turn off comments, likes and reshares (Art. 7).
- Publish images as sponsored or paid content (Art. 7).

### Client reviews and client stories

**You can**

- Explain mental health through fictional or general examples that identify no one.

**You cannot**

- Share thanks and satisfaction messages from clients or their relatives as advertising (Art. 5/1-e).
- Tell a client's story in a way that identifies the person. Privacy and personal data rules apply (Art. 6).

### Prices and campaigns

**You cannot**

- Publish prices, discounts, campaigns or promotions (Art. 5/1-m).
- Turn your service into a gift or an incentive (Art. 5/1-l).

### What happens if you break the rules

Institutions face administrative fines under Law No. 3359 on Basic Healthcare Services (Sağlık Hizmetleri Temel Kanunu). The Ministry of Trade (Ticaret Bakanlığı) receives a report about healthcare professionals other than doctors and dentists who do not practice independently. The Advertising Board (Reklam Kurulu) then reviews the case under Consumer Protection Law No. 6502 (Art. 12/1-ç). The Ministry monitors the press, social media and websites regularly, and it also acts on tips and complaints (Art. 11).

## Family Counseling Centers {#family-counseling}

Article 14 of the Family Counseling Centers Regulation (Aile Danışma Merkezleri Yönetmeliği) governs promotion. It appeared in the Official Gazette No. 33423 on 7 November 2026.

**You can**

- Promote the center's opening, areas of work and services, and place announcements.
- Give families protective and preventive information.

**You cannot**

- Run promotion based on unethical, misleading or scientifically unverified practices.
- Promote under any title other than "family counselor" (aile danışmanı).
- Act in a way that creates unfair competition against other centers.
- Promote from a website or social media account that you have not reported to the provincial directorate (il müdürlüğü).

You must also take the required measures under the Personal Data Protection Law No. 6698 (Kişisel Verilerin Korunması Kanunu, KVKK). In a center, the provincial fee commission sets the prices. You cannot charge more than the set fee (Art. 20).

## Other settings {#other-settings}

If you are not a clinical psychologist and you do not work in a healthcare institution under the Ministry of Health or in a Family Counseling Center, the healthcare promotion regulation does not apply to you. Article 61 of Consumer Protection Law No. 6502 (Tüketicinin Korunması Hakkında Kanun) and the Regulation on Commercial Advertising and Unfair Commercial Practices (Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği) apply instead.

**You can**

- Open a website and social media accounts under your correct title.
- Describe your services and areas of work.
- Publish informative content.

**You cannot**

- Make misleading or exaggerated claims (Regulation Art. 7).
- Distort statistics or research results.
- Publish sponsored or partnership content without labeling it as an ad. Covert advertising is banned (Art. 4/k, 6).
- Promise outcomes.
- Share client information or images without consent.

The Advertising Board can order you to stop or correct an ad and can fine you. Consumers, public bodies and competitors can file complaints.

## Clinical psychologist or psychologist? {#clinical-difference}

Clinical psychologists work as healthcare professionals under Additional Article 13 of Law No. 1219 on the Practice of Medicine and Allied Arts (Tababet ve Şuabatı Sanatlarının Tarzı İcrasına Dair Kanun). A clinical psychologist in an institution under the Ministry of Health follows every ban in the healthcare promotion regulation. A psychologist without the clinical title follows the Family Counseling Centers Regulation or the general advertising rules, depending on the workplace.

- Write your title exactly as it is. If you are not a clinical psychologist, you cannot use the title "clinical psychologist".
- List your education and certificates in a separate section, not as a specialist title.

## Rules that apply in every case {#common-rules}

- Do not use misleading claims or claims without a scientific basis.
- Do not share client information without consent (Law No. 6698).
- Do not write your title incompletely or with extra words.
- Remember that you carry the responsibility, whoever posts the content.

## A roadmap for staying visible within the rules {#roadmap}

The advertising ban does not make you invisible. Information is allowed, and regular, accurate content builds trust.

1. Identify the regulation that applies to you.
2. Build a simple [website](/en/web-design) with your title, education and contact details. Add the last update date and an editor contact.
3. Share mental health information instead of prices, campaigns and client reviews. [Social media management](/en/social-media-management) can run on organic content within these rules.
4. Appear in search results with informative content. [SEO and GEO services](/en/seo-services) work through content and technical structure, not paid ads.
5. If you work with an agency, check every post against the regulation together.
6. If you work in a Family Counseling Center, report your accounts to the provincial directorate.

For a website, content and social media plan that fits your profession, fill in the [request form on our contact page](/en/contact#contact-form). We will reply with your rules in mind.

## Sources {#sources}

- [Regulation on Promotion and Information Activities in Healthcare Services, 12 November 2025, OG 33075 (Art. 5, 6, 7, 11, 12)](https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm)
- [The same regulation, full text (Alomaliye)](https://www.alomaliye.com/2025/11/12/saglik-hizmetlerinde-tanitim-ve-bilgilendirme-faaliyetleri-hakkinda-yonetmelik-2025/)
- [Family Counseling Centers Regulation, 7 November 2026, OG 33423 (Art. 14, 20)](https://www.alomaliye.com/2026/11/07/aile-danisma-merkezleri-yonetmeligi/)
- [Law No. 1219 on the Practice of Medicine and Allied Arts, Additional Art. 13](https://www.mevzuat.gov.tr)
- [Consumer Protection Law No. 6502, Art. 61 and the Advertising Board (Ministry of Trade)](https://ticaret.gov.tr/tuketici/ticari-reklamlar/reklam-kuruluna-nasil-basvurulur)
- [Regulation on Commercial Advertising and Unfair Commercial Practices](https://www.alomaliye.com/?p=2702)
- [Personal Data Protection Law No. 6698](https://www.mevzuat.gov.tr)
- [Law No. 3359 on Basic Healthcare Services](https://www.mevzuat.gov.tr)
`,
  },
  {
    id: seoAgencyPostId,
    lang: "tr",
    slug: blogSlugs[seoAgencyPostId].tr,
    cover: { ...seoAgencyCover, alt: "Büyüteç altında arama sonuçları, onay işaretli bir liste ve yükselen bir çizgi grafiği" },
    title: "SEO Ajansı Nasıl Seçilir? İzmir SEO Uzmanı ve Ajans Seçim Rehberi",
    seoTitle: "SEO Ajansı Nasıl Seçilir? İzmir Rehberi",
    description:
      "SEO ajansı ve İzmir SEO uzmanı seçerken sorulacak sorular, kırmızı bayraklar, SEO analizi, yapay zekâ ve SEO ile fiyatların nasıl okunacağı.",
    category: "SEO",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    body: `Doğru SEO ajansı, ilk sırayı garanti eden değil; ne yapacağını, ne zaman göstereceğini ve nasıl ölçeceğini yazılı söyleyendir. Bu yazıda ajansa sormanız gereken soruları, Google'ın uyardığı kırmızı bayrakları ve fiyatların nasıl okunacağını topladık. İzmir merkezli bir ekip olarak eGenHub'ın bu sorulara nasıl yaklaştığını da her bölümde anlatıyoruz.

## SEO nedir, SEO ne demek? {#seo-nedir}

SEO, arama motoru optimizasyonunun kısaltmasıdır. Amaç, arama motorlarının içeriğinizi anlaması ve insanların sizi bulup ziyaret etmesidir [[1]](#kaynak-1). Etkisi hemen görünmez: bazı değişiklikler saatler, bazıları aylar alır [[2]](#kaynak-2). Bu yüzden SEO tek seferlik bir ayar değil, düzenli takip gerektiren bir çalışmadır. [SEO ve GEO hizmetimiz](/tr/seo-hizmeti) de bu düzenli takip üzerine kuruludur.

## İyi bir SEO ajansından ne beklenir? {#beklenti}

Üç şey: teknik düzen, düzenli içerik ve ne yapıldığını gösteren rapor. Google, özellikle yeni site kurarken ve siteyi yeniden tasarlarken bir SEO uzmanıyla çalışmayı anlamlı buluyor [[3]](#kaynak-3). eGenHub'da SEO, web sitesi çalışmasıyla aynı ekipte yürür; yeni sitenizin teknik düzeni baştan doğru kurulur. [Web sitesi paketlerimize](/tr/web-tasarim) ve [SEO ve GEO hizmetimize](/tr/seo-hizmeti) göz atabilirsiniz.

## Ajansa sorulacak sorular {#sorular}

Google'ın önerdiği sorular şunlar [[3]](#kaynak-3):

- Önceki çalışmalardan örnek gösterebilir mi? [Referanslarımızı](/tr/referanslar) inceleyebilirsiniz.
- Hangi sonuçlar, hangi sürede beklenmeli?
- Başarı nasıl ölçülüyor ve ne sıklıkla raporlanıyor?
- Sektörde ve bölgede deneyimi var mı?
- Eski müşterilerini referans verir mi?
- Garanti veriyor mu? Verirse nedenini sorun.

Biz bu soruların hepsini teklif aşamasında yazılı olarak konuşuyoruz. Daha fazla soru için [sıkça sorulan sorular sayfamıza](/tr/sss) bakabilir, kapsamı ve bütçeyi [paketler sayfamızdan](/tr/paketler) karşılaştırabilirsiniz.

## Kırmızı bayraklar {#bayraklar}

Google'ın listesinden [[3]](#kaynak-3):

- **İlk sıra garantisi.** Hiç kimse Google'da bir numara garantisi veremez.
- **"Google ile özel ilişkimiz var" iddiası.** Google, sıralamaya para karşılığı site almıyor.
- **Link satışı, link ağı, binlerce arama motoruna kayıt.**
- **Ne yaptığını anlatmayan ajans.** Tuttuğunuz firmanın eylemlerinden siz sorumlusunuz.
- **Kendilerine link vermenizi isteyen ajans.**
- **Yanıltıcı veya gizli içerik.** Siteniz Google dizininden çıkarılabilir.
- **İstemediğiniz halde gelen "birinci sayfaya çıkarız" e-postaları.**

eGenHub bu vaatlerin hiçbirini vermez. Bunun yerine kapsamı, süreyi ve ölçülecek göstergeleri yazılı olarak sunarız.

## Tek kişilik uzman mı, ekipli ajans mı? {#uzman-ajans}

İzmir'de SEO arayanlar çoğunlukla bu ikisi arasında kalır. Google, uzmanın sektör ve bölge deneyimini sormayı öneriyor [[3]](#kaynak-3). Tek kişiyle çalışmanın artısı doğrudan muhatap olmaktır. Ancak SEO tek bir beceri değildir: teknik düzen, içerik üretimi, web sitesi geliştirme ve raporlama aynı anda yürümelidir. Bunlardan biri aksadığında, örneğin kişi yoğun olduğunda veya ulaşılamadığında, çalışmanın tamamı durur.

Ekipli bir ajansta bu işler paylaşılır. Teknik düzeni, içeriği ve raporu ayrı uzmanlar yürütür, siz de tek bir muhatapla ilerlersiniz. SEO'nun zemini hızlı bir [web sitesi](/tr/web-tasarim), içeriğin duyulması ise [sosyal medya yönetimiyle](/tr/sosyal-medya-yonetimi) güçlenir. eGenHub bu üçünü tek ekipte toplar: web sitesi, SEO ve GEO ile sosyal medya birlikte planlanır, böylece koordinasyon için ayrı ajanslarla uğraşmazsınız. Biz İzmir merkezliyiz; online görüşme herkese açık, yüz yüze görüşme İzmir'de. Ekibi tanımak için [hakkımızda sayfasına](/tr/hakkimizda) bakabilirsiniz.

Google Trends'e göre İzmir'de son 12 ayda "seo ajansı" ve "izmir seo uzmanı" aramaları yükselişte [[4]](#kaynak-4).

## SEO analizi ve SEO testi {#analiz-test}

İyi bir ajans işe SEO analiziyle başlar: sayfalarınız dizinde mi, hangi aramalarda görünüyorsunuz, teknik hata, hız ve mobil uyum nasıl. Bu analizin sonuçları Google Search Console ve PageSpeed Insights gibi ücretsiz araçların verileriyle de doğrulanabilir. İyi bir ajans bu verileri sizinle paylaşır ve ne anlama geldiğini anlatır. Rapor yalnızca rakam listesinden oluşuyorsa yorum ve yapılacaklar listesi isteyin.

eGenHub'da çalışma, sitenizin mevcut durumunu birlikte konuşarak başlar. [İletişim sayfamızdan](/tr/iletisim#contact-form) bize ulaşabilirsiniz.

## En iyi SEO aracı hangisi? {#arac}

İnsanlar sık sık "en iyi SEO aracı" diye arıyor ama tek bir en iyi araç yok. Google, üçüncü taraf araçları onaylamadığını ve "Google onaylı" diyenlere dikkat edilmesi gerektiğini söylüyor [[3]](#kaynak-3). Aracı ihtiyaca göre seçmek gerekir; asıl önemli olan, raporu yorumlayıp işe çeviren ekiptir.

## Yapay zekâ ve SEO {#ai-seo}

Google'a göre yapay zekâ cevapları için ayrı bir disiplin gerekmiyor; temel SEO geçerli. Özel bir dosya eklemek ya da içeriği parçalara bölmek de şart değil. Görünmek için sayfanın dizinlenmiş olması gerekiyor ve bu bile yer garantisi vermiyor [[5]](#kaynak-5). Yani yapay zekâ SEO'su, sağlam bir SEO temelinin üstüne kurulur. [GEO çalışmamız](/tr/seo-hizmeti) da böyle ilerler.

Yapay zekâ araçları taslak ve analizde zaman kazandırır, ama doğrulama ve sorumluluk insanda kalır. Ajans yapay zekâyı nerede kullandığını size söylemelidir.

## SEO hizmeti fiyatları nasıl okunur? {#fiyat}

SEO hizmeti fiyatı arayanlar genelde tek bir rakam bulmaya çalışıyor, ama güvenilir bir piyasa ortalaması yok. Fiyat; sitenin durumuna, rekabete, içerik miktarına ve çalışma sıklığına göre değişir. Teklifte kapsam, süre, raporlanacak göstergeler ve sözleşmenin sonlanma koşulu yazılı olmalı. Kapsamı belirsiz ucuz teklif, sonradan pahalı olandır. Güncel paketlerimiz için [paketler sayfamıza](/tr/paketler), SEO ve GEO ayrıntıları için [hizmet sayfamıza](/tr/seo-hizmeti) bakabilirsiniz.

## Sık sorulan sorular {#sss}

### SEO nedir?

Sitenizin arama motorlarında anlaşılır ve bulunabilir olması için yapılan çalışmadır.

### SEO ne demek?

Arama motoru optimizasyonu. SEO nedir sorusuyla aynıdır.

### Google SEO diğer arama motorlarından farklı mı?

Temeller benzer: kaliteli içerik, hızlı site, doğru başlıklar. Bu yazıdaki kaynaklar Google'a aittir.

### Ajansın İzmir'de olması şart mı?

Hayır. Sektörde kanıtlanabilir deneyim, örnek çalışma ve net kapsam daha önemli. Yine de yüz yüze çalışmak isteyenler için eGenHub İzmir'de görüşmeye hazır.

### SEO sonuçları ne kadar sürede görülür?

Saatlerden aylara kadar değişir [[2]](#kaynak-2). Kesin süre veren, tahmin yürütüyordur.

### Yapay zekâ SEO'su ayrı bir hizmet mi?

Google'a göre değil [[5]](#kaynak-5).

### SEO'yu web sitesi ve sosyal medyayla birlikte almak mantıklı mı?

Evet. SEO'nun etkisi sitenin hızına ve içerik kalitesine bağlıdır, içeriğin duyulması da sosyal medyayla güçlenir. Üçü tek ekipte olunca iş birbirini bekletmez. Ayrıntılar için [hizmetlerimize](/tr/hizmetler) göz atabilirsiniz.

### eGenHub ile nasıl başlarım?

[İletişim sayfamızdaki formu](/tr/iletisim#contact-form) doldurun, sitenizin durumunu birlikte konuşalım.

## SEO ajansı seçerken bizimle konuşun {#baslayin}

Doğru ajansı seçmek için yukarıdaki soruları bize de sorabilirsiniz. Önce [SEO ve GEO hizmetimizi](/tr/seo-hizmeti) ve [referanslarımızı](/tr/referanslar) inceleyin, ardından [iletişim sayfamızdan teklif isteyin](/tr/iletisim#contact-form). Sitenizin durumunu birlikte konuşup size uygun kapsamı yazılı olarak sunalım.

## Kaynaklar {#kaynaklar}

1. Google Search Central, [SEO Başlangıç Kılavuzu](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), 1 Aralık 2026. {#kaynak-1}
2. Aynı kılavuz, değişikliklerin etkisini görme süresi bölümü, 1 Aralık 2026. {#kaynak-2}
3. Google Search Central, [SEO uzmanı tutma rehberi](https://developers.google.com/search/docs/fundamentals/do-i-need-seo), 5 Haziran 2026. {#kaynak-3}
4. Google Trends, İzmir, son 12 ay, Google Web Arama, 22 Aralık 2026 tarihli ekran görüntüsü. {#kaynak-4}
5. Google Search Central, [Yapay zekâ özellikleri ve web siteniz](https://developers.google.com/search/docs/appearance/ai-features), 2 Aralık 2026. {#kaynak-5}
`,
  },
  {
    id: seoAgencyPostId,
    lang: "en",
    slug: blogSlugs[seoAgencyPostId].en,
    cover: { ...seoAgencyCover, alt: "A magnifying glass over search results, a checklist with ticked items and a rising line chart" },
    title: "How to Choose an SEO Agency: A Guide to Hiring an SEO Expert or Agency in İzmir",
    seoTitle: "How to Choose an SEO Agency in İzmir: A Guide",
    description:
      "Questions to ask an SEO agency or SEO expert in İzmir, red flags, SEO audits, AI and SEO, and how to read SEO service pricing.",
    category: "SEO",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    body: `The right SEO agency is not the one that promises first place. It is the one that tells you in writing what it will do, when you will see it, and how it will measure it. This article covers the questions to ask an agency, the red flags Google warns about, and how to read SEO pricing. As a team based in İzmir, we also show how eGenHub approaches each point.

## What is SEO? {#what-is-seo}

SEO stands for search engine optimization. The goal is for search engines to understand your content, and for people to find your site and decide to visit it [[1]](#source-1). The effect is not immediate: some changes take hours, others take months [[2]](#source-2). That makes SEO an ongoing effort rather than a one-time setting, and our [SEO and GEO service](/en/seo-services) is built around that ongoing follow-up.

## What to expect from a good SEO agency {#expectations}

Three things: a sound technical setup, regular content, and a report that shows what was done. Google considers working with an SEO specialist especially worthwhile when you launch a new site or redesign an existing one [[3]](#source-3). At eGenHub, SEO runs in the same team as website work, so your new site's technical setup is right from the start. See our [website packages](/en/web-design) and [SEO and GEO service](/en/seo-services).

## Questions to ask an agency {#questions}

Questions Google recommends asking [[3]](#source-3):

- Can they show examples of past work? You can browse our [references](/en/references).
- What results should you expect, and in what timeframe?
- How is success measured, and how often is it reported?
- Do they have experience in your industry and region?
- Will they put you in touch with former clients?
- Do they offer guarantees? If so, ask why.

We go through all of these in writing at the proposal stage. For more questions, see our [FAQ page](/en/faq), and compare scope and budget on our [packages page](/en/packages).

## Red flags {#red-flags}

From Google's list [[3]](#source-3):

- **A guaranteed first place.** No one can guarantee a number one ranking on Google.
- **A claim of a special relationship with Google.** Google does not take money to rank sites.
- **Selling links, link networks, or submitting to thousands of search engines.**
- **An agency that will not explain what it does.** You are responsible for the actions of the company you hire.
- **An agency that asks you to link to them.**
- **Deceptive or hidden content.** Your site can be removed from Google's index.
- **Unsolicited emails promising "page one".**

eGenHub makes none of these promises. Instead, we put the scope, the timeline and the metrics to be measured in writing.

## A solo expert or an agency team? {#expert-or-agency}

Most people looking for SEO in İzmir end up choosing between these two. Google suggests asking about the specialist's experience in your industry and region [[3]](#source-3). Working with one person has the advantage of a direct contact. But SEO is not a single skill: technical setup, content, website development and reporting have to move together. When one of them stalls, for example when that person is busy or unavailable, the whole effort stops.

In an agency team these tasks are shared. Different specialists handle the technical setup, the content and the report, while you deal with a single contact. A fast [website](/en/web-design) is the foundation of SEO, and [social media management](/en/social-media-management) helps your content get noticed. eGenHub brings the three together in one team: website, SEO and GEO, and social media are planned together, so you do not have to coordinate separate agencies. We are based in İzmir; online meetings are open to everyone, and in-person meetings take place in İzmir. To get to know the team, visit our [about page](/en/about).

On Google Trends, searches for "seo ajansı" (SEO agency) and "izmir seo uzmanı" (SEO expert in İzmir) have been rising over the past 12 months [[4]](#source-4).

## SEO audit and SEO test {#audit-test}

A good agency starts with an SEO audit: are your pages indexed, which searches do you appear in, and how are your technical health, speed and mobile experience. The results can also be checked against free tools such as Google Search Console and PageSpeed Insights. A good agency shares this data with you and explains what it means. If a report is only a list of numbers, ask for interpretation and a to-do list.

At eGenHub, the work starts by talking through the current state of your site together. You can reach us through our [contact page](/en/contact#contact-form).

## What is the best SEO tool? {#tools}

People often search for the best SEO tool, but there is no single best one. Google says it does not endorse third-party tools and warns against any tool that claims to be "approved" by Google [[3]](#source-3). Choose a tool for your need. What matters most is the team that interprets the report and turns it into work.

## AI and SEO {#ai-seo}

According to Google, AI answers do not require a separate discipline, and standard SEO applies. You do not need a special file or to split your content into pieces. To appear, a page must be indexed, and even that does not guarantee a spot [[5]](#source-5). In other words, SEO for AI is built on a solid SEO foundation, and [our GEO work](/en/seo-services) runs the same way.

AI tools can save time on drafts and analysis, but verification and responsibility stay with people. An agency should tell you where it uses AI.

## How to read SEO service pricing {#pricing}

People who look up SEO service pricing usually want a single number, but there is no reliable market average. Pricing depends on the state of your site, the competition, the amount of content and how often the work happens. A proposal should state the scope, the duration, the metrics that will be reported and the terms for ending the contract. A cheap offer with an unclear scope usually ends up costing more. For our current packages, see our [packages page](/en/packages), and for SEO and GEO details, our [service page](/en/seo-services).

## Frequently asked questions {#faq}

### What is SEO?

The work done so your site is understood and found in search engines.

### What does SEO mean?

Search engine optimization. It is the same question as "what is SEO".

### Is Google SEO different from other search engines?

The basics are similar: quality content, a fast site, correct headings. The sources in this article are Google's.

### Does the agency have to be in İzmir?

No. Proven industry experience, example work and a clear scope matter more. Still, if you prefer to work in person, eGenHub is ready to meet in İzmir.

### How long do SEO results take?

Anywhere from hours to months [[2]](#source-2). Anyone who gives you an exact timeline is guessing.

### Is SEO for AI a separate service?

According to Google, no [[5]](#source-5).

### Does it make sense to get SEO together with a website and social media?

Yes. The impact of SEO depends on site speed and content quality, and social media helps that content get noticed. With all three in one team, the work does not wait on each other. See our [services](/en/services) for details.

### How do I start with eGenHub?

Fill in the [form on our contact page](/en/contact#contact-form) and let's talk through your site together.

## Talk to us before you choose an SEO agency {#get-started}

You can ask us every question above. Start with our [SEO and GEO service](/en/seo-services) and our [references](/en/references), then [request a proposal from our contact page](/en/contact#contact-form). We will talk through the state of your site and put a fitting scope in writing.

## Sources {#sources}

1. Google Search Central, [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), 1 December 2026. {#source-1}
2. Same guide, section on how long changes take to show, 1 December 2026. {#source-2}
3. Google Search Central, [guide to hiring an SEO](https://developers.google.com/search/docs/fundamentals/do-i-need-seo), 5 June 2026. {#source-3}
4. Google Trends, İzmir, past 12 months, Google Web Search, screenshot taken 22 December 2026. {#source-4}
5. Google Search Central, [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), 2 December 2026. {#source-5}
`,
  },
];
