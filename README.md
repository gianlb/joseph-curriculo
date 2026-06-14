# Mentora — Career Mentorship Landing Page

A premium, conversion-focused landing page built with Next.js, TypeScript, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Notes

- Fonts use system stacks (Georgia-based serif for display, system sans for body) so the project builds without external network access. If you have access to Google Fonts, you can swap in `next/font/google` (e.g. Source Serif 4 + Inter) in `app/layout.tsx` for closer-to-spec typography — the CSS variables in `app/globals.css` already reference `--font-display` / `--font-sans` / `--font-mono`, so no other changes are needed.
- Hero portrait and mentor photo use placeholder Unsplash images (configured in `next.config.ts`). Replace the `src` props in `components/Hero.tsx` and `components/AboutMentor.tsx` with your own images.
- The "Book a Session" / "Book Your Session" buttons link to `https://wa.me/00000000000` — replace with your real WhatsApp number.
- Color tokens, fonts, and the hand-drawn circle annotation are defined in `app/globals.css` and `components/Hero.tsx`.

## Structure

- `app/page.tsx` — assembles all sections
- `components/Hero.tsx` — split hero with animated hand-drawn circle annotation
- `components/Navbar.tsx` — sticky nav
- `components/WhoItsFor.tsx` — Section 2, audience cards
- `components/Outcomes.tsx` — Section 3, achievement grid
- `components/AboutMentor.tsx` — Section 4, mentor bio
- `components/HowItWorks.tsx` — Section 5, process timeline
- `components/SuccessStories.tsx` — Section 6, testimonials
- `components/FinalCTA.tsx` — Section 7, final conversion block
- `components/Footer.tsx` — footer
- `components/FadeUp.tsx` — shared scroll-reveal wrapper
- `lib/content.ts` — copy/content for sections 2, 3, 5, 6
