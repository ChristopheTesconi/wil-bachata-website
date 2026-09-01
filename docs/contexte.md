# Contexte projet — RDF Bachata Fusion / Bachata Lab St. Gallen

> Mémoire de référence pour les sessions de travail Claude.ai sur ce repo.
> Dernière vérification du code : 2026-09-01 (branche `main`, dernier commit `85aada4` du 2026-05-28).
> Voir aussi `arborescence.md` pour la carte des fichiers.

---

## 1. Contexte projet & client

- **Client** : Wilfried Tah, alias **Coach Wil** — instructeur de bachata, gère
  **Bachata Lab St. Gallen / RDF Bachata Fusion** (Suisse).
- **Relation** : client **et ami de longue date** (~15 ans).
- **Règle de fonctionnement** : **Coach Wil décide le contenu, Christophe gère la structure.**
  Ne jamais remettre en question les choix de contenu du client (textes, offres,
  intitulés, tarifs, ordre des sections…). Le rôle sur ce repo est technique :
  structure, i18n, perf, SEO, accessibilité, déploiement.
- **Hors périmètre de ce fichier** : tarifs, montants, facturation — gérés directement
  entre Christophe et Wilfried.

---

## 2. Architecture technique (vérifiée dans le code)

### Stack (confirmée)

| Élément                 | État réel                                                                                                                                                                                                                               |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework               | **Next.js `15.5.9`**, App Router, **Turbopack** (`next dev --turbopack` ET `next build --turbopack`)                                                                                                                                    |
| UI                      | **React `19.1.0`** / react-dom `19.1.0`                                                                                                                                                                                                 |
| Langage                 | **TypeScript `^5`**, `strict: true`, alias `@/*` → racine du repo                                                                                                                                                                       |
| Styling                 | **CSS Modules** par composant + **Bootstrap `5.3.8`** / **react-bootstrap `2.10.10`** + thème **Bootswatch `lux`** (`bootswatch/dist/lux/bootstrap.min.css` importé dans `app/[locale]/layout.tsx`) + `bootstrap-icons` + `react-icons` |
| Polices                 | `next/font/google` → Geist / Geist_Mono (auto-hébergées, `preload: true`)                                                                                                                                                               |
| Lint                    | ESLint `^9`, `eslint-config-next` `15.5.7` (léger décalage de version avec Next 15.5.9, sans impact)                                                                                                                                    |
| Gestionnaire de paquets | **Yarn** (`yarn.lock` présent) — mais le README parle de `npm` (boilerplate non modifié)                                                                                                                                                |

### i18n — système maison (confirmé, conforme au Bloc B)

- `lib/i18n.ts` : `getDictionary(locale)` renvoie un des 3 JSON importés statiquement ;
  `type Locale = "en" | "de" | "fr"` ; `type Dictionary = typeof en`.
- Dictionnaires : `locales/en.json`, `locales/de.json`, `locales/fr.json` — **443 lignes chacun**, structure de clés identique (top-level : `nav, home, about, danceroom, review, morePhoto, moreVideo, contact, faq, footer`).
- **Langue par défaut : `en`** (définie dans `middleware.ts` ET dans les fallbacks de composants).
- Routage : segment dynamique `app/[locale]/…`. `middleware.ts` préfixe/redirige toute
  route sans locale vers `/<locale>` (locale déduite de `accept-language`, sinon `en` ;
  les bots connus sont forcés sur `/en`). Matcher exclut `_next`, `api`, fichiers avec `.`.
- **Pattern récurrent dans chaque section client** : `"use client"` +
  `const currentLocale = (pathname.split("/")[1] || "en") as Locale;` +
  `const t = getDictionary(currentLocale);` + garde `if (!t || !t.home) return null;`.
  ⇒ Le cast `as Locale` n'est pas validé côté composant ; c'est le middleware qui
  garantit une locale valide dans l'URL.
- ⚠️ **`next-intl` `^4.3.9` est dans `package.json` mais n'est importé nulle part** —
  dépendance morte (vestige d'une approche abandonnée). Peut être retirée.

### Structure de rendu

- `app/layout.tsx` : `<html lang="en">` (statique), favicons, `manifest.json`, `theme-color`.
- `app/[locale]/layout.tsx` : `generateMetadata()` par locale (title/description,
  Open Graph, Twitter, `alternates.languages` hreflang en/de/fr + `x-default`,
  `verification.google`) + `<NavBar>` / `<Footer>` + 1 bloc JSON-LD `DanceSchool`.
- `app/[locale]/page.tsx` : **`"use client"`**, empile les sections dans l'ordre
  `Home → CarouselPhoto → About → DanceRoom → Review → Contact → FAQ`.
  Gère le scroll vers l'ancre si `window.location.hash` au montage (offset navbar 120 px).
- Navigation = **ancres sur une page unique** (`#home`, `#about`, `#danceroom`,
  `#review`, `#contact`, `#faq`, + `#private-coaching`). NavBar et Footer
  reconstruisent l'URL avec la locale et le hash ; changement de langue conserve le hash.
- `app/[locale]/page.module.css` existe mais **n'est pas importé** par `page.tsx` — probablement mort.

### Composants

| Composant                         | Rôle                                                                     | Notes techniques                                                                                                                                                                                                                                     |
| --------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `layout/NavBar`                   | Navbar responsive + `<Dropdown>` sélecteur de langue (`react-bootstrap`) | Seul fichier utilisant `react-bootstrap`. **Modifié localement, non commité** (voir §6).                                                                                                                                                             |
| `layout/Footer`                   | Liens rapides (scroll section), réseaux, EventFrog, mentions légales     | Contient 1 bloc JSON-LD supplémentaire                                                                                                                                                                                                               |
| `sections/Home`                   | Hero + accordéons (horaires, prix, réservations, lieu, **vidéo**)        | `useState` **5** éléments / 5 refs ; `videoRef` pour couper la vidéo à la fermeture. Un bouton fait `document.querySelector('#private-coaching …').click()` pour ouvrir la carte Coaching Privé dans About → **couplage DOM inter-sections fragile** |
| `sections/Carousel/CarouselPhoto` | Carrousel auto (5 s) ; monte aussi `MorePhoto` + `MoreVideo`             | 5 images en dur                                                                                                                                                                                                                                      |
| `sections/Carousel/MorePhoto`     | Galerie photo dépliable                                                  | 12 images en dur ; recalcul de hauteur au chargement des images                                                                                                                                                                                      |
| `sections/Carousel/MoreVideo`     | Galerie vidéo dépliable                                                  | 2 `.mp4` ; ⚠️ **un seul `videoRef` attaché à 2 `<video>` dans un `.map()`** → seule la dernière vidéo est réellement stoppée à la fermeture                                                                                                          |
| `sections/About`                  | Bio Coach Wil, parcours, projet RDF, **+ carte Private Coaching**        | `useState` **4** éléments / **4** refs ; 4ᵉ `<article id="private-coaching">` ; JSON-LD `Person`. Conforme au Bloc B.                                                                                                                                |
| `sections/DanceRoom`              | Offres d'adhésion (**4 cartes**)                                         | `useState` **4** éléments / 4 refs ; JSON-LD `Product` + 4 `Offer`. Voir §3 + ⚠️ Bloc B.                                                                                                                                                             |
| `sections/Review`                 | Bandeau défilant auto de captures d'avis                                 | 8 images `public/review*` ; scroll JS toutes les 6 s, pause au survol                                                                                                                                                                                |
| `sections/Contact`                | Coordonnées, adresses studios, collaborateurs                            | `useState` 3 + sous-état 2 ; JSON-LD ; 2 `<li>` collaborateurs commentés (voir §3)                                                                                                                                                                   |
| `sections/FAQ`                    | Q/R en accordéon                                                         | `useState` **7** éléments / 7 refs (⇒ 7 questions attendues dans l'i18n)                                                                                                                                                                             |
| `sections/LegalNotice`            | Contenu mentions légales / Impressum / Datenschutz                       | **Traductions codées en dur dans le composant** (`Record<Locale, …>`), **indépendant de `locales/`**. Rendu par 3 routes : `legal-notice` (EN), `impressum` (DE), `mentions-legales` (FR).                                                           |

### SEO / intégrations (confirmées, conformes au Bloc B)

- **`app/sitemap.ts`** → `/sitemap.xml` : 3 home localisées + 3 pages légales (host `www.`).
- **`app/robots.ts`** → `/robots.txt` : `allow: "/"`, `sitemap: https://bachata-stgallen.ch/sitemap.xml`
  ⚠️ **sans `www.`** alors que le reste du site est canonique en `https://www.bachata-stgallen.ch` → incohérence de host à corriger.
- **JSON-LD (`dangerouslySetInnerHTML` + `JSON.stringify`)** dans **6 endroits** :
  `layout` (`DanceSchool`), `Home`, `About` (`Person`), `DanceRoom` (`Product`/`Offer`),
  `Contact`, `Footer`. ⚠️ Plusieurs nœuds `Organization`/`LocalBusiness` qui se
  recouvrent (layout + Contact + Footer) → risque d'avertissements « doublon » Search Console.
- **Google Search Console** : `public/google5eac1e0a03568c8d.html` + `verification.google` dans `generateMetadata`.
- **EventFrog** (réservations) : liens dans `Footer` (×3) + `public/eventfrog_white.png` ;
  également dans le bloc `goodToKnow` de DanceRoom (actuellement commenté).
- **PWA** : `public/manifest.json` (`display: standalone`, thème `#E91E63`).
- **Aucun** Google Analytics / GTM / Meta Pixel / script tiers externe détecté.
- Hébergement **Vercel**, domaine **bachata-stgallen.ch** (info ops, **non vérifiable dans le repo** :
  pas de `vercel.json`, pas de fichier CI). Migration depuis Hostpoint (pas de support Node.js) —
  info relationnelle/historique, à conserver telle quelle.
- Réseaux référencés dans le code : Instagram `coach_wil_84`, Facebook `Wil-Tah`,
  TikTok `dance_with_me_bachata`, YouTube `@RDF_Wil`, LinkedIn `wilfried-tah…`,
  app Passion.io `rdf-bachata-fusion.passion.io`.

---

## 3. État actuel des fonctionnalités

### En place et actif

- Site vitrine **one-page trilingue** (en/de/fr), `en` par défaut, 7 sections + footer.
- NavBar avec sélecteur de langue conservant la section courante (hash).
- 3 routes légales localisées → composant `LegalNotice` partagé (traductions inline).
- `sitemap.ts`, `robots.ts`, JSON-LD, manifest PWA.
- **DanceRoom : 4 cartes d'adhésion actives** — clés i18n `danceroom.student`,
  `danceroom.classic`, `danceroom.standard`, `danceroom.vip`, chacune de forme
  `{ title, description, items[], price }`, présentes dans les **3** JSON.
  Anciens intitulés (« Pro Student », « PartyBanger ») **absents** des clés ;
  « Party Bangers » ne subsiste que dans un texte du bloc `goodToKnow` (commenté).
- **About : carte « Private Coaching »** active (4ᵉ carte), alimentée par
  **`t.contact.privateCoaching.*`** (arbre riche : `availabilityList`, `whatWeWorkOn`,
  `schedule`, `prices`, `packages`, `transformation`, `closing`, `signature`).
- `danceroom.hero.intro` **et** `danceroom.hero.limitedSpots` présents dans les 3 JSON
  et rendus par `DanceRoom.tsx` — **conforme au Bloc B**.

### Temporaire / en attente de réactivation

- **DanceRoom — carte « GOOD TO KNOW »** : entièrement commentée dans
  `components/sections/DanceRoom/DanceRoom.tsx` (~lignes 279–330), avec instructions
  FR explicites pour la remettre : ajouter une 5ᵉ entrée dans `useState` et
  `contentRefs`, puis utiliser `toggle(4)` / `contentRefs[4]`. Les clés
  `danceroom.goodToKnow.*` (dont `eventfrogLink`) restent dans les 3 JSON.
- **Contact — collaborateurs** : les `<li>` **Domingo Latino** et **Bachata Loca Event**
  sont commentés (retirés au commit `d8359ae`, 2026-05-06). Restent actifs :
  Chris Tesconi et DJ Galante Salsaritmo.
- **i18n legacy** : `danceroom.privateCoaching` (arbre plus simple : `intro`,
  `schedule`, `pricing.{perHour,package5,package10}`) existe dans les 3 JSON mais
  **n'est référencé nulle part** — vestige d'avant le déplacement vers About.
  Le composant utilise `contact.privateCoaching`. Nettoyable après validation contenu.
- Texte périmé : ligne ~231 de chaque `locales/*.json` (`goodToKnow`) mentionne encore
  « Party Bangers » — sans effet tant que le bloc est commenté.

### ⚠️ Écart Bloc B ↔ code — à confirmer avec Christophe

> **Bloc B affirme** : « DanceRoom.tsx : section Membership actuellement remplacée par
> un message d'update (3 langues), cartes d'abonnement commentées pour réactivation future. »
>
> **Le code actuel dit le contraire** : les 4 cartes d'adhésion sont **actives et
> rendues** ; il n'y a **aucun message d'update** ni carte d'adhésion commentée
> (seule « GOOD TO KNOW » l'est).
>
> **Historique git qui explique l'écart** :
>
> - `2f09372` (2026-04-27) _feat: temporary membership update notice + move private coaching to About_ → ajout du message temporaire + déplacement Private Coaching.
> - `d8359ae` (2026-05-06) _feat: update pricing, memberships, tiktok link & remove Domingo Latino + Bachata Loca_ → **rétablissement des adhésions** avec contenu réel.
> - `85aada4` (2026-05-28) ajustement d'un forfait 5 cours.
>
> ⇒ Le Bloc B décrit un état **intermédiaire (fin avril 2026) qui n'existe plus**.
> Le déplacement de Private Coaching vers About, lui, **est toujours valide**.

---

## 4. Sécurité — audit OWASP Top 10 (2021), adapté à un site vitrine sans backend

Contexte : pas de `.env` versionné, pas d'API interne, pas de base de données, pas
d'authentification, contact via `mailto:` / WhatsApp (`wa.me`) / EventFrog. Surface
d'attaque très réduite. Le contenu client (HTML/CSS/JS + i18n) est **intégralement public**.

### En place / points positifs

- **Aucun secret versionné.** `.gitignore` couvre `.env*`, `*.pem`. Aucune clé/API/token
  trouvée dans le code ni les JSON. `userEmail` de session non utilisé dans le repo.
- **Pas de backend, pas de formulaire POST** → pas d'injection serveur, pas de CSRF,
  pas de stockage de données personnelles visiteurs. Les 3 `mailto:` et les liens
  `wa.me` sont statiques.
- **`dangerouslySetInnerHTML`** (6 occurrences) : utilisé **exclusivement** avec
  `JSON.stringify(objet statique)` pour du JSON-LD — **aucune donnée utilisateur ni
  dynamique** n'y transite. Pas de `eval`, pas de `new Function`.
- **Liens externes** : **tous** les `target="_blank"` (24) ont le `rel="noopener noreferrer"`
  correspondant. Vérifié exhaustivement.
- **Pas de script tiers / CDN externe** : polices auto-hébergées via `next/font`, CSS
  bundlé. Donc pas de problème d'intégrité de sous-ressource (SRI) ni de supply-chain runtime.
- **`middleware.ts` — pas d'open redirect** : `NextResponse.redirect(new URL(\`/${locale}${pathname}\`, request.url))`;`locale` est whitelistée (`["en","de","fr"]`), `pathname`commence toujours par`/`,
  la redirection reste same-origin. La détection de bot par User-Agent est spoofable
  mais ne change que la locale servie — sans impact sécurité.
- `getDictionary` : la locale sert de **clé d'objet** dans un dictionnaire fixe
  (`{en,de,fr}`), jamais de chemin de fichier → pas de path traversal.

### Risques / faiblesses identifiés (par risque réel décroissant)

| Risque                                                                  | OWASP              | Gravité                     | Détail                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ----------------------------------------------------------------------- | ------------------ | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Aucun header de sécurité / pas de CSP**                               | A05                | Moyen-faible                | `next.config.ts` est **vide** : pas de `async headers()`, pas de `poweredByHeader: false` (l'en-tête `X-Powered-By: Next.js` fuite), pas de `Content-Security-Policy`, `X-Frame-Options`/`frame-ancestors`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`. Vercel ajoute HSTS par défaut sur ses domaines, mais le reste est à déclarer. Sur un site sans login/paiement l'impact est limité (clickjacking cosmétique, pas de vol de session), mais c'est le principal écart de configuration. |
| **Dépendances non auditées ici**                                        | A06                | À vérifier                  | Impossible de lancer `npm/yarn audit` dans cette session. Versions globalement récentes (Next 15.5.9, React 19.1). Recommandation : activer **Dependabot / `yarn audit` en CI**. Retirer **`next-intl`** (inutilisé) réduit la surface. `bootstrap` + `react-bootstrap` + `bootswatch` : react-bootstrap n'est utilisé que dans NavBar.                                                                                                                                                                                                                  |
| **Coordonnées personnelles exposées en clair**                          | A02 (fuite d'info) | Faible                      | Téléphone, e-mails, **adresse `Wildeggstrasse 16, 9000 St. Gallen`** (déclarée « Owner & Responsible Party » dans LegalNotice, donc adresse du responsable) et coordonnées géo sont dans le bundle client + le JSON-LD → récoltables par bots de spam. **C'est volontaire** (page contact d'un commerce) — à garder tel quel sauf demande de Wil, mais en avoir conscience.                                                                                                                                                                              |
| **Incohérences e-mail / host**                                          | —                  | Cosmétique                  | Deux orthographes d'e-mail : `rdfbatchatafusion__will@hotmail.com` (layout JSON-LD, LegalNotice) vs `Rdfbachatafusion_wil@hotmail.com` (Contact, Footer). `robots.ts` pointe un sitemap sans `www.` alors que le canonique est `www.`. Pas un risque sécurité, mais à assainir (SEO / délivrabilité).                                                                                                                                                                                                                                                    |
| `JSON.stringify` non échappé dans `<script type="application/ld+json">` | A03                | Négligeable **aujourd'hui** | `JSON.stringify` n'échappe pas `<`, `>`, `&`. Si un jour des **données dynamiques/externes** alimentent un de ces blocs JSON-LD, une séquence `</script>` permettrait une évasion de balise → XSS. Tant que tout est codé en dur : aucun risque. À garder en tête si le contenu JSON-LD devient dynamique (ex. avis, événements EventFrog).                                                                                                                                                                                                              |
| Détection de bot par User-Agent dans le middleware                      | A04                | Négligeable                 | Trivialement contournable ; n'affecte que la locale servie aux crawlers.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

### Non applicable

- **A01** Broken Access Control, **A07** Auth Failures, **A10** SSRF : pas d'auth, pas
  de contrôle d'accès, aucun fetch serveur d'URL contrôlée par l'utilisateur.
- **A08** Data Integrity : pas de pipeline de build custom ni de dépendance chargée à
  l'exécution depuis un CDN. (Voir toutefois §5 sur les binaires volumineux en historique git.)
- **A09** Logging/Monitoring : responsabilité plateforme (logs Vercel) ; rien à
  instrumenter côté site statique.

### Améliorations recommandées (proportionnées — ne pas sur-ingénierer)

1. **Ajouter `async headers()` dans `next.config.ts`** + `poweredByHeader: false` :
   `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`,
   `X-Frame-Options: SAMEORIGIN` (ou CSP `frame-ancestors 'self'`), `Permissions-Policy`
   minimale, `Strict-Transport-Security`. CSP possible mais délicate avec les 6 blocs
   JSON-LD inline (`script-src` devra tolérer `'unsafe-inline'` pour `application/ld+json`
   ou passer par un nonce) — CSP en `Report-Only` d'abord.
2. **Retirer `next-intl`** de `package.json` (mort). Envisager de retirer `bootstrap`
   pur si `react-bootstrap` + Bootswatch suffisent.
3. **Activer Dependabot / audit en CI** ; lancer `yarn audit` une fois pour établir la base.
4. **Uniformiser** l'e-mail de contact et le host (`www.`) entre `robots.ts`,
   `sitemap.ts`, `layout.tsx` et les JSON-LD.
5. Consolider les JSON-LD `Organization`/`LocalBusiness` en **un seul** nœud pour éviter
   les doublons Search Console (qualité SEO, pas sécurité).

---

## 5. Décisions et pièges techniques déjà rencontrés sur CE projet

- **Vidéos versionnées dans git — pièges majeurs.**
  - Le `.gitignore` initial **excluait** `public/*.mp4` ; le commit `4ce9e61`
    (« Ajout des videos », 2026-02-26) a **supprimé cette ligne** et commité 3 fichiers :
    `wil_classdemo_small.mp4` (**~103 Mo**), `wil_step_box.mp4` (~73 Mo),
    `wil_lateralstep.mp4` (~61 Mo).
  - Conséquences : `public/` ≈ **261 Mo**, `.git` ≈ **346 Mo**. `wil_classdemo_small.mp4`
    **dépasse la limite dure de 100 Mo de GitHub** → un `git push` vers GitHub échouerait
    sans Git LFS (le repo semble donc poussé ailleurs ou pas sur GitHub). Import Vercel
    depuis Git : clones lents.
  - `wil_classdemo_small.mp4` est utilisé dans `Home.tsx` ; les 2 autres dans `MoreVideo.tsx`.
  - **Options** si le poids devient bloquant : héberger les vidéos hors repo (Vercel Blob,
    Cloudinary, YouTube/Vimeo non listé, ou lecteur Passion.io existant) et **réécrire
    l'historique** (`git filter-repo`) pour réellement dégonfler `.git` — opération
    destructive, à coordonner avec Christophe.
- **Lecture vidéo** : balises `<video controls>` avec `<source>` `.mp4` brut, **sans
  `preload="none"` ni `poster`**. Le fichier de 103 Mo est sous un accordéon fermé au
  départ → ajouter `preload="none"` éviterait un préchargement inutile.
- **`MoreVideo.tsx`** : `useRef` unique partagé entre 2 `<video>` d'un `.map()` → la
  logique « stopper la vidéo à la fermeture » n'agit que sur la dernière. Bug mineur connu.
- **Couplage inter-sections par le DOM** : `Home.tsx` ouvre la carte Private Coaching
  d'`About.tsx` via `document.querySelector('#private-coaching …')` puis `.click()`.
  Fragile : dépend d'un `id`, de la structure DOM et de l'ordre de montage. Si on
  refactore About, penser à ce lien.
- **Scroll par ancre fait main** : offset navbar **120 px** codé en dur dans `page.tsx`,
  `NavBar.tsx` et `Footer.tsx` (3 copies). `globals.css` ajoute `padding-top: 58px` sur
  `html,body`. Toucher la hauteur de navbar = ajuster ces valeurs de façon cohérente.
- **`app/[locale]/page.tsx` est `"use client"`** : toute la page est rendue côté client ;
  seules les métadonnées (`generateMetadata` dans le layout) restent SSR. Les 3
  dictionnaires complets partent dans le bundle client.
- **Turbopack en build** : `build` utilise `next build --turbopack` (encore récent).
  En cas de build cassé/incohérent, tester sans `--turbopack` et purger `.next/`.
- **LegalNotice hors i18n** : ses traductions sont dans le composant, pas dans
  `locales/`. Une modif de mentions légales ne se fait **pas** dans les JSON.
- **`en` partout par défaut** : fallback `|| "en"` répété dans chaque composant +
  `middleware.ts`. Le `<html lang="en">` de `app/layout.tsx` est **statique** (ne suit
  pas la locale d'URL) — point d'accessibilité/SEO connu si on veut le corriger.

---

## 6. Points de vigilance pour les prochaines sessions

1. **Modif locale non commitée** : `components/layout/NavBar/NavBar.tsx` est modifié dans
   l'arbre de travail (intention inconnue). **Ne pas écraser ni commiter sans demander à Christophe.**
2. **Toujours re-vérifier l'état réel du code** avant d'agir sur une info de mémoire :
   le Bloc B contenait déjà un point périmé (message d'update DanceRoom — voir §3).
3. **Contenu = décision de Coach Wil.** Sur toute demande touchant textes / offres /
   intitulés / tarifs : exécuter, ne pas challenger. Les incohérences signalées ici
   (e-mails, « Party Bangers », host www) sont à **signaler** à Christophe, pas à
   « corriger » unilatéralement si elles touchent au contenu affiché.
4. **Adhésions** : 4 tiers = clés `student / classic / standard / vip`. Le bloc
   `goodToKnow` est **commenté** avec un mode d'emploi de réactivation (5ᵉ carte :
   `useState`/`contentRefs`/`toggle(4)`). `danceroom.privateCoaching` dans les JSON est
   du legacy non utilisé.
5. **Ne jamais lire/citer `.env*`** ni aucun fichier de secret. Ne pas ajouter de
   montants/tarifs dans les fichiers de doc (`contexte.md`, `arborescence.md`).
6. **Poids du repo** : éviter d'ajouter de nouveaux médias lourds au repo ; si Wil
   fournit d'autres vidéos, proposer un hébergement externe (cf. §5).
7. **Cohérence i18n** : toute nouvelle clé doit être ajoutée dans **les 3** fichiers
   `locales/*.json` avec la même structure (le typage `Dictionary = typeof en` fait
   foi — `en.json` est la référence de forme).
8. **Avant un gros refactor** : `next-intl` est installé (inutilisé) — clarifier si on
   migre vers lui ou si on le supprime, plutôt que de laisser l'ambiguïté.
9. **Déploiement Vercel** : pas de `vercel.json` dans le repo ; la config vit dans le
   dashboard Vercel. Toute redirection / header ajouté via `next.config.ts` doit être
   testé sur un preview deploy.
