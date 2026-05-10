# Similis Landing Page

Landing page estática premium para promocionar la saga literaria **Similis: Pluma y Espada** de Antonio Ángel Martínez Aragonés (A. M. Aragonés).

## Stack

- React funcional con Vite
- Tailwind CSS
- Sitio 100% estático, sin backend
- Preparado para GitHub Pages mediante GitHub Actions

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
```

El resultado se genera en `dist/` y puede desplegarse directamente como sitio estático.

## GitHub Pages

El workflow `.github/workflows/deploy.yml` construye y publica el sitio en GitHub Pages al hacer push a `main`. Ajusta el campo `homepage` de `package.json` si usas el script `npm run deploy` con la rama `gh-pages`.

## Personalización rápida

- Actualiza enlaces sociales en `src/data.js`.
- Sustituye el placeholder de fotografía del autor en `src/main.jsx`.
- Cambia la imagen social en `public/og-similis.svg` si tienes arte oficial.
