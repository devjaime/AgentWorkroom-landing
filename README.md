# AgentWorkroom — Landing Page

Landing pública de [AgentWorkroom](https://github.com/devjaime/AgentWorkroom), el sistema operativo personal de IA construido sobre OpenClaw. Local-first, agnóstico de modelo, open-source.

**Stack:** Next.js 16 · Tailwind CSS v4 · shadcn/ui · framer-motion · react-flow · MDX · Geist fonts

---

## Setup local

### Requisitos

- Node.js 20+
- npm 10+

### Instalación

```bash
git clone https://github.com/devjaime/AgentWorkroom
cd AgentWorkroom/landing   # o el directorio donde clonaste este repo

npm install

cp .env.example .env.local
# editar .env.local si querés habilitar analytics u otras opciones

npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Variables de entorno

El proyecto funciona sin ninguna variable de entorno configurada. El `.env.example` documenta los hooks disponibles para analytics y features opcionales.

```bash
cp .env.example .env.local
```

Ver `.env.example` para descripción de cada variable.

---

## Estructura del proyecto

```
.
├── app/
│   ├── layout.tsx          # Root layout, metadata, fonts
│   ├── page.tsx            # Homepage — ensambla todas las secciones
│   └── globals.css         # Paleta, utilidades CSS custom
├── components/
│   ├── nav.tsx             # Navbar sticky con blur
│   ├── footer.tsx          # Footer con links y cita
│   ├── icons.tsx           # SVG icons (GitHub, X) — lucide-react no los incluye
│   ├── terminal-mock.tsx   # Terminal animado con typing real char-by-char
│   ├── ui/                 # shadcn/ui components
│   └── sections/
│       ├── hero.tsx              # Hero con terminal y CTAs
│       ├── problem.tsx           # Las 3 métricas del problema
│       ├── philosophy.tsx        # Epicteto + tabla dos columnas
│       ├── layers.tsx            # Las 3 capas del agnosticismo
│       ├── architecture-flow.tsx # Diagrama interactivo react-flow
│       ├── capabilities.tsx      # 8 cards de capacidades
│       ├── quickstart.tsx        # 4 pasos con copy-to-clipboard
│       ├── blog.tsx              # Preview de posts recientes
│       ├── author.tsx            # Bio de Jaime
│       └── cta.tsx               # Call to action final
├── content/
│   └── blog/               # Posts MDX
│       ├── acoplamiento-modelo-deuda-tecnica.mdx
│       ├── openclaw-router-modelos.mdx
│       └── mac-mini-m4-servidor-inferencia.mdx
├── public/
│   ├── favicon.svg         # Ícono SVG (corchetes + engranaje)
│   └── apple-touch-icon.svg
├── .env.example
├── next.config.ts          # MDX + optimizaciones Vercel
└── vercel.json             # Security headers + cache headers
```

---

## Agregar un post de blog

Creá un archivo MDX en `content/blog/`:

```bash
touch content/blog/mi-post.mdx
```

Frontmatter requerido:

```mdx
---
title: "Título del post"
date: "2026-04-20"
tag: "arquitectura"        # filosofía | arquitectura | ops | privacy
readTime: "8 min"
excerpt: "Descripción breve que aparece en la card de preview."
---

# Contenido del post en MDX...
```

Los posts se muestran en la sección Blog de la homepage en orden por fecha (más recientes primero). Para conectar el blog dinámico completo (rutas `/blog/[slug]`), ver la sección "Extensiones" más abajo.

---

## Comandos disponibles

```bash
npm run dev      # Servidor de desarrollo en :3000 (Turbopack)
npm run build    # Build de producción
npm run start    # Servidor de producción local
npm run lint     # ESLint
```

---

## Deploy en Vercel

### Primera vez (CLI)

```bash
# Instalar Vercel CLI si no lo tenés
npm install -g vercel

# Login
vercel login

# Deploy de producción desde la raíz del proyecto
vercel deploy --prod
```

Vercel detecta automáticamente Next.js. No necesitás configuración adicional.

### Configuración recomendada en Vercel Dashboard

1. **Framework Preset:** Next.js (auto-detectado)
2. **Build Command:** `npm run build` (default)
3. **Output Directory:** `.next` (default)
4. **Node.js Version:** 20.x

### Variables de entorno en Vercel

Si habilitás analytics u otras features opcionales, configurá las variables en:

**Vercel Dashboard → Project → Settings → Environment Variables**

Los nombres exactos están documentados en `.env.example`.

### Deploy desde GitHub (recomendado para producción)

1. Conectá el repo en [vercel.com/new](https://vercel.com/new)
2. Seleccioná la rama `main`
3. Deploy automático en cada push

---

## Extensiones pendientes

### Blog dinámico con rutas

Para activar `/blog/[slug]` con los posts MDX:

```bash
npm install gray-matter next-mdx-remote
```

Crear `app/blog/[slug]/page.tsx` que lea `content/blog/*.mdx` usando `gray-matter` para el frontmatter y `next-mdx-remote` para renderizar.

### Analytics con Vercel Analytics

```bash
npm install @vercel/analytics
```

En `app/layout.tsx`:

```tsx
import { Analytics } from "@vercel/analytics/react";

// dentro del body:
<Analytics />
```

Activar `NEXT_PUBLIC_ANALYTICS_ENABLED=true` en `.env.local`.

### OG image dinámica

Crear `app/opengraph-image.tsx` con `@vercel/og` para imágenes de preview en redes sociales personalizadas por página.

---

## Paleta de colores

| Variable | Valor | Uso |
|----------|-------|-----|
| `#0A0A0B` | Casi negro | Background principal |
| `#111113` | Surface | Cards, paneles |
| `#1F1F23` | Border | Bordes y separadores |
| `#F5F5F7` | Texto primario | Headings, cuerpo |
| `#A1A1AA` | Texto secundario | Descripciones, labels |
| `#00D9A3` | Accent verde | CTAs, highlights, éxito |
| `#FF8A3D` | Accent naranja | Métricas vivas, alertas |

---

## Licencia

MIT — Jaime Hernández (@devjaime)

*"Algunas cosas dependen de nosotros, otras no." — Epicteto*
