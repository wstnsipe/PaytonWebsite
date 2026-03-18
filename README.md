# Payton Tree Service — Website Redesign

A modern, premium redesign of [paytontreeservice.com](https://www.paytontreeservice.com/) built
with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Vercel-ready.

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

---

## Project Structure

```
payton-tree-service/
├── app/
│   ├── layout.tsx              # Root layout — Header + Footer on all pages
│   ├── globals.css             # Tailwind base, global utilities, animations
│   ├── page.tsx                # Home page (/)
│   ├── services/
│   │   └── page.tsx            # Services page (/services)
│   ├── about/
│   │   └── page.tsx            # About page (/about)
│   ├── contact/
│   │   └── page.tsx            # Contact page (/contact)
│   └── api/
│       └── contact/
│           └── route.ts        # Contact form API route (POST /api/contact)
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Sticky nav with mobile hamburger menu
│   │   └── Footer.tsx          # Multi-column footer
│   ├── ui/
│   │   ├── Button.tsx          # Reusable button — link or button element
│   │   ├── SectionLabel.tsx    # Small-caps eyebrow label
│   │   ├── ServiceCard.tsx     # Hover card for service overview grid
│   │   └── ScrollReveal.tsx    # Intersection Observer fade-up animation
│   └── sections/
│       ├── CTABanner.tsx       # Reusable dark CTA banner
│       └── PageHero.tsx        # Short page header banner (inner pages)
├── lib/
│   └── constants.ts            # All business info, services, copy — edit here
├── public/
│   └── images/
│       └── README.md           # Image placement guide
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Updating Business Information

**All business data lives in one place:** `lib/constants.ts`

Edit that file to update:
- Phone number, email, Facebook link
- License number, certification
- Hours of operation
- Service descriptions
- FAQ answers

You should **not** need to touch individual page files for routine content updates.

---

## Adding Real Images

See `public/images/README.md` for the full image guide.

**Quick version:**
1. Add your image to `/public/images/`
2. Find the `── SWAP IMAGE HERE ──` comment in the relevant page
3. Change `src="https://images.unsplash.com/..."` to `src="/images/your-file.jpg"`

---

## Contact Form Setup

The form currently logs submissions to the console (development mode).

To receive real form submissions by email, choose one:

### Option A — Formspree (recommended for prototypes, free tier available)
1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form and copy your form endpoint URL
3. In `app/contact/page.tsx`, change:
   ```ts
   const res = await fetch('/api/contact', { ... })
   ```
   to:
   ```ts
   const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', { ... })
   ```
4. Done — no backend changes needed.

### Option B — Resend (best for production on Vercel)
1. Install: `npm install resend`
2. Get an API key at [resend.com](https://resend.com)
3. Add to `.env.local`:
   ```
   RESEND_API_KEY=re_your_key_here
   ```
4. Update `app/api/contact/route.ts` — see the comments in that file.

---

## Deploy to Vercel

### One-click deploy
The project is Vercel-ready out of the box.

1. Push to a GitHub repository
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — click **Deploy**

### Via Vercel CLI
```bash
npm install -g vercel
vercel
```

### Environment variables on Vercel
If you use Resend or another email service, add your `RESEND_API_KEY` (or equivalent)
in the Vercel dashboard under **Project → Settings → Environment Variables**.

---

## Adding a Service Area

The service area is intentionally left blank (`null` in `lib/constants.ts`)
because the original website did not publish a service area.

Once confirmed with the client, add it to `constants.ts`:
```ts
serviceArea: 'Serving Madison County, Huntsville, and surrounding areas',
```

It will automatically appear in the footer and About page.

---

## Adding the Real Address

Same approach as service area:
```ts
address: '123 Your Real Address, City, AL 12345',
```

Add address display in `Footer.tsx` and `app/contact/page.tsx` where the
`// TODO: address` comments are placed.

---

## Design System Quick Reference

| Token              | Value               | Usage                          |
|--------------------|---------------------|--------------------------------|
| `forest-deep`      | `#0F1A0F`           | Dark sections, hero overlays   |
| `forest`           | `#2D5A27`           | Primary accent, CTAs           |
| `forest-light`     | `#4A7C42`           | Hover states                   |
| `stone-warm`       | `#F8F6F2`           | Alternating section backgrounds|
| `stone-dark`       | `#1C1C1A`           | Headings, body text            |
| `stone`            | `#6B6B67`           | Muted/secondary text           |
| Font: display      | Playfair Display    | H1, H2, H3, pull quotes        |
| Font: sans         | DM Sans             | Body, UI, navigation           |

---

## License

Prototype build — all rights reserved by Payton Tree Service.
