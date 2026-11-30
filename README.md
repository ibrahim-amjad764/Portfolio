# Ibrahim Amjad — Portfolio

> A production-ready developer portfolio built with Next.js 14. Three switchable visual identities, a dark/light theme system, interactive project dossiers, and a working contact API — all driven by a single data layer.

**Live demo:** - [Ibrahim Amjad Portfolio](https://ibrahimamjad-portfolio.vercel.app/)

---

## Highlights

- **Three distinct templates** — Minimal (Editorial Monograph), Dark Dev (Engineering Ledger), and Creative (Digital Gallery), switched live from the navbar and persisted to `localStorage`.
- **Design-token architecture** — every template and theme is expressed through CSS custom properties in `app/globals.css`, so all components re-skin automatically without conditional logic.
- **Interactive skill constellation** — skills render as nodes on a coordinate field with SVG connectors, hover/focus previews, and tap-to-pin on mobile.
- **Project case-study dossier** — clicking a project card opens a FLIP-animated modal with a spec plate, technical stack, and source links. Fully keyboard accessible with focus trapping.
- **Section Index** — a fixed left-rail navigator (desktop) that tracks the active section via `IntersectionObserver`.
- **Live Wire contact form** — validated with React Hook Form + Zod, submits to a Resend-powered API route, and shows an inline success receipt.
- **Production SEO** — Open Graph/Twitter metadata, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, and generated favicon/OG assets.
- **Accessibility** — keyboard navigation throughout, `aria` semantics on the modal and form, `prefers-reduced-motion` support, visible focus states.

---

## Templates

| Template | Identity | Character |
|---|---|---|
| **Minimal** | Editorial Monograph | Warm paper/ink palette, vermilion accent, Fraunces serif |
| **Dark Dev** | Engineering Ledger | Deep slate background, cyan accent, JetBrains Mono, `~/»//` markers |
| **Creative** | Digital Gallery | Plum background, violet/acid accents, italic serif, soft radius |

Each template works in both light and dark themes. Preferences are stored client-side.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| UI | React 18, Tailwind CSS 3 |
| Animation | Framer Motion |
| Typography | `next/font` — Fraunces, Inter, JetBrains Mono |
| Forms | React Hook Form + Zod |
| Feedback | Sonner toasts |
| Icons | Lucide React, React Icons |
| Scroll/Visibility | React Intersection Observer |
| Email | Resend (API route) |
| Language | JavaScript/JSX + TypeScript (strict mode, hybrid) |
| Theming | CSS custom properties |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & run

```bash
git clone https://github.com/ibrahim-amjad764/Portfolio.git
cd Portfolio
npm install
# create .env.local with the variables below (see Environment Variables)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

```bash
npm run dev      # development server
npm run build    # production build
npm start        # serve production build
npm run lint     # ESLint
npx tsc --noEmit # TypeScript check
```

---

## Environment Variables

Create `.env.local` (never commit it — it is git-ignored):

```env
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL="Portfolio Contact <contact@yourdomain.com>"
CONTACT_TO_EMAIL=recipient@example.com
NEXT_PUBLIC_SITE_URL=https://ibrahimamjad-portfolio.vercel.app
```

- `RESEND_API_KEY` — API key from [resend.com](https://resend.com); the sending domain/address must be verified there.
- `RESEND_FROM_EMAIL` — verified sender identity used by the API route.
- `CONTACT_TO_EMAIL` — inbox that receives contact form submissions.
- `NEXT_PUBLIC_SITE_URL` — canonical site URL; drives canonical links, Open Graph URLs, `robots.txt`, and `sitemap.xml`. Defaults to `https://ibrahimamjad-portfolio.vercel.app` if unset.

If the Resend variables are missing, the contact endpoint returns an explicit configuration error rather than a false success.

---

## Project Structure

```
├── app/                        # Next.js App Router
│   ├── api/contact/route.js    # Resend-powered contact endpoint
│   ├── layout.js               # Root layout, fonts, metadata, JSON-LD
│   ├── page.js                 # Composed page + template variants
│   ├── globals.css             # Design tokens, templates, themes
│   ├── robots.js               # robots.txt route
│   └── sitemap.js              # sitemap.xml route
├── components/                 # Section components (Navbar, Hero, About,
│   │                          # Skills, Projects, Experience, Contact, Footer)
│   ├── SectionIndex.jsx        # Fixed section navigator
│   ├── TemplateSwitcher.jsx    # Template picker
│   ├── ThemeToggle.jsx         # Dark/light toggle
│   └── ui/                     # Shared UI primitives (TSX)
├── lib/
│   ├── data.js                 # All portfolio content (projects, skills, experience)
│   ├── templates.js            # Template definitions
│   ├── AppContext.js           # Theme/template state
│   └── utils.js / utils.ts     # cn() helper (JS + typed variants)
├── public/                     # Favicons, OG image, manifest, project images, resume PDF
├── tailwind.config.js          # Tailwind + design tokens
├── next.config.js              # Image domains, build config
└── tsconfig.json               # Strict TypeScript (hybrid project)
```

Personalize content by editing `lib/data.js` — projects, skills, experience, stats, and links all live there.

---

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the project at [vercel.com](https://vercel.com) — Next.js is auto-detected, no build config needed.
3. Add the environment variables above under **Project → Settings → Environment Variables**.
4. Deploy. The site is static-first; the only serverless function is `/api/contact`.

Post-deploy checklist: verify `/robots.txt`, `/sitemap.xml`, and `/og-image.png` return 200, then send one real contact-form test and confirm delivery in Resend.

---

## Quality & Verification

- `npm run build` — clean production build (7 routes)
- `npm run lint` — passes (pre-existing warnings only)
- `npx tsc --noEmit` — 0 errors under `strict: true`
- Verified across all three templates, both themes, and 375px–1440px viewports

---

## Author

**Ibrahim Amjad** — Full-Stack Developer & Prompt Engineer, Lahore, Pakistan

- GitHub: [@ibrahim-amjad764](https://github.com/ibrahim-amjad764)
- Live: [ibrahimamjad-portfolio.vercel.app](https://ibrahimamjad-portfolio.vercel.app)

---

## License

MIT
