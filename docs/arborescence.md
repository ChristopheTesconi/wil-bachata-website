# Arborescence du projet — RDF Bachata Fusion

Site vitrine **Next.js 15 (App Router) + React 19 + TypeScript**, one-page multilingue
pour l'école de danse « RDF Bachata Fusion » (Coach Wil / Wilfried Tah, St. Gallen).
Domaine de prod : `https://www.bachata-stgallen.ch`.

- **i18n** : maison (pas `next-intl` malgré la dépendance), 3 langues `en` / `de` / `fr`,
  dictionnaires JSON dans `locales/`, résolus via `lib/i18n.ts`, routage par segment `[locale]`
  + `middleware.ts` (redirection selon `accept-language`, `en` par défaut).
- **Styling** : CSS Modules par composant + Bootstrap / React-Bootstrap + thème Bootswatch `lux`
  + `bootstrap-icons` + `react-icons`.
- **Structure de page** : `app/[locale]/page.tsx` empile toutes les sections ; la navigation
  se fait par ancres (`#danceroom`, etc.) avec scroll adouci géré en JS.

```
.
├── app/
│   ├── layout.tsx                  # Root layout : <html>, favicons, manifest, theme-color
│   ├── globals.css
│   ├── robots.ts                   # /robots.txt généré
│   ├── sitemap.ts                  # /sitemap.xml (3 locales + 3 pages légales)
│   └── [locale]/
│       ├── layout.tsx              # generateMetadata (SEO/OG/hreflang) + NavBar/Footer + JSON-LD DanceSchool
│       ├── page.tsx                # Page unique : assemble Home→Carousel→About→DanceRoom→Review→Contact→FAQ
│       ├── page.module.css
│       ├── legal-notice/page.tsx   # Route EN  → rend <LegalNotice/>
│       ├── impressum/page.tsx      # Route DE  → rend <LegalNotice/>
│       └── mentions-legales/page.tsx # Route FR → rend <LegalNotice/>
│
├── components/
│   ├── layout/
│   │   ├── NavBar/                 # Navbar responsive + sélecteur de langue (conserve le hash)
│   │   └── Footer/                 # Liens rapides, réseaux, mentions légales, scroll-to-section
│   └── sections/                   # Sections de la page d'accueil (toutes "use client", lisent la locale via usePathname)
│       ├── Home/                   # Hero + accordéons : horaires, prix, réservations, lieu, vidéo
│       ├── Carousel/
│       │   ├── CarouselPhoto.tsx   # Carrousel auto principal ; monte aussi MorePhoto + MoreVideo
│       │   ├── MorePhoto.tsx       # Galerie photos dépliable
│       │   └── MoreVideo.tsx       # Galerie vidéos dépliable (clips de cours)
│       ├── About/                  # Bio Coach Wil + parcours + projet RDF ; JSON-LD
│       ├── DanceRoom/              # Offres d'abonnement (Student/Classic/Standard/VIP) ; JSON-LD Product/Offer
│       ├── Review/                 # Bandeau défilant de captures d'avis (public/review*)
│       ├── Contact/                # Coordonnées, adresses studios, coaching privé
│       ├── FAQ/                    # Questions/réponses en accordéon
│       └── LegalNotice/            # Contenu mentions légales / Impressum ; traductions inline (indépendant de locales/)
│
├── lib/
│   └── i18n.ts                     # getDictionary(locale) + types Locale / Dictionary
│
├── locales/                        # Dictionnaires de traduction (structure identique)
│   ├── en.json
│   ├── de.json
│   └── fr.json                     # clés : nav, home, about, danceroom, review, morePhoto, moreVideo, contact, faq, footer
│
├── middleware.ts                   # Préfixe/redirige toutes les routes vers /<locale>, bypass bots sur "/"
├── next.config.ts                  # Config vide (défauts Next)
├── eslint.config.mjs               # eslint-config-next
├── tsconfig.json                   # alias "@/*" → racine
│
├── public/                         # Assets statiques (~40 fichiers) — NON détaillés ici
│   │                               #   images cours/studio/Coach Wil (wil*.jpg, class*.jpg, studio*.jpg)
│   │                               #   captures d'avis (review1-8), clips .mp4 (wil_*.mp4)
│   ├── manifest.json               # PWA / métadonnées
│   ├── favicon_512x512.png, rdf_fav.png, rdf_logo.jpeg
│   └── google5eac1e0a03568c8d.html # Vérification Google Search Console
│
├── docs/
│   ├── contexte.md                 # Contexte client, archi, sécurité, pièges connus
│   └── arborescence.md             # Ce fichier — carte du repo
├── CLAUDE.md                       # Lu par Claude Code — pointe vers docs/ + règles projet
├── README.md                       # Boilerplate create-next-app (non spécifique au projet)
└── .gitignore                      # ignore node_modules, .next, out, build, .env*, .DS_Store
```

## Notes

- **Aucun `.env` ni fichier de secrets** versionné (`.env*` est gitignore). Pas de backend :
  formulaire de contact = liens `mailto:` / WhatsApp, pas d'API interne.
- **SEO** : métadonnées dynamiques par locale dans `app/[locale]/layout.tsx` (Open Graph,
  Twitter, `alternates.languages` hreflang, `verification.google`) + 3 blocs **JSON-LD**
  (`DanceSchool` dans le layout, `Person`/bio dans About, `Product`+`Offer` dans DanceRoom).
- **Pages légales** : 3 routes localisées distinctes pointant vers le même composant
  `LegalNotice`, dont les textes sont codés en dur dans le composant (pas dans `locales/`).
- **Build** : `yarn dev` / `yarn build` (Turbopack), `yarn start`, `yarn lint`.
