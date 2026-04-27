"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import styles from "./About.module.css";
import { getDictionary, type Locale } from "@/lib/i18n";

export default function About() {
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
        if (open[i]) {
          el.style.maxHeight = el.scrollHeight + "px";
        } else {
          el.style.maxHeight = "0px";
        }
      }
    });
  }, [open]);

  if (!t || !t.home) {
    return null;
  }

  // Structured Data pour SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Coach Wil",
    jobTitle: "Bachata Instructor",
    description:
      "Coach Wil teaches Bachata in St. Gallen, focusing on strong solo foundations, rhythm, and confidence-building.",
    url: "https://bachata-stgallen.ch",
    alumniOf: "Bachata Lab",
    knowsAbout: [
      "Bachata",
      "Latin Dance",
      "Dance Fundamentals",
      "Partner Work",
    ],
    sameAs: [
      "https://www.instagram.com/coach_wil_84",
      "https://www.facebook.com/people/Wil-Tah/100012235066793/",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main id="about" className={`container-fluid ${styles.about}`}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <h1>{t.about.hero.title}</h1>
          <h2>{t.about.hero.subtitle}</h2>
        </section>

        {/* Cards Grid */}
        <section className={styles.cardsSection}>
          <div className={styles.cardsGrid}>
            {/* Journey - UPDATED */}
            <article className={styles.card} aria-labelledby="journey-title">
              <header className={styles.cardHeader} onClick={() => toggle(0)}>
                <button
                  className={styles.toggleBtn}
                  aria-expanded={open[0]}
                  aria-controls="panel-journey"
                  aria-label="Toggle journey"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(0);
                  }}
                >
                  <span className={styles.toggleIcon}>
                    {open[0] ? "−" : "+"}
                  </span>
                </button>
                <h3 id="journey-title" className={styles.cardTitle}>
                  {t.about.journey.title}
                </h3>
              </header>
              <div
                id="panel-journey"
                role="region"
                aria-labelledby="journey-title"
                className={styles.cardContent}
                ref={contentRefs[0]}
              >
                <p>{t.about.journey.p1}</p>
                <p>{t.about.journey.p2}</p>
                <p>{t.about.journey.p3}</p>
                <p>{t.about.journey.p4}</p>
              </div>
            </article>

            {/* RDF Bachata Fusion */}
            <article className={styles.card} aria-labelledby="rdf-title">
              <header className={styles.cardHeader} onClick={() => toggle(1)}>
                <button
                  className={styles.toggleBtn}
                  aria-expanded={open[1]}
                  aria-controls="panel-rdf"
                  aria-label="Toggle RDF Bachata Fusion"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(1);
                  }}
                >
                  <span className={styles.toggleIcon}>
                    {open[1] ? "−" : "+"}
                  </span>
                </button>
                <h3 id="rdf-title" className={styles.cardTitle}>
                  {t.about.rdf.title}
                </h3>
              </header>
              <div
                id="panel-rdf"
                role="region"
                aria-labelledby="rdf-title"
                className={styles.cardContent}
                ref={contentRefs[1]}
              >
                <p>
                  <strong>{t.about.rdf.subtitle}</strong>
                </p>
                <p>{t.about.rdf.intro}</p>

                <p>
                  <strong>{t.about.rdf.insideApp}</strong>
                </p>

                <h4>{t.about.rdf.challenge.title}</h4>
                <p>{t.about.rdf.challenge.description}</p>
                <ul>
                  {t.about.rdf.challenge.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                <p>
                  {t.about.rdf.challenge.part1}
                  <br />
                  {t.about.rdf.challenge.part2}
                </p>

                <h4>{t.about.rdf.laboratorium.title}</h4>
                <p>{t.about.rdf.laboratorium.description}</p>
                <ul>
                  {t.about.rdf.laboratorium.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                <p>{t.about.rdf.laboratorium.conclusion}</p>

                <h4>{t.about.rdf.whyExists.title}</h4>
                <p>
                  {t.about.rdf.whyExists.reason1}
                  <br />
                  {t.about.rdf.whyExists.reason2}
                  <br />
                  {t.about.rdf.whyExists.reason3}
                </p>

                <h4>{t.about.rdf.cta.title}</h4>
                <p>{t.about.rdf.cta.description}</p>
                <p>
                  <a
                    href={t.about.rdf.cta.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.about.rdf.cta.linkText}
                  </a>
                </p>
              </div>
            </article>

            {/* Teaching in St. Gallen */}
            <article className={styles.card} aria-labelledby="teaching-title">
              <header className={styles.cardHeader} onClick={() => toggle(2)}>
                <button
                  className={styles.toggleBtn}
                  aria-expanded={open[2]}
                  aria-controls="panel-teaching"
                  aria-label="Toggle teaching"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(2);
                  }}
                >
                  <span className={styles.toggleIcon}>
                    {open[2] ? "−" : "+"}
                  </span>
                </button>
                <h3 id="teaching-title" className={styles.cardTitle}>
                  {t.about.teaching.title}
                </h3>
              </header>
              <div
                id="panel-teaching"
                role="region"
                aria-labelledby="teaching-title"
                className={styles.cardContent}
                ref={contentRefs[2]}
              >
                <p>{t.about.teaching.p1}</p>

                <p>{t.about.teaching.p2}</p>
                <ul>
                  {t.about.teaching.p2List.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                <p>{t.about.teaching.p3}</p>
                <p>{t.about.teaching.p4}</p>

                <p>
                  <strong>{t.about.teaching.mission.title}</strong>{" "}
                  {t.about.teaching.mission.content}
                </p>
                <p>{t.about.teaching.mission.extra}</p>

                <p>
                  <strong>{t.about.teaching.personalNote.title}</strong>
                </p>
                <p>{t.about.teaching.personalNote.content}</p>
                <p>{t.about.teaching.personalNote.reason}</p>
                <p>{t.about.teaching.personalNote.gratitude}</p>
                <p>{t.about.teaching.personalNote.invitation}</p>
                <p>{t.about.teaching.personalNote.closing}</p>

                <p>
                  <strong>{t.about.teaching.signature}</strong>
                </p>
              </div>
            </article>

            {/* PRIVATE COACHING - UPDATED */}
            <article
              className={styles.card}
              aria-labelledby="coaching-title"
              id="private-coaching"
            >
              <header className={styles.cardHeader} onClick={() => toggle(3)}>
                <button
                  className={styles.toggleBtn}
                  aria-expanded={open[3]}
                  aria-controls="panel-coaching"
                  aria-label="Toggle Private Coaching"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(3);
                  }}
                >
                  <span className={styles.toggleIcon}>
                    {open[3] ? "−" : "+"}
                  </span>
                </button>
                <h3 id="coaching-title" className={styles.cardTitle}>
                  {t.contact.privateCoaching.title}
                </h3>
              </header>
              <div
                id="panel-coaching"
                role="region"
                aria-labelledby="coaching-title"
                className={styles.cardContent}
                ref={contentRefs[3]}
              >
                <p>{t.contact.privateCoaching.intro}</p>

                <p>
                  <strong>{t.contact.privateCoaching.availability}</strong>
                </p>
                <ul>
                  {t.contact.privateCoaching.availabilityList.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                <h4>{t.contact.privateCoaching.whatWeWorkOn.title}</h4>
                <p>{t.contact.privateCoaching.whatWeWorkOn.intro}</p>
                <ul>
                  {t.contact.privateCoaching.whatWeWorkOn.items.map(
                    (item, i) => (
                      <li key={i}>{item}</li>
                    ),
                  )}
                </ul>
                <p>
                  <em>{t.contact.privateCoaching.whatWeWorkOn.outro}</em>
                </p>

                {/* Schedule & Availability */}
                <h4>{t.contact.privateCoaching.schedule.title}</h4>
                <ul>
                  <li>{t.contact.privateCoaching.schedule.tueFri}</li>
                  <li>{t.contact.privateCoaching.schedule.sat}</li>
                  <li>
                    <strong>
                      {t.contact.privateCoaching.schedule.appointment}
                    </strong>
                  </li>
                </ul>

                {/* Pricing Per Hour */}
                <h4>{t.contact.privateCoaching.prices.title}</h4>
                <p>
                  <strong>
                    {t.contact.privateCoaching.prices.nonMembersTitle}
                  </strong>
                </p>
                <ul>
                  <li>{t.contact.privateCoaching.prices.nonMembersSolo}</li>
                  <li>{t.contact.privateCoaching.prices.nonMembersCouple}</li>
                </ul>
                <p>
                  <strong>
                    {t.contact.privateCoaching.prices.membersTitle}
                  </strong>
                </p>
                <ul>
                  <li>{t.contact.privateCoaching.prices.membersSolo}</li>
                  <li>{t.contact.privateCoaching.prices.membersCouple}</li>
                </ul>

                {/* Package of 5 Hours */}
                <h4>{t.contact.privateCoaching.packages.package5Title}</h4>
                <p>
                  <strong>
                    {t.contact.privateCoaching.packages.package5NonMembersTitle}
                  </strong>
                </p>
                <ul>
                  <li>
                    {t.contact.privateCoaching.packages.package5NonMembersSolo}
                  </li>
                  <li>
                    {
                      t.contact.privateCoaching.packages
                        .package5NonMembersCouple
                    }
                  </li>
                </ul>
                <p>
                  <strong>
                    {t.contact.privateCoaching.packages.package5MembersTitle}
                  </strong>
                </p>
                <ul>
                  <li>
                    {t.contact.privateCoaching.packages.package5MembersSolo}
                  </li>
                  <li>
                    {t.contact.privateCoaching.packages.package5MembersCouple}
                  </li>
                </ul>

                {/* Package of 10 Hours */}
                <h4>{t.contact.privateCoaching.packages.package10Title}</h4>
                <p>
                  <strong>
                    {
                      t.contact.privateCoaching.packages
                        .package10NonMembersTitle
                    }
                  </strong>
                </p>
                <ul>
                  <li>
                    {t.contact.privateCoaching.packages.package10NonMembersSolo}
                  </li>
                  <li>
                    {
                      t.contact.privateCoaching.packages
                        .package10NonMembersCouple
                    }
                  </li>
                </ul>
                <p>
                  <strong>
                    {t.contact.privateCoaching.packages.package10MembersTitle}
                  </strong>
                </p>
                <ul>
                  <li>
                    {t.contact.privateCoaching.packages.package10MembersSolo}
                  </li>
                  <li>
                    {t.contact.privateCoaching.packages.package10MembersCouple}
                  </li>
                </ul>

                {/* Transformation Program */}
                <h4>{t.contact.privateCoaching.transformation.title}</h4>
                <p>{t.contact.privateCoaching.transformation.intro}</p>
                <p>
                  <strong>
                    {t.contact.privateCoaching.transformation.includes}
                  </strong>
                </p>
                <ul>
                  {t.contact.privateCoaching.transformation.includesList.map(
                    (item, i) => (
                      <li key={i}>{item}</li>
                    ),
                  )}
                </ul>
                <p>{t.contact.privateCoaching.transformation.contact}</p>
                <p>{t.contact.privateCoaching.transformation.videoCall}</p>

                <p>
                  <strong>{t.contact.privateCoaching.closing}</strong>
                </p>
                <p>
                  <strong>{t.contact.privateCoaching.signature}</strong>
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
