# RO · Roberto Ovalle — Sitio Web Estático B2B (GitHub Pages)

Sitio web estático bilingüe (**ES / EN**) de portafolio y servicios técnicos B2B (**BIM · Iluminación Arquitectónica · CAD Management · Productividad con IA**) diseñado bajo la identidad **Estudio Técnico Editorial**.

- **Repositorio destino:** `https://github.com/arqovalle/ro-robertoovalle`
- **URL pública al activar GitHub Pages:** `https://arqovalle.github.io/ro-robertoovalle/`

## Estructura del sitio
- `index.html` — Estructura semántica principal (sin frameworks ni build steps).
- `styles.css` — Diseño responsivo y sistema de color oficial (`#18191B`, `#F3EFE6`, `#C84B28`).
- `app.js` — Cambio de idioma en vivo (`ES` / `EN`), filtro de galería y visor Lightbox.
- `assets/brand/` — Monogramas SVG oficiales, favicon y fotografía de perfil.
- `assets/projects/` — 8 imágenes optimizadas de proyectos reales en BIM, iluminación y CAD.
- Contacto privado mediante botones de correo electrónico y LinkedIn (sin exponer teléfono ni direcciones en texto plano).

## Cómo publicar en GitHub Pages (desde esta carpeta `site`)
```powershell
cd "d:\OneDrive\Software\AI\CV\site"
git init
git branch -M main
git add .
git commit -m "Publicación inicial sitio web RO · Roberto Ovalle"
git remote add origin https://github.com/arqovalle/ro-robertoovalle.git
git push -u origin main
```

Luego en GitHub (`https://github.com/arqovalle/ro-robertoovalle/settings/pages`):
1. En **Build and deployment → Source**, deja seleccionado **Deploy from a branch**.
2. En **Branch**, selecciona **`main`** y carpeta **`/ (root)`**, y haz clic en **Save**.
3. En ~1 minuto tu sitio quedará publicado en **`https://arqovalle.github.io/ro-robertoovalle/`**.
