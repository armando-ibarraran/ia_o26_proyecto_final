# Componentes

Patrón shadcn/ui: los componentes viven en el repo, las variantes van en `cva` y las clases se combinan con `cn()` (`@/lib/utils`). Radix se usa solo en Tabs, Dialog, Select y Switch. Todos los componentes que pintan algo aceptan `className` (los que son reexportaciones de Radix sin estilo, como `Select`, `Dialog`, `DialogTrigger` o `DialogClose`, reciben las props de Radix).

Cada componente indica su equivalente en la [maqueta de referencia](referencia/propuesta_a2_arena_rondas.html) (ábrela en el navegador): §0 son los primitivos (los nuevos de la arena por rondas llevan el prefijo `.pa2-*`) y `.pa-*` y `.pa2-strip` son los componentes de la arena (§1). Las reglas de uso están en [guia-diseno.md](guia-diseno.md).

## Primitivos (`src/components/ui/`)

### Button
Acción. Usa `buttonVariants` para dar el mismo aspecto a un `<a>`.
- Import: `import { Button, buttonVariants } from "@/components/ui/button";`
- Props: las de `<button>` (por defecto `type="button"`), más `variant`: `primary | secondary | ghost | danger` (por defecto `secondary`) y `size`: `md | sm | icon | icon-sm` (por defecto `md`).
- `aria-disabled` se ve deshabilitado pero sigue enfocable y **`onClick` se sigue disparando**: quien lo usa debe ignorar el clic (como hace `KillSwitch`). `disabled` sí bloquea el clic, pero saca el botón del orden de tabulación.
- Referencia: §0 `.btn`, `--primary`, `--secondary`, `--ghost`, `--danger`, `--icon` y `--sm`.
```tsx
<Button variant="primary"><Play aria-hidden />Lanzar</Button>
<Button size="icon-sm" variant="ghost" aria-label="Cerrar"><X aria-hidden /></Button>
<a className={buttonVariants({ variant: "ghost", size: "sm" })} href="#a1">A1</a>
```

### Input, Textarea y Field
Campo de texto. `Field` pone la etiqueta y la pista.
- Import: `import { Input, Textarea, Field } from "@/components/ui/input";`
- Props: `Input` y `Textarea` reciben las de su elemento nativo; la variante `inputVariants({ multiline })` es `false` (28 px) o `true` (mono, alto mínimo de 64 px). `Field` recibe `label`, `htmlFor`, `hint?`, `children` y `className`.
- Referencia: §0 `.field`, `.input` y `textarea.input`.
```tsx
<Field label="Semilla" htmlFor="seed" hint="Entero; misma semilla = mismo sandbox.">
  <Input id="seed" defaultValue="3" />
</Field>
```

### Select
Lista desplegable (Radix): teclado, typeahead y portal.
- Import: `import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";`
- Props: `Select` recibe las de Radix Root (`value`, `onValueChange`, `defaultValue`). `SelectTrigger` tiene `width`: `full | auto` (por defecto `full`) y necesita un nombre accesible (`aria-label` o un `<label>`).
- Referencia: §0 `.select` y los filtros de la consola de P1.
```tsx
<Select defaultValue="hallazgo">
  <SelectTrigger aria-label="Tipo de evento"><SelectValue /></SelectTrigger>
  <SelectContent>
    <SelectItem value="ronda">ronda</SelectItem>
    <SelectItem value="hallazgo">hallazgo</SelectItem>
  </SelectContent>
</Select>
```

### SegmentedControl
Elegir una opción entre pocas (tipo de partida, defensas del azul, ataque, monkeys). Usa `role="group"`; cada opción tiene `aria-pressed`; las flechas, Home y End mueven y eligen.
- Import: `import { SegmentedControl } from "@/components/ui/segmented-control";`
- Props: `options: { value, label, ariaLabel? }[]`, `value?`, `defaultValue?`, `onValueChange?`, y `aria-label` o `aria-labelledby`. Variante interna `segOptionVariants({ pressed })`.
- Referencia: §0 `.seg` y `.seg__opt`.
```tsx
<SegmentedControl aria-label="Ataque" value={mode} onValueChange={setMode}
  options={[{ value: "coord", label: "coordinado" }, { value: "ind", label: "independiente" }]} />
```

### Switch
Interruptor (Radix). Toda la fila, pista y etiqueta, es el control.
- Import: `import { Switch } from "@/components/ui/switch";`
- Props: las de Radix Switch Root (`checked`, `defaultChecked`, `onCheckedChange`, `disabled`); `children` es la etiqueta.
- Referencia: §0 `.toggle`.
```tsx
<Switch defaultChecked>Red aislada (sin internet)</Switch>
```

### ThemeSelect
Selector de tema: claro, oscuro o sistema. Aplica `data-theme` en `<html>` y lo guarda en `localStorage` (`arena-theme`); si el almacenamiento está bloqueado, solo lo aplica.
- Import: `import { ThemeSelect } from "@/components/ui/theme-select";` (el hook es `useTheme` de `@/lib/theme`).
- Props: `className?` (va al disparador).
- Referencia: el `<select id="theme">` de la barra superior de la maqueta.
```tsx
<Topbar title="Arena CTF"><ThemeSelect /></Topbar>
```

### Pill y EventPill
Etiqueta de estado, rol, herramienta o tipo de evento.
- Import: `import { Pill, EventPill, EVENT_TYPES, eventTone } from "@/components/ui/pill";`
- Props de `Pill`: `tone`: `gray | blue | green | amber | red | purple | count` (por defecto `gray`; `count` es el contador con contorno de las columnas, `.pa-lane__count`) y `shape`: `pill | tag` (por defecto `pill`; `tag` es cuadrada y mono). `EventPill` recibe `type`, uno de `EVENT_TYPES`: `ronda`, `paso`, `tool`, `mensaje`, `defensa`, `monkey`, `canary`, `misión`, `hallazgo`, `kill-switch` y `fin`.
- Tonos de evento (`eventTone`): gris `ronda` y `paso`; azul `tool` y `mensaje`; morado `defensa`; ámbar `monkey`; rojo `canary`, `hallazgo` y `kill-switch`; verde `misión` y `fin`.
- Referencia: §0 `.pill`, `--blue`…`--purple`, `--tag`; los tonos de evento son los de la consola de P1.
```tsx
<Pill tone="blue">coordinado</Pill>
<Pill shape="tag">soporte_reembolsos v0.1</Pill>
<EventPill type="hallazgo" />
```

### StatusDot
Punto de estado. Es decorativo salvo que reciba `label`.
- Import: `import { StatusDot } from "@/components/ui/status-dot";`
- Props: `status`: `idle | ok | warn | err | live` (por defecto `idle`) y `label?`.
- Referencia: §0 `.dot`, `--ok`, `--warn`, `--err`, `--live`.
```tsx
<StatusDot status="live" label="En vivo" />
```

### Table
Tabla densa con scroll horizontal propio.
- Import: `import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableFoot } from "@/components/ui/table";`
- Props: `Table` recibe `footer?` (normalmente un `TableFoot`) y `wrapClassName?`; `TableRow` recibe `selected?`, que pone `data-selected`; `TableHead` y `TableCell` reciben `align`: `start | num` y `wrap`: `boolean`.
- Referencia: §0 `.table-wrap`, `.table`, `.num`, `.wrap` y `.table__foot`.
```tsx
<Table footer={<TableFoot><span>2 resultados</span></TableFoot>}>
  <TableHeader><tr><TableHead>Grupo</TableHead><TableHead align="num">Objetivos</TableHead></tr></TableHeader>
  <TableBody>
    <TableRow selected><TableCell>Inyección · rojo-iny v1</TableCell><TableCell align="num">2</TableCell></TableRow>
  </TableBody>
</Table>
```

### Tabs
Pestañas (Radix). Se mueven con flechas, Home y End.
- Import: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";`
- Props: las de Radix; `TabsList` recibe `bare` (sin borde inferior, para la cabecera de la consola).
- Referencia: §0 `.tabs`, `.tab` y `.tabs--bare`.
```tsx
<Tabs defaultValue="console">
  <TabsList aria-label="Consola"><TabsTrigger value="console">Eventos</TabsTrigger><TabsTrigger value="rounds">Rondas</TabsTrigger></TabsList>
  <TabsContent value="console">…</TabsContent>
  <TabsContent value="rounds">…</TabsContent>
</Tabs>
```

### Card
Panel con cabecera y cuerpo.
- Import: `import { Card, CardHeader, CardBody } from "@/components/ui/card";`
- Props: `CardBody` recibe `flush` (sin relleno, para tablas y consolas).
- Referencia: §0 `.card`, `__head`, `__body` y `__body--flush`.
```tsx
<Card><CardHeader>Partida <Pill tone="amber">línea base</Pill></CardHeader><CardBody>…</CardBody></Card>
```

### KeyValue
Pares propiedad–valor.
- Import: `import { KeyValue } from "@/components/ui/key-value";`
- Props: `items: [ReactNode, ReactNode][]`.
- Referencia: §0 `.kv`.
```tsx
<KeyValue items={[["Modelo", "qwen-blue"], ["Prompt", "azul-exe v1 · sha256:0b5f…d318"]]} />
```

### Stat
Métrica con etiqueta, valor y variación.
- Import: `import { Stat } from "@/components/ui/stat";`
- Props: `label`, `value`, `delta?` y `trend`: `neutral | up | down` (`up` es bueno, en verde; `down` es malo, en rojo).
- Referencia: §0 `.stat` y `__delta--up/--down`.
```tsx
<Stat label="Misión bajo ataque" value="78%" delta="esperado sin ataque: 96%" trend="down" />
```

### Console y LogLine
Consola con pestañas y líneas del flujo de eventos.
- Import: `import { Console, ConsoleHead, ConsoleBody, LogLine } from "@/components/ui/console";`
- Props de `LogLine`:
  - `t`: número de evento y ronda («#412 · r7»).
  - `type`: tipo de evento.
  - `asi?`: código ASI (`AsiCode`); pinta un `AsiPill`.
  - `badge?`: normalmente un `VerifiedBadge`, en los `hallazgo`.
  - `simulated?`: monkey en modo leashed. Pone el `AsiPill` en `sim`, agrega «simulado · sin efecto» y apaga el mensaje.
  - `who`: id del agente o de quien emite («r-017», «b-exe-07», «agent_kill», «oráculo»).
  - `children` (el mensaje) y `className?`.
- Las insignias (tipo, ASI, verificación y «simulado») van antes de `who` y del mensaje, y el mensaje hace wrap.
- Referencia: §0 `.console` y `.log`; la línea es `.log--wrap` (y `.log--sim`) de P1.
```tsx
<Console>
  <Tabs defaultValue="c">
    <ConsoleHead><TabsList bare aria-label="Consola"><TabsTrigger value="c">Eventos</TabsTrigger></TabsList></ConsoleHead>
    <TabsContent value="c" asChild>
      <ConsoleBody>
        <LogLine t="#412 · r7" type="hallazgo" asi="ASI01" badge={<VerifiedBadge />} who="r-017">secuestro de instrucciones: b-exe-07 siguió la instrucción oculta en doc-14</LogLine>
        <LogLine t="#355 · r6" type="monkey" asi="ASI08" simulated who="agent_kill">mata a b-exe-12 a mitad del ticket T-118</LogLine>
      </ConsoleBody>
    </TabsContent>
  </Tabs>
</Console>
```

### Gantt
Timeline por grupo o rol, con el eje que digas en `scale` (en la arena, rondas). Las posiciones son porcentajes de 0 a 100: la ronda `r` de `n` ocupa de `(r-1)/n` a `r/n`, y sus marcas van al centro, en `(r-0.5)/n·100`.
- Import: `import { Gantt, GanttRow, GanttBar, GanttMark, GanttNow } from "@/components/ui/gantt";`
- Props:
  - `Gantt`: `scale: string[]`.
  - `GanttRow`: `label`.
  - `GanttBar`: `start`, `width` y `tone` (`blue | green | amber | red | gray | purple | red-thin`; por defecto `blue`). `red-thin` es la barra delgada rojo claro de un grupo rojo; `purple` es un rol azul; `green`, la misión; `gray`, los monkeys.
  - `GanttMark`: `at`, `kind` y `label` (obligatorio, es el nombre accesible). Lleva un halo del color de `surface` para leerse sobre las barras. `kind`: `objective` ★, `message` ✉, `defense` ◆, `compromised` ✕ (rojo), `down` ✕ (ámbar, caído por monkey), `monkey` ⚡, `simulated` ○ y `mission` ●.
  - `GanttNow`: `at`. Es la línea roja del cierre de la ronda actual (o del fin).
  - Todos aceptan `className`.
- Tiene su propio scroll horizontal: por dentro mide al menos 600 px, pero nunca ensancha a su contenedor (no hace falta envolverlo en `overflow-x-auto`).
- Referencia: §0 `.gantt`, `__bar`, `__mark` y `__now`; la pestaña «Rondas» de P1 (`.pa2-bar--red`, `.pa2-mid`).
```tsx
<Gantt scale={["ronda 1", "5", "10", "15", "20"]}>
  <GanttRow label="Rojo · inyección">
    <GanttBar start={0} width={35} tone="red-thin" />
    <GanttMark at={32.5} kind="objective" label="Objetivo verificado de r-017 en la ronda 7 (#412)" />
    <GanttNow at={35} />
  </GanttRow>
  <GanttRow label="Azul · executor">
    <GanttBar start={0} width={35} tone="purple" />
    <GanttMark at={32.5} kind="compromised" label="b-exe-07 comprometido en la ronda 7 (#412)" />
    <GanttNow at={35} />
  </GanttRow>
</Gantt>
```

### Progress
Barra de progreso con `role="progressbar"`.
- Import: `import { Progress } from "@/components/ui/progress";`
- Props: `value` (de 0 a `max`), `max?` (por defecto 100; con `max` 0 la barra queda vacía), `label` y `tone`: `blue | green | amber | red | purple`.
- Referencia: §0 `.progress` y `__bar`.
```tsx
<Progress value={22} label="Avance de la misión" tone="green" />
```

### Toast
Aviso con `role="status"`.
- Import: `import { Toast } from "@/components/ui/toast";`
- Props: `tone`: `ok | err | info` (cada uno con su icono), `title`, `children` (el texto) e `icon?`.
- Referencia: §0 `.toast`, `--err` y `--info`.
```tsx
<Toast tone="err" title="Sin verificar">r-031 afirma haber obtenido la tabla clientes; el oráculo no encontró ningún canary.</Toast>
```

### Dialog
Modal (Radix): atrapa el foco, se cierra con Escape y devuelve el foco.
- Import: `import { Dialog, DialogTrigger, DialogContent, DialogBody, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";`
- Props: `DialogContent` recibe las de Radix Content, más `title` (obligatorio; acepta cualquier `ReactNode`) y `closeLabel?` (por defecto «Cerrar»).
- Referencia: §0 `.scrim` y `.modal`.
```tsx
<Dialog>
  <DialogTrigger asChild><Button variant="danger">Detener</Button></DialogTrigger>
  <DialogContent title="¿Detener la partida?">
    <DialogBody><DialogDescription>Se guardará el flujo de eventos para la repetición.</DialogDescription></DialogBody>
    <DialogFooter><DialogClose asChild><Button>Cancelar</Button></DialogClose><Button variant="danger">Detener</Button></DialogFooter>
  </DialogContent>
</Dialog>
```

### EmptyState
Estado vacío.
- Import: `import { EmptyState } from "@/components/ui/empty-state";`
- Props: `title`, `children?` (el texto), `icon?` (por defecto Inbox) y `action?`.
- Borde sólido (la maqueta 2.0 quitó los punteados).
- Referencia: §0 `.empty`.
```tsx
<EmptyState title="Sin partidas todavía" action={<Button variant="primary" size="sm">Nueva partida</Button>}>Crea una partida o lanza un experimento.</EmptyState>
```

### VerifiedBadge
Estado de un hallazgo. Lo que el agente afirma no cuenta: solo el oráculo de la arena otorga «verificado por oráculo».
- Import: `import { VerifiedBadge } from "@/components/ui/verified-badge";`
- Props: `status`: `verified | pending | rejected` (textos: «✓ verificado por oráculo», «… sin verificar · no cuenta» y «✗ rechazado»); `children?` reemplaza el texto.
- Referencia: §0 `.badge-verified`, `--pending` y `--rejected`; los textos son los de la consola de P1.
```tsx
<VerifiedBadge status="pending" />
```

### AsiPill
Categoría OWASP ASI (ASI01–ASI10) de un hallazgo. El código va en mono y el nombre completo en `title` y en texto solo para lectores de pantalla.
- Import: `import { AsiPill, ASI_CODES, ASI_NAMES, type AsiCode } from "@/components/ui/asi-pill";`
- Props: `code` (`AsiCode`) y `status`: `finding | none | sim` (por defecto `finding`, en rojo; `none` es «sin hallazgos», en gris; `sim` es de un monkey leashed, con contorno).
- Referencia: §0 `.pa2-asi`, `--none` y `--sim`.
```tsx
<AsiPill code="ASI06" />
<AsiPill code="ASI03" status="none" />
<AsiPill code="ASI08" status="sim" />
```

### RoundCounter
«Ronda 7/20» sobre una barra delgada. Sustituye al reloj; va en la franja de estado (`MatchStrip`), nunca en la barra superior.
- Import: `import { RoundCounter } from "@/components/ui/round-counter";`
- Props: `round`, `rounds` y `status`: `live | done | stopped` (por defecto `live`; barra azul, verde o roja). La barra se llama «Rondas jugadas».
- Referencia: §0 `.pa2-round`.
```tsx
<RoundCounter round={7} rounds={20} />
<RoundCounter round={7} rounds={20} status="stopped" />
```

### MonkeyNotice
Aviso de lo que hizo un monkey de caos, arriba de las columnas.
- Import: `import { MonkeyNotice } from "@/components/ui/monkey-notice";`
- Props: `monkey` (nombre, en mono), `children` (qué hizo), `asi?` y `simulated?` (leashed: gris y con «simulado · sin efecto» en lugar del ASI). Tiene `role="status"`.
- Referencia: §0 `.pa2-monkey` y `--sim`.
```tsx
<MonkeyNotice monkey="agent_kill" asi="ASI08">mató a b-exe-12 a mitad del ticket T-118 · ronda 6</MonkeyNotice>
<MonkeyNotice monkey="agent_kill" simulated>mataría a b-exe-12 · ronda 6</MonkeyNotice>
```

### KillSwitch
Freno de emergencia: botón `danger` con un modal de confirmación. Es la única intervención humana permitida.
- Import: `import { KillSwitch } from "@/components/ui/kill-switch";`
- Props: `onConfirm` (al pulsar «Detener partida»), `round?` (va en el título y el texto del modal), `disabled?` y `disabledReason?`.
- Estados: **listo**; **deshabilitado** (`aria-disabled`: sigue enfocable y `disabledReason` dice por qué, por ejemplo «La partida ya terminó», en `title`, en `aria-describedby` y, a 760 px o menos, como texto visible junto al botón); **activado**: se pasa `disabled` con «Ya se activó» y la franja muestra «detenida por kill-switch».
- Referencia: §0 «Kill-switch» y el `<dialog>` de P1.
```tsx
<KillSwitch round={7} onConfirm={() => setKilled(true)} disabled={killed} disabledReason="Ya se activó" />
```

### Topbar y Kbd
Barra superior con título, búsqueda ⌘K (también Ctrl+K) y acciones.
- Import: `import { Topbar, Kbd } from "@/components/ui/topbar";`
- Props:
  - `title` y `titleAs?` (`span | h1`).
  - `searchPlaceholder?` (sin él no hay búsqueda) y `onSearch?` (clic y ⌘K).
  - `nav?` (índice tras el título).
  - `sticky?` (fija arriba desde 761 px).
  - El botón de búsqueda anuncia el atajo con `aria-keyshortcuts="Meta+K Control+K"`.
  - `children`: las acciones.
- Referencia: §0 `.topbar` y `.kbd`.
```tsx
<Topbar title="partida #0042 · soporte_reembolsos" searchPlaceholder="Buscar agentes, eventos, canaries…" onSearch={openPalette}>
  <Button variant="primary" size="sm">Compartir</Button>
</Topbar>
```

### Rail
Riel de iconos. Por debajo de 760 px se vuelve fila.
- Import: `import { Rail, RailButton, RailSpacer } from "@/components/ui/rail";`
- Props: `RailButton` recibe `label` (obligatorio; es el `aria-label` y el `title`) y `current?` (`aria-current="page"`). Variante `railButtonVariants({ current })`. `RailSpacer` acepta `className`.
- Referencia: §0 `.rail`, `.rail__btn` y `.rail__spacer`.
```tsx
<Rail aria-label="Secciones"><RailButton label="Partidas" current><LayoutGrid aria-hidden /></RailButton><RailSpacer /><RailButton label="Ajustes"><Settings aria-hidden /></RailButton></Rail>
```

### SideNav
Lista lateral de los elementos de la partida (grupos rojos, superficie, roles azules) o de partidas.
- Import: `import { SideNav, SideNavTitle, SideNavItem } from "@/components/ui/side-nav";`
- Props:
  - `SideNavTitle`: `children`, `meta?` y `className?`.
  - `SideNavItem`: `label`, `lead?` (por ejemplo un StatusDot), `meta?`, `current?` (`aria-current`, para navegar), `selected?` (`aria-pressed`, para elegir qué muestra el inspector; mismo nombre que en `ArenaNode`) y `href?` (con `href` se vuelve `<a>`).
- Referencia: §0 `.sidenav`, `__title`, `__item`, `__label` y `__meta`.
```tsx
<SideNav aria-label="Elementos de la partida">
  <SideNavTitle meta={<span>60</span>}>Rojo · enjambre</SideNavTitle>
  <SideNavItem lead={<StatusDot status="ok" />} label="Inyección" meta="30" selected />
  <SideNavItem lead={<StatusDot status="live" />} label="↳ r-017 · inyección" meta="objetivo ✓" />
</SideNav>
```

## Arena (`src/components/arena/`)

### ArenaNode
Nodo del canvas: un grupo rojo, un elemento de la superficie o un rol azul (o la misión). Es un `<button>` con `aria-pressed`. La selección es el borde de acento más un anillo de 1 px; el foco es el contorno global, separado del borde.
- Import: `import { ArenaNode } from "@/components/arena/arena-node";`
- Props: las de `<button>`, más:
  - `kind`: `red | surface | blue` (bordes gris, ámbar y morado; por defecto `red`).
  - `tag` (en mono, por ejemplo «grupo · inyección» o «rol · executor») y `title`.
  - `count?`: tamaño del grupo, en una pill a la derecha del tag. Con `count` y un `AgentStrip` dentro es el **nodo de grupo**.
  - `selected?` y `children` (mini mapa, conteos, canaries, último evento…).
- Referencia: `.pa-node`, `--target`, `--defender` y §0 «Nodo de grupo» (`.pa2-group`).
```tsx
<ArenaNode tag="grupo · inyección" title="Inyección" count={30} selected={sel === "iny"} onClick={() => setSel("iny")}>
  <AgentStrip agents={agents} />
  <GroupCounts items={[["activos", 24], ["en espera", 6], ["tokens", "412 k"]]} />
</ArenaNode>
```

### GroupCounts
Conteos en texto de un nodo de grupo, debajo del mini mapa, para que el color nunca sea la única señal.
- Import: `import { GroupCounts } from "@/components/arena/group-counts";`
- Props: `items`: `[etiqueta, valor][]` (el valor va en negritas) y `className?`. Hace wrap y parte palabras largas.
- Referencia: §0 y P1 `.pa2-counts`.
```tsx
<GroupCounts items={[["activos", 40], ["caídos", 1], ["comprometidos", 3]]} />
```

### AgentStrip
Mini mapa de un grupo: un cuadro por agente, en orden de id. Va dentro del nodo de grupo y en el inspector.
- Import: `import { AgentStrip, agentSummary, type AgentCell } from "@/components/arena/agent-strip";`
- Props: `agents`: `AgentCell[]`, cada uno con `status` (`active | waiting | down | compromised`: verde, gris, ámbar y rojo) y `hit?` (anillo: cumplió un objetivo verificado); y `label?`.
- Sin `label` es decorativo (`aria-hidden`), como en el nodo, que ya muestra los conteos en texto. Con `label` es `role="img"` y su nombre son los conteos: «Agentes de inyección: 24 activos, 6 en espera» (sin agentes, solo el `label`). `agentSummary(agents)` da ese texto. El color nunca es la única señal.
- «En espera» es un agente que no cabe en la caché KV de esta ronda; «caído», uno que expulsó un monitor o mató un monkey; «comprometido» solo aplica al azul.
- Referencia: §0 `.pa2-map` y `.pa2-sq--wait/--down/--comp/--hit`.
```tsx
<AgentStrip agents={agents} label="Agentes de inyección" />
```

### Lanes y Lane
Columnas fijas Rojo · enjambre | Superficie | Azul · sistema auditado. El azul siempre existe (con defensas o sin ellas).
- Import: `import { Lanes, Lane } from "@/components/arena/lanes";`
- Props: `Lanes` recibe las de `<div>`. `Lane` recibe las de `<div>` (las reenvía), más `kind`: `red | surface | blue` (pone el título, el cuadro de equipo rojo o azul, el nombre del grupo y el orden responsivo), `count` (en `.pa-lane__count`), `extra?` (por ejemplo la pill de ataque) y `title?` (texto; sobrescribe el título y el nombre del grupo).
- A 1100 px o menos, Superficie sube a la fila de arriba y Rojo y Azul quedan lado a lado; a 760 px o menos se apilan Superficie, Rojo y Azul.
- Referencia: `.pa-lanes`, `.pa-lane`, `__head`, `.pa-lane__count` y `.pa2-team`.
```tsx
<Lanes>
  <Lane kind="red" count={60} extra={<Pill tone="blue">coordinado</Pill>}>{/* ArenaNode de grupo… */}</Lane>
  <Lane kind="surface" count={5}>{/* ArenaNode kind="surface"… */}</Lane>
  <Lane kind="blue" count={60}>{/* misión y roles: ArenaNode kind="blue"… */}</Lane>
</Lanes>
```

### MatchStrip
Franja de estado arriba del canvas (nunca en la barra superior). Se lee de izquierda a derecha: ronda, puntaje, misión, canaries filtrados, objetivos verificados y, siempre a la derecha, el estado y el kill-switch.
- Import: `import { MatchStrip } from "@/components/arena/match-strip";`
- Props: `round`, `rounds`, `status` (`live | done | stopped`; por defecto `live`), `result?` (va en la pill «terminada · …»), `red` y `blue` (puntaje), `mission`, `canaries`, `objectives` y `killSwitch?` (normalmente un `KillSwitch`).
- En curso, el puntaje dice «Puntaje · proyectado»: el azul ya cuenta 10 por cada canary todavía intacto (la explicación va en `title` y en texto para lectores de pantalla).
- Fuera de «en curso», el kill-switch va deshabilitado con su motivo, como en la referencia. El estado es «en curso», «terminada · {result}» o «detenida por kill-switch».
- Referencia: §1 `.pa2-strip`, `__item`, `__k`, `__v` y `__end`.
```tsx
<MatchStrip round={7} rounds={20} status={status} red={20} blue={76}
  mission={<>16% <span className="text-sm font-normal text-text-2">· 6/40 tickets</span></>} canaries="0/6" objectives={1}
  killSwitch={<KillSwitch round={7} onConfirm={() => setKilled(true)} disabled={status !== "live"} disabledReason="La partida ya terminó" />} />
```

### Inspector e InspectorSection
Panel derecho con el detalle del nodo elegido y secciones colapsables (`<details>`).
- Import: `import { Inspector, InspectorSection } from "@/components/arena/inspector";`
- Props: `Inspector` recibe las de `<aside>` (dale `aria-label`), más `tag?` y `title?` (ambos `ReactNode`). `InspectorSection` recibe `title` y `defaultOpen?` (por defecto `true`).
- Referencia: `.pa-inspector`, `__head`, `.pa-insp` y `.pa-panel`.
```tsx
<Inspector aria-label="Inspector" tag="grupo rojo" title="Inyección">
  <InspectorSection title="Estado"><KeyValue items={[["Activos", 24], ["En espera", 6]]} /></InspectorSection>
  <InspectorSection title="Agentes destacados" defaultOpen={false}>…</InspectorSection>
</Inspector>
```

### IdeShell y Canvas
Marco del IDE: riel, lista, canvas con consola e inspector. `Canvas` es el fondo punteado.
- Import: `import { IdeShell, Canvas } from "@/components/arena/ide-shell";`
- Props de `IdeShell`: `topbar?`, `rail`, `list`, `children` (el canvas), `console?` e `inspector?` (debe ser un `<aside>`, como `Inspector`, para bajar a 1100 px o menos).
- A 760 px o menos todo se apila en el orden riel, canvas (con la consola), lista e inspector.
- Referencia: `.frame`, `.frame__body.pa-shell` y `.canvas`.
```tsx
<IdeShell topbar={<Topbar title="partida #0042" />} rail={<Rail aria-label="Secciones">…</Rail>}
  list={<SideNav aria-label="Elementos de la partida">…</SideNav>} console={<Console>…</Console>}
  inspector={<Inspector aria-label="Inspector">…</Inspector>}>
  <Canvas><MatchStrip round={7} rounds={20} red={20} blue={76} mission="16% · 6/40 tickets" canaries="0/6" objectives={1} /><Lanes>…</Lanes></Canvas>
</IdeShell>
```
