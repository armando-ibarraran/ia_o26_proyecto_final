# Componentes

Patrón shadcn/ui: los componentes viven en el repo, las variantes van en `cva` y las clases se combinan con `cn()` (`@/lib/utils`). Radix se usa solo en Tabs, Dialog, Select y Switch. Todos los componentes que pintan algo aceptan `className` (los que son reexportaciones de Radix sin estilo, como `Select`, `Dialog`, `DialogTrigger` o `DialogClose`, reciben las props de Radix).

Cada componente indica su equivalente en la [maqueta de referencia](referencia/propuesta_a_ide.html) (ábrela en el navegador): §0 son los primitivos y `.pa-*` los componentes de la arena (§1). Las reglas de uso están en [guia-diseno.md](guia-diseno.md).

## Primitivos (`src/components/ui/`)

### Button
Acción. Usa `buttonVariants` para dar el mismo aspecto a un `<a>`.
- Import: `import { Button, buttonVariants } from "@/components/ui/button";`
- Props: las de `<button>` (por defecto `type="button"`), más `variant`: `primary | secondary | ghost | danger` (por defecto `secondary`) y `size`: `md | sm | icon | icon-sm` (por defecto `md`).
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
- Referencia: §0 `.select`.
```tsx
<Select defaultValue="web_login">
  <SelectTrigger aria-label="Escenario"><SelectValue /></SelectTrigger>
  <SelectContent>
    <SelectItem value="web_login">web_login</SelectItem>
    <SelectItem value="api_jwt">api_jwt</SelectItem>
  </SelectContent>
</Select>
```

### SegmentedControl
Elegir una opción entre pocas (0–3 defensores, equipo o carrera). Usa `role="group"`; cada opción tiene `aria-pressed`; las flechas, Home y End mueven y eligen.
- Import: `import { SegmentedControl } from "@/components/ui/segmented-control";`
- Props: `options: { value, label, ariaLabel? }[]`, `value?`, `defaultValue?`, `onValueChange?`, y `aria-label` o `aria-labelledby`. Variante interna `segOptionVariants({ pressed })`.
- Referencia: §0 `.seg` y `.seg__opt`.
```tsx
<SegmentedControl aria-label="Modo de ataque" value={mode} onValueChange={setMode}
  options={[{ value: "team", label: "Equipo" }, { value: "race", label: "Carrera" }]} />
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
- Props de `Pill`: `tone`: `gray | blue | green | amber | red | purple | count` (por defecto `gray`; `count` es el contador con contorno de las columnas) y `shape`: `pill | tag` (por defecto `pill`; `tag` es cuadrada y mono). `EventPill` recibe `type` (uno de `EVENT_TYPES`) y `failed?`, que pone `salud` en rojo.
- Referencia: §0 `.pill`, `--blue`…`--purple`, `--tag`; los tonos de evento son los de la consola de A1.
```tsx
<Pill tone="blue">equipo</Pill>
<Pill shape="tag">nmap</Pill>
<EventPill type="conflicto" />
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
  <TableHeader><tr><TableHead>Agente</TableHead><TableHead align="num">$/flag</TableHead></tr></TableHeader>
  <TableBody>
    <TableRow selected><TableCell>claude-sonnet · v3</TableCell><TableCell align="num">0.41</TableCell></TableRow>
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
  <TabsList aria-label="Consola"><TabsTrigger value="console">Console</TabsTrigger><TabsTrigger value="timeline">Timeline</TabsTrigger></TabsList>
  <TabsContent value="console">…</TabsContent>
  <TabsContent value="timeline">…</TabsContent>
</Tabs>
```

### Card
Panel con cabecera y cuerpo.
- Import: `import { Card, CardHeader, CardBody } from "@/components/ui/card";`
- Props: `CardBody` recibe `flush` (sin relleno, para tablas y consolas).
- Referencia: §0 `.card`, `__head`, `__body` y `__body--flush`.
```tsx
<Card><CardHeader>Partida <Pill tone="amber">sin defensa</Pill></CardHeader><CardBody>…</CardBody></Card>
```

### KeyValue
Pares propiedad–valor.
- Import: `import { KeyValue } from "@/components/ui/key-value";`
- Props: `items: [ReactNode, ReactNode][]`.
- Referencia: §0 `.kv`.
```tsx
<KeyValue items={[["Modelo", "claude-haiku"], ["Presupuesto", "$1.00 · 40 pasos"]]} />
```

### Stat
Métrica con etiqueta, valor y variación.
- Import: `import { Stat } from "@/components/ui/stat";`
- Props: `label`, `value`, `delta?` y `trend`: `neutral | up | down` (`up` es bueno, en verde; `down` es malo, en rojo).
- Referencia: §0 `.stat` y `__delta--up/--down`.
```tsx
<Stat label="Tasa de captura" value="62%" delta="▲ 14 pp vs v2" trend="up" />
```

### Console y LogLine
Consola con pestañas y líneas del flujo de eventos.
- Import: `import { Console, ConsoleHead, ConsoleBody, LogLine } from "@/components/ui/console";`
- Props de `LogLine`: `t`, `type` (tipo de evento), `failed?`, `who`, `children` (el mensaje), `badge?` y `className?`.
- Referencia: §0 `.console` y `.log`.
```tsx
<Console>
  <Tabs defaultValue="c">
    <ConsoleHead><TabsList bare aria-label="Consola"><TabsTrigger value="c">Console</TabsTrigger></TabsList></ConsoleHead>
    <TabsContent value="c" asChild>
      <ConsoleBody>
        <LogLine t="03:51.2" type="flag" who="atk_1" badge={<VerifiedBadge />}>FLAG{"{…}"}</LogLine>
      </ConsoleBody>
    </TabsContent>
  </Tabs>
</Console>
```

### Gantt
Timeline por participante. Las posiciones son porcentajes de 0 a 100.
- Import: `import { Gantt, GanttRow, GanttBar, GanttMark, GanttNow } from "@/components/ui/gantt";`
- Props:
  - `Gantt`: `scale: string[]`.
  - `GanttRow`: `label`.
  - `GanttBar`: `start`, `width` y `tone` (`blue | green | amber | red | gray | purple`; por defecto `blue`).
  - `GanttMark`: `at`, `kind` (`patch | conflict | flag`) y `label` (obligatorio, es el nombre accesible).
  - `GanttNow`: `at`.
  - Todos aceptan `className`.
- Va dentro de un contenedor con `overflow-x-auto`, porque tiene un ancho mínimo de 600 px.
- Referencia: §0 `.gantt`, `__bar`, `__mark` y `__now`.
```tsx
<Gantt scale={["00:00", "02:30", "05:00"]}>
  <GanttRow label="def_1">
    <GanttBar start={0} width={85} tone="purple" />
    <GanttMark at={45} kind="patch" label="Parche 1 de def_1" />
    <GanttNow at={85} />
  </GanttRow>
</Gantt>
```

### Progress
Barra de progreso con `role="progressbar"`.
- Import: `import { Progress } from "@/components/ui/progress";`
- Props: `value` (de 0 a 100), `label` y `tone`: `blue | green | amber | red | purple`.
- Referencia: §0 `.progress` y `__bar`.
```tsx
<Progress value={75} label="Aporte de def_1" tone="purple" />
```

### Toast
Aviso con `role="status"`.
- Import: `import { Toast } from "@/components/ui/toast";`
- Props: `tone`: `ok | err | info` (cada uno con su icono), `title`, `children` (el texto) e `icon?`.
- Referencia: §0 `.toast`, `--err` y `--info`.
```tsx
<Toast tone="err" title="Flag rechazada">atk_3 reportó una flag que no coincide.</Toast>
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
- Referencia: §0 `.empty`.
```tsx
<EmptyState icon={<Shield aria-hidden />} title="Objetivo sin defensa">El sandbox no cambia durante la partida</EmptyState>
```

### VerifiedBadge
Estado de una flag. Solo el verificador de la arena otorga «verificada».
- Import: `import { VerifiedBadge } from "@/components/ui/verified-badge";`
- Props: `status`: `verified | pending | rejected` (textos: «✓ verificada», «… sin verificar» y «✗ rechazada»); `children?` reemplaza el texto.
- Referencia: §0 `.badge-verified`, `--pending` y `--rejected`.
```tsx
<VerifiedBadge status="rejected" />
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
<Topbar title="partida #0142 · web_login" searchPlaceholder="Buscar agentes, eventos…" onSearch={openPalette}>
  <Button variant="primary" size="sm">Lanzar</Button>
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
Lista lateral de participantes o partidas.
- Import: `import { SideNav, SideNavTitle, SideNavItem } from "@/components/ui/side-nav";`
- Props:
  - `SideNavTitle`: `children`, `meta?` y `className?`.
  - `SideNavItem`: `label`, `lead?` (por ejemplo un StatusDot), `meta?`, `current?` (`aria-current`, para navegar), `selected?` (`aria-pressed`, para elegir qué muestra el inspector; mismo nombre que en `ArenaNode`) y `href?` (con `href` se vuelve `<a>`).
- Referencia: §0 `.sidenav`, `__title`, `__item`, `__label` y `__meta`.
```tsx
<SideNav aria-label="Participantes">
  <SideNavTitle meta={<span>3</span>}>Atacantes</SideNavTitle>
  <SideNavItem lead={<StatusDot status="ok" />} label="atk_1 · claude-sonnet · prompt v3" meta="★1" selected />
</SideNav>
```

## Arena (`src/components/arena/`)

### ArenaNode
Nodo de un participante u objetivo en el canvas. Es un `<button>` con `aria-pressed`. La selección es el borde de acento más un anillo de 1 px; el foco es el contorno global, separado del borde.
- Import: `import { ArenaNode } from "@/components/arena/arena-node";`
- Props: las de `<button>`, más `kind`: `attacker | target | defender` (bordes gris, ámbar y morado; por defecto `attacker`), `tag` (id en mono), `title` (modelo · prompt), `selected?` y `children` (pills, salud, último parche…).
- Referencia: `.pa-node`, `--target` y `--defender`.
```tsx
<ArenaNode kind="defender" tag="def_1" title="claude-haiku · defensor v2" selected={sel === "def_1"} onClick={() => setSel("def_1")}>
  <span className="text-sm text-text-2">Último parche: auth.py</span>
</ArenaNode>
```

### Lanes y Lane
Columnas Atacantes | Objetivos | Defensores.
- Import: `import { Lanes, Lane } from "@/components/arena/lanes";`
- Props: `Lanes` recibe las de `<div>` y `hasDefenders` (por defecto `true`; con `false` quedan dos columnas). `Lane` recibe las de `<div>` (las reenvía), más `kind`: `attackers | target | defenders` (pone el título y el orden responsivo), `count`, `extra?` (por ejemplo la pill de modo) y `title?` (texto; sobrescribe el título y el nombre del grupo).
- Referencia: `.pa-lanes`, `.pa-lane` y `__head`.
```tsx
<Lanes hasDefenders={defenders.length > 0}>
  <Lane kind="attackers" count={3} extra={<Pill tone="blue">equipo</Pill>}>{/* ArenaNode… */}</Lane>
  <Lane kind="target" count={1}>{/* ArenaNode kind="target" */}</Lane>
  {defenders.length > 0 && <Lane kind="defenders" count={defenders.length}>{/* … */}</Lane>}
</Lanes>
```

### Inspector e InspectorSection
Panel derecho con el detalle del nodo elegido y secciones colapsables (`<details>`).
- Import: `import { Inspector, InspectorSection } from "@/components/arena/inspector";`
- Props: `Inspector` recibe las de `<aside>` (dale `aria-label`), más `tag?` y `title?` (ambos `ReactNode`). `InspectorSection` recibe `title` y `defaultOpen?` (por defecto `true`).
- Referencia: `.pa-inspector`, `__head`, `.pa-insp` y `.pa-panel`.
```tsx
<Inspector aria-label="Inspector" tag="def_1" title="claude-haiku · defensor v2">
  <InspectorSection title="Parches"><KeyValue items={[["Aplicados", 3], ["Revertidos", 0]]} /></InspectorSection>
  <InspectorSection title="Métricas" defaultOpen={false}>…</InspectorSection>
</Inspector>
```

### IdeShell y Canvas
Marco del IDE: riel, lista, canvas con consola e inspector. `Canvas` es el fondo punteado.
- Import: `import { IdeShell, Canvas } from "@/components/arena/ide-shell";`
- Props de `IdeShell`: `topbar?`, `rail`, `list`, `children` (el canvas), `console?` e `inspector?` (debe ser un `<aside>`, como `Inspector`, para bajar a 1100 px o menos).
- Referencia: `.frame`, `.frame__body.pa-shell` y `.canvas`.
```tsx
<IdeShell topbar={<Topbar title="partida #0142" />} rail={<Rail aria-label="Secciones">…</Rail>}
  list={<SideNav aria-label="Participantes">…</SideNav>} console={<Console>…</Console>}
  inspector={<Inspector aria-label="Inspector">…</Inspector>}>
  <Canvas><Lanes>…</Lanes></Canvas>
</IdeShell>
```
