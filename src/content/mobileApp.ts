export type AppScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type MobileApp = {
  /** URL de Google Play. Se rellena al publicar la app en la tienda. */
  playStoreUrl?: string;
  /** URL de descarga directa del APK. Se rellena al publicar el archivo. */
  apkUrl?: string;
  /** La misma app compilada para web (`scripts/build-app-web.sh`), servida en `/app/`. */
  webAppUrl?: string;
  title: string;
  description: string;
  features: string[];
  screenshots: AppScreenshot[];
};

// Mientras `playStoreUrl` sea `undefined`, su botón se muestra como "Próximamente".
// No añadir esa URL hasta que la ficha exista de verdad. `apkUrl` apunta al APK que
// sirve este mismo sitio (`public/downloads/`); al compilar otra versión, reemplaza
// el archivo y conserva el nombre.
export const mobileApp: MobileApp = {
  playStoreUrl: undefined,
  apkUrl: "/downloads/perspectiva-noticias.apk",
  webAppUrl: "/app",
  title: "Perspectiva Noticias, también en tu móvil",
  description:
    "Lee la última edición, guarda artículos y sigue el canal del estudio desde la app. Lee de la misma fuente editorial que esta web.",
  features: [
    "Portada con la última edición.",
    "Elige tus secciones para «Para ti»: Política, Economía, Mundo, Cultura, Opinión e Investigación.",
    "Búsqueda por título, tema o autor.",
    "Artículos guardados para leer sin conexión, y el texto de la última edición disponible sin conexión.",
    "Ajustes de tema, tamaño de texto y movimiento.",
    "El canal con las animaciones del estudio.",
  ],
  screenshots: [
    {
      src: "/app-capturas/01-portada.webp",
      alt: "Portada de la app Perspectiva Noticias con la última edición",
      caption: "Portada",
    },
    {
      src: "/app-capturas/02-articulo.webp",
      alt: "Lector de artículos de la app Perspectiva Noticias",
      caption: "Lector de artículos",
    },
    {
      src: "/app-capturas/03-buscar.webp",
      alt: "Pantalla de búsqueda de la app Perspectiva Noticias",
      caption: "Búsqueda",
    },
    {
      src: "/app-capturas/04-canal.webp",
      alt: "Canal con las animaciones del estudio en la app Perspectiva Noticias",
      caption: "Canal",
    },
  ],
};
