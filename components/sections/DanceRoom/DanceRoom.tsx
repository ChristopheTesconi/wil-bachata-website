// DanceRoom.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import styles from "./DanceRoom.module.css";
import { getDictionary, type Locale } from "@/lib/i18n";

export default function DanceRoom() {
  const [open, setOpen] = useState([false, false, false, false]);
  const contentRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];
  const pathname = usePathname();

  // Récupérer la locale actuelle
  const currentLocale = (pathname.split("/")[1] || "en") as Locale;

  // Charger les traductions
  const t = getDictionary(currentLocale);

  const toggle = (index: number) => {
    setOpen((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  useEffect(() => {
    contentRefs.forEach((ref, i) => {
      const el = ref.current;
      if (el) {
        el.style.maxHeight = open[i] ? el.scrollHeight + "px" : "0px";
      }
    });
  }, [open]);

  if (!t || !t.home) {
    return null;
  }

  // Structured Data pour SEO - UPDATED
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Bachata Lab Pro Membership",
    description:
      "Bachata Lab Pro Membership offers full dance training, access to RDF Bachata Fusion App, and social dance events.",
    image: "https://bachata-stgallen.ch/rdf_logo.jpeg",
    brand: {
      "@type": "Brand",
      name: "Bachata Lab",
    },
    offers: [
      {
        "@type": "Offer",
        name: "Student Membership",
        price: "110",
        priceCurrency: "CHF",
        description:
          "4 flexible classes per month for students under 27 years old. Extra classes: 25 CHF.",
        availability: "https://schema.org/InStock",
        url: "https://bachata-stgallen.ch",
      },
      {
        "@type": "Offer",
        name: "Classic Membership",
        price: "140",
        priceCurrency: "CHF",
        description: "4 flexible classes per month. Extra classes: 25 CHF.",
        availability: "https://schema.org/InStock",
        url: "https://bachata-stgallen.ch",
      },
      {
        "@type": "Offer",
        name: "Standard Membership",
        price: "150",
        priceCurrency: "CHF",
        description:
          "5 flexible classes per month + Salsa Ritmo Workshop and Party access. Extra classes: 20 CHF. Most popular plan.",
        availability: "https://schema.org/InStock",
        url: "https://bachata-stgallen.ch",
      },
      {
        "@type": "Offer",
        name: "VIP Membership",
        price: "200",
        priceCurrency: "CHF",
        description:
          "8 flexible classes per month + Full RDF App access (Laboratorium) + Salsa Ritmo Workshop & Party + 1 hour Private Class with Coach Wil + 1 extra Bachata Party in St. Gallen. Extra classes: 15 CHF. Only 5 spots available.",
        availability: "https://schema.org/InStock",
        url: "https://bachata-stgallen.ch",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main id="danceroom" className={`container-fluid ${styles.danceRoom}`}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <h1>{t.danceroom.hero.title}</h1>
          <h2>{t.danceroom.hero.subtitle}</h2>
          <p className={styles.intro}>{t.danceroom.hero.intro}</p>
          <p className={styles.intro}>{t.danceroom.hero.limitedSpots}</p>
        </section>

        {/* Cards Grid */}
        <section className={styles.cardsSection}>
          <div className={styles.cardsGrid}>
            {/* Student Membership */}
            <article className={styles.card} aria-labelledby="student-title">
              <header className={styles.cardHeader} onClick={() => toggle(0)}>
                <button
                  className={styles.toggleBtn}
                  aria-expanded={open[0]}
                  aria-controls="panel-student"
                  aria-label="Toggle Student Membership"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(0);
                  }}
                >
                  <span className={styles.toggleIcon}>
                    {open[0] ? "−" : "+"}
                  </span>
                </button>
                <h3 id="student-title" className={styles.cardTitle}>
                  {t.danceroom.student.title}
                </h3>
              </header>
              <div
                id="panel-student"
                role="region"
                aria-labelledby="student-title"
                className={styles.cardContent}
                ref={contentRefs[0]}
              >
                <p className={styles.description}>
                  {t.danceroom.student.description}
                </p>
                <ul>
                  {t.danceroom.student.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p className={styles.price}>{t.danceroom.student.price}</p>
              </div>
            </article>

            {/* Classic Membership */}
            <article className={styles.card} aria-labelledby="classic-title">
              <header className={styles.cardHeader} onClick={() => toggle(1)}>
                <button
                  className={styles.toggleBtn}
                  aria-expanded={open[1]}
                  aria-controls="panel-classic"
                  aria-label="Toggle Classic Membership"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(1);
                  }}
                >
                  <span className={styles.toggleIcon}>
                    {open[1] ? "−" : "+"}
                  </span>
                </button>
                <h3 id="classic-title" className={styles.cardTitle}>
                  {t.danceroom.classic.title}
                </h3>
              </header>
              <div
                id="panel-classic"
                role="region"
                aria-labelledby="classic-title"
                className={styles.cardContent}
                ref={contentRefs[1]}
              >
                <p className={styles.description}>
                  {t.danceroom.classic.description}
                </p>
                <ul>
                  {t.danceroom.classic.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p className={styles.price}>{t.danceroom.classic.price}</p>
              </div>
            </article>

            {/* Standard Membership */}
            <article className={styles.card} aria-labelledby="standard-title">
              <header className={styles.cardHeader} onClick={() => toggle(2)}>
                <button
                  className={styles.toggleBtn}
                  aria-expanded={open[2]}
                  aria-controls="panel-standard"
                  aria-label="Toggle Standard Membership"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(2);
                  }}
                >
                  <span className={styles.toggleIcon}>
                    {open[2] ? "−" : "+"}
                  </span>
                </button>
                <h3 id="standard-title" className={styles.cardTitle}>
                  {t.danceroom.standard.title}
                </h3>
              </header>
              <div
                id="panel-standard"
                role="region"
                aria-labelledby="standard-title"
                className={styles.cardContent}
                ref={contentRefs[2]}
              >
                <p className={styles.description}>
                  {t.danceroom.standard.description}
                </p>
                <ul>
                  {t.danceroom.standard.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p className={styles.price}>{t.danceroom.standard.price}</p>
              </div>
            </article>

            {/* VIP Membership */}
            <article className={styles.card} aria-labelledby="vip-title">
              <header className={styles.cardHeader} onClick={() => toggle(3)}>
                <button
                  className={styles.toggleBtn}
                  aria-expanded={open[3]}
                  aria-controls="panel-vip"
                  aria-label="Toggle VIP Membership"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(3);
                  }}
                >
                  <span className={styles.toggleIcon}>
                    {open[3] ? "−" : "+"}
                  </span>
                </button>
                <h3 id="vip-title" className={styles.cardTitle}>
                  {t.danceroom.vip.title}
                </h3>
              </header>
              <div
                id="panel-vip"
                role="region"
                aria-labelledby="vip-title"
                className={styles.cardContent}
                ref={contentRefs[3]}
              >
                <p className={styles.description}>
                  {t.danceroom.vip.description}
                </p>
                <ul>
                  {t.danceroom.vip.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p className={styles.price}>{t.danceroom.vip.price}</p>
              </div>
            </article>

            {/* ============================================================ */}
            {/* GOOD TO KNOW - SECTION COMMENTÉE                              */}
            {/* À réactiver si besoin (ajouter une 5ème entrée dans useState  */}
            {/* et contentRefs, puis utiliser toggle(4) / contentRefs[4]).    */}
            {/* ============================================================ */}
            {/*
            <article className={styles.card} aria-labelledby="goodtoknow-title">
              <header className={styles.cardHeader} onClick={() => toggle(4)}>
                <button
                  className={styles.toggleBtn}
                  aria-expanded={open[4]}
                  aria-controls="panel-goodtoknow"
                  aria-label="Toggle Good to Know"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(4);
                  }}
                >
                  <span className={styles.toggleIcon}>
                    {open[4] ? "−" : "+"}
                  </span>
                </button>
                <h3 id="goodtoknow-title" className={styles.cardTitle}>
                  {t.danceroom.goodToKnow.title}
                </h3>
              </header>
              <div
                id="panel-goodtoknow"
                role="region"
                aria-labelledby="goodtoknow-title"
                className={styles.cardContent}
                ref={contentRefs[4]}
              >
                <ul>
                  {t.danceroom.goodToKnow.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p>
                  <strong>Eventfrog Link:</strong>
                  <br />
                  <a
                    href={t.danceroom.goodToKnow.eventfrogLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.danceroom.goodToKnow.eventfrogLink}
                  </a>
                </p>
              </div>
            </article>
            */}
          </div>
        </section>
      </main>
    </>
  );
}
