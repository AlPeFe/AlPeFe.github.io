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

La estética mezcla **calma Japandi / semi-industrial** (superficies mate, silencio, rejilla ortogonal) con la **interfaz táctil de Nintendo DS / DSi / 3DS** (teclas físicas biseladas con sombra inferior de `2–3px`, pantalla superior empotrada, bisagra sutil `L / R`, anillo azul de foco `#2b7de9` / `#5aa2ff`, LED de estado verde `#2aa36b` / `#49d18e`).

- **Superficie táctil mate**: piedra/masilla cálida `#d9dad3` en modo claro y carbón anodizado `#161715` en oscuro; nunca blanco puro `#fff` ni negro puro `#000`.
- **Rejilla arquitectónica**: banda a sangre con cuadrícula fina que enmarca el *touch deck* de cartuchos y botones físicos.
- **Teclas y cartuchos táctiles**: contenedores con borde fino (`--bezel`), bisel inferior (`--key-shadow`) y hundimiento sutil al pulsar (`translateY(1px)`).
- **Color funcional, nunca decorativo**: toda la interfaz es monocroma salvo el **azul de foco 3DS**, el **LED de estado** y los **micro-pills / badges** de tecnología.

---

## 3. Tipografía

100% servida en local (cero Google Fonts ni dependencias externas):

| Rol | Familia | Archivo / Tamaño | Uso |
| :--- | :--- | :--- | :--- |
| **Display / UI / Cartuchos** | `Ark Pixel 12px` *(subset local)* | `assets/fonts/ark-pixel-12px-latin.woff2` (~12 KB) | Titulares (`h1`, `h2`), lockup, pestañas de navegación, etiquetas de cartuchos y botones del dock |
| **Cuerpo / Técnica / Código** | `OpenMono` *(local)* | `OpenMono-Regular / Medium / Bold` (`100%`) | Descripciones, bio, metadatos, pies de foto y bloques de código |
| **Kickers / Micro-pills** | `OpenMono` *(local)* | `OpenMono-CondensedBold` (`75%`) | Cabeceras de sección y micro-pills de stack |
| **Índices / Slots / Frames** | `OpenMono` *(local)* | `OpenMono-ExtraCondensedBold` (`62.5%`) | Numeración (`01`–`06`), `SLOT 01`, selectores de frame, ticker |

> **Nota de optimización de `Ark Pixel 12px`**: el archivo completo de `TakWolf/ark-pixel-font` (SIL OFL 1.1) pesa ~790 KB por incluir CJK completo. El subset Latin + Latin-1 + flechas + símbolos geométricos + Hiragana/Katakana (`U+0020-007E,U+00A0-00FF,U+2013-2014,U+2022,U+2190-2199,U+25A0-25FF,U+3000-30FF`) ocupa solo **12 KB** en `.woff2`.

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
