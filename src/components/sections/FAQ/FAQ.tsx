
"use client";

import { useRef, useState } from "react";
import { useFAQAnimation } from "./FAQ.animation";
import styles from "./FAQ.module.css";

const questions = [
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
];

function PlusIcon() {
  return <span className={styles["faq-icon"]} aria-hidden="true" />;
}

export function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
   const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useFAQAnimation(sectionRef, stageRef);

  const toggleQuestion = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className={styles["faq-section"]}
      aria-labelledby="faq-heading"
    >
      <div
        ref={stageRef}
        className={styles["faq-stage"]}
        data-faq-stage
      >
        <div className={styles["faq-container"]}>
          <header className={styles["faq-header"]} data-faq-header>
            <span className={styles["faq-eyebrow"]}>
              Sıkça Sorulan Sorular
            </span>

            <h2 id="faq-heading" className={styles["faq-title"]}>
              Merak ettiklerinizi netleştirelim.
            </h2>

            <p className={styles["faq-description"]}>
              Birlikte çalışmaya başlamadan önce süreç, kapsam ve teknik
              detaylarla ilgili bilmeniz gerekenler.
            </p>
          </header>

          <div className={styles["faq-list"]}>
            {questions.map((item, index) => {
              const isOpen = activeIndex === index;
              const questionId = `faq-question-${index + 1}`;
              const answerId = `faq-answer-${index + 1}`;

              return (
                <article
                  key={questionId}
                  className={styles["faq-item"]}
                  data-faq-item
                  data-open={isOpen}
                >
                  <h3 className={styles["faq-question-heading"]}>
                    <button
                      id={questionId}
                      type="button"
                      className={styles["faq-question"]}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => toggleQuestion(index)}
                    >
                      <span className={styles["faq-number"]}>
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className={styles["faq-question-text"]}>
                        {item.question}
                      </span>

                      <span className={styles["faq-icon-wrap"]}>
                        <PlusIcon />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={answerId}
                    className={styles["faq-answer"]}
                    role="region"
                    aria-labelledby={questionId}
                    aria-hidden={!isOpen}
                  >
                    <div className={styles["faq-answer-inner"]}>
                      <p className={styles["faq-answer-text"]}>
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
