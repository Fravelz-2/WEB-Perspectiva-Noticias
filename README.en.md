<p align="center">
  <a href="README.md">Español</a> · <a href="README.en.md">English</a>
</p>

<h1 align="center">Perspectiva Noticias</h1>

<p align="center">
  <img src="docs/mockups/perspectiva-home-oscuro.png" alt="Mockup of the newspaper dark homepage" width="800">
</p>

<p align="center">A public newspaper on Firebase with a mobile reader and a sample edition.</p>

A real black-and-white paper, Firebase project `perspectiva-noticias` in `southamerica-east1`. The homepage and app both fetch the 40 most recently published articles.

<p align="center">
  <a href="https://github.com/FraVelz/WEB-Perspectiva-Noticias/actions/workflows/ci.yml"><img src="https://github.com/FraVelz/WEB-Perspectiva-Noticias/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
</p>

<p align="center">
  <a href="https://skillicons.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,firebase&theme=dark&perline=6">
      <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,firebase&theme=light&perline=6">
      <img alt="Next.js, React, TypeScript, Tailwind, Firebase" src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,firebase&perline=6">
    </picture>
  </a>
</p>

## Features

- A public paper with homepage, article, and admin.
- Firebase for published content.
- Vitest tests and continuous integration in `ci.yml`.

> [!NOTE]
> If configuration is missing, Firestore fails or no articles are available, the website shows labeled samples without breaking news alerts. Saved links can also open published articles that have left the homepage.

## Tech stack

- **Next.js, React, and Tailwind** — the site.
- **Firebase** — project `perspectiva-noticias`.
- **npm** — the repo has `package-lock.json`.

## Quick start

```bash
cp .env.example .env.local
npm install
npm run dev
```

> [!IMPORTANT]
> Copy `.env.example` to `.env.local` before `npm run dev`. Run `npm test` to check article retrieval and mobile app downloads.

## Usage

`npm run seed` runs `scripts/seed-articles.ts` and writes sample articles to Firestore.

> [!TIP]
> Check the homepage with editorial content before launch.

### App in the browser (`/app`)

`public/app/` holds the Flutter app (repo `perspectiva-noticias-app`) built for the web; the site serves it at `/app` and links to it as "Leer en el navegador". Vercel has no Flutter, so the build is committed here. To update it run `scripts/build-app-web.sh [path-to-flutter-repo]`. It builds with `--base-href /app/ --web-content-hash`, replaces all of `public/app/` and records the app commit in `public/app/BUILD_COMMIT.txt`. CanvasKit loads from `gstatic.com`, so its local copy is not committed. Keep other files out of `public/app/`: landing screenshots live in `public/app-capturas/`.

## Contributing

Repository by [FraVelz](https://github.com/FraVelz). Admin uses the emails in `NEXT_PUBLIC_ADMIN_EMAILS`.

> [!WARNING]
> Do not commit `.env.local`. Firebase keys stay local.

## License

This repository does not include a license file.
