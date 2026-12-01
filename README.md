# GestiMedical — Sitio Web Modernizado

Sitio web corporativo de **Gestión de Medicamentos GESTIMEDICAL S.A.S.** reconstruido desde cero con diseño moderno, menú sticky flotante con glassmorphism, animaciones fluidas y arquitectura lista para **Vercel**.

## Stack Tecnológico

- **React 18 + TypeScript + Vite 6**
- **Tailwind CSS 3.4** (sistema de diseño clínico moderno)
- **Redux Toolkit + React Redux** (estado global de navegación móvil, filtros/búsqueda del blog, visor modal y flujo de contacto)
- **Framer Motion** (animaciones de entrada al hacer scroll, indicador magnético en menú sticky, contadores dinámicos y transiciones entre páginas respetando `prefers-reduced-motion`)
- **Lucide React** (iconografía médica y de interfaz)

## Desarrollo Local

```bash
cd /Users/mosiah/Dev/gestimedical
npm install
npm run dev
```

## Compilación de Producción

```bash
npm run build
npm run preview
```

## Publicar en Vercel

El proyecto ya incluye `vercel.json` configurado con rewrites para SPA (`react-router-dom`):

1. Desde terminal con Vercel CLI:
   ```bash
   cd /Users/mosiah/Dev/gestimedical
   vercel
   ```
2. O subiendo el repositorio a GitHub/GitLab y conectándolo directamente en [vercel.com/new](https://vercel.com/new) (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
