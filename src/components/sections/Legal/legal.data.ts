import type { Locale } from "@/i18n/config";

export type LegalKey = "privacy" | "cookies" | "terms";

export type LegalBlock = {
  title: string;
  paragraphs?: string[];
  list?: string[];
};

export type LegalSection = LegalBlock & {
  id: string;
  subsections?: LegalBlock[];
};

export type LegalDocument = {
  eyebrow: string;
  title: string;
  intro: string[];
  sections: LegalSection[];
};

export type LegalLabels = {
  updatedLabel: string;
  updated: string;
  contentsLabel: string;
  relatedLabel: string;
  contactTitle: string;
  contactText: string;
  contactLink: string;
  related: Record<LegalKey, string>;
};

export const legalRoutes = {
  privacy: "/privacy",
  cookies: "/cookies",
  terms: "/terms",
} as const;

const labels: Record<Locale, LegalLabels> = {
  tr: {
    updatedLabel: "Son güncelleme",
    updated: "19 Aralık 2026",
    contentsLabel: "İçindekiler",
    relatedLabel: "İlgili yasal sayfalar",
    contactTitle: "İletişim",
    contactText:
      "Bu metinle ilgili sorularınız veya talepleriniz için eGenHub ile iletişim sayfası üzerinden bize ulaşabilirsiniz.",
    contactLink: "eGenHub iletişim sayfası",
    related: {
      privacy: "Gizlilik Politikası ve KVKK Aydınlatma Metni",
      cookies: "Çerez Politikası",
      terms: "Kullanım Koşulları",
    },
  },
  en: {
    updatedLabel: "Last updated",
    updated: "December 19, 2026",
    contentsLabel: "Contents",
    relatedLabel: "Related legal pages",
    contactTitle: "Contact",
    contactText:
      "For questions or requests about this document, you can reach eGenHub through our contact page.",
    contactLink: "eGenHub contact page",
    related: {
      privacy: "Privacy Policy and Data Protection Notice",
      cookies: "Cookie Policy",
      terms: "Terms of Use",
    },
  },
};

const documents: Record<LegalKey, Record<Locale, LegalDocument>> = {
  privacy: {
    tr: {
      eyebrow: "Yasal",
      title: "Gizlilik Politikası ve KVKK Aydınlatma Metni",
      intro: [
        "Bu metin, eGenHub olarak web sitemizi ziyaret ettiğinizde ve bizimle iletişime geçtiğinizde kişisel verilerinizi nasıl işlediğimizi, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında aydınlatma yükümlülüğümüz çerçevesinde açıklar.",
      ],
      sections: [
        {
          id: "veri-sorumlusu",
          title: "Veri sorumlusu",
          paragraphs: [
            "Kişisel verilerinizin işlenmesinde veri sorumlusu eGenHub'dır. Veri sorumlusuna ulaşmak için bu metnin sonundaki iletişim bağlantısını kullanabilirsiniz.",
          ],
        },
        {
          id: "islenen-veriler",
          title: "İşlenen kişisel veriler",
          paragraphs: [
            "Web sitemizi kullanımınıza göre aşağıdaki kişisel veri kategorileri işlenebilir:",
          ],
          subsections: [
            {
              title: "Kimlik ve iletişim bilgileri",
              paragraphs: [
                "İletişim formunu doldurduğunuzda veya bizimle yazıştığınızda paylaştığınız ad, soyad, telefon numarası ve e-posta adresi.",
              ],
            },
            {
              title: "Talep ve işlem bilgileri",
              paragraphs: [
                "Seçtiğiniz hizmetler, faaliyet gösterdiğiniz sektör ve mesajınızın içeriği gibi, teklif ve görüşme sürecini yürütmek için ilettiğiniz bilgiler.",
              ],
            },
            {
              title: "İşlem güvenliği ve kullanım bilgileri",
              paragraphs: [
                "IP adresi, tarayıcı ve cihaz türü, dil tercihi, ziyaret edilen sayfalar ve ziyaret zamanı gibi sunucu kayıtlarında ve güvenlik amacıyla tutulan teknik veriler.",
              ],
            },
            {
              title: "Analitik veriler",
              paragraphs: [
                "Açık rızanız olması halinde Google Analytics aracılığıyla toplanan, sitenin nasıl kullanıldığına dair istatistiksel veriler. Ayrıntılar için Çerez Politikası'na bakabilirsiniz.",
              ],
            },
          ],
        },
        {
          id: "amaclar",
          title: "İşleme amaçları",
          list: [
            "İletişim formu ve diğer kanallardan gelen talepleri yanıtlamak, teklif hazırlamak ve görüşme sürecini yürütmek",
            "Web sitesinin güvenliğini sağlamak ve kötüye kullanımı önlemek",
            "Web sitesinin performansını ve kullanım deneyimini ölçmek ve iyileştirmek (yalnızca açık rızanızla)",
            "Hukuki yükümlülüklerimizi yerine getirmek ve olası uyuşmazlıklarda haklarımızı korumak",
          ],
        },
        {
          id: "hukuki-sebepler",
          title: "Toplama yöntemi ve hukuki sebepler",
          paragraphs: [
            "Kişisel verileriniz, web sitesi, iletişim formu, e-posta, telefon ve mesajlaşma kanalları gibi otomatik ve otomatik olmayan yollarla toplanır. İşleme faaliyetleri KVKK'nın 5. maddesindeki şu hukuki sebeplere dayanır:",
          ],
          list: [
            "Bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması, talebiniz üzerine sözleşme öncesi görüşmelerin yürütülmesi",
            "Hukuki yükümlülüğümüzün yerine getirilmesi",
            "Temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru menfaatlerimiz (web sitesi güvenliği gibi)",
            "Açık rızanız (analitik çerezler ve benzeri teknolojiler)",
          ],
        },
        {
          id: "aktarim",
          title: "Kişisel verilerin aktarılması",
          paragraphs: [
            "Kişisel verileriniz yukarıdaki amaçlarla sınırlı olarak ve KVKK'nın 8. ve 9. maddelerine uygun şekilde aktarılabilir:",
          ],
          list: [
            "Web sitesi barındırma, e-posta ve iletişim altyapısı sağlayan hizmet sağlayıcılarımıza",
            "Açık rıza vermeniz halinde, analitik hizmeti sağlayan Google'a. Google'ın sunucuları yurt dışında bulunabileceğinden bu durumda veriler yurt dışına aktarılabilir",
            "Yasal olarak yetkili kamu kurum ve kuruluşlarına, talep halinde ve mevzuatın izin verdiği ölçüde",
          ],
        },
        {
          id: "saklama",
          title: "Saklama süresi",
          paragraphs: [
            "Kişisel verileriniz, işlendikleri amaç için gerekli olan süre boyunca ve ilgili mevzuatta öngörülen saklama ve zamanaşımı süreleri kadar saklanır. Bu sürelerin sonunda verileriniz silinir, yok edilir veya anonim hale getirilir. Analitik verilerin saklama süresi, kullanılan analitik hizmetinin ayarlarına göre belirlenir.",
          ],
        },
        {
          id: "guvenlik",
          title: "Veri güvenliği",
          paragraphs: [
            "Kişisel verilerinizin hukuka aykırı olarak işlenmesini ve erişilmesini önlemek için makul teknik ve idari tedbirler alıyoruz. Buna rağmen internet üzerinden yapılan hiçbir iletimin tamamen risksiz olmadığını hatırlatırız.",
          ],
        },
        {
          id: "haklariniz",
          title: "KVKK madde 11 kapsamındaki haklarınız",
          paragraphs: ["Veri sahibi olarak şu haklara sahipsiniz:"],
          list: [
            "Kişisel verilerinizin işlenip işlenmediğini öğrenme",
            "İşlenmişse buna ilişkin bilgi talep etme",
            "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme",
            "Yurt içinde veya yurt dışında verilerin aktarıldığı üçüncü kişileri bilme",
            "Eksik veya yanlış işlenmişse düzeltilmesini isteme",
            "KVKK'nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme",
            "Düzeltme, silme ve yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme",
            "İşlenen verilerin otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme",
            "Kanuna aykırı işlenmesi nedeniyle zarara uğramanız halinde zararın giderilmesini talep etme",
          ],
        },
        {
          id: "basvuru",
          title: "Başvuru yöntemi",
          paragraphs: [
            "Haklarınızı kullanmak için taleplerinizi, kimliğinizi doğrulayacak bilgilerle birlikte aşağıdaki iletişim bağlantısı üzerinden bize iletebilirsiniz. Başvurunuz, niteliğine göre en geç otuz gün içinde sonuçlandırılır. Ayrıca Kişisel Verileri Koruma Kurumu'na şikayette bulunma hakkınız saklıdır.",
          ],
        },
        {
          id: "guncellemeler",
          title: "Değişiklikler",
          paragraphs: [
            "Bu metni mevzuattaki veya uygulamalarımızdaki değişikliklere göre güncelleyebiliriz. Güncel sürüm her zaman bu sayfada yayımlanır ve sayfanın başındaki tarih güncellenir.",
          ],
        },
      ],
    },
    en: {
      eyebrow: "Legal",
      title: "Privacy Policy and Data Protection Notice",
      intro: [
        "This notice explains how eGenHub processes your personal data when you visit our website or contact us, in line with our disclosure obligations under Turkish Personal Data Protection Law No. 6698 (KVKK).",
      ],
      sections: [
        {
          id: "data-controller",
          title: "Data controller",
          paragraphs: [
            "eGenHub is the data controller for the processing of your personal data. You can reach the data controller through the contact link at the end of this document.",
          ],
        },
        {
          id: "data-we-process",
          title: "Personal data we process",
          paragraphs: [
            "Depending on how you use our website, the following categories of personal data may be processed:",
          ],
          subsections: [
            {
              title: "Identity and contact details",
              paragraphs: [
                "Your name, phone number and email address when you fill in the contact form or write to us.",
              ],
            },
            {
              title: "Request and transaction details",
              paragraphs: [
                "Information you send to run the quote and discussion process, such as the services you select, your sector and the content of your message.",
              ],
            },
            {
              title: "Security and usage data",
              paragraphs: [
                "Technical data kept in server logs and for security purposes, such as IP address, browser and device type, language preference, pages visited and time of visit.",
              ],
            },
            {
              title: "Analytics data",
              paragraphs: [
                "Statistical data about how the site is used, collected through Google Analytics only if you give consent. See the Cookie Policy for details.",
              ],
            },
          ],
        },
        {
          id: "purposes",
          title: "Purposes of processing",
          list: [
            "Responding to requests that reach us through the contact form and other channels, preparing quotes and running the discussion process",
            "Keeping the website secure and preventing abuse",
            "Measuring and improving website performance and user experience (only with your consent)",
            "Meeting our legal obligations and protecting our rights in potential disputes",
          ],
        },
        {
          id: "legal-bases",
          title: "Collection method and legal bases",
          paragraphs: [
            "Your personal data is collected through automatic and non-automatic means such as the website, the contact form, email, phone and messaging channels. Processing relies on the following legal bases in Article 5 of KVKK:",
          ],
          list: [
            "It is directly related to the formation or performance of a contract, including pre-contract discussions at your request",
            "Compliance with our legal obligations",
            "Our legitimate interests, provided they do not harm your fundamental rights and freedoms (for example website security)",
            "Your explicit consent (analytics cookies and similar technologies)",
          ],
        },
        {
          id: "transfers",
          title: "Transfer of personal data",
          paragraphs: [
            "Your personal data may be transferred only for the purposes above and in line with Articles 8 and 9 of KVKK:",
          ],
          list: [
            "To service providers that supply website hosting, email and communication infrastructure",
            "If you give consent, to Google, which provides the analytics service. Because Google's servers may be located abroad, data may be transferred abroad in this case",
            "To legally authorized public bodies and institutions, on request and to the extent permitted by law",
          ],
        },
        {
          id: "retention",
          title: "Retention period",
          paragraphs: [
            "Your personal data is kept for as long as needed for the purpose of processing and for the retention and limitation periods set out in the applicable legislation. After these periods, your data is deleted, destroyed or anonymized. The retention period for analytics data follows the settings of the analytics service used.",
          ],
        },
        {
          id: "security",
          title: "Data security",
          paragraphs: [
            "We take reasonable technical and administrative measures to prevent unlawful processing of and access to your personal data. Please remember that no transmission over the internet is completely risk-free.",
          ],
        },
        {
          id: "your-rights",
          title: "Your rights under Article 11 of KVKK",
          paragraphs: ["As a data subject, you have the right to:"],
          list: [
            "Learn whether your personal data is processed",
            "Request information if it has been processed",
            "Learn the purpose of processing and whether it is used accordingly",
            "Know the third parties to whom your data is transferred, in Türkiye or abroad",
            "Request correction if your data is incomplete or inaccurate",
            "Request deletion or destruction under the conditions in Article 7 of KVKK",
            "Request that correction, deletion and destruction be notified to third parties who received your data",
            "Object to a result against you that arises from analysis of your data exclusively by automated systems",
            "Claim compensation if you suffer damage because of unlawful processing",
          ],
        },
        {
          id: "how-to-apply",
          title: "How to apply",
          paragraphs: [
            "To exercise your rights, send your request together with information that verifies your identity through the contact link below. Depending on its nature, your request will be concluded within thirty days at the latest. You also keep the right to file a complaint with the Personal Data Protection Authority.",
          ],
        },
        {
          id: "changes",
          title: "Changes",
          paragraphs: [
            "We may update this document to reflect changes in legislation or in our practices. The current version is always published on this page and the date at the top is updated.",
          ],
        },
      ],
    },
  },
  cookies: {
    tr: {
      eyebrow: "Yasal",
      title: "Çerez Politikası",
      intro: [
        "Bu politika, eGenHub web sitesinde hangi çerezlerin ve benzeri teknolojilerin kullanıldığını, bunların neden kullanıldığını ve tercihlerinizi nasıl yönetebileceğinizi açıklar.",
      ],
      sections: [
        {
          id: "cerez-nedir",
          title: "Çerez nedir",
          paragraphs: [
            "Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınıza veya cihazınıza kaydedilen küçük metin dosyalarıdır. Yerel depolama (localStorage) gibi benzer teknolojiler de aynı amaçla kullanılabilir. Bu politikada bunların tümü çerez olarak anılır.",
          ],
        },
        {
          id: "kullandigimiz-cerezler",
          title: "Kullandığımız çerez türleri",
          subsections: [
            {
              title: "Zorunlu çerezler",
              paragraphs: [
                "Sitenin çalışması için gereklidir ve onayınız aranmaz. Dil tercihinizi hatırlayan NEXT_LOCALE çerezi ve çerez tercihinizi tarayıcınızda saklayan yerel depolama kaydı bu gruba girer.",
              ],
            },
            {
              title: "Analitik çerezler",
              paragraphs: [
                "Ziyaretçilerin siteyi nasıl kullandığını anlamamızı sağlar. Bu amaçla Google Analytics kullanılır ve _ga ile _ga_ önekli çerezler oluşturulur. Bu çerezler yalnızca açık rızanızla ve siteyi kullanım biçiminize dair anonimleştirilmiş istatistikler üretmek için kullanılır. Standart ayarlarda bu çerezlerin ömrü yaklaşık iki yıldır.",
              ],
            },
            {
              title: "Reklam ve pazarlama çerezleri",
              paragraphs: [
                "Şu anda reklam veya pazarlama amacıyla çerez kullanmıyoruz. İleride Google Tag Manager gibi etiket yönetim araçlarını veya benzer hizmetleri kullanmamız halinde, bu politikayı güncelleyecek ve bu tür çerezleri yalnızca açık rızanızla çalıştıracağız.",
              ],
            },
          ],
        },
        {
          id: "riza-yonetimi",
          title: "Rıza yönetimi ve Google Consent Mode",
          paragraphs: [
            "Siteyi ilk ziyaretinizde bir çerez bildirimi gösterilir. Analitik çerezlere ilişkin Kabul et veya Reddet seçeneklerinden birini seçebilirsiniz. Seçiminiz yapılana kadar ve reddetmeniz halinde Google Analytics yüklenmez ve analitik çerez oluşturulmaz.",
            "Google Consent Mode v2 kapsamında analitik ve reklam depolama izinleri varsayılan olarak reddedilmiş durumdadır. Yalnızca analitik çerezleri kabul ettiğinizde analitik depolama izni verilir. Reklam amaçlı izinler verilmez.",
            "Tercihiniz tarayıcınızın yerel depolama alanında saklanır. Sayfanın alt bölümündeki Çerez tercihlerini değiştir düğmesiyle kararınızı dilediğiniz zaman değiştirebilirsiniz.",
          ],
        },
        {
          id: "tarayicidan-silme",
          title: "Çerezleri tarayıcınızdan yönetme ve silme",
          paragraphs: [
            "Çerezleri tarayıcı ayarlarınızdan engelleyebilir veya silebilirsiniz. Ayarların yeri tarayıcıya göre değişir; genellikle Gizlilik ve güvenlik veya Geçmiş bölümünde yer alır. Zorunlu çerezleri engellemeniz halinde dil tercihi gibi bazı özellikler çalışmayabilir.",
            "Google Analytics'in tüm sitelerde veri toplamasını engellemek için Google'ın sunduğu tarayıcı eklentisini de kullanabilirsiniz.",
          ],
        },
        {
          id: "kisisel-veriler",
          title: "Kişisel verilerin korunması",
          paragraphs: [
            "Çerezler aracılığıyla işlenen kişisel veriler, Gizlilik Politikası ve KVKK Aydınlatma Metni kapsamında korunur. Veri saklama, aktarım ve KVKK madde 11 hakları için ilgili sayfaya bakabilirsiniz.",
          ],
        },
        {
          id: "guncellemeler",
          title: "Değişiklikler",
          paragraphs: [
            "Kullandığımız çerezler veya mevzuat değiştiğinde bu politikayı güncelleyebiliriz. Güncel sürüm her zaman bu sayfada yayımlanır.",
          ],
        },
      ],
    },
    en: {
      eyebrow: "Legal",
      title: "Cookie Policy",
      intro: [
        "This policy explains which cookies and similar technologies are used on the eGenHub website, why they are used and how you can manage your preferences.",
      ],
      sections: [
        {
          id: "what-are-cookies",
          title: "What cookies are",
          paragraphs: [
            "Cookies are small text files saved in your browser or on your device when you visit a website. Similar technologies such as local storage can serve the same purpose. In this policy all of them are called cookies.",
          ],
        },
        {
          id: "cookies-we-use",
          title: "Types of cookies we use",
          subsections: [
            {
              title: "Strictly necessary cookies",
              paragraphs: [
                "These are required for the site to work and do not need your consent. The NEXT_LOCALE cookie that remembers your language preference and the local storage entry that keeps your cookie choice in your browser belong to this group.",
              ],
            },
            {
              title: "Analytics cookies",
              paragraphs: [
                "These help us understand how visitors use the site. We use Google Analytics for this purpose, which creates cookies prefixed with _ga and _ga_. They are used only with your explicit consent and only to produce anonymized statistics about how the site is used. With standard settings these cookies last about two years.",
              ],
            },
            {
              title: "Advertising and marketing cookies",
              paragraphs: [
                "We do not currently use cookies for advertising or marketing. If we start using tag management tools such as Google Tag Manager or similar services in the future, we will update this policy and run such cookies only with your explicit consent.",
              ],
            },
          ],
        },
        {
          id: "consent-management",
          title: "Consent management and Google Consent Mode",
          paragraphs: [
            "A cookie notice is shown on your first visit. You can choose either Accept or Reject for analytics cookies. Until you choose, and if you reject, Google Analytics is not loaded and no analytics cookies are created.",
            "Under Google Consent Mode v2, analytics and advertising storage permissions are denied by default. Analytics storage is granted only if you accept analytics cookies. Advertising permissions are never granted.",
            "Your choice is stored in your browser's local storage. You can change your decision at any time with the Change cookie preferences button at the bottom of the page.",
          ],
        },
        {
          id: "browser-controls",
          title: "Managing and deleting cookies in your browser",
          paragraphs: [
            "You can block or delete cookies in your browser settings. The location of these settings varies by browser and is usually under Privacy and security or History. If you block strictly necessary cookies, some features such as the language preference may not work.",
            "You can also use the browser add-on offered by Google to stop Google Analytics from collecting data on all websites.",
          ],
        },
        {
          id: "personal-data",
          title: "Protection of personal data",
          paragraphs: [
            "Personal data processed through cookies is protected under the Privacy Policy and Data Protection Notice. See that page for retention, transfers and your rights under Article 11 of KVKK.",
          ],
        },
        {
          id: "changes",
          title: "Changes",
          paragraphs: [
            "We may update this policy when the cookies we use or the legislation change. The current version is always published on this page.",
          ],
        },
      ],
    },
  },
  terms: {
    tr: {
      eyebrow: "Yasal",
      title: "Kullanım Koşulları",
      intro: [
        "Bu koşullar, eGenHub web sitesini kullanımınızı düzenler. Siteyi kullanarak bu koşulları kabul etmiş sayılırsınız. Kabul etmiyorsanız lütfen siteyi kullanmayın.",
      ],
      sections: [
        {
          id: "kapsam",
          title: "Kapsam",
          paragraphs: [
            "Bu koşullar, eGenHub tarafından işletilen web sitesinin ve sitedeki içeriklerin kullanımı için geçerlidir. eGenHub ile yapılacak ticari çalışmalar ayrıca yazılı teklif ve sözleşme ile belirlenir.",
          ],
        },
        {
          id: "bilgilendirme",
          title: "Bilgilendirme amacı",
          paragraphs: [
            "Sitedeki hizmet, paket ve fiyat bilgileri genel bilgilendirme amaçlıdır ve bağlayıcı bir teklif niteliği taşımaz. Kapsam, süre ve bedel, ihtiyaçlarınıza göre hazırlanan yazılı teklifte netleşir. Bilgileri güncel ve doğru tutmaya çalışsak da eksiksiz veya hatasız olduğunu garanti etmeyiz.",
          ],
        },
        {
          id: "kullanim-kurallari",
          title: "Kullanım kuralları",
          paragraphs: ["Siteyi kullanırken şunları yapmamayı kabul edersiniz:"],
          list: [
            "Siteye veya sunucularına zarar verecek, erişimi aksatacak ya da güvenliği zayıflatacak girişimlerde bulunmak",
            "Yetkisiz erişim sağlamaya çalışmak veya otomatik araçlarla izinsiz ve aşırı veri toplamak",
            "İletişim formu üzerinden yanlış, yanıltıcı, hukuka aykırı veya başkasına ait bilgileri paylaşmak",
            "Site içeriğini yasa dışı veya haksız bir amaçla kullanmak",
          ],
        },
        {
          id: "iletisim-formu",
          title: "İletişim formu ve iletişim kanalları",
          paragraphs: [
            "İletişim formu veya diğer kanallar üzerinden ilettiğiniz bilgilerin doğruluğundan siz sorumlusunuz. İlettiğiniz bilgiler Gizlilik Politikası ve KVKK Aydınlatma Metni'ne uygun olarak işlenir. Form gönderimi, eGenHub ile bir hizmet sözleşmesi kurulduğu anlamına gelmez.",
          ],
        },
        {
          id: "fikri-mulkiyet",
          title: "Fikri mülkiyet",
          paragraphs: [
            "Sitedeki metinler, tasarımlar, görseller, logolar, marka ve diğer içerikler eGenHub'a veya ilgili hak sahiplerine aittir ve fikri mülkiyet mevzuatıyla korunur. Önceden yazılı izin alınmadan kopyalanamaz, çoğaltılamaz, dağıtılamaz veya ticari amaçla kullanılamaz.",
          ],
        },
        {
          id: "ucuncu-taraf",
          title: "Üçüncü taraf bağlantıları ve hizmetleri",
          paragraphs: [
            "Site, harita, mesajlaşma uygulamaları veya sosyal medya gibi üçüncü taraflara ait sitelere ve hizmetlere bağlantılar içerebilir. Bu sitelerin içeriğinden ve gizlilik uygulamalarından eGenHub sorumlu değildir.",
          ],
        },
        {
          id: "sorumluluk",
          title: "Sorumluluğun sınırlandırılması",
          paragraphs: [
            "Site, olduğu haliyle sunulur. eGenHub, sitenin kesintisiz veya hatasız çalışacağını garanti etmez. Emredici mevzuatın izin verdiği ölçüde, sitenin kullanımından veya kullanılamamasından doğan dolaylı zararlardan sorumlu değildir. Tüketici mevzuatından doğan haklarınız saklıdır.",
          ],
        },
        {
          id: "gizlilik-cerezler",
          title: "Gizlilik ve çerezler",
          paragraphs: [
            "Kişisel verilerin işlenmesi Gizlilik Politikası ve KVKK Aydınlatma Metni'nde, çerez kullanımı ise Çerez Politikası'nda açıklanmıştır.",
          ],
        },
        {
          id: "degisiklikler",
          title: "Değişiklikler",
          paragraphs: [
            "Bu koşulları dilediğimiz zaman güncelleyebiliriz. Güncel sürüm bu sayfada yayımlanır ve yayım tarihinden itibaren geçerli olur. Siteyi kullanmaya devam etmeniz güncel koşulları kabul ettiğiniz anlamına gelir.",
          ],
        },
        {
          id: "uygulanacak-hukuk",
          title: "Uygulanacak hukuk ve yetkili merci",
          paragraphs: [
            "Bu koşullara Türk hukuku uygulanır. Uyuşmazlıklarda İzmir mahkemeleri ve icra daireleri yetkilidir. Tüketicilerin kanunen sahip olduğu başvuru ve yetki hakları saklıdır.",
          ],
        },
      ],
    },
    en: {
      eyebrow: "Legal",
      title: "Terms of Use",
      intro: [
        "These terms govern your use of the eGenHub website. By using the site you accept these terms. If you do not accept them, please do not use the site.",
      ],
      sections: [
        {
          id: "scope",
          title: "Scope",
          paragraphs: [
            "These terms apply to the use of the website operated by eGenHub and the content on it. Commercial work with eGenHub is defined separately by a written quote and agreement.",
          ],
        },
        {
          id: "information",
          title: "Informational purpose",
          paragraphs: [
            "Service, package and price information on the site is for general information and is not a binding offer. Scope, timeline and fee are confirmed in a written quote prepared for your needs. We try to keep the information current and accurate, but we do not guarantee that it is complete or error-free.",
          ],
        },
        {
          id: "rules-of-use",
          title: "Rules of use",
          paragraphs: ["When using the site, you agree not to:"],
          list: [
            "Attempt anything that harms the site or its servers, disrupts access or weakens security",
            "Try to gain unauthorized access or collect data in excessive amounts with automated tools without permission",
            "Submit false, misleading, unlawful or third-party information through the contact form",
            "Use site content for any unlawful or unfair purpose",
          ],
        },
        {
          id: "contact-form",
          title: "Contact form and communication channels",
          paragraphs: [
            "You are responsible for the accuracy of the information you send through the contact form or other channels. The information is processed in line with the Privacy Policy and Data Protection Notice. Submitting the form does not mean a service agreement has been formed with eGenHub.",
          ],
        },
        {
          id: "intellectual-property",
          title: "Intellectual property",
          paragraphs: [
            "The texts, designs, images, logos, brand and other content on the site belong to eGenHub or the relevant rights holders and are protected by intellectual property legislation. They may not be copied, reproduced, distributed or used commercially without prior written permission.",
          ],
        },
        {
          id: "third-parties",
          title: "Third-party links and services",
          paragraphs: [
            "The site may contain links to sites and services of third parties such as maps, messaging apps or social media. eGenHub is not responsible for the content or privacy practices of those sites.",
          ],
        },
        {
          id: "liability",
          title: "Limitation of liability",
          paragraphs: [
            "The site is provided as is. eGenHub does not guarantee that the site will work without interruption or errors. To the extent permitted by mandatory legislation, eGenHub is not liable for indirect damages arising from the use of or inability to use the site. Your rights under consumer legislation are reserved.",
          ],
        },
        {
          id: "privacy-cookies",
          title: "Privacy and cookies",
          paragraphs: [
            "The processing of personal data is explained in the Privacy Policy and Data Protection Notice, and the use of cookies in the Cookie Policy.",
          ],
        },
        {
          id: "changes",
          title: "Changes",
          paragraphs: [
            "We may update these terms at any time. The current version is published on this page and applies from the date of publication. Continuing to use the site means you accept the current terms.",
          ],
        },
        {
          id: "governing-law",
          title: "Governing law and jurisdiction",
          paragraphs: [
            "Turkish law applies to these terms. The courts and enforcement offices of İzmir have jurisdiction over disputes. The statutory complaint and jurisdiction rights of consumers are reserved.",
          ],
        },
      ],
    },
  },
};

export function getLegalDocument(key: LegalKey, lang: Locale) {
  return documents[key][lang];
}

export function getLegalLabels(lang: Locale) {
  return labels[lang];
}
