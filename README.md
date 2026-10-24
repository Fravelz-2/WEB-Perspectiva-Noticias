<p align="center">
  <a href="README.md">Español</a> · <a href="README.en.md">English</a>
</p>

<h1 align="center">Perspectiva Noticias</h1>

<p align="center">
  <img src="docs/mockups/perspectiva-home-oscuro.png" alt="Boceto de la portada oscura del periódico" width="800">
</p>

<p align="center">Periódico público en Firebase. Sin piezas, la portada se ve vacía.</p>

Medio real, en blanco y negro, proyecto Firebase `perspectiva-noticias` en `southamerica-east1`. El repo se siente menos cerrado: hay CI y no hay pruebas.

<p align="center">
  <a href="https://github.com/FraVelz/WEB-Perspectiva-Noticias/actions/workflows/ci.yml"><img src="https://github.com/FraVelz/WEB-Perspectiva-Noticias/actions/workflows/ci.yml/badge.svg" alt="Estado de CI"></a>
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

## ✨ Características

- Periódico público con portada, artículo y admin.
- Firebase para el contenido publicado.
- CI en `ci.yml`. Sin suite de pruebas.

> [!NOTE]
> Sin piezas publicadas, la portada se ve vacía. El medio se entiende cuando hay artículos.

## 🛠️ Tecnologías

- **Next.js, React y Tailwind** — el sitio.
- **Firebase** — proyecto `perspectiva-noticias`.
- **npm** — hay `package-lock.json`.

## 🚀 Inicio rápido

```bash
cp .env.example .env.local
npm install
npm run dev
```

> [!IMPORTANT]
> Copia `.env.example` a `.env.local` antes de `npm run dev`. No hay script `npm test`.

## 📖 Uso

`npm run seed` ejecuta `node scripts/seed-articles.mjs` y carga piezas de ejemplo.

> [!TIP]
> Publica al menos una pieza antes de enseñar la portada. Si no, parece un cascarón.

## 🤝 Contribuir

Repositorio de [FraVelz](https://github.com/FraVelz). El admin usa los correos de `NEXT_PUBLIC_ADMIN_EMAILS`.

> [!WARNING]
> No subas `.env.local`. Las claves de Firebase se quedan en local.

## 📄 Licencia

Este repositorio no incluye un archivo de licencia.
