# Brand — alpefe / polaper

Guía de identidad visual, voz y sistema de producto para `alpefe.me` y el ecosistema de proyectos de `alpefe` / `polaper`.

---

## 1. Identidad y posicionamiento

- **Firma**: `alpefe` / `polaper` (ambos como tags de identidad equivalentes, no empresa separada).
- **Origen**: `42.8°N` (dato técnico de cabecera; sin exposición personal innecesaria).
- **Qué somos**: un catálogo honesto de ingeniería práctica — software `.NET`, IA, infraestructura self-hosted, ciberseguridad, hardware pequeño y fotografía con cámara compacta.
- **Tono de voz**:
  - Directo, seco y veraz. Las mínimas palabras necesarias que sigan siendo ciertas.
  - Cero lenguaje de marketing, cero bio grandilocuente, cero métricas inventadas.
  - El trabajo privado se muestra con normalidad y se explica en una frase por lo que hace.

---

## 2. Dirección visual

La estética mezcla **calma Japandi** (superficies mate, silencio, espacio vacío) con **diseño industrial japonés de la era Heisei** (cámaras Fujifilm/Sony, manuales técnicos limpios, rejillas ortogonales, etiquetas funcionales mínimas).

- **Superficie táctil mate**: piedra/masilla cálida en modo claro y carbón anodizado en oscuro; nunca blanco puro `#fff` ni negro puro `#000`.
- **Rejilla arquitectónica**: banda a sangre con cuadrícula fina (`64px`) que separa el contenido editorial de los módulos táctiles.
- **Módulos (`.well`)**: superficies translúcidas con doble borde fino y sombra contenida que agrupan fotografía y artefactos como objetos físicos sobre el plano.
- **Color funcional, nunca decorativo**: toda la interfaz es monocroma salvo los **micro-pills** y **badges de icono**, usados exclusivamente para codificar tecnología o dominio.

---

## 3. Tipografía

| Rol | Familia | Pesos / Anchos | Uso |
| :--- | :--- | :--- | :--- |
| **Técnica / UI / Marca** | `OpenMono` *(local)* | `400`, `500`, `700` (`100%`) | Navegación, títulos de producto, socials, código, pies de foto |
| **Kickers / Etiquetas** | `OpenMono` *(local)* | `700` `Condensed` (`75%`) | Lockup `ALPEFE / POLAPER`, cabeceras de sección, micro-pills |
| **Índices / Series** | `OpenMono` *(local)* | `700` `ExtraCondensed` (`62.5%`) | Numeración (`01`–`06`), selector de frames, ticker del hero |
| **Display editorial** | `Newsreader` | `400`, `500` | Titular principal (`h1`) y cabeceras de página/artículo |
| **Lectura** | `Inter` | `400`, `500`, `600` | Introducciones breves, descripciones y cuerpo de notas |

Los archivos `.woff2` de `OpenMono` (SIL OFL 1.1) se sirven en local desde `assets/fonts/` sin depender de CDNs externos.

---

## 4. Paleta de color

### Superficies y tintas

| Token | Claro (Putty Stone) | Oscuro (Anodized Charcoal) | Uso |
| :--- | :--- | :--- | :--- |
| `--bg` | `#d9dad3` | `#141513` | Fondo principal |
| `--band-bg` | `#d3d4cd` | `#10110f` | Banda de rejilla |
| `--tile-bg` | `#f6f6f2` | `#1d1f1c` | Superficies elevadas / fichas |
| `--ink` | `#1e1f1c` | `#e8e9e3` | Tinta principal |
| `--ink-soft` | `#43453f` | `#b6b8b0` | Texto secundario |
| `--muted` | `#676962` | `#82857c` | Metadatos y pies |

### Micro-pills de dominio / stack

| Color | Fondo | Tinta | Dominio habitual |
| :--- | :--- | :--- | :--- |
| `amber` | `#f4d35e` | `#1c190c` | Óptica, cámara, Kotlin, Python (`fuji-ptp-android`, `ozure`) |
| `coral` | `#f58a6c` | `#1c0f0c` | Rust, CLI, utilidades de terminal (`hantho`, `kivotos`) |
| `lime` | `#a3e67a` | `#111f0a` | Hardware, embedded, ESP32 (`mascota-esp32`) |
| `sky` | `#8cc8ff` | `#0b1929` | Proyectos privados, drivers, infra (`x5h-printer`, `snapart`) |
| `teal` | `#7ee0c6` | `#0a1f1a` | `.NET` / C#, datos, memoria (`HanniGram`, `HanniMe`) |
| `violet` | `#c6b5ff` | `#171029` | IA, PyTorch, LoRA, MCP (`sana-style`, `SqlServerMcp`) |
| `ink` | `#262823` / `#e8e9e3` | `#f4f5f0` / `#141513` | Toolkits, shell, piezas transversales (`HanniPI`) |

---

## 5. Arquitectura de productos

Cada producto conserva su nombre propio, pero todos se agrupan en **cuatro líneas** reconocibles para mantener coherencia entre la web, GitHub y documentación:

1. **Optics & Imaging (`OPT`)** — fotografía y herramientas de cámara (`fuji-ptp-android`, `ozure`, `sana-0.6b`, galería X100VI).
2. **Hardware & IO (`DEV`)** — dispositivos pequeños, drivers y cacharreo (`mascota-esp32`, `x5h-printer`, `xiaomi-tv-debloat`).
3. **AI & Agents (`AGT`)** — agentes, memoria, voz y MCP (`HanniPI`, `HanniGram`, `SqlServerMcp`, `hermes-asterisk-voip`, `gam-mcp`).
4. **Systems & Archives (`ARC`)** — utilidades self-hosted, identidad y archivo (`hantho`, `kivotos`, `HanniMe`, `snapart`, `alpefe-music-stack`, `tsnu-plataforma`).

---

## 6. Aplicación en productos y repositorios

- **Iconos**: vectoriales geométricos de un solo trazo (`stroke-width: 1.8–2`), sin degradados, montados sobre un cuadrado redondeado con color de la paleta de badges.
- **READMEs de GitHub**:
  - Título limpio en minúsculas o nombre exacto del proyecto + una sola frase factual debajo.
  - Capturas o diagramas sobre fondo oscuro `#141513` o piedra `#d9dad3` con tipografía `OpenMono`.
  - Evitar muros de badges de terceros; usar como máximo 2–3 etiquetas sobrias (lenguaje, licencia, estado).
- **Web y apps**:
  - Cero dependencias innecesarias, navegación rápida y usable sin JavaScript cuando aplique.
  - Respetar siempre `prefers-color-scheme`, `prefers-reduced-motion`, contraste legible y foco visible por teclado.
