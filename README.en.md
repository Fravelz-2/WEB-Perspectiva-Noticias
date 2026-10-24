<p align="center">
  <a href="README.md">Español</a> · <a href="README.en.md">English</a>
</p>

<h1 align="center">Perspectiva Noticias</h1>

<p align="center">
  <img src="docs/mockups/perspectiva-home-oscuro.png" alt="Mockup of the newspaper dark homepage" width="800">
</p>

<p align="center">A public newspaper on Firebase. With no pieces, the homepage looks empty.</p>

A real black-and-white paper, Firebase project `perspectiva-noticias` in `southamerica-east1`. The repo feels less finished: it has CI and it has no tests.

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

## ✨ Features

- A public paper with homepage, article, and admin.
- Firebase for published content.
- CI in `ci.yml`. No test suite.

> [!NOTE]
> Without published pieces, the homepage looks empty. The paper makes sense when there are articles.

## 🛠️ Tech stack

- **Next.js, React, and Tailwind** — the site.
- **Firebase** — project `perspectiva-noticias`.
- **npm** — the repo has `package-lock.json`.

## 🚀 Quick start

```bash
cp .env.example .env.local
npm install
npm run dev
```

> [!IMPORTANT]
> Copy `.env.example` to `.env.local` before `npm run dev`. There is no `npm test` script.

## 📖 Usage

`npm run seed` runs `node scripts/seed-articles.mjs` and loads sample pieces.

> [!TIP]
> Publish at least one piece before showing the homepage. Otherwise it looks like a shell.

## 🤝 Contributing

Repository by [FraVelz](https://github.com/FraVelz). Admin uses the emails in `NEXT_PUBLIC_ADMIN_EMAILS`.

> [!WARNING]
> Do not commit `.env.local`. Firebase keys stay local.

## 📄 License

This repository does not include a license file.
