# Portafolio de Ximena Alvarez

Portafolio de product design, en español e inglés. Presenta casos B2B de investigación, sistemas de diseño y experiencia de usuario.

Sitio en vivo: [https://ximenaflorez.github.io/Portafolio2026/](https://ximenaflorez.github.io/Portafolio2026/)

## Stack

- React 19, TypeScript y React Router 7, con prerender estático
- Vite 7
- SASS para tokens y estilos globales; Tailwind CSS 3.4 consume esos tokens
- Contenido en Markdown, validado con Zod
- Vitest, Playwright, axe y Lighthouse CI
- Publicación en GitHub Pages

## Cómo correrlo

Hace falta Node.js 24.

```bash
npm install
npm run dev
```

El servidor local queda en `http://localhost:5173/`.

Otros comandos:

```bash
npm run build       # prerender de las rutas publicadas y sitemap
npm run preview     # sirve el build estático
npm run lint
npm run typecheck
npm run test:unit
npm run test:e2e
npm run lighthouse
```

Las pruebas de extremo a extremo necesitan los navegadores de Playwright: `npx playwright install`.

## Tres decisiones de arquitectura

1. **El contenido vive en Markdown y el build lo valida.** Cada página y cada caso tiene un archivo en `src/content/es/` y su par en `src/content/en/`. Zod revisa el frontmatter, las secciones obligatorias y las imágenes sin texto alternativo. Un caso publicado incompleto rompe el build. Un borrador no genera ruta.

2. **Los tokens son el único origen visual.** Color, tipografía, espaciado y forma se definen en `src/styles/tokens/`, pasan a variables CSS y de ahí a Tailwind. Los componentes no conocen el tema claro u oscuro: usan el mismo nombre de token.

3. **El sitio es estático y bilingüe.** React Router prerenderiza cada ruta publicada. El español vive en `/` y el inglés en `/en/`. Cada página declara canónica, `hreflang` y entra al sitemap. GitHub Pages sirve el resultado de `npm run build`.

## Contenido

Los textos de interfaz están en `src/content/ui/`. El proceso de especificación está en `specs/001-ux-portfolio-platform/`.
