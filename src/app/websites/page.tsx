"use client";

import { useRef } from "react";
import { ButtonLink } from "../../components/ui/Button/Button";
import { useServicesAnimation } from "./page.animation";
import styles from "./page.module.css";
import Image from "next/image";

const packages = [
  {
    number: "01",
    label: "Hızlı başlangıç",
    title: "Hazır Web Sitesi",
    description:
      "Dijital dünyada hızlı ve pratik bir başlangıç yapmak isteyen markalar için.",
    price: "—",
    payment: "Tek seferlik ödeme",
    icon: "bolt",
    features: [
      "Hazır tasarım altyapısı",
      "Temel sayfalar",
      "Mobil uyumlu tasarım",
      "Temel SEO ayarları",
    ],
  },
  {
    number: "02",
    label: "Öne çıkan",
    title: "One Page Web Sitesi",
    description:
      "Tüm önemli bilgilerinizi tek bir akıcı sayfada sunan etkili bir dijital vitrin.",
    price: "—",
    payment: "Tek seferlik ödeme",
    icon: "layers",
    featured: true,
    features: [
      "Size özel sayfa tasarımı",
      "Bölüm bazlı içerik yapısı",
      "Akıcı geçiş ve animasyonlar",
      "Mobil uyumlu tasarım",
      "Temel SEO ayarları",
    ],
  },
  {
    number: "03",
    label: "Markanızı tanıtın",
    title: "Tanıtım Web Sitesi",
    description:
      "Markanızı, hizmetlerinizi ve hikâyenizi profesyonel bir web sitesiyle anlatın.",
    price: "—",
    payment: "Tek seferlik ödeme",
    icon: "monitor",
    features: [
      "5 sayfaya kadar özel tasarım",
      "İçerik ve görsel yerleşimi",
      "İletişim formu",
      "Mobil uyumlu tasarım",
      "Temel SEO optimizasyonu",
    ],
  },
  {
    number: "04",
    label: "İçerik odaklı",
    title: "Tanıtım Sitesi + Blog",
    description:
      "Kurumsal web sitenizi içerik üretimi ve arama motoru görünürlüğüyle güçlendirin.",
    price: "—",
    payment: "Tek seferlik ödeme",
    icon: "calendar",
    features: [
      "Tanıtım sitesi sayfaları",
      "Blog ve kategori altyapısı",
      "İçerik yönetim paneli",
      "SEO uyumlu blog yapısı",
      "Sitemap ve yapılandırılmış veri",
    ],
  },
  {
    number: "05",
    label: "Sınırları kaldırın",
    title: "Özel Tasarım Web Sitesi",
    description:
      "İhtiyaçlarınıza ve marka kimliğinize özel, özgün bir dijital deneyim.",
    price: "—",
    payment: "Tek seferlik ödeme",
    icon: "layers",
    features: [
      "Özgün arayüz tasarımı",
      "İhtiyaca özel sayfa yapısı",
      "Gelişmiş animasyonlar",
      "Özel fonksiyon ve entegrasyonlar",
      "Ölçeklenebilir altyapı",
    ],
  },
  {
    number: "06",
    label: "Online satış",
    title: "E-Ticaret Web Sitesi",
    description:
      "Ürünlerinizi çevrimiçi ortamda sergileyin, yönetin ve satışa dönüştürün.",
    price: "—",
    payment: "Tek seferlik ödeme",
    icon: "cart",
    features: [
      "Ürün ve kategori yönetimi",
      "Sepet ve sipariş altyapısı",
      "Ödeme sistemi entegrasyonu",
      "Kargo ve teslimat ayarları",
      "Mobil uyumlu tasarım",
    ],
  },
];

function PackageIcon({ name }: { name: string }) {
  const common = {
    width: 30,
    height: 30,
    viewBox: "0 0 30 30",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "bolt") {
    return (
      <svg {...common}>
        <path d="M17 2 5 16h9l-1 12 12-16h-9l1-10Z" />
      </svg>
    );
  }

  if (name === "monitor") {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="24" height="17" rx="2" />
        <path d="M11 26h8M15 21v5" />
      </svg>
    );
  }

  if (name === "calendar") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="24" height="22" rx="2" />
        <path d="M9 2v6M21 2v6M3 11h24M9 16h3M18 16h3M9 21h3" />
      </svg>
    );
  }

  if (name === "cart") {
    return (
      <svg {...common}>
        <path d="M3 4h3l3 16h14l4-11H8" />
        <circle cx="11" cy="25" r="1.5" />
        <circle cx="22" cy="25" r="1.5" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="m15 3 12 7-12 7L3 10l12-7Z" />
      <path d="m3 16 12 7 12-7M3 10v12M27 10v12" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m2.5 7.5 3.2 3.2 6.8-7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 9h12M9 3l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WebsitesPage() {
  const pageRef = useRef<HTMLElement>(null);

  useServicesAnimation(pageRef);

  return (
    <main className={styles["websites-page"]} ref={pageRef}>
      <section className={styles["hero-section"]}>
        <div className={styles["hero-grid"]} aria-hidden="true" />
        <div className={styles["hero-glow"]} aria-hidden="true" />

        <div className={styles["hero-inner"]}>
          <div className={styles["hero-content"]}>
            <span className={styles["eyebrow"]} data-hero-item>
              Web Design & Development
            </span>

            <h1 className={styles["hero-title"]} data-hero-item>
              Websites that
              <br />
              move your business
              <br />
              forward.
            </h1>

            <p className={styles["hero-description"]} data-hero-item>
              Markanızın ihtiyaçlarına uygun web sitesi çözümleri. İster hızlı
              bir başlangıç ister tamamen özel bir dijital deneyim; doğru çözümü
              birlikte oluşturalım.
            </p>

            <div className={styles["hero-actions"]} data-hero-item>
              <ButtonLink
                href="#packages"
                variant="primary"
                theme="lime"
                size="lg"
                icon={<ArrowIcon />}
                iconPosition="end"
              >
                Paketleri İncele
              </ButtonLink>

              <ButtonLink
                href="#contact"
                variant="secondary"
                theme="light"
                size="lg"
              >
                Teklif Al
              </ButtonLink>
            </div>
          </div>

          <div className={styles["hero-visual"]} data-hero-visual>
            <Image
              src="/images/webhero.avif"
              alt="Katmanlı web arayüzleri ve dijital tasarım illüstrasyonu"
              className={styles["hero-image"]}
              width={1536}
              height={1024}
              priority
            />
          </div>
        </div>

        <div className={styles["benefits"]}>
          <article className={styles["benefit-item"]} data-benefit>
            <span className={styles["benefit-icon"]} data-benefit-icon>
              <PackageIcon name="bolt" />
            </span>
            <div>
              <h2>Hızlı Teslimat</h2>
              <p>Projenizi planlanan sürede hayata geçiriyoruz.</p>
            </div>
          </article>

          <article className={styles["benefit-item"]} data-benefit>
            <span className={styles["benefit-icon"]} data-benefit-icon>
              <PackageIcon name="layers" />
            </span>
            <div>
              <h2>Esnek Çözümler</h2>
              <p>İhtiyacınıza göre ölçeklenebilir paketler.</p>
            </div>
          </article>

          <article className={styles["benefit-item"]} data-benefit>
            <span className={styles["benefit-icon"]} data-benefit-icon>
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 16c4-8 9-8 13 0s9 8 13 0c-4-8-9-8-13 0S7 24 3 16Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div>
              <h2>Uzun Vadeli Destek</h2>
              <p>Yayın sonrası da yanınızdayız.</p>
            </div>
          </article>
        </div>
      </section>

      <section className={styles["packages-section"]} id="packages">
        <div className={styles["packages-heading"]}>
          <div>
            <span className={styles["eyebrow"]}>Paketler</span>
            <h2>İhtiyacınıza uygun çözümü seçin.</h2>
          </div>
        </div>

        <div className={styles["packages-grid"]}>
          {packages.map((item) => (
            <article
              className={`${styles["package-card"]} ${
                item.featured ? styles["package-card-featured"] : ""
              }`}
              key={item.number}
              data-package-card
            >
              <div className={styles["package-card-top"]}>
                <span className={styles["package-number"]}>
                  / {item.number}
                </span>
                {item.featured ? (
                  <span className={styles["featured-label"]}>Öne çıkan</span>
                ) : (
                  <span className={styles["package-icon"]}>
                    <PackageIcon name={item.icon} />
                  </span>
                )}
              </div>

              <span className={styles["package-label"]}>{item.label}</span>

              <h3>{item.title}</h3>
              <p className={styles["package-description"]}>
                {item.description}
              </p>

              <div className={styles["package-price"]}>
                <span className={styles["price-dash"]}>—</span>
                <strong>{item.price}</strong>
              </div>
              <span className={styles["package-payment"]}>{item.payment}</span>

              <div className={styles["package-divider"]} />

              <span className={styles["features-label"]}>
                Pakete dahil olanlar
              </span>

              <ul className={styles["package-features"]}>
                {item.features.map((feature) => (
                  <li key={feature}>
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <ButtonLink
                href="#contact"
                variant={item.featured ? "primary" : "secondary"}
                theme={item.featured ? "lime" : "light"}
                size="md"
                icon={<ArrowIcon />}
                iconPosition="end"
                className={styles["package-action"]}
                aria-label={`${item.title} için teklif al`}
              >
                Teklif al
              </ButtonLink>
            </article>
          ))}
        </div>
      </section>

      <section className={styles["contact-section"]} id="contact">
        <span className={styles["eyebrow"]}>Birlikte başlayalım</span>
        <h2>Projeniz için doğru çözümü bulalım.</h2>
        <p>
          İhtiyaçlarınızı konuşalım, markanız için en doğru web sitesi çözümünü
          birlikte belirleyelim.
        </p>
        <ButtonLink
          href="mailto:hello@egenhub.com"
          variant="primary"
          theme="lime"
          size="lg"
          icon={<ArrowIcon />}
          iconPosition="end"
        >
          İletişime geç
        </ButtonLink>
      </section>
    </main>
  );
}
