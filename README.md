# KRALO — High-Tech Engineering, Cloud & MLOps Studio

> **Tecnología de Vanguardia para PYMEs**: Arquitecturas Cloud Serverless, Microservicios elásticos, Pipelines de MLOps con Inteligencia Artificial Privada (RAG) y Automatización de Captación Comercial.

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Proprietary-emerald?style=flat)](https://kralo.tech)
[![Production Build](https://img.shields.io/badge/Build-Passing%20(100%25)-brightgreen?style=flat)]()

---

## 🚀 Resumen del Proyecto

KRALO es una plataforma web desarrollada a la medida para posicionar los servicios de ingeniería de software de alto nivel orientados a PYMEs. Huyendo de plantillas genéricas, el sitio adopta la estética de las startups más avanzadas de Silicon Valley (Vercel, Linear, Stripe, Supabase), combinando un diseño de **modo oscuro profundo, paneles translúcidos (glassmorphism), halos reactivos, animación de pipelines de datos y micro-interacciones de alta fidelidad**.

---

## 🛠️ Stack Tecnológico

| Capa | Tecnologías |
|---|---|
| **Framework Web** | [Next.js 14](https://nextjs.org/) (App Router, Server Components y Static Prerendering) |
| **Lenguaje** | [TypeScript 5.7](https://www.typescriptlang.org/) (Tipado estricto de extremo a extremo) |
| **Estilos & Diseño** | [Tailwind CSS 3.4](https://tailwindcss.com/) + PostCSS + Autoprefixer |
| **Iconografía & Assets** | [Lucide React](https://lucide.dev/) + 10 Assets Vectoriales SVG propios en `/public/assets/` |
| **Animaciones & Interactividad** | Canvas Confetti, Beams SVG (`pipeline-beam`), Shimmer Borders, Halo Spotlight |
| **Ciberseguridad Frontend** | Headers HTTP estrictos (CSP, X-Frame-Options DENY, X-Content-Type-Options nosniff) |
| **SEO & Datos Estructurados** | OpenGraph, Twitter Cards, Schema.org JSON-LD (`Organization`, `ProfessionalService`), `sitemap.xml`, `robots.txt` |

---

## 📁 Estructura del Proyecto

```text
D:\Coding\KRALO\
├── app/
│   ├── globals.css              # Cyber-grid, glassmorphism, animaciones de haz y temas
│   ├── layout.tsx               # Metadatos globales, OpenGraph, Twitter Cards y JSON-LD
│   ├── page.tsx                 # Página principal interactiva con todas las secciones
│   ├── robots.ts                # Directivas nativas para motores de búsqueda (robots.txt)
│   └── sitemap.ts               # Generador de mapa de sitio dinámico (sitemap.xml)
├── components/
│   ├── Navbar.tsx               # Navegación fija con status badge en vivo y CTA
│   ├── Hero.tsx                 # Hero con halo reactivo, copy persuasivo y consola dev
│   ├── TerminalConsole.tsx      # Consola CLI interactiva (Deploy, RAG, FinOps)
│   ├── TechMarquee.tsx          # Carrusel infinito de tecnologías con pausa al hover
│   ├── ServicesSection.tsx      # Servicios con toggle doble: Vista Negocio vs Ficha Técnica
│   ├── ArchitectureSandbox.tsx  # Playground con simulación de telemetría y flujo de datos
│   ├── BeforeAfterComparison.tsx# Selector interactivo de Antes (Caos) vs Con KRALO
│   ├── MethodologySection.tsx   # Timeline de trabajo en 4 fases y contadores cinéticos
│   ├── ContactFormSection.tsx   # Formulario con estimador reactivo, Cal.com y confeti
│   ├── FloatingActionDock.tsx   # Dock flotante con WhatsApp, copiar email y acceso rápido
│   └── Footer.tsx               # Enlaces, sellos de confidencialidad y copyright
├── data/
│   ├── services.ts              # Catálogo de servicios, problemas, propuestas y fichas técnicas
│   ├── techStack.ts             # Listado de tecnologías, categorías y casos de uso
│   └── methodology.ts           # Fases de implementación, tiempos, entregables y métricas
├── public/
│   └── assets/                  # 10 SVGs vectoriales propios optimizados para modo oscuro
│       ├── kralo-logo-symbol.svg
│       ├── cloud-microservices-node.svg
│       ├── mlops-neural-pipeline.svg
│       ├── growth-automation-hub.svg
│       ├── legacy-bridge-api.svg
│       ├── cyber-mesh-pattern.svg
│       ├── tech-metric-shield.svg
│       ├── status-beacon-live.svg
│       ├── b2b-growth-chart.svg
│       └── tech-stack-badges.svg
├── next.config.mjs              # Configuración de Next.js y headers de ciberseguridad
├── tailwind.config.ts           # Paleta de colores, keyframes y extensiones de diseño
├── tsconfig.json                # Configuración estricta de TypeScript con alias @/*
├── vercel.json                  # Configuración de despliegue optimizado en Vercel
└── package.json                 # Dependencias y scripts del proyecto
```

---

## ⚙️ Comandos de Desarrollo y Ejecución

### 1. Instalación de Dependencias
```bash
npm install
```

### 2. Modo de Desarrollo Local
Ejecuta el servidor de desarrollo local en `http://localhost:3000`:
```bash
npm run dev
```

### 3. Compilación de Producción
Genera el build estático optimizado y valida que no existan errores de TypeScript o Linting:
```bash
npm run build
```

### 4. Servir la Versión de Producción Localmente
```bash
npm start
```

---

## 🌐 Guía de Despliegue en Vercel

El proyecto está 100% pre-configurado para desplegarse en [Vercel](https://vercel.com) con 0 configuración manual adicional.

### Opción A: Despliegue mediante Git (Recomendado)
1. Sube tu código a un repositorio en **GitHub**, **GitLab** o **Bitbucket**.
2. Ingresa a tu panel de [Vercel](https://vercel.com/dashboard) y haz clic en **"Add New Project"**.
3. Importa el repositorio de KRALO.
4. Vercel detectará automáticamente:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
5. Haz clic en **Deploy**. En menos de 60 segundos la web estará en vivo con HTTPS automático, CDN global en el Edge y compresión Brotli.

### Opción B: Despliegue mediante Vercel CLI
```bash
# 1. Instalar Vercel CLI globalmente
npm install -g vercel

# 2. Iniciar sesión en tu cuenta
vercel login

# 3. Desplegar en modo Preview
vercel

# 4. Desplegar directamente a Producción
vercel --prod
```

---

## ✏️ ¿Dónde y cómo editar contenidos?

Para mantener el código ordenado y desacoplado, los textos y configuraciones están centralizados:

- **Servicios y Fichas Técnicas**: Edita [`data/services.ts`](file:///D:/Coding/KRALO/data/services.ts) para cambiar títulos, problemas, propuestas, tecnologías, tiempos de entrega y SLAs.
- **Tecnologías del Marquee**: Edita [`data/techStack.ts`](file:///D:/Coding/KRALO/data/techStack.ts) para añadir o modificar herramientas y descripciones.
- **Metodología y Métricas**: Edita [`data/methodology.ts`](file:///D:/Coding/KRALO/data/methodology.ts) para ajustar fases, entregables y cifras de impacto (ej. % de ahorro).
- **Formulario y Enlaces**: Configura números de WhatsApp, enlaces de Cal.com y correos corporativos en [`components/ContactFormSection.tsx`](file:///D:/Coding/KRALO/components/ContactFormSection.tsx) y [`components/FloatingActionDock.tsx`](file:///D:/Coding/KRALO/components/FloatingActionDock.tsx).

---

## 🔒 Ciberseguridad y Confiabilidad

El sitio implementa una política de seguridad estricta para ambientes productivos:
- **Protección contra Clickjacking**: `X-Frame-Options: DENY` y CSP `frame-ancestors 'none'`.
- **Protección contra Inyección de Scripts**: `Content-Security-Policy` restrictiva con orígenes controlados.
- **Privacidad y Aislamiento**: `Permissions-Policy` bloqueando acceso no autorizado a periféricos.
- **Acuerdos de Confidencialidad**: Respaldo de propiedad 100% del código en favor del cliente.

---

## 📞 Canales Oficiales

- **Email Corporativo**: [contacto@kralo.tech](mailto:contacto@kralo.tech)
- **WhatsApp Directo**: +52 (55) 1234-5678
- **Web Oficial**: [https://kralo.tech](https://kralo.tech)

---
*KRALO Tech Studio — Engineered for High Growth.*
