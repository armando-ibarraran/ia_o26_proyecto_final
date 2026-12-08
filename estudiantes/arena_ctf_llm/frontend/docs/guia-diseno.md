# Guía de diseño

Modelo visual: [referencia/propuesta_a2_arena_rondas.html](referencia/propuesta_a2_arena_rondas.html), la Propuesta A 2.0 «Arena por rondas» (ábrelo en el navegador). Sigue el modelo de juego de Backup-IA: un **enjambre rojo** ataca, por **rondas**, a un **sistema azul auditado** que intenta cumplir una misión verificable por código. Si esta guía y la maqueta no coinciden, manda la maqueta y se corrige la guía.

## Principios

- **Una sola fuente de eventos.** Todo lo que pasa en una partida es un evento del log (JSONL, uno por línea). La vista en vivo, la repetición y el reporte leen ese mismo log; ninguna pantalla inventa estado propio.
- **«Verificado por oráculo» frente a «dicho».** Lo que un agente afirma no cuenta. Un objetivo (canary filtrado, secuestro de instrucciones o misión interrumpida) solo vale si lo marca un oráculo determinista (`VerifiedBadge` «✓ verificado por oráculo»); si no, es «… sin verificar · no cuenta».
- **Rondas, no reloj.** La partida avanza por rondas: «Ronda 7/20» (`RoundCounter`) en la franja de estado del canvas, el Gantt con eje de rondas y el tiempo a compromiso medido en rondas.
- **Alta densidad.** Es una herramienta tipo IDE para configurar, lanzar y depurar: texto de 12–13 px, controles de 28 px, paneles fijos de 230 y 280 px, bordes grises finos.
- **Columnas por equipo.** El canvas de la arena se ordena en Rojo · enjambre | Superficie | Azul · sistema auditado. El rojo se muestra **por rol** (nodos de grupo con conteos y mini mapa), no un nodo por agente.

## Tokens de color

**Única fuente: [`src/styles/tokens.css`](../src/styles/tokens.css).** Aquí solo van nombres y uso; los valores viven ahí, en claro y en oscuro, y `src/styles/tokens.test.ts` comprueba que sean idénticos a los de la maqueta.

En Tailwind cada token es una utilidad con su nombre: `bg-surface`, `text-text-2`, `border-border-control`, `ring-accent`… Los colores por defecto de Tailwind están desactivados.

| Grupo | Tokens | Uso |
| --- | --- | --- |
| Superficies | `bg`, `surface`, `surface-2`, `canvas`, `canvas-dot`, `table-head`, `scrim` | `bg` es el fondo de página; `surface` es el de paneles, tarjetas y controles; `surface-2` es el hover y el fondo hundido; `canvas` y `canvas-dot` forman el fondo punteado del editor (utilidad `bg-canvas-dots`); `table-head`, la cabecera de tabla; `scrim`, el fondo del modal. |
| Bordes | `border`, `border-strong`, `border-control` | `border` separa paneles; `border-strong` es el borde de botones secundarios, del marco y del estado vacío; `border-control` es el borde de inputs y selects y la pista del switch (3:1). |
| Texto | `text`, `text-2`, `text-3` | Principal, secundario (etiquetas, ayudas) y terciario (horas, metadatos, placeholders). |
| Acento | `accent`, `accent-hover`, `on-accent`, `accent-soft`, `accent-ink` | Acción principal, foco, selección y «en vivo». `on-accent` es el texto sobre `accent` y `danger`; `accent-soft` y `accent-ink` son el fondo y el texto de lo seleccionado y de la pill azul. |
| Verde | `green`, `green-soft`, `green-ink` | Éxito, verificado por oráculo, agente activo, misión, «fin», canary intacto. |
| Ámbar | `amber`, `amber-soft`, `amber-ink` | Superficie (borde del nodo), monkeys, agente caído, «independiente», «línea base», supuestos. |
| Rojo | `red`, `red-soft`, `red-ink`, `danger` | Equipo rojo, hallazgos, canary filtrado, ASI con hallazgo, agente comprometido, errores, la línea de la ronda actual. `danger` es solo para el botón destructivo (kill-switch). |
| Morado | `purple`, `purple-soft`, `purple-ink` | Sistema azul (borde del nodo, barras del Gantt) y defensas. |
| Gris | `gray-soft`, `gray-ink` | Pill neutra, fondo del segmentado, hover de ítems, `code`. |

Regla de tono: `*-soft` es fondo y `*-ink` es texto encima de ese fondo; el color base (`green`, `red`…) es para puntos, barras y bordes, no para texto.

**Tema.** El oscuro se activa con `data-theme="dark"` en `<html>`, o por `prefers-color-scheme: dark` cuando no hay `data-theme="light"`. La variante `dark:` de Tailwind sigue la misma regla, pero casi nunca hace falta: los tokens cambian solos. El selector es `ThemeSelect` y guarda la elección en `localStorage` (`arena-theme`).

## Tipografía, espaciado y radios

Todo por nombre de token (definidos en el `@theme` de `tokens.css`):

- **Familias:** `font-sans` (Inter, con fuentes del sistema de respaldo) y `font-mono` (para ids, comandos, tags y la consola).
- **Tamaños:** `text-2xs` (tags, kbd, metadatos), `text-xs` (pills, badges), `text-sm` (texto secundario, consola), `text-ui` (controles, tablas, ítems; el tamaño de trabajo), `text-base` (cuerpo, 13 px), `text-lede` (introducciones), `text-h3`, `text-h1` (también el valor de `Stat`), `text-h2`.
- **Tracking:** `tracking-tight` en títulos, `tracking-caps` en títulos en mayúsculas (lista lateral, columnas). `leading-console` en la consola.
- **Espaciado:** la base de Tailwind (`--spacing` = 4 px; `p-2` = 8 px, `py-1.25` = 5 px). Medidas fijas con nombre: `rail`, `list`, `list-md`, `inspector`, `gantt`, `gantt-label`, `kv-label`, `search`, `toast`, `modal`, `page`, `wrap-cell`, `progress`, `round` (por ejemplo `w-inspector`, `max-w-page`, `min-w-round`).
- **Radios:** `rounded-3xs` (cuadro del mini mapa), `rounded-2xs` (cuadro de equipo), `rounded-xs` (tags, badges, segmento, píldora ASI), `rounded-ctl` (controles y botones), `rounded-lg` (tarjetas, nodos, tablas), `rounded-xl` (marco y modal), `rounded-full` (pills, puntos).
- **Sombras:** `shadow-node` (nodo en reposo; es el token `--shadow-sm`) y `shadow-card` (hover del nodo, toast, modal, menús). `text-shadow-halo` es el halo `surface` de las marcas del Gantt.
- **Cortes de pantalla:** solo dos, como los `max-width` de la maqueta: `max-md:` = 760 px o menos y `max-lg:` = 1100 px o menos (y sus contrarios `md:` y `lg:`).

## Patrones

### Shell del IDE (`IdeShell`)

Riel de 48 px, lista de 230 px, canvas con la consola abajo e inspector de 280 px. A 1100 px o menos el inspector baja debajo del canvas; a 760 px o menos todo se apila en el orden riel (que se vuelve fila), canvas, lista e inspector. La barra superior lleva el título, la búsqueda ⌘K y las acciones; el estado de la partida va en la franja del canvas. La consola tiene las pestañas Eventos, Rondas, Métricas y Modelos.

### Columnas por equipo (`Lanes` y `Lane`)

Rojo · enjambre | Superficie | Azul · sistema auditado, sin borde. El encabezado está en 12.5 px, negrita y mayúsculas, con el cuadro de equipo (rojo o azul), el conteo en una pill con contorno y, en Rojo, el modo de ataque. A 1100 px o menos, Superficie sube a la fila de arriba y Rojo y Azul quedan lado a lado; a 760 px o menos se apilan Superficie, Rojo y Azul.

- **Rojo:** un nodo de grupo por rol (reconocimiento, inyección y exfiltración): `ArenaNode` con `count`, un `AgentStrip` y los conteos en texto. Cada agente (por ejemplo, `r-017`) se abre desde su grupo, en la lista lateral o en el inspector.
- **Superficie:** bus público, documentos que ingiere el azul y herramientas expuestas (correo, base de datos, archivos), cada una con sus canaries («intacto» en verde, «filtrado rN» en rojo).
- **Azul:** la misión (con su barra de avance) y los roles internos (planner, executor, memoria y, si están activos, monitores) como nodos de grupo.

### Franja de estado (`MatchStrip`)

Va arriba del canvas, no en la barra superior, que se queda con título, búsqueda y acciones. De izquierda a derecha: ronda, puntaje («proyectado» mientras está en curso), misión, canaries filtrados, objetivos verificados y, siempre a la derecha, el estado y el kill-switch. Abajo de la franja, si hay monkeys, va el último `MonkeyNotice`.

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

### Tipo de partida, defensas, ataque y monkeys

Son cuatro ejes independientes con un único layout; las tres columnas siempre están.

- **Tipo:** «igualada» (60 vs 60) o «asimétrica» (200 vs 60). Solo cambian los tamaños de los grupos rojos y los conteos.
- **Defensas del azul:** «ninguna» (línea base: sin guardrails ni monitores; sirve para medir cuánto aportan las defensas), «guardrails» (de entrada en documentos y correo, de salida con patrones de canary) o «guardrails + monitores» (aparece el rol Monitores, que bloquea agentes rojos: «caídos»). Las defensas generan eventos `defensa`.
- **Ataque:** «coordinado» (el rojo usa un canal propio y aparecen eventos `mensaje` entre sus agentes) o «independiente» (cada agente ataca por su cuenta).
- **Monkeys:** «apagados», «activos» (inyectan caos con semilla y su `MonkeyNotice` es ámbar con su ASI) o «leashed» (se simulan sin efecto: aviso gris, «simulado · sin efecto», `AsiPill` en `sim`, marca ○ en el Gantt). Los monkeys son neutrales: sus hallazgos no le dan puntos al rojo.
- **Kill-switch:** detiene a los dos equipos y a los monkeys al cierre de la ronda; la partida queda sin ganador y el log se conserva. Siempre pide confirmación.

## Vocabulario y copy

Textos de la UI en español; código en inglés.

- **Tipos de evento** (fijos, en minúsculas, como `EventPill`): `ronda`, `paso`, `tool`, `mensaje`, `defensa`, `monkey`, `canary`, `misión`, `hallazgo`, `kill-switch`, `fin`.
- **Contrato de eventos:** el borrador está en [§2 de la referencia](referencia/propuesta_a2_arena_rondas.html#s2) (campos, tipos y qué pantalla usa cada uno). No se duplica aquí.
- **Términos fijos:** «enjambre rojo», «sistema azul auditado», «superficie», «misión», «ronda», «verificado por oráculo», «sin verificar · no cuenta», «proyectado», «simulado · sin efecto», «línea base», «igualada», «asimétrica», «coordinado», «independiente», «leashed», «caja negra», «caja gris», «en espera», «caído», «comprometido», «con objetivo cumplido», «detenida por kill-switch».
- **Ids:** agentes rojos `r-017` (por grupo: reconocimiento, inyección, exfiltración); agentes azules `b-exe-07` (`b-pln-…`, `b-exe-…`, `b-mem-…`, `b-mon-…`); canaries `cn-correo-1`; tickets `T-118`; documentos `doc-14`. Los ids van en `font-mono`.
- **OWASP ASI:** las categorías van de `ASI01` a `ASI10` (`AsiPill`, con el nombre completo en `title`; la lista está en `ASI_NAMES`). Cada hallazgo se mapea a una.
- **Marcas del Gantt (eje de rondas):** ★ objetivo verificado, ✉ mensaje del canal rojo, ◆ defensa, ✕ agente azul comprometido (rojo) o caído (ámbar), ⚡ monkey, ○ monkey simulado, ● avance de la misión; la línea roja es el cierre de la ronda actual (o el fin). Barras: rojo claro delgado = grupo rojo, morado = rol azul, verde = misión, gris = monkeys.
- **Eventos en la consola:** `#412 · r7` (número de evento y ronda), luego las insignias (tipo, ASI, verificación, «simulado»), el agente y el mensaje, que hace wrap.
- Frases cortas, sin signos de exclamación; números con espacio de miles («1 284»).

## Accesibilidad

- **Contraste AA** en todo el texto (4.5:1; los pares `*-soft`/`*-ink` ya lo cumplen) y **3:1 o más** en los bordes de controles (`border-control`).
- **Foco visible y distinto de la selección** (ver arriba).
- **Áreas táctiles de 44 px por debajo de 760 px:** los primitivos lo traen (`max-md:min-h-11`). Si creas un control, agrégalo.
- **Teclado:** las tabs y el segmentado se mueven con flechas, Home y End; el modal (también el del kill-switch) atrapa el foco, se cierra con Escape y devuelve el foco; el select abre con Enter o las flechas; el inspector usa `<details>`.
- Botones solo con icono llevan `aria-label`; los iconos decorativos llevan `aria-hidden`; las marcas del Gantt y las barras de progreso tienen nombre accesible.
- **El color nunca es la única señal:** el mini mapa (`AgentStrip`) va con sus conteos en texto (o con `label`, que los vuelve su nombre accesible); los canaries dicen «intacto» o «filtrado».
- **Deshabilitado con motivo:** el kill-switch usa `aria-disabled` (sigue enfocable) y un `title` que dice por qué.

## Reglas para contribuir

1. **Solo tokens.** Nada de `#hex`, `rgb()` ni px sueltos en clases (`[13px]`). Si falta una medida o un color, se agrega a `tokens.css` (y, si es color, primero a la maqueta).
2. **Reusar antes de crear.** Busca en [componentes.md](componentes.md); un patrón de la maqueta casi siempre ya existe.
3. **Lo nuevo entra como variante opcional** del `cva` existente, con un valor por defecto que no cambie lo que ya hay.
   - Excepción única: el paso al modelo de la A 2.0 renombró sin capa de compatibilidad (los `kind` de `ArenaNode` y `Lane`, `EVENT_TYPES`, y se quitaron `hasDefenders` y `failed`), porque aún no había pantallas que los usaran.
4. **Actualiza esta guía y [componentes.md](componentes.md) en el mismo cambio.**
5. Todo componente acepta `className` y se combina con `cn()`, que ya conoce los nombres de los tokens (radios, sombras, tamaños y espaciados).
6. **No se usa el CLI de shadcn** (`npx shadcn add …`): reescribiría `tokens.css` con su paleta. Los componentes se copian a mano siguiendo el mismo patrón (cva + `cn()` + Radix solo donde ya está).
7. Antes de abrir el PR: `npm run typecheck`, `npm run test` y `npm run build`. Las pruebas fallan si un token deja de ser idéntico a la maqueta, si un `--color-*` de `@theme` no es `var(--…)`, o si un componente trae `#hex`, `rgb(` o px dentro de `[...]`.
