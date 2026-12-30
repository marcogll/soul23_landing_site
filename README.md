<p align="center">
  <a href="https://soul23.mx">
    <picture>
      <source
        media="(prefers-color-scheme: dark)"
        srcset="https://raw.githubusercontent.com/marcogll/mg_data_storage/refs/heads/main/soul23/logo/soul23_logo_wh.png">
      <source
        media="(prefers-color-scheme: light)"
        srcset="https://raw.githubusercontent.com/marcogll/mg_data_storage/refs/heads/main/soul23/logo/soul23_logo_blk.png">
      <img
        src="https://raw.githubusercontent.com/marcogll/mg_data_storage/refs/heads/main/soul23/logo/soul23_logo_blk.png"
        width="110"
        alt="Soul:23">
    </picture>
  </a>
</p>

<h1 align="center">Soul:23 Landing Site</h1>

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](https://github.com/the-shop/mitnc/blob/main/LICENSE)

<p align="center">
  Sitio web de Soul:23 — React, TypeScript y Vite.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-3a3a3a?style=flat-square&logo=react&logoColor=white">
  <img src="https://img.shields.io/badge/TypeScript-3a3a3a?style=flat-square&logo=typescript&logoColor=white">
  <img src="https://img.shields.io/badge/Vite-3a3a3a?style=flat-square&logo=vite&logoColor=white">
</p>

---

## Descripción

Proyecto Vite + React + TypeScript reconstruido a partir del sitio estático publicado (`public_html.zip`), para poder editar el código fuente y recompilar el sitio sin depender del bundle minificado.

El renderizado del proyecto coincide con el del build original.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `index.html` | Entrada HTML con meta tags, Open Graph, JSON-LD y fuentes |
| `src/` | Código fuente de páginas, secciones, componentes, estilos y utilidades |
| `src/components/`, `src/sections/`, `src/pages/` | UI de la landing y rutas (`/`, `/contenido`, `/automatizaciones`, `/about`, `/contact`, `/privacidad`, `/privacy`, `/terminos`, `/terms`) |
| `public/privacy/index.html` | Política de privacidad en inglés en HTML estático (servida en `/privacy` sin JS, para verificación de Google) |
| `src/index.css` | Estilos compilados y personalizados del sitio |
| `src/vendor/` | Implementaciones empaquetadas de librerías de terceros y aliases (`react`, `gsap`, `lenis`, `react-router-dom`) |
| `public/` | Imágenes, videos, fuentes, `.htaccess`, `_redirects`, SEO y la política estática `/privacy` |
| `public_html.zip` | Respaldo del sitio estático original |

## Desarrollo

```bash
npm ci
npm run dev       # http://localhost:1111
```

## Compilar para publicar

```bash
npm run build
```

El resultado queda en `hostinger_deploy/` listo para copiarse a `public_html/` del hosting (incluye `.htaccess`, `_redirects`, llms.txt, Markdown, MCP Server Card y HTML estático de cada ruta). También se genera `hostinger-deploy.zip` con el mismo contenido.

```bash
npm run preview   # vista previa local del build
```

## Agent-readiness (WebMCP / MCP / llms.txt)

El sitio expone metadatos y herramientas para agentes en el navegador:

- **WebMCP:** `src/lib/webmcp.ts` registra `get_services`, `get_company_info`, `navigate_to` y `request_quote` al cargar la página (`document.modelContext` / `navigator.modelContext`); el formulario de contacto además lleva anotaciones declarativas `toolname` / `tooldescription`.
- **MCP Server Card:** `public/.well-known/mcp/server-card.json` (y `ai-catalog.json`).
- **Descubrimiento:** `public/llms.txt`, `public/index.md` (y versiones Markdown por ruta), `Content-Signal: search=yes, ai-train=no`, cabecera `Link` RFC 8288 y negociación `Accept: text/markdown` en `.htaccess`.
- **Rutas estáticas:** todas las páginas del sitio tienen HTML prerenderizado en `public/<ruta>/index.html`; las URLs inexistentes devuelven `404` real (`ErrorDocument 404 /404.html`).
- **Datos estructurados:** `Organization` / `LocalBusiness` con dirección, contacto y catálogo de servicios de IA y marketing en `index.html`.

## Verificación de propiedad en Google Search Console

Se pueden usar los dos métodos HTML sin conflictos:

- **Etiqueta HTML:** pegar `<meta name="google-site-verification" content="TU_TOKEN" />` dentro de `<head>` en `index.html` (hay un marcador preparado).
- **Archivo HTML:** colocar el archivo `googleXXXXXXXXXX.html` que entrega Search Console en la raíz de `public/`, para que se publique en `https://soul23.mx/googleXXXXXXXXXX.html` (sin redirecciones).

Los tokens son personales de cada cuenta de Google y no se incluyen en el repositorio.

## Licencia

MITNC-1.0. Consulta los términos en [la licencia](https://github.com/the-shop/mitnc/blob/main/LICENSE).
