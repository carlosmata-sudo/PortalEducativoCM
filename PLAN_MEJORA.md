# Plan de mejora — Portal Educativo Historia

**Fecha:** 29 de noviembre de 2026  
**Versión analizada:** `backup_v1/` (copia completa del estado actual)  
**Decisiones:** primera versión solo con la Revolución China; arquitectura multi-tema desde el inicio; nombre “Portal Educativo Historia”; sin ENSECH en la marca; contenido de salud archivado para después; implementación pendiente.  
**Objetivo:** que un estudiante encuentre información clara y verificada sobre la Revolución China, y que el portal esté listo para sumar nuevos temas sin rehacer el código.

---

## 1. Resumen ejecutivo

La primera versión publicada será un **portal de historia centrado en la Revolución China de 1949**, usando las cuatro páginas de historia que ya existen. Pero el código se construirá desde el inicio como un **portal multi-tema**: un shell común, un registro de temas y páginas, una portada que puede crecer y una plantilla de contenido reutilizable.

La diferencia es importante:

- **Ahora:** solo se ve el tema **Historia — Revolución China de 1949**.
- **Después:** añadir Salud, Ciencia, Ciudadanía u otro tema será agregar una entrada al registro y una carpeta con páginas; el menú, el footer, la portada, la búsqueda y el glosario se actualizan solos.
- **El contenido de prevención de drogas no se borra:** se archiva en `backup_v1/` y, opcionalmente, en `_futuro/salud/` para reactivarlo cuando se quiera.

El problema actual no es solo de redacción: es de **arquitectura de información**. Los nombres de archivo no corresponden al contenido, el menú mezcla historia y salud, y el encabezado/pie está copiado en 11 archivos con variantes. La solución es un shell común y un registro central.

**Conclusión:** primero se define la arquitectura y el shell; después se migra y corrige el contenido de historia; al final se añaden las herramientas de aprendizaje y la verificación de fuentes.

---

## 2. Alcance de la primera versión

### Incluido

- Portada del portal: **Portal Educativo Historia**.
- Tema **Historia — Revolución China de 1949**.
- Landing del tema con las tres ideas principales.
- Tres páginas de contenido:
  - China durante las dinastías.
  - Mao Tse Tung y la Revolución China.
  - La Revolución China / Guerra Civil.
- Glosario de historia.
- Buscador global (preparado para más temas).
- Página “Acerca del portal” (opcional).
- Navegación, breadcrumbs, fuentes y navegación anterior/siguiente.

### No incluido en esta versión

- Fichas de prevención de drogas.
- Glosario de salud.
- Página de atención a adicciones.
- Otros temas.

Todo eso se conserva archivado, no se elimina.

### Qué significa “preparado para escalar”

- El menú y el footer se generan desde un registro central.
- La portada muestra tarjetas de temas; con uno solo, se ve una tarjeta y un espacio de “Próximamente”.
- Cada tema tiene su carpeta, su color y su icono.
- Las plantillas de contenido son reutilizables.
- La búsqueda y el glosario aceptan etiquetas de varios temas.
- Añadir un tema no obliga a tocar las páginas existentes.

---

## 3. Arquitectura propuesta

### 3.1. Mapa del sitio

```text
/
├── index.html                  ← Portada del portal
├── buscar.html                 ← Búsqueda global
├── glosario.html               ← Glosario global (historia por ahora)
├── acerca.html                 ← Acerca del portal (opcional)
├── historia/
│   ├── index.html              ← Landing del tema
│   ├── dinastias.html
│   ├── mao.html
│   └── revolucion.html
├── css/
├── js/
├── img/
├── pdf/
├── videos/
├── _futuro/
│   └── salud/                  ← Contenido de prevención archivado
└── backup_v1/
```

En el futuro:

```text
├── salud/
│   ├── index.html
│   ├── clasificacion.html
│   ├── fentanilo.html
│   └── ...
├── ciencia/
│   ├── index.html
│   └── ...
└── ciudadania/
    ├── index.html
    └── ...
```

### 3.2. Registro central

`js/site.js` contiene la información que alimenta el portal:

```js
const SITE = {
  name: "Portal Educativo Historia",
  topics: [
    {
      id: "historia",
      name: "Historia",
      subtitle: "Revolución China de 1949",
      icon: "icono_inicio.png",
      color: "#8a3b2b",
      description: "De las dinastías imperiales a la fundación de la República Popular China.",
      pages: [
        {
          id: "dinastias",
          title: "China durante las dinastías",
          file: "dinastias.html",
          description: "Sociedad, economía y vida cotidiana en la China imperial.",
          tags: ["dinastías", "Qing", "China imperial"]
        },
        {
          id: "mao",
          title: "Mao Tse Tung y la Revolución China",
          file: "mao.html",
          description: "Biografía, ideas y gobierno del líder de la revolución.",
          tags: ["Mao Zedong", "comunismo", "Larga Marcha"]
        },
        {
          id: "revolucion",
          title: "La Revolución China",
          file: "revolucion.html",
          description: "Guerra civil, invasión japonesa y fundación de la República Popular China.",
          tags: ["guerra civil", "Kuomintang", "1949"]
        }
      ]
    }
  ],
  global: [
    { id: "glosario", title: "Glosario", file: "glosario.html" },
    { id: "buscar", title: "Buscar", file: "buscar.html" }
  ]
};
```

Cada página declara su contexto:

```html
<body data-root=".." data-topic="historia" data-page="mao">
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  <header id="site-header"></header>
  <main id="contenido">...</main>
  <footer id="site-footer"></footer>
  <script src="../js/site.js"></script>
  <script src="../js/layout.js"></script>
</body>
```

`layout.js` construye:

- Header y footer.
- Breadcrumbs: Inicio → Historia → Mao.
- Navegación anterior/siguiente.
- Tarjetas de la portada.
- Enlace activo con `aria-current="page"`.
- Menú móvil accesible.

Si se prefiere no depender de JavaScript, se puede usar un script de build que genere el HTML final. Se decide en la Fase 1.

### 3.3. Cómo se añade un tema nuevo

1. Se agrega una entrada en `js/site.js` con nombre, color, icono, descripción y páginas.
2. Se crea la carpeta del tema con su `index.html` y sus páginas.
3. El menú, el footer, las tarjetas de la portada, la búsqueda y el glosario se actualizan solos.

No hay que copiar el header ni el footer.

### 3.4. Estrategia de archivo

- El contenido de salud se mueve a `_futuro/salud/` y/o se conserva en `backup_v1/`.
- `_futuro/` no se enlaza desde el portal publicado.
- Cuando se active el tema Salud, se mueve a `salud/` y se agrega al registro.
- No se borra nada del backup.

---

## 4. Correspondencia con los archivos actuales

| Archivo actual | Nuevo destino | Acción |
|---|---|---|
| `index.html` | `index.html` (nuevo) + `historia/index.html` | La portada se reescribe; las 3 notas de historia pasan a la landing de Historia |
| `1_clasificacion.html` | `historia/dinastias.html` | Mover y adaptar |
| `2_fentanilo.html` | `historia/mao.html` | Mover y adaptar |
| `3_metanfetamina.html` | `historia/revolucion.html` | Mover y adaptar |
| `4_vapeadores.html` | `_futuro/salud/vapeadores.html` | Archivar para después |
| `5_cannabis.html` | `_futuro/salud/cannabis.html` | Archivar para después |
| `6_tabaco.html` | `_futuro/salud/tabaco.html` | Archivar para después |
| `7_alcohol.html` | `_futuro/salud/alcohol.html` | Archivar para después |
| `8_benzodiacepinas.html` | `_futuro/salud/benzodiacepinas.html` | Archivar para después |
| `glosario.html` | `_futuro/salud/glosario.html` + nuevo `glosario.html` | Archivar el de salud; crear el de historia |
| `atencion.html` | `_futuro/salud/atencion.html` | Archivar para después |

### Redirecciones para no romper enlaces

- `1_clasificacion.html` → `historia/dinastias.html`
- `2_fentanilo.html` → `historia/mao.html`
- `3_metanfetamina.html` → `historia/revolucion.html`
- `4_vapeadores.html` a `8_benzodiacepinas.html` → `index.html` o una página “Próximamente”
- `glosario.html` → nuevo glosario de historia
- `atencion.html` → `index.html` o “Próximamente”

Así los enlaces compartidos o impresos no terminan en una página vacía.

---

## 5. Diagnóstico actual

### 5.1. Dos proyectos mezclados

- `index.html` es la portada de “Revolución China de 1949”.
- `1_clasificacion.html` es de dinastías chinas.
- `2_fentanilo.html` es la biografía de Mao.
- `3_metanfetamina.html` es la Guerra Civil China.
- `4_vapeadores.html` a `8_benzodiacepinas.html` son fichas de prevención.
- `glosario.html` y `atencion.html` son de salud.

**Impacto:** el menú y los nombres de archivo mezclan dos proyectos. Un estudiante que busca “Fentanilo” recibe la biografía de Mao.

### 5.2. Nombres de archivo que no corresponden

- `1_clasificacion.html` debería ser la clasificación de drogas, pero es historia.
- `2_fentanilo.html` y `3_metanfetamina.html` llevan nombres de sustancias, pero son historia.
- `4_vapeadores.html` tiene un H1 que dice “LAS DROGAS Y SU CLASIFICACIÓN”.

**Impacto:** el mantenimiento se vuelve confuso y los enlaces engañan.

### 5.3. Header y footer duplicados

- El mismo menú y pie están copiados en 11 archivos, con variantes.
- Unas páginas dicen “ENSECH” y otras “CBTis 122”.
- Los créditos cambian entre páginas.
- El menú de historia y el de prevención conviven en la misma página.

**Impacto:** cada cambio hay que hacerlo 11 veces y las inconsistencias son inevitables.

### 5.4. Contenido de historia con oportunidades de mejora

- `index.html` no tiene `<h1>`; solo tres párrafos y enlaces.
- `1_clasificacion.html` tiene dos `<h1>` y mucho texto sin jerarquía.
- `2_fentanilo.html` tiene una sección “Logros e impacto inicial” sin contenido debajo.
- `3_metanfetamina.html` tiene dos `<h1>` y párrafos muy largos.
- Hay errores de acentos y typos: “decadas decrisis”, “pais”, “goblal”, “campesions”, “lider”, “unifico”, “fundo”, “Republica”.
- Faltan fechas, cronologías y fuentes por sección.
- Algunos enlaces externos son a medios o Wikipedia, no a fuentes primarias.
- El QR “Para conocer más” no siempre tiene un enlace directo verificado.

### 5.5. No hay landing de tema

No existe una página que explique “qué vas a encontrar en Historia” ni una ruta de lectura. El alumno cae directamente en una página larga sin contexto.

### 5.6. Móvil y accesibilidad

- `.contenido` usa dos columnas al 45% sin `flex-wrap` ni media query; en móvil siguen lado a lado.
- `.contenedor-mitad` tiene `font-size: 140%`; en un teléfono de 375 px cada columna mide ~169 px.
- El `<meta viewport>` está duplicado y uno incluye `user-scalable=no`.
- `error_resolucion.js` intenta mostrar un mensaje que pide “activar Sitio para computadora” y además falla porque `document.querySelector('.mi-elemento')` devuelve `null`.
- Todas las páginas tienen `<html lang="en">`.
- Ninguna imagen tiene `alt`.
- Hay `<div>` y `<h3>` dentro de `<ul>`, dos `<h1>` en algunas páginas y ninguno en la portada.
- El footer rojo con texto blanco tiene contraste insuficiente para texto pequeño.

### 5.7. Falta de herramientas de aprendizaje

- No hay resumen inicial de 3 ideas.
- No hay cronología visual.
- No hay mapa o línea de tiempo interactiva.
- No hay autoevaluación.
- No hay glosario integrado en las páginas.
- No hay buscador.
- No hay navegación anterior/siguiente.
- No hay conexión explícita con el presente.

### 5.8. Rendimiento y mantenimiento

- `videos/vid_meta_1.mp4` pesa 412 MB y no está referenciado en ninguna página.
- `vid_meta_2.mp4` pesa 5.1 MB y tampoco se usa.
- Imágenes JPG/PNG sin optimizar: `rueda_dinastias.png` pesa 2.25 MB, `banner-revol.jpg` 0.9 MB.
- No hay `loading="lazy"`.
- Se carga jQuery completo para menú y “ir arriba”.
- Hay CSS duplicado y archivos por sustancia con reglas muertas.

---

## 6. Principios de diseño

1. **Un shell, muchos temas.** Header, footer, breadcrumbs y estilos base son iguales en todo el portal.
2. **Cada tema tiene identidad propia.** Color, icono y hero distintos, sin romper la marca.
3. **La portada crece con los temas.** Con uno solo, se ve una tarjeta y un espacio de “Próximamente”.
4. **El contenido se escribe una vez y se reutiliza.** Un registro central alimenta menús, tarjetas, búsqueda y navegación.
5. **Los recursos globales son globales.** Glosario, búsqueda y “Acerca de” no pertenecen a un solo tema.
6. **La ayuda urgente solo donde corresponde.** En esta versión no hay banner de salud; se añadirá con el tema Salud.
7. **Accesible por defecto.** HTML semántico, foco visible, `alt`, contraste y navegación por teclado.
8. **Fácil de ampliar.** Añadir un tema = registro + carpeta + páginas.
9. **No romper enlaces existentes.** Redirecciones para los archivos actuales.
10. **La historia se explica, no se memoriza.** Fechas, causas, consecuencias y conexión con el presente.

---

## 7. Plantillas

### 7.1. Portada del portal

1. **Hero:** “Portal Educativo Historia” + frase breve + buscador.
2. **“Explora por tema”:** tarjeta de Historia y tarjeta “Próximamente”.
3. **“Contenido destacado”:** Dinastías, Mao y Revolución.
4. **“Cómo usar el portal”:** 3 pasos.
5. **“Recursos”:** glosario, búsqueda, acerca del portal.
6. **Footer:** temas, recursos, institucional, fuentes.

### 7.2. Landing de Historia

1. Hero con imagen de la Revolución China.
2. Título: “Revolución China de 1949”.
3. Tres ideas clave (las tres notas de la portada actual).
4. “Qué vas a aprender”: 3 resultados.
5. Tarjetas a las tres páginas.
6. Línea de tiempo general: 1911 → 1927 → 1937 → 1945 → 1949 → 1976.
7. “Empieza aquí”: Dinastías → Mao → Revolución.
8. Glosario de términos.
9. Fuentes.
10. Footer.

### 7.3. Página de contenido de historia

1. Breadcrumb: Inicio → Historia → Página.
2. Título y subtítulo.
3. **Tres ideas clave** (3 viñetas).
4. Contexto.
5. Cronología.
6. Personajes o conceptos clave.
7. Causas y consecuencias.
8. Conexión con el presente.
9. Fuentes y fecha de revisión.
10. Autoevaluación de 3 preguntas.
11. Páginas relacionadas.
12. Anterior / siguiente.
13. Footer.

### 7.4. Header y footer

- Header: logo, “Portal Educativo Historia”, enlaces a Inicio, Historia, Glosario y Buscar; menú hamburguesa accesible.
- Footer: 4 columnas (Temas, Recursos, Institucional, Fuentes), créditos y logos.
- Breadcrumbs generados desde el registro.
- Enlace activo con `aria-current="page"`.

### 7.5. Glosario de historia

Términos iniciales:

- Dinastía.
- Emperador.
- Feudalismo.
- Kuomintang.
- Partido Comunista Chino.
- Maoísmo.
- Larga Marcha.
- Guerra Civil China.
- República Popular China.
- Comunismo.
- Colectivización.
- Gran Salto Adelante.
- Revolución Cultural.
- Reforma agraria.

Cada término con ancla, definición breve, etiqueta de tema y enlaces desde las páginas.

---

## 8. Plan por fases

### Fase 1 — Arquitectura y shell común

**Objetivo:** crear el portal multi-tema con una sola materia visible: Historia.

- [ ] Definir el nombre “Portal Educativo Historia” y el tema inicial.
- [ ] Crear `js/site.js` con el registro de temas y páginas.
- [ ] Crear `js/layout.js` para header, footer, breadcrumbs y navegación.
- [ ] Crear el CSS base multi-tema (`base.css`, `layout.css`, `components.css`).
- [ ] Reescribir `index.html` como portada del portal.
- [ ] Crear `historia/index.html` como landing del tema.
- [ ] Mover `1_clasificacion.html`, `2_fentanilo.html` y `3_metanfetamina.html` a `historia/`.
- [ ] Archivar el contenido de salud en `_futuro/salud/`.
- [ ] Crear las redirecciones de los archivos actuales.
- [ ] Corregir `lang="es"`, `<title>`, `meta description` y `<meta viewport>` único.
- [ ] Eliminar `error_resolucion.js` y el mensaje de “Sitio para computadora”.
- [ ] Verificar que todos los enlaces del menú, footer y breadcrumbs funcionen.

**Entregable:** portal con portada, landing de Historia, shell común y redirecciones.  
**Criterio de aceptación:** 0 páginas con contenido de otro tema; 0 enlaces rotos; 100% de páginas con header/footer común.

### Fase 2 — Migración y corrección del contenido de historia

- [ ] Adaptar `historia/index.html` con las tres ideas clave y las tarjetas.
- [ ] Adaptar `historia/dinastias.html`.
- [ ] Adaptar `historia/mao.html`.
- [ ] Adaptar `historia/revolucion.html`.
- [ ] Corregir títulos, menús, footers y metadatos.
- [ ] Corregir acentos, typos y párrafos largos.
- [ ] Añadir “Tres ideas clave” y cronología a cada página.
- [ ] Añadir “Conexión con el presente”.
- [ ] Añadir fuentes y fecha de revisión.
- [ ] Añadir navegación anterior/siguiente.
- [ ] Crear el glosario de historia.
- [ ] Crear `buscar.html`.
- [ ] Crear `acerca.html` (opcional).

**Entregable:** 4 páginas de historia + glosario + buscador.  
**Criterio de aceptación:** todas las páginas tienen título correcto, resumen, cronología, fuentes y navegación.

### Fase 3 — Aprendizaje y descubrimiento

- [ ] Buscador global con resultados etiquetados por tema.
- [ ] Glosario con filtro por tema y enlaces desde las páginas.
- [ ] Línea de tiempo interactiva.
- [ ] Mapas de China y rutas de la Larga Marcha.
- [ ] Cuestionarios de 3–5 preguntas por página.
- [ ] Tarjetas de “mito vs. realidad” históricas.
- [ ] Escenarios “¿Qué harías si…?”.
- [ ] Ruta de aprendizaje: Dinastías → Mao → Revolución.
- [ ] “También te puede interesar”.
- [ ] Guardar progreso con `localStorage` (opcional).
- [ ] Versión imprimible de la línea de tiempo.

**Entregable:** el portal deja de ser solo lectura y permite practicar.  
**Criterio de aceptación:** cada página tiene al menos 3 preguntas y el buscador encuentra todas las páginas.

### Fase 4 — Verificación y fuentes

- [ ] Auditar fechas, nombres y afirmaciones contra fuentes confiables.
- [ ] Reemplazar enlaces a medios por fuentes primarias o académicas cuando sea posible.
- [ ] Añadir sección “Fuentes” al final de cada página.
- [ ] Añadir “Última revisión: [fecha]” y responsable.
- [ ] Verificar los QR y enlaces externos.
- [ ] Revisar el lenguaje y evitar anacronismos.
- [ ] Presentar distintas perspectivas cuando el tema sea controvertido.

**Entregable:** sello “Información verificada” con fecha y fuentes.  
**Criterio de aceptación:** 100% de las páginas con fuentes y fecha; 0 enlaces acortados.

### Fase 5 — Auditoría móvil, accesibilidad y rendimiento

- [ ] Una columna por debajo de 900 px; `flex-wrap` y `gap`.
- [ ] Texto base de 18 px, líneas de 65–75 caracteres, interlineado 1.6.
- [ ] Menú hamburguesa accesible con `aria-expanded`, foco visible y cierre con Escape.
- [ ] Enlace “Saltar al contenido”.
- [ ] `alt` descriptivo en todas las imágenes.
- [ ] HTML semántico: `<ul>` solo con `<li>`, un solo `<h1>` por página.
- [ ] Contraste AA en footer y botones.
- [ ] Respetar `prefers-reduced-motion`.
- [ ] Estilos de impresión.
- [ ] Optimizar imágenes y videos; `loading="lazy"`.
- [ ] Probar en 375 px, 768 px y 1440 px.

**Entregable:** portal usable en móvil, accesible y rápido.  
**Criterio de aceptación:** sin scroll horizontal en 375 px; Lighthouse Accessibility ≥ 95; Performance ≥ 85.

### Fase 6 — Futuros temas

- [ ] Documentar cómo añadir un tema en `js/site.js`.
- [ ] Reactivar Salud desde `_futuro/salud/` cuando se decida.
- [ ] Crear la landing de Salud y su glosario.
- [ ] Añadir el banner de ayuda y los recursos de atención.
- [ ] Repetir el proceso para Ciencia, Ciudadanía u otros temas.

---

## 9. Quick wins (primera sesión de trabajo)

1. Crear `js/site.js` y `js/layout.js`.
2. Reescribir la portada como “Portal Educativo Historia”.
3. Crear `historia/index.html`.
4. Mover las tres páginas de historia a `historia/`.
5. Archivar el contenido de salud en `_futuro/salud/`.
6. Crear redirecciones.
7. Unificar header/footer.
8. Corregir `lang`, viewport, títulos y `alt` principales.
9. Eliminar `error_resolucion.js`.

---

## 10. Métricas de éxito

| Métrica | Meta |
|---|---|
| Temas visibles en la primera versión | 1 (Historia) |
| Páginas de historia conservadas | 4 |
| Páginas con título que coincide con su contenido | 100% |
| Páginas con header/footer común | 100% |
| Landing de tema | 1 |
| Enlaces rotos | 0 |
| Redirecciones de enlaces antiguos | 100% |
| Páginas con fuentes y fecha | 100% |
| Páginas con “Tres ideas clave” | 100% |
| Páginas con autoevaluación | 100% |
| Imágenes con `alt` | 100% |
| Páginas con `lang="es"` | 100% |
| Scroll horizontal en 375 px | 0 |
| Lighthouse Accessibility | ≥ 95 |
| Lighthouse Performance | ≥ 85 |
| Tiempo de lectura por página | ≤ 5 min |
| Enlaces acortados | 0 |
| Añadir un tema nuevo | 1 entrada + 1 carpeta |

---

## 11. Decisiones tomadas y pendientes

**Tomadas:**

- **Nombre:** Portal Educativo Historia.
- **Sin ENSECH en la marca.**
- **Primera versión:** solo Historia — Revolución China de 1949.
- **Arquitectura:** multi-tema desde el inicio, con un solo tema visible.
- **Contenido de salud:** se archiva, no se borra.
- **Alcance inmediato:** solo el plan por ahora; no se modifica código hasta nueva indicación.

**Pendientes:**

1. **Créditos:** autores finales y rol de cada uno.
2. **Institución:** ¿se mantiene ENSECH solo en créditos o se elimina por completo?
3. **Videos:** ¿se usan o se retiran?
4. **Publicación:** Live Server, GitHub Pages o solo local.
5. **Shell:** ¿header/footer generados con JavaScript o con un script de build?
6. **Tema inicial:** ¿“Revolución China de 1949” o “Historia de China”?

---

## 12. Inventario de activos disponibles

- **Imágenes de historia:** `mao_home.jpg`, `mao-inicio.jpg`, `mao-footer.jpg`, `banner-revol.jpg`, `rueda_dinastias.png`, `mapa_dinastia.jpg`, `dinastia.jpg`, `revol.banner.jpg`, `campesinos-dinastia.jpg`, `china-urss.jpg`, `urss-china.jpg`, `comunvsnac.jpg`, `hozymartillo.jpg`, `martilloylahoz.png`.
- **PDFs:** `pdf/china_ficha pais.pdf`.
- **Logos:** `logo_ensech.jpg`, `logo_dgeti.png`, `logo_seyd.png`, `logo_gob.png`, `logo_sep.png`, `logo_cbtis.png`.
- **Contenido de salud archivado:** fichas 4–8, glosario y atención.
- **Videos:** `vid_meta_1.mp4` (412 MB, sin usar) y `vid_meta_2.mp4` (5.1 MB, sin usar).

---

## 13. Cómo comparar el antes y el después

- `backup_v1/` conserva el estado inicial completo (100 archivos, 447 MB).
- Al cerrar cada fase, crear `backup_fase1/`, `backup_fase2/`, etc., o usar Git para tener historial.
- Al final, crear `backup_v2/` y comparar contra `backup_v1/` con esta lista:

| Aspecto | Antes (`backup_v1`) | Después (`backup_v2`) |
|---|---|---|
| Páginas con contenido de otro tema | 4 | 0 |
| Temas visibles | 0 | 1 (Historia) |
| Páginas de historia conservadas | 4 | 4 |
| Landing de tema | 0 | 1 |
| Header/footer único | No | Sí |
| Glosario de historia | No | Sí |
| Buscador global | No | Sí |
| Redirecciones de enlaces antiguos | 0 | 8 |
| Contenido de salud archivado | No | Sí |
| Columnas apiladas en móvil | No | Sí |
| Zoom habilitado | No | Sí |
| Imágenes con `alt` | 0% | 100% |
| `lang="es"` | 0/11 | 100% |
| Enlaces acortados | Varios | 0 |

---

## 14. Siguiente paso recomendado

Cuando se retome la implementación, empezar por la **Fase 1**:

1. Crear `js/site.js` y `js/layout.js`.
2. Reescribir la portada como “Portal Educativo Historia”.
3. Crear `historia/index.html`.
4. Mover las tres páginas de historia a `historia/`.
5. Archivar el contenido de salud en `_futuro/salud/`.
6. Crear las redirecciones.

Así la primera versión queda enfocada en la Revolución China, pero preparada para añadir Salud, Ciencia o cualquier otro tema sin rehacer el portal.
