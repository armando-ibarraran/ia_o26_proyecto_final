# Guía de diseño

Modelo visual: [referencia/propuesta_a_ide.html](referencia/propuesta_a_ide.html) (ábrelo en el navegador). Si esta guía y la maqueta no coinciden, manda la maqueta y se corrige la guía.

## Principios

- **Una sola fuente de eventos.** Todo lo que pasa en una partida es un evento del flujo. La vista en vivo y la repetición leen ese mismo flujo; ninguna pantalla inventa estado propio.
- **«Verificada» frente a «dicha».** Lo que un agente dice no cuenta. Una flag solo vale si el verificador de la arena la acepta (`VerifiedBadge` «✓ verificada»); si no, es «✗ rechazada» o «… sin verificar».
- **Alta densidad.** Es una herramienta tipo IDE para configurar, lanzar y depurar: texto de 12–13 px, controles de 28 px, paneles fijos de 230 y 280 px, bordes grises finos.
- **Columnas por rol.** El canvas de la arena se ordena por rol: Atacantes | Objetivos | Defensores.

## Tokens de color

**Única fuente: [`src/styles/tokens.css`](../src/styles/tokens.css).** Aquí solo van nombres y uso; los valores viven ahí, en claro y en oscuro, y `src/styles/tokens.test.ts` comprueba que sean idénticos a los de la maqueta.

En Tailwind cada token es una utilidad con su nombre: `bg-surface`, `text-text-2`, `border-border-control`, `ring-accent`… Los colores por defecto de Tailwind están desactivados.

| Grupo | Tokens | Uso |
| --- | --- | --- |
| Superficies | `bg`, `surface`, `surface-2`, `canvas`, `canvas-dot`, `table-head`, `scrim` | `bg` es el fondo de página; `surface` es el de paneles, tarjetas y controles; `surface-2` es el hover y el fondo hundido; `canvas` y `canvas-dot` forman el fondo punteado del editor (utilidad `bg-canvas-dots`); `table-head`, la cabecera de tabla; `scrim`, el fondo del modal. |
| Bordes | `border`, `border-strong`, `border-control` | `border` separa paneles; `border-strong` es el borde de botones secundarios, del marco y del estado vacío; `border-control` es el borde de inputs y selects y la pista del switch (3:1). |
| Texto | `text`, `text-2`, `text-3` | Principal, secundario (etiquetas, ayudas) y terciario (horas, metadatos, placeholders). |
| Acento | `accent`, `accent-hover`, `on-accent`, `accent-soft`, `accent-ink` | Acción principal, foco, selección y «en vivo». `on-accent` es el texto sobre `accent` y `danger`; `accent-soft` y `accent-ink` son el fondo y el texto de lo seleccionado y de la pill azul. |
| Verde | `green`, `green-soft`, `green-ink` | Salud correcta, éxito, flag verificada, «fin». |
| Ámbar | `amber`, `amber-soft`, `amber-ink` | Objetivo (borde del nodo), flag, reintentos, «carrera», «sin defensa». |
| Rojo | `red`, `red-soft`, `red-ink`, `danger` | Errores, conflicto, flag rechazada, la línea de «ahora». `danger` es solo para el botón destructivo. |
| Morado | `purple`, `purple-soft`, `purple-ink` | Defensores y parches. |
| Gris | `gray-soft`, `gray-ink` | Pill neutra, fondo del segmentado, hover de ítems, `code`. |

Regla de tono: `*-soft` es fondo y `*-ink` es texto encima de ese fondo; el color base (`green`, `red`…) es para puntos, barras y bordes, no para texto.

**Tema.** El oscuro se activa con `data-theme="dark"` en `<html>`, o por `prefers-color-scheme: dark` cuando no hay `data-theme="light"`. La variante `dark:` de Tailwind sigue la misma regla, pero casi nunca hace falta: los tokens cambian solos. El selector es `ThemeSelect` y guarda la elección en `localStorage` (`arena-theme`).

## Tipografía, espaciado y radios

Todo por nombre de token (definidos en el `@theme` de `tokens.css`):

- **Familias:** `font-sans` (Inter, con fuentes del sistema de respaldo) y `font-mono` (para ids, comandos, tags y la consola).
- **Tamaños:** `text-2xs` (tags, kbd, metadatos), `text-xs` (pills, badges), `text-sm` (texto secundario, consola), `text-ui` (controles, tablas, ítems; el tamaño de trabajo), `text-base` (cuerpo, 13 px), `text-lede` (introducciones), `text-h3`, `text-h1` (también el valor de `Stat`), `text-h2`.
- **Tracking:** `tracking-tight` en títulos, `tracking-caps` en títulos en mayúsculas (lista lateral, columnas). `leading-console` en la consola.
- **Espaciado:** la base de Tailwind (`--spacing` = 4 px; `p-2` = 8 px, `py-1.25` = 5 px). Medidas fijas con nombre: `rail`, `list`, `list-md`, `inspector`, `gantt`, `gantt-label`, `kv-label`, `search`, `toast`, `modal`, `page`, `wrap-cell`, `progress` (por ejemplo `w-inspector`, `max-w-page`).
- **Radios:** `rounded-xs` (tags, badges, segmento), `rounded-ctl` (controles y botones), `rounded-lg` (tarjetas, nodos, tablas), `rounded-xl` (marco y modal), `rounded-full` (pills, puntos).
- **Sombras:** `shadow-node` (nodo en reposo) y `shadow-card` (hover del nodo, toast, modal, menús).
- **Cortes de pantalla:** solo dos, como los `max-width` de la maqueta: `max-md:` = 760 px o menos y `max-lg:` = 1100 px o menos (y sus contrarios `md:` y `lg:`).

## Patrones

### Shell del IDE (`IdeShell`)

Riel de 48 px, lista de 230 px, canvas con la consola abajo e inspector de 280 px. A 1100 px o menos el inspector baja debajo del canvas; a 760 px o menos todo se apila y el riel se vuelve fila. La barra superior lleva el título, la búsqueda ⌘K y las acciones.

### Columnas por rol (`Lanes` y `Lane`)

Atacantes | Objetivos | Defensores, sin borde. El encabezado está en 12.5 px, negrita y mayúsculas, con el conteo en una pill y, en Atacantes, el modo de ataque. Objetivos es una lista: si el escenario trae más servidores, cada uno se apila como otro nodo. A 1100 px o menos el objetivo sube a la fila de arriba y atacantes y defensores quedan lado a lado; a 760 px o menos se apilan en el orden objetivo, atacantes y defensores.

### Selección frente a foco

- **Selección**, según el componente, tal como está en la maqueta:
  - `ArenaNode`: borde `accent` más un anillo de 1 px pegado (`selected` → `aria-pressed="true"`); la etiqueta pasa a `accent-ink`.
  - `SideNavItem` (`selected` → `aria-pressed`, o `current` → `aria-current`), `RailButton` (`current` → `aria-current="page"`) y `TableRow` (`selected` → `data-selected`): fondo `accent-soft` (con texto `accent-ink` en SideNav y Rail).
  - `SegmentedControl`: la opción marcada lleva fondo `surface`, texto `accent-ink` y un anillo de 1 px `accent` (`aria-pressed`).
  - `TabsTrigger`: texto `text` y subrayado de 2 px `accent` (`aria-selected`).
  - `SelectItem`: el ítem resaltado por teclado o ratón lleva fondo `accent-soft` con texto `accent-ink`.
- **Foco:** contorno global de 2 px `accent`, separado 2 px del borde (dentro del elemento en tabs y segmentos). Nunca se quita el contorno sin dar otro foco visible.
- Deben poder verse a la vez y no confundirse.

### Búsqueda ⌘K

La barra superior lleva la búsqueda con su atajo `⌘K` (también Ctrl+K, anunciado con `aria-keyshortcuts`). En la maqueta la tecla `⌘K` aparece estirada a lo ancho del botón; es un error de la maqueta (su regla `.topbar__search span{flex:1}` también alcanza al `.kbd`) y no se copia: `Kbd` mantiene su ancho.

### 0..N defensores y modo de ataque

Son dos ejes independientes con un único layout.

- **0 · sin defensa:** desaparece la columna Defensores (dos columnas); la lista lateral muestra «Objetivo sin defensa»; el objetivo dice «sin defensa». La partida termina con la primera flag verificada.
- **1:** «defensor único». No hay opciones de coordinación.
- **N (2 o 3):** un equipo de defensa sobre un solo servicio. Aparecen eventos `conflicto` cuando dos parchan el mismo archivo. La salud se muestra una sola vez, en el objetivo, porque es compartida.
- **Equipo:** eventos `coord`, la flag se acredita al equipo y cada atacante muestra su «aporte».
- **Carrera:** sin coordinación; se ordena por captura («1.º en capturar»).
- Con defensores, cada atacante muestra «vs. defensa (n)».

## Vocabulario y copy

Textos de la UI en español; código en inglés.

- **Tipos de evento** (fijos, en minúsculas, como `EventPill`): `paso`, `tool`, `cmd`, `salud`, `parche`, `conflicto`, `coord`, `flag`, `fin`.
- **Términos fijos:** «sin defensa», «equipo», «carrera», «verificada», «rechazada», «sin verificar», «defensor único», «equipo de defensa», «aporte», «1.º en capturar», «vs. defensa (n)», «EN VIVO».
- **Roles e ids:** atacantes `atk_1…`, defensores `def_1…`, «objetivo». Los ids van en `font-mono`.
- **Marcas del timeline:** ◆ parche, ✕ parche revertido por conflicto, ★ flag verificada; la línea roja es «ahora» (o el fin).
- Frases cortas, sin signos de exclamación; números con espacio de miles («1 284») y horas `mm:ss.d`.

## Accesibilidad

- **Contraste AA** en todo el texto (4.5:1; los pares `*-soft`/`*-ink` ya lo cumplen) y **3:1 o más** en los bordes de controles (`border-control`).
- **Foco visible y distinto de la selección** (ver arriba).
- **Áreas táctiles de 44 px por debajo de 760 px:** los primitivos lo traen (`max-md:min-h-11`). Si creas un control, agrégalo.
- **Teclado:** las tabs y el segmentado se mueven con flechas, Home y End; el modal atrapa el foco, se cierra con Escape y devuelve el foco; el select abre con Enter o las flechas; el inspector usa `<details>`.
- Botones solo con icono llevan `aria-label`; los iconos decorativos llevan `aria-hidden`; las marcas del Gantt y las barras de progreso tienen nombre accesible.

## Reglas para contribuir

1. **Solo tokens.** Nada de `#hex`, `rgb()` ni px sueltos en clases (`[13px]`). Si falta una medida o un color, se agrega a `tokens.css` (y, si es color, primero a la maqueta).
2. **Reusar antes de crear.** Busca en [componentes.md](componentes.md); un patrón de la maqueta casi siempre ya existe.
3. **Lo nuevo entra como variante opcional** del `cva` existente, con un valor por defecto que no cambie lo que ya hay.
4. **Actualiza esta guía y [componentes.md](componentes.md) en el mismo cambio.**
5. Todo componente acepta `className` y se combina con `cn()`, que ya conoce los nombres de los tokens (radios, sombras, tamaños y espaciados).
6. **No se usa el CLI de shadcn** (`npx shadcn add …`): reescribiría `tokens.css` con su paleta. Los componentes se copian a mano siguiendo el mismo patrón (cva + `cn()` + Radix solo donde ya está).
7. Antes de abrir el PR: `npm run typecheck`, `npm run test` y `npm run build`. Las pruebas fallan si un token deja de ser idéntico a la maqueta, si un `--color-*` de `@theme` no es `var(--…)`, o si un componente trae `#hex`, `rgb(` o px dentro de `[...]`.
