import type { Locale } from "@/i18n/config";

export type Testimonial = {
  name: string;
  role: string;
  services: string[];
  headline: string;
  quote: string;
  featured: boolean;
};

const testimonialsByLocale: Record<Locale, Testimonial[]> = {
  tr: [
    {
      name: "Mehmet Gönültaş",
      role: "Kuaför",
      services: ["Web sitesi"],
      headline: "Telefonda konuştuğumuz süre yarı yarıya azaldı.",
      quote:
        "Neye ihtiyacımız olduğunu tam bilmiyorduk. Sadece Anlatmakta zorlandığımız şeyi sorduğu sorularla netleştirdi. Bize harika bir WhatsApp randevu sistemi kurdu. Telefonda konuştuğumuz süre yarı yarıya azaldı. Web sitesi sayesinde müşterilerimiz web sitesinden randevularını iletiyor, kısa sürede dönüyoruz. İşimizi yaparken yarıda kesilmesine sebep olan telefonla konuşma sorunumuz çözüldü.",
      featured: true,
    },
    {
      name: "Gülşah Sak",
      role: "Klinik Psikolog",
      services: ["Web sitesi", "SEO"],
      headline: "Google ile beni tanıştırdı desem yeridir.",
      quote:
        "Kendi oluşturduğum hazır site için SEO desteğine ihtiyacım vardı. Verilerle sitenin teknik sorunlarını net bir şekilde anlattı. Yeni bir site için yol gösterdi. Google ile beni tanıştırdı desem yeridir. Web sitemin tasarımında beni anladığını en başta hissettim. Şimdi hem özel tasarım bir web sitem hem de arama motorlarında görünürlük sahibiyim.",
      featured: true,
    },
    {
      name: "Pınar Olsen",
      role: "Klinik Psikolog",
      services: ["Web sitesi", "SEO", "İçerik"],
      headline: "İhtiyaçlarım doğru anlaşıldı.",
      quote:
        "Reklam yasağı kapsamında faaliyet gösteren biri olarak web sitesi, mesleki görünürlüğüm ve danışanların bana ulaşabilmesi açısından oldukça önemliydi. Sürecin başından itibaren hem web sitesinin tasarımı hem SEO çalışmaları hem de blog içerikleri konusunda ihtiyaçlarım doğru anlaşıldı. Özellikle içeriklerin hazırlanması ve Google'daki görünürlüğümün geliştirilmesi konusunda aldığım destekten çok memnunum. İşini özenle takip eden ve detaylara önem veren bir ekiple çalışmak benim için çok değerliydi.",
      featured: true,
    },
    {
      name: "Sevda Korkmaz Topçu",
      role: "Rumi Meri",
      services: ["Web sitesi"],
      headline: "Artık markamı anlatabileceğim, içime sinen bir web sitem var.",
      quote:
        "Ürünlerimi bir arada gösterebileceğim ve markamı daha tanıtabileceğim bir web sitesine ihtiyacım vardı. Ne istediğimi anlatırken fikirlerimin tasarıma bu kadar güzel yansıtılması beni çok mutlu etti. Ürünlerimin sunumundan sitenin genel havasına kadar ortaya çıkan işi çok beğendim. Artık markamı anlatabileceğim, içime sinen bir web sitem var.",
      featured: true,
    },
  ],
  en: [
    {
      name: "Mehmet Gönültaş",
      role: "Hairdresser",
      services: ["Website"],
      headline: "The time we spend on the phone has been cut in half.",
      quote:
        "We didn't really know what we needed. The right questions helped us put into words what we were struggling to explain. We got a great WhatsApp booking system, and the time we spend on the phone has been cut in half. Our customers now send their appointment requests through the website and we get back to them quickly. The constant phone calls that used to interrupt our work are no longer a problem.",
      featured: true,
    },
    {
      name: "Gülşah Sak",
      role: "Clinical Psychologist",
      services: ["Website", "SEO"],
      headline: "It's fair to say they introduced me to Google.",
      quote:
        "I needed SEO support for a template site I had built myself. The technical issues were explained clearly, backed by data, and I was guided towards a new site. It's fair to say they introduced me to Google. From the very start I felt understood in the design of my website. Now I have a custom-designed website and real visibility in search engines.",
      featured: true,
    },
    {
      name: "Pınar Olsen",
      role: "Clinical Psychologist",
      services: ["Website", "SEO", "Content"],
      headline: "My needs were truly understood.",
      quote:
        "As someone working under an advertising ban, my website was essential for my professional visibility and for clients to be able to reach me. From the start, my needs were understood correctly, from the website design to the SEO work and the blog content. I'm especially happy with the support I received in preparing content and improving my visibility on Google. Working with a team that follows up carefully and pays attention to detail meant a lot to me.",
      featured: true,
    },
    {
      name: "Sevda Korkmaz Topçu",
      role: "Rumi Meri",
      services: ["Website"],
      headline:
        "I finally have a website that tells my brand's story the way I want.",
      quote:
        "I needed a website where I could show my products together and introduce my brand better. Seeing my ideas reflected so beautifully in the design made me very happy. I love the result, from the way my products are presented to the overall feel of the site. I finally have a website that tells my brand's story the way I want.",
      featured: true,
    },
  ],
};

export function getFeaturedTestimonials(locale: Locale) {
  return testimonialsByLocale[locale]
    .filter((item) => item.featured)
    .slice(0, 5);
}
