#!/usr/bin/env bash
# Compila la app Flutter (perspectiva-noticias-app) para web y la copia en
# public/app/, que el sitio sirve en /app/. Vercel no tiene Flutter, así que
# el resultado se versiona en este repo: vuelve a ejecutar el script y haz
# commit de public/app/ cada vez que cambie la app.
#
# Uso: scripts/build-app-web.sh [ruta-al-repo-flutter]
#      (por defecto ../../monorepos/perspectiva-noticias-app)
set -euo pipefail

site_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
app_dir="${1:-${APP_DIR:-$site_dir/../../monorepos/perspectiva-noticias-app}}"
app_dir="$(cd "$app_dir" && pwd)"
out_dir="$site_dir/public/app"

if [[ ! -f "$app_dir/pubspec.yaml" ]]; then
  echo "No encuentro pubspec.yaml en $app_dir" >&2
  exit 1
fi

cd "$app_dir"
commit="$(git rev-parse --short HEAD 2>/dev/null || echo desconocido)"
dirty=""
if [[ -n "$(git status --porcelain 2>/dev/null)" ]]; then
  dirty=" (con cambios sin commit)"
fi
echo "Compilando $app_dir @ $commit$dirty"

flutter pub get
# CanvasKit sale del CDN de Google (no se versiona aquí). Los nombres con hash
# evitan que el navegador sirva un build viejo desde caché.
flutter build web --release --base-href /app/ --web-content-hash

# Sustituye solo la salida de Flutter: public/app/ no guarda nada más.
rm -rf "$out_dir"
mkdir -p "$out_dir"
cp -R build/web/. "$out_dir/"
# flutter_bootstrap.js carga CanvasKit desde gstatic.com (engineRevision), así que
# la copia local (~37 MB) no se usa: no se versiona. Tampoco el source map.
if ! grep -q '"engineRevision"' "$out_dir/flutter_bootstrap.js" \
  || grep -q '"useLocalCanvasKit":true' "$out_dir/flutter_bootstrap.js"; then
  echo "flutter_bootstrap.js no usa el CDN: revisa antes de borrar canvaskit/" >&2
  exit 1
fi
rm -rf "$out_dir/canvaskit" "$out_dir/flutter.js.map"
printf '%s%s\n' "$commit" "$dirty" > "$out_dir/BUILD_COMMIT.txt"

echo "Listo: $(du -sh "$out_dir" | cut -f1) en public/app/ (app @ $commit$dirty)"
