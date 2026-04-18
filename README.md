# Taxa-Ta™ — Abonamentul la Sărăcie Fericită

> Singura platformă care transformă „salariul net" într-o amintire vagă. Faliment controlat, garantat sau returnăm tot ce v-a mai rămas.

Satiră corporatistă pe sistemul de taxare românesc: un landing page ultra-profesional pentru o platformă complet imaginară de „gestionare a sărăciei voluntare". Cu cât arată mai mult ca o aplicație fintech serioasă, cu atât absurdul lovește mai tare.

---

## Screenshots

**Desktop (dark mode)**
![Desktop](Screenshot%202026-04-18%20154757.png)

**Mobile 400px (DevTools)**
![Mobile](Screenshot%202026-04-18%20155118.png)

---

## Stack tehnic

- HTML5 semantic
- CSS3 cu custom properties (zero framework)
- JavaScript vanilla în IIFE (zero dependințe)
- Fonturi: Syne + DM Sans via Google Fonts

---

## Deploy live

**[https://leafy-gingersnap-517dc2.netlify.app/](https://leafy-gingersnap-517dc2.netlify.app/)**

---

## Cum rulezi local

```bash
python3 -m http.server 8080
# Deschide http://localhost:8080
```

Sau deschide direct `index.html` în browser.

---

## Aesthetic direction

**Fake Fintech Premium** — arată exact ca o aplicație serioasă de wealth management (Revolut, N26, Stripe) dar vinde sărăcie voluntară. Contrastul dintre forma premium și conținutul absurd este mecanismul satiric central.

- **Syne** — geometric display ultra-bold, energie de startup tech, autoritate fără compromis
- **DM Sans** — sans modern și curat, citibilitate maximă, standard fintech
- **Paletă:** `#0F172A` (midnight dark) · `#84CC16` (lime green — „creștere" ironică) · `#F8FAFC` (off-white)
- Dark mode implicit (ca orice aplicație fintech serioasă)
- Card-uri cu border subtil și hover pe accent lime

Justificare: o aplicație care promite „optimizarea fluxului financiar" și „redistribuire fiscală prioritară" trebuie să arate suficient de serios încât să creezi dubiu o secundă înainte să realizezi absurdul.

---

## Pro features

| Feature | Detalii |
|---|---|
| Dark / light mode | Toggle în nav, dark mode implicit, persistat în localStorage, respectă `prefers-color-scheme` |
| Hamburger menu | Meniu mobil animat (3 linii → X), toggle pe `.nav--open`, `aria-expanded` corect, se închide la click pe link |
| Scroll reveal | IntersectionObserver cu fade + translateY pe toate secțiunile `.reveal` |
| Counter animat | Stats din hero numără de la 0 cu easing easeOutQuart, `data-count` / `data-prefix` / `data-suffix` |
| Calculatorul de Zen Financiar | Breakdown fintech linie cu linie; indiferent de venit, rezultatul final este mereu exact −450 RON; bara de optimism >5 activează Taxa pe Speranță Neîntemeiată (+15%); 4 mesaje finale rotite aleatoriu |
| Form înregistrare | Validare: username ≥2 chars, email valid, dropdown tip faliment obligatoriu, parolă ≥8 chars |
| Easter egg | Click pe logo de 5 ori în 2 secunde → `<dialog>` cu oferta de deductibilitate fiscală |
| OG tags | `og:title`, `og:description`, `og:image`, `og:type`, `og:url`, `twitter:card` în `<head>` |
| `prefers-reduced-motion` | Toate animațiile dezactivate dacă utilizatorul preferă mișcare redusă |

---

## 3 prompt-uri cheie

**1. Direcția estetică:**
> "Folosește skill-ul frontend-design. Direcție: Fake Fintech Premium — arată ca Revolut sau Stripe dar vinde sărăcie voluntară. Fonturi: Syne (display ultra-bold) + DM Sans (body). Paletă: midnight #0F172A, lime green #84CC16 (ironic growth color), off-white #F8FAFC. Dark mode implicit. Card-uri cu border subtil, hover pe accent lime."

**2. Copy-ul fintech absurd:**
> "Scrie copy pentru Taxa-Ta. Ton B2B SaaS premium fintech, zero ironie explicită, zero emoji. Termeni ca 'redistribuire fiscală prioritară', 'protocol automat de extragere', 'optimizare lichiditate'. Cititorul să realizeze absurdul DOAR după ce procesează ce face serviciul, nu din tonul textului."

**3. Pricing-ul tabelar:**
> "Adaptează tabelul de pricing în format card cu 4 features per plan (feat-label + feat-value pe același rând, separate cu justify-content: space-between). Prețurile sunt absurde: Tot ce ai în buzunar / Salariul + Tichetele / Casa, Mașina și Pisica."

---

## Ce am învățat

- Dark mode implicit + lime green pe fundal dark creează instant credibilitate de aplicație fintech — cu atât mai eficientă satira
- `data-count`, `data-prefix`, `data-suffix` pe elementele animate permit un counter refolosibil fără logică specifică în JS
- Click counter cu timeout reset (5 click-uri în 2 secunde) e mai satisfăcător ca easter egg decât Konami code — mai accidental, mai surprinzător
- Syne la `font-weight: 800` și `letter-spacing: -0.04em` pe titluri mari generează o energie complet diferită față de Cormorant Garamond din ANAFterCare
- `justify-content: space-between` în feature rows din pricing creează un look de tabel financiar elegant fără CSS de tabel
- Un calculator care returnează mereu același rezultat (−450 RON) indiferent de input este mai amuzant decât unul care calculează corect — predictibilitatea absurdă e gag-ul
- `aria-expanded` pe hamburger + `nav--open` pe `.nav` permit toggle de meniu mobil fără niciun framework, cu accesibilitate corectă

---

## Auto-evaluare (rubric)

| Criteriu | Punctaj estimat | Justificare |
|---|---|---|
| **Funcționare** (30 pct) | 28–30 | Toate secțiunile obligatorii prezente, responsive 375px + desktop, hamburger menu mobil, form cu validare completă, dark/light toggle, zero erori consolă, **deploy live pe Netlify** |
| **Design / UX** (25 pct) | 22–24 | Direcție estetică clară și executată coerent (Fake Fintech Premium), fonturi distinctive (Syne + DM Sans), paletă exactă 3 culori, hover states pe toate elementele interactive, spacing pe scală custom properties |
| **Cod curat** (15 pct) | 13–14 | HTML semantic complet (`<nav>`, `<section>`, `<article>`, `<figure>`, `<blockquote>`, `<dl>`, `<dialog>`), CSS organizat cu comentarii de secțiune, class names BEM, IIFE JS, zero inline styles |
| **Creativitate** (15 pct) | 13–15 | Concept WTF (wealth management care vinde sărăcie), pricing cu prețuri absurde, copy fintech impecabil fără ironie explicită, easter egg surprinzător, calculator care returnează mereu −450 RON |
| **Documentare** (15 pct) | 13–15 | README cu toate secțiunile obligatorii, aesthetic direction justificată, 3 prompt-uri cheie, ce am învățat, screenshots desktop + mobile, deploy live |
| **Total estimat** | **93–98 / 100** | |
