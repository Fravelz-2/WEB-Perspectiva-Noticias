<p align="center">
  <a href="README.md">Español</a> · <a href="README.en.md">English</a>
</p>

<h1 align="center">Perspectiva Noticias</h1>

<p align="center">
  <img src="docs/mockups/perspectiva-home-oscuro.png" alt="Boceto de la portada oscura del periódico" width="800">
</p>

<p align="center">Periódico público en Firebase con lector móvil y edición de ejemplo.</p>

Medio real, en blanco y negro, proyecto Firebase `perspectiva-noticias` en `southamerica-east1`. La portada y la app consultan los 40 artículos publicados más recientes.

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

## Características

- Periódico público con portada, artículo y admin.
- Firebase para el contenido publicado.
- Pruebas con Vitest y validación continua en `ci.yml`.

> [!NOTE]
> Si falta la configuración, falla Firestore o no hay artículos, la web muestra ejemplos identificados y sin alertas de última hora. Los enlaces guardados también permiten abrir artículos publicados que ya salieron de la portada.

## Tecnologías

- **Next.js, React y Tailwind** — el sitio.
- **Firebase** — proyecto `perspectiva-noticias`.
- **npm** — hay `package-lock.json`.

## Inicio rápido

```bash
cp .env.example .env.local
npm install
npm run dev
```

> [!IMPORTANT]
> Copia `.env.example` a `.env.local` antes de `npm run dev`. Ejecuta `npm test` para verificar la lectura de artículos y la descarga de la app.

## Uso

`npm run seed` ejecuta `scripts/seed-articles.ts` y escribe piezas de ejemplo en Firestore.

> [!TIP]
> Comprueba la portada con contenido editorial antes del lanzamiento.

### App en el navegador (`/app`)

`public/app/` es la app Flutter (repo `perspectiva-noticias-app`) compilada para web; el sitio la sirve en `/app` y la enlaza como «Leer en el navegador». Vercel no tiene Flutter, así que el build se versiona aquí. Para actualizarla:

```bash
scripts/build-app-web.sh [ruta-al-repo-flutter]   # por defecto ../../monorepos/perspectiva-noticias-app
```

El script compila con `--base-href /app/ --web-content-hash`, sustituye `public/app/` entera y anota el commit de la app en `public/app/BUILD_COMMIT.txt`. CanvasKit se carga desde `gstatic.com`, así que su copia local no se versiona. No guardes otros archivos en `public/app/`: las capturas de la landing están en `public/app-capturas/`.

## Contribuir

Repositorio de [FraVelz](https://github.com/FraVelz). El admin usa los correos de `NEXT_PUBLIC_ADMIN_EMAILS`.

> [!WARNING]
> No subas `.env.local`. Las claves de Firebase se quedan en local.

## Licencia

Este repositorio no incluye un archivo de licencia.
