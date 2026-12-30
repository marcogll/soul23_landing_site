# Restro — Presentación comercial

Sitio estático de pitch para Restro (sistema operativo modular para restaurantes).

## Versiones
- **Con precios:** raíz de `pitch_presentation/`
- **Sin precios:** `pitch_presentation/sin-precios/` — se genera con:
  ```bash
  python3 pitch_presentation/build-sin-precios.py
  ```
  Los elementos marcados con `data-price` se reemplazan por "Consultar".
  Al editar precios, regenera la versión sin precios.

## Modelo comercial (resumen)
- **Base incluida ($0):** usuarios, productos simple, surveys, configuración.
- **Suites (MXN/mes, IVA incluido):** Administración $1,750 · Reservas & Restaurante $1,950 · POS/Facturación $2,300.
- **Todo Incluido:** $4,799/mes · semestral $25,915 · anual $47,990 · 2 años $86,382.
- **Addons:** Delivery, Menú QR, Pagos online, Facturación fiscal, Fidelización, WhatsApp, Redes sociales, Multi-sucursal, Modo offline, Packs Feedback IA. Sinergia 3+ addons: -10%.
- **Total Plus (TP+):** $200,000 pago único, licencia vitalicia, hosting y soporte por 2 años, solo 5 believers.
- **Fee de servicio:** $419.99/mes (cobro bimestral): hosting, actualizaciones, soporte remoto bajo demanda, reinicios, setup de cuentas.
- **Trial:** 14 días todo incluido. Primeros 20 restaurantes: Feedback IA premium gratis de por vida.

## Estructura
```text
pitch_presentation/
├── index.html            # Hero + suites/addons + madurez
├── producto.html         # Recorrido del producto
├── operacion.html        # Suite POS + Restaurante (mesas, pedidos, caja)
├── reservas.html         # Suite Reservas & Restaurante
├── cocina.html           # Suite POS (KDS)
├── inventario.html       # Suite Administración
├── staff.html            # Suite Reservas & Restaurante
├── clientes.html         # Addon Fidelización
├── delivery.html         # Addon Delivery
├── reportes.html         # Suite Administración + Dashboard IA
├── enterprise.html       # Multi-sucursal / grupos / TP+
├── planes.html           # Suites, addons, precios, TP+, comparativa
├── preventa.html         # Trial, fases, opciones de entrada, believers
├── faq.html
├── objeciones.html
├── addons-roadmap.html
├── capturas.html
├── styles.css
├── build-sin-precios.py  # Genera sin-precios/
├── sin-precios/          # Versión generada (no editar a mano)
└── assets/screenshots/
```

## Orden recomendado
`index.html` → `producto.html` → `operacion.html` → `reservas.html` → `cocina.html` → `inventario.html` → `staff.html` → `clientes.html` → `delivery.html` → `reportes.html` → `enterprise.html` → `planes.html` → `preventa.html` → `faq.html` → `objeciones.html`.

## Capturas
No se incluyen imágenes. Colócalas en `assets/screenshots/`.
Consulta `assets/screenshots/README.md`.

Base: https://restro.soul23.cloud/

## Deploy estático (Hostinger / Apache)

El sitio es HTML/CSS/JS estático sin dependencias externas. Para publicarlo:

1. **Genera el zip** de la raíz (excluye `sin-precios/` y `build-sin-precios.py`):
   ```bash
   cd pitch_presentation
   zip -r ../tmp/restro-presentacion-hostinger.zip . \
     -x './sin-precios/*' -x './build-sin-precios.py' -x '.DS_Store'
   ```
2. Sube el contenido del zip a `public_html/` en Hostinger.
3. Si tu dominio no es `restro.soul23.cloud`, actualiza el dominio en:
   - `sitemap.xml` (18 URLs)
   - `robots.txt` (línea `Sitemap:`)
   - `llms.txt` (enlaces)
   - `index.html` y `faq.html` (schema JSON-LD)
   - `.htaccess` (redirección HTTPS ya incluida)
4. En el panel de Hostinger configura HTTPS y verifica que `.htaccess` se aplique (Apache).

### SEO incluido
- `sitemap.xml` — 18 URLs con prioridades.
- `robots.txt` — desautoriza `/sin-precios/`.
- `llms.txt` — resumen navegable para LLMs.
- Schema JSON-LD: `WebSite` + `SoftwareApplication` en `index.html`; `FAQPage` en `faq.html`.
- `404.html` — página de error personalizada (referenciada en `.htaccess`).

### Modo oscuro
Toggle en la barra de navegación (sol/luna). Guarda preferencia en `localStorage` (`restro-theme`) y respeta `prefers-color-scheme` como valor por defecto. La versión `sin-precios/` regenerada lo incluye.
