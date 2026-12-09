export type Testimonial = {
  name: string;
  role: string;
  services: string[];
  headline: string;
  quote: string;
  featured: boolean;
};

export const testimonials: Testimonial[] = [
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
];

export const featuredTestimonials = testimonials
  .filter((item) => item.featured)
  .slice(0, 5);
