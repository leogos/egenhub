
"use client";

import { useRef } from "react";
import { ButtonLink } from "../../components/ui/Button/Button";
import { useServicesAnimation } from "./page.animation";
import styles from "./page.module.css";

const packages = [
  {
    id: "ready-website",
    number: "01",
    category: "Hızlı başlangıç",
    title: "Hazır Web Sitesi",
    description:
      "Dijital dünyada hızlı ve pratik bir başlangıç yapmak isteyen markalar için.",
    price: "",
    priceDescription: "Tek seferlik ödeme",
    featured: false,
    features: [
      "Hazır tasarım altyapısı",
      "Mobil uyumlu arayüz",
      "Temel sayfa düzenlemeleri",
      "İletişim formu",
      "Temel SEO yapılandırması",
    ],
  },
  {
    id: "one-page-website",
    number: "02",
    category: "Tek sayfa",
    title: "One Page Web Sitesi",
    description:
      "Markanızı, hizmetlerinizi ve iletişim bilgilerinizi tek bir akıcı sayfada sunun.",
    price: "",
    priceDescription: "Tek seferlik ödeme",
    featured: false,
    features: [
      "Özel tek sayfa düzeni",
      "Bölümlere ayrılmış içerik yapısı",
      "Mobil uyumlu tasarım",
      "İletişim ve CTA alanları",
      "Temel SEO yapılandırması",
    ],
  },
  {
    id: "presentation-website",
    number: "03",
    category: "Kurumsal görünüm",
    title: "Tanıtım Web Sitesi",
    description:
      "İşletmenizi profesyonel biçimde tanıtmak için beş sayfalı web sitesi.",
    price: "",
    priceDescription: "Tek seferlik ödeme",
    featured: false,
    features: [
      "5 özel içerik sayfası",
      "Markaya uygun görsel tasarım",
      "Mobil uyumlu arayüz",
      "İletişim formu",
      "Temel SEO yapılandırması",
    ],
  },
  {
    id: "website-blog",
    number: "04",
    category: "İçerik odaklı",
    title: "Tanıtım Sitesi + Blog",
    description:
      "Kurumsal web sitenizi düzenli içerik üretimi ve blog altyapısıyla güçlendirin.",
    price: "",
    priceDescription: "Tek seferlik ödeme",
    featured: true,
    features: [
      "Kurumsal web sitesi",
      "Blog ve kategori altyapısı",
      "İçerik yönetim paneli",
      "SEO uyumlu içerik sayfaları",
      "Mobil uyumlu tasarım",
      "Temel SEO yapılandırması",
    ],
  },
  {
    id: "custom-website",
    number: "05",
    category: "Özgün deneyim",
    title: "Özel Tasarım Web Sitesi",
    description:
      "Markanızın ihtiyaçlarına ve hedeflerine göre sıfırdan tasarlanan dijital deneyim.",
    price: "",
    priceDescription: "Projeye özel fiyatlandırma",
    featured: false,
    features: [
      "İhtiyaca özel tasarım süreci",
      "Özgün arayüz ve kullanıcı deneyimi",
      "Özel sayfa ve bileşen yapıları",
      "Gelişmiş etkileşim ve animasyonlar",
      "İhtiyaca özel entegrasyonlar",
      "SEO altyapısı",
    ],
  },
  {
    id: "e-commerce",
    number: "06",
    category: "Online satış",
    title: "E-Ticaret Web Sitesi",
    description:
      "Ürünlerinizi çevrimiçi sergileyin, yönetin ve satışa dönüştürün.",
    price: "",
    priceDescription: "Projeye özel fiyatlandırma",
    featured: false,
    features: [
      "Ürün ve kategori yönetimi",
      "Ürün detay sayfaları",
      "Sepet ve sipariş altyapısı",
      "Ödeme sistemi entegrasyonu",
      "Mobil uyumlu alışveriş deneyimi",
      "SEO altyapısı",
    ],
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14m-7-7 7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ServicesPage() {
  const pageRef = useRef<HTMLElement>(null);

  useServicesAnimation(pageRef);

  return (
    <main>
      <section
        ref={pageRef}
        className={styles["services-section"]}
        aria-labelledby="services-title"
      >
        <div className={styles["services-container"]}>
          <header
            className={styles["services-intro"]}
            data-services-intro
          >
            <span className={styles["services-eyebrow"]}>
              WEB DESIGN & DEVELOPMENT
            </span>

            <h1 id="services-title" className={styles["services-title"]}>
              Websites that move
              <span>your business forward.</span>
            </h1>

            <p className={styles["services-description"]}>
              Markanızın ihtiyaçlarına uygun web sitesi çözümleri.
              İster hızlı bir başlangıç ister tamamen özel bir dijital
              deneyim; doğru çözümü birlikte oluşturalım.
            </p>
          </header>

          <div
            className={styles["services-grid"]}
            data-services-grid
          >
            {packages.map((item) => (
              <article
                key={item.id}
                className={`${styles["pricing-card"]} ${
                  item.featured ? styles["pricing-card-featured"] : ""
                }`}
                data-pricing-card
              >
                <div className={styles["pricing-card-top"]}>
                  <div className={styles["pricing-card-meta"]}>
                    <span className={styles["pricing-card-number"]}>
                      / {item.number}
                    </span>

                    <span className={styles["pricing-card-category"]}>
                      {item.category}
                    </span>
                  </div>

                  <h2 className={styles["pricing-card-title"]}>
                    {item.title}
                  </h2>

                  <p className={styles["pricing-card-description"]}>
                    {item.description}
                  </p>
                </div>

                <div className={styles["pricing-card-price"]}>
                  <span className={styles["pricing-price-label"]}>
                    Paket fiyatı
                  </span>

                  <div className={styles["pricing-price-value"]}>
                    <span>{item.price || "—"}</span>
                    <span className={styles["pricing-currency"]}>₺</span>
                  </div>

                  <span className={styles["pricing-price-description"]}>
                    {item.priceDescription}
                  </span>
                </div>

                <div className={styles["pricing-card-features"]}>
                  <span className={styles["pricing-features-heading"]}>
                    PAKETE DAHİL OLANLAR
                  </span>

                  <ul>
                    {item.features.map((feature) => (
                      <li key={feature}>
                        <span className={styles["pricing-feature-check"]}>
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="m3.5 8 3 3 6-6"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles["pricing-card-action"]}>
                  <ButtonLink
                    href="/contact"
                    variant={item.featured ? "primary" : "secondary"}
                    theme="lime"
                    size="md"
                    icon={<ArrowIcon />}
                    iconPosition="end"
                  >
                    İletişime Geç
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>

          <div
            className={styles["services-contact"]}
            data-services-contact
          >
            <div className={styles["services-contact-content"]}>
              <span className={styles["services-eyebrow"]}>
                BİRLİKTE ÇALIŞALIM
              </span>

              <h2>
                Projeniz için doğru çözümü
                <span>birlikte belirleyelim.</span>
              </h2>

              <p>
                İhtiyaçlarınızı konuşalım, projenize en uygun kapsamı
                ve yol haritasını birlikte oluşturalım.
              </p>
            </div>

            <ButtonLink
              href="/contact"
              variant="primary"
              theme="lime"
              size="lg"
              icon={<ArrowIcon />}
              iconPosition="end"
            >
              Projenizi Konuşalım
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
