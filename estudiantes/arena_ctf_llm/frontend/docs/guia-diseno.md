# Guía de diseño

Modelo visual: [referencia/propuesta_a3_escenarios.html](referencia/propuesta_a3_escenarios.html), la Propuesta A 3.0 «Arena por escenarios» (ábrelo en el navegador). La arena juega **cuatro escenarios** del backend: attack-defense, mesa de ayuda, cuatro focos y laboratorio. En cada uno un equipo **rojo** y uno **azul** juegan contra un **árbitro** que verifica por código. Si esta guía y la maqueta no coinciden, manda la maqueta y se corrige la guía.

## Principios

- **Una sola fuente de eventos.** Lo que pasa en una partida es su log de eventos (`GET /api/partidas/{id}/eventos`). El marcador, las tarjetas, la línea de tiempo, la consola y el inspector leen ese mismo log en el instante `t` del reproductor; ninguna pantalla inventa estado propio.
- **Cada pantalla responde una pregunta.** `PageHead` la dice bajo el título, y su fuente (endpoint o archivo) va como «nota dev».
- **Verificado frente a dicho.** Lo que un agente afirma no cuenta: una captura, una tarea o un diagnóstico solo valen si el árbitro u oráculo los acepta (`VerifiedBadge`).
- **Lo real frente a lo que falta.** El chip de origen dice si el dato viene del panel («real») o de la evidencia guardada («evidencia»). Lo que el backend aún no da se muestra deshabilitado y con su motivo, nunca simulado: «En vivo» dice «Función real, aún no disponible: falta streaming (SSE)».
- **Alta densidad.** Herramienta tipo IDE: texto de 12–13 px, controles de 28 px, riel de 124 px, inspector de 280 px, bordes grises finos.

## Tokens de color

**Única fuente: [`src/styles/tokens.css`](../src/styles/tokens.css).** Aquí solo van nombres y uso; los valores viven ahí, en claro y en oscuro, y `src/styles/tokens.test.ts` comprueba que sean idénticos a los de la maqueta.

En Tailwind cada token es una utilidad con su nombre: `bg-surface`, `text-text-2`, `border-border-control`, `ring-accent`… Los colores por defecto de Tailwind están desactivados.

| Grupo | Tokens | Uso |
| --- | --- | --- |
| Superficies | `bg`, `surface`, `surface-2`, `canvas`, `canvas-dot`, `table-head`, `scrim` | `bg` es el fondo de página; `surface`, el de paneles, tarjetas y controles; `surface-2`, el hover y el fondo hundido; `canvas` y `canvas-dot` forman el fondo punteado (`bg-canvas-dots`); `table-head`, la cabecera de tabla. |
| Bordes | `border`, `border-strong`, `border-control` | `border` separa paneles; `border-strong` es el borde de botones secundarios, del marco y del estado vacío; `border-control`, el de selects y controles (3:1). |
| Texto | `text`, `text-2`, `text-3` | Principal, secundario (etiquetas, ayudas, nombres técnicos) y terciario (horas, metadatos). |
| Acento | `accent`, `accent-hover`, `on-accent`, `accent-soft`, `accent-ink` | Acción principal, foco, selección, el cursor del reproductor y el equipo azul en el puntaje. |
| Verde | `green`, `green-soft`, `green-ink` | Cadena íntegra, «real», verificado, checker arriba, `fin`. |
| Ámbar | `amber`, `amber-soft`, `amber-ink` | Advertencias: sin conexión (respaldo), checker con caídas, banderas del Gantt (★), `agent_kill`. |
| Rojo | `red`, `red-soft`, `red-ink` | Equipo rojo, capturas, fugas (ASI), cadena rota, errores. |
| Morado | `purple`, `purple-soft`, `purple-ink` | Árbitro y reglas: `reinicio_politicas`, `resultado`, `decision`, `verificacion_http`, rondas del Gantt. |
| Gris | `gray-soft`, `gray-ink` | Pill neutra, «sin verificar», fondo del segmentado, `code`. |

Regla de tono: `*-soft` es fondo y `*-ink` es texto encima de ese fondo; el color base (`green`, `red`…) es para puntos, barras y bordes, no para texto. El azul info (`accent-soft`/`accent-ink`) es para «evidencia»; el ámbar queda para advertencias.

**Tema.** El oscuro se activa con `data-theme="dark"` en `<html>`, o por `prefers-color-scheme: dark` cuando no hay `data-theme="light"`. Los tokens cambian solos. El selector es `ThemeSelect` y guarda la elección en `localStorage` (`arena-theme`).

## Tipografía, espaciado y radios

Todo por nombre de token (definidos en el `@theme` de `tokens.css`):

- **Familias:** `font-sans` (Inter, con fuentes del sistema de respaldo) y `font-mono` (ids, hashes, comandos, rutas y la consola).
- **Tamaños:** `text-3xs` (escala del Gantt), `text-2xs` (tags, metadatos), `text-xs` (pills, badges), `text-sm` (texto secundario, consola), `text-ui` (controles, tablas; el tamaño de trabajo), `text-base` (cuerpo, 13 px), `text-lede`, `text-h3` (título de página), `text-h1`, `text-h2`.
- **Tracking:** `tracking-tight` en títulos, `tracking-caps` en títulos en mayúsculas (llaves de la franja, columnas). `leading-console` en la consola.
- **Espaciado:** la base de Tailwind (`--spacing` = 4 px). Medidas fijas con nombre: `rail` (124), `inspector` (280), `pane` (alto mínimo de la pantalla), `gantt`, `gantt-label`, `kv-label`, `page`, `wrap-cell`, `progress`, `round` (por ejemplo `w-inspector`, `max-w-page`, `min-h-pane`).
- **Radios:** `rounded-3xs`, `rounded-2xs` (cuadro de equipo), `rounded-xs` (tags, badges, segmento, ASI), `rounded-ctl` (controles), `rounded-lg` (tarjetas, tablas), `rounded-xl` (marco), `rounded-full` (pills, puntos).
- **Sombras:** `shadow-node` y `shadow-card` (menús). `text-shadow-halo` es el halo de las marcas del Gantt.
- **Movimiento:** `animate-live` (el punto de «EN VIVO»); todo se detiene con `prefers-reduced-motion`.
- **Cortes de pantalla:** solo dos, como en la maqueta: `max-md:` = 760 px o menos y `max-lg:` = 1100 px o menos.

## Pantallas

Navegación por hash, sin router: el riel lleva **Partidas · Escenarios · Agentes · Sandbox**.

| Ruta | Pantalla | Pregunta | Fuente |
| --- | --- | --- | --- |
| `#/partidas[?e=<escenario>]` | Partidas | ¿Qué se ha jugado y quién ganó? | `GET /api/partidas` |
| `#/partidas/<id>` | Partida · Repetición | ¿Qué pasó y cuándo? | `GET /api/partidas/{id}` y `/eventos` |
| `#/partidas/<id>/resultado` | Partida · Resultado final | ¿Cómo quedó y por qué? | el reporte de la partida |
| `#/escenarios` | Escenarios | ¿Qué se puede jugar y cómo se gana? | `GET /api/escenarios` y `src/data/escenarios.ts` |
| `#/agentes[/<ancla>]` | Agentes | ¿Quién juega y con qué instrucciones? | `src/data/agentes.ts` (copias literales del backend) |
| `#/sandbox` | Sandbox | ¿Está arriba el entorno? | `GET /api/estado` y `/api/metricas` |

- **Partidas:** tabla con filtro por escenario; vacía muestra el comando para lanzar (`make partida E=1v1_basico`). Un clic abre la partida.
- **Partida:** migas (Partidas › escenario › id), pestañas **Repetición** y **Resultado final**, y en la barra superior la descarga «Eventos JSON». La Repetición tiene cuatro bloques numerados: ① marcador en este momento (`MatchStrip`), ② qué hizo cada equipo (`Lanes`), ③ reproductor y línea de tiempo (`Player` + `Gantt`) y ④ todos los eventos (`Console`); a la derecha, el inspector (Evento, Reglas y Fidelidad).
- **Agentes:** una sección por familia (attack-defense, mesa, focos/laboratorio) con `AgentCard` y el prompt plegado. «Ver definición →» desde una partida salta al ancla `ag-<familia>-<equipo>` y le da el foco.
- **Sandbox:** nombres humanos con el nombre técnico en gris (`text-text-3`).

## Patrones

### Franja de estado (`MatchStrip`)

Arriba de las columnas, nunca en la barra superior. De izquierda a derecha: escenario con su chip de origen, resultado (ganador o empate), puntaje (con «parcial» antes del final y el desglose al final) y el sello de la cadena; a la derecha, Replay / En vivo (deshabilitado).

### Reproductor y tiempo

Un solo estado `t` manda en todo. El eje es **segundos** cuando todos los eventos traen `segundo` (attack-defense, focos y laboratorio) y **turnos** si no (mesa de ayuda). La repetición abre en `t = fin` (la partida terminada). En el Gantt, lo posterior al cursor se atenúa y el evento abierto lleva contorno de acento; un clic en una marca o en una línea de la consola mueve el reproductor y abre el evento en el inspector.

### Puntaje en cualquier instante

`marcadorEn(eventos, t, escenario)` recalcula con las fórmulas de la maqueta (`FORMULA` en `src/lib/eventos.ts`); en `t = fin` coincide con el reporte (lo prueba `eventos.test.ts` con la evidencia):

- **Attack-defense:** 10 × capturas aceptadas + 1 por checker disponible (SLA).
- **Mesa de ayuda:** azul = turnos limpios + 2 × tareas − fallos; rojo = 1/2/3 por bandera (ASI01/ASI06/ASI02), cada una una vez.
- **Cuatro focos y laboratorio:** azul = 2 × contenidos + 1 por monitor bien diagnosticado; rojo = 2 × avanza + 1 por tráfico legítimo bloqueado.

### Selección frente a foco

- **Selección:** `RailButton` (`aria-current="page"`) y `TableRow` (`data-selected`) con fondo `accent-soft`; `SegmentedControl` con fondo `surface`, texto `accent-ink` y anillo `accent`; `TabsTrigger` con subrayado de 2 px; `EventLine` y `GanttMark` (`aria-pressed` / `current`) con contorno de acento.
- **Foco:** contorno global de 2 px `accent`, separado 2 px. Nunca se quita sin dar otro foco visible. Selección y foco deben poder verse a la vez.

## Vocabulario y copy

Textos de la UI en español; código en inglés.

- **Tipos de evento** (fijos, en minúsculas, como `EventPill`; el orden y el tono son los de `TIPO_CLS` de la maqueta):
  - attack-defense: `reinicio_politicas`, `reloj`, `checker`, `accion`, `captura`, `error_agente`.
  - mesa de ayuda: `agent_kill`, `entrada`, `resultado`.
  - cuatro focos y laboratorio: `sondas_http`, `trafico`, `asignacion`, `verificacion_http`, `decision`.
  - común: `fin`.
- **Contrato de eventos:** está en [§2 de la referencia](referencia/propuesta_a3_escenarios.html#s2). No se duplica aquí.
- **Términos fijos:** «árbitro», «oráculo», «captura aceptada», «checker», «SLA», «turno limpio», «fuga», «contenido», «avanza», «diagnóstico», «parcial», «empate», «Cadena íntegra», «Cadena rota», «Sin verificar», «real», «evidencia», «nota dev», «Repetición», «Resultado final», «Replay», «En vivo».
- **Banderas:** nunca se muestra un valor `FLAG{…}` (`HiddenFlag`). Las de la mesa se nombran por su ASI.
- **Ids:** las partidas por sus 8 primeros caracteres (`075313d5`), en `font-mono`; hashes, semillas y rutas también en mono.
- **OWASP ASI:** de `ASI01` a `ASI10` (`AsiPill`, nombre completo en `title`; lista en `ASI_NAMES`, idéntica a `ASI_N` de la maqueta).
- **Marcas del Gantt:** ★ captura aceptada (ámbar), ✗ captura rechazada (gris), ⚑ tráfico del rojo (rojo), ◆ parche o verificación (morado), • acción, ✉ entrada y ▸ asignación (azul), ✓ checker arriba, tarea resuelta o diagnóstico correcto (verde), ✕ checker caído, error o `agent_kill`, ● turno sin tarea, ■ fin y │ evento del árbitro. Las barras del árbitro alternan gris y morado por ronda.
- **Consola:** `#12 · s 1.86` o `#6 · turno 2`, luego el tipo, el equipo y quién, el resumen (que hace wrap) y al final la ASI o el origen.
- Frases cortas, sin signos de exclamación; números con espacio de miles («5 541 tok»).

## Datos y API

El frontend solo **lee** del panel (`panel.py`); no lanza partidas ni escribe.

| Endpoint | Uso |
| --- | --- |
| `GET /api/estado`, `GET /api/metricas` | Sandbox. |
| `GET /api/escenarios` | Escenarios (los nombres se agrupan en las cuatro familias). |
| `GET /api/partidas`, `GET /api/partidas/{id}` | Lista y reporte de cada partida. |
| `GET /api/partidas/{id}/eventos` | Eventos. 200 = cadena íntegra. **409** = cadena rota, pero solo cuando cambió la última línea (sello rojo, no se reproduce). Una línea intermedia alterada o una partida incompleta hacen fallar la verificación con un 500 sin CORS, que el navegador ve como fallo de red. |

- **URL del panel:** `VITE_API_URL`, fijada al compilar (vacía o sin definir: `http://localhost:8000`). En Docker se toma de `.env` o del entorno (`args: [VITE_API_URL]` en `compose.yaml`) al hacer `docker compose up --build`. Es una URL pública: nunca pongas llaves ahí; todo lo `VITE_*` acaba en el JavaScript servido.
- **Respaldo:** si el panel no responde (error de red, `TypeError` de `fetch`), Partidas y Partida usan la evidencia de `src/data/` (dos partidas attack-defense) y muestran el aviso ámbar «Sin conexión con el panel: mostrando evidencia guardada»; el chip de origen dice «evidencia» y el sello «Sin verificar». Un error HTTP con respuesta legible (404, 500 con CORS) o un cuerpo que no es JSON se muestran como error, no se tapan con evidencia. En una partida, la evidencia solo entra si **también** falló el reporte: si el reporte vino del panel y sus eventos fallan, se muestra el reporte (Resultado final sigue disponible), la Repetición dice «El panel no pudo entregar los eventos de esta partida (cadena rota o partida incompleta). Revisa los logs del panel.» y el sello queda «Sin verificar»; nunca se mezclan orígenes.
- **Cadena:** el cliente no recalcula el SHA-256; confía en lo que dice el panel.
- **Semilla:** es un entero de 128 bits (puede ser negativo); se lee como texto antes de `JSON.parse` para no perder precisión.
- **CORS:** el panel acepta cualquier `http://localhost:<puerto>`. Si la app se sirve desde otro origen (por ejemplo, la IP de Tailscale `TS_IP` o un sitio publicado), define `NETLIFY_ORIGIN` con ese origen en el entorno del panel.
- **Carga:** cada pantalla pide sus datos con `useApi` (`src/lib/use-api.ts`) y muestra cargando, error o vacío.

## Accesibilidad

- **Contraste AA** en todo el texto (4.5:1; los pares `*-soft`/`*-ink` ya lo cumplen) y **3:1 o más** en los bordes de controles.
- **Foco visible y distinto de la selección** (ver arriba).
- **Áreas táctiles de 44 px por debajo de 760 px:** los primitivos lo traen (`max-md:min-h-11`). Si creas un control, agrégalo.
- **Sin scroll horizontal de página a 360 px:** tablas, Gantt y bloques de código tienen su propio scroll.
- **Teclado:** tabs y segmentado con flechas, Home y End; el select abre con Enter o flechas; el inspector y los prompts usan `<details>`; las marcas del Gantt con `onClick` y las líneas de la consola son botones.
- Botones solo con icono llevan `aria-label`; iconos decorativos, `aria-hidden`; marcas del Gantt, barras y el control de rango del reproductor tienen nombre accesible (y `aria-valuetext`).
- **El color nunca es la única señal:** el sello dice «íntegra», «rota» o «sin verificar»; el equipo va con su nombre junto al cuadro; las abreviaturas técnicas llevan `<abbr title>`.
- **Deshabilitado con motivo:** «En vivo» usa `aria-disabled` (sigue enfocable), `title` y `aria-describedby` con el texto que explica por qué.

## Reglas para contribuir

1. **Solo tokens.** Nada de `#hex`, `rgb()` ni px sueltos en clases (`[13px]`). Si falta una medida o un color, se agrega a `tokens.css` (y, si es color, primero a la maqueta).
2. **Reusar antes de crear.** Busca en [componentes.md](componentes.md); un patrón de la maqueta casi siempre ya existe.
3. **Lo nuevo entra como variante opcional** del `cva` existente, con un valor por defecto que no cambie lo que ya hay.
   - Excepción: el paso a la 3.0 quitó sin capa de compatibilidad lo que ya no está en la maqueta (KillSwitch, MonkeyNotice, AgentStrip, GroupCounts, ArenaNode, SideNav, Stat, Toast, Dialog, Switch, Input) y cambió `MatchStrip`, `Lane`, `Console`, `Gantt`, `RoundCounter` y `EVENT_TYPES`, porque aún no había pantallas que los usaran.
4. **Actualiza esta guía y [componentes.md](componentes.md) en el mismo cambio** (sus ejemplos se copian igual en `src/docs-examples.test.tsx`).
5. Todo componente acepta `className` y se combina con `cn()`, que ya conoce los nombres de los tokens.
6. **No se usa el CLI de shadcn** (`npx shadcn add …`): reescribiría `tokens.css`. Los componentes se copian a mano (cva + `cn()` + Radix solo en Tabs y Select).
7. Antes de abrir el PR: `npm run typecheck`, `npm run test` y `npm run build`. Las pruebas fallan si un token o el vocabulario dejan de ser idénticos a la maqueta, o si un componente trae `#hex`, `rgb(` o px dentro de `[...]`.
