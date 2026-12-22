# VLAMAZ ![CI](https://github.com/SrVladyslav/vlamaz/actions/workflows/ci.yml/badge.svg)

Source code of my personal website: [**vlamaz.com**](https://vlamaz.com).

I'm Vladyslav Mazurkevych, a Software Engineer specialized in AI, NLP and Data Science. The site is where you can review my background, book a meeting, or get in touch.

![VLAMAZ preview](public/images/og-default.png)

## What's on the site

- **Home**: overview of my skills in full-stack development, data science and entrepreneurship.
- **Background**: education, work history and the companies I founded.
- **Contact**: book a meeting, request hiring, or ask for a mentoring session.
- **Blog**: articles on Machine Learning, NLP and startups (in progress, at [learn.vlamaz.com](https://learn.vlamaz.com)).
- **Privacy** and **Cookies** policies.

## Highlights

- **Multilingual**: English, Spanish, Ukrainian, Russian and Arabic (`ar-AE`), with a script that checks SEO translations on every build.
- **SEO-ready**: per-locale metadata, JSON-LD, sitemap, robots and `llms.txt`.
- **Interactive landing**: 3D and animated visuals (three.js, react-three-fiber, framer-motion) with light/dark theme.
- **Contact form**: validated with zod, rate limited, sent by email through nodemailer.
- **Analytics and performance**: Vercel Analytics and Speed Insights.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · HeroUI + Radix · Three.js · i18next · Supabase · Zod · Zustand · Vitest

## Project structure

```
src/
  app/[locale]/   pages (home, background, contact, blog, privacy, cookies)
  components/     UI, buttons, icons, sections, SEO
  locales/        translations per language (en, es, ua, ru, ar-AE)
  lib/seo/        metadata, routes and JSON-LD helpers
  actions/        server actions (contact email)
scripts/          verify, SEO locale check, OG image generation
public/           images, fonts, llms.txt
```

## Run locally

This project uses **pnpm** only. npm and yarn are not supported (`pnpm-lock.yaml` is the only lockfile).

Requirements: Node.js 26 (see `.nvmrc`) and pnpm 12+.

```bash
corepack enable        # or: npm i -g pnpm
pnpm install
pnpm dev               # start the dev server
pnpm test              # unit tests
pnpm verify            # lint, typecheck, SEO locale check and build (also runs on git push)
```

CI runs on GitHub Actions, and Dependabot checks dependencies monthly.

## Links

- Website: [vlamaz.com](https://vlamaz.com)
- LinkedIn: [vladyslav-mazurkevych](https://www.linkedin.com/in/vladyslav-mazurkevych/)
- GitHub: [SrVladyslav](https://github.com/SrVladyslav)

## License

This repository is **source-available and view-only**, not open source. You are welcome to read the code. Running, copying, modifying, redistributing or reusing it is not permitted without my written permission. Anthropic and OpenAI, and their affiliates, are expressly excluded and have no right to access it. See [LICENSE](LICENSE) (VOLX-1.0).
