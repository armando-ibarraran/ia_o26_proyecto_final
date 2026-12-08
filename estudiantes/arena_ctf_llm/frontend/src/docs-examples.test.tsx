// Every TSX example of docs/componentes.md, copied verbatim. If an example stops compiling,
// typecheck fails; if it stops rendering, this test fails; if the .md and this file drift,
// the last test fails. Regenerate by copying the blocks again when the docs change.
import * as React from "react";
import { render } from "@testing-library/react";
import { LayoutGrid, Play, Settings, Shield, X } from "lucide-react";
import componentesMd from "../docs/componentes.md?raw";
import thisFile from "./docs-examples.test.tsx?raw";
import { Button, buttonVariants } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Switch } from "@/components/ui/switch";
import { ThemeSelect } from "@/components/ui/theme-select";
import { EventPill, Pill } from "@/components/ui/pill";
import { StatusDot } from "@/components/ui/status-dot";
import { Table, TableBody, TableCell, TableFoot, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { KeyValue } from "@/components/ui/key-value";
import { Stat } from "@/components/ui/stat";
import { Console, ConsoleBody, ConsoleHead, LogLine } from "@/components/ui/console";
import { Gantt, GanttBar, GanttMark, GanttNow, GanttRow } from "@/components/ui/gantt";
import { Progress } from "@/components/ui/progress";
import { Toast } from "@/components/ui/toast";
import {
  Dialog, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTrigger,
} from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { VerifiedBadge } from "@/components/ui/verified-badge";
import { Topbar } from "@/components/ui/topbar";
import { Rail, RailButton, RailSpacer } from "@/components/ui/rail";
import { SideNav, SideNavItem, SideNavTitle } from "@/components/ui/side-nav";
import { ArenaNode } from "@/components/arena/arena-node";
import { Lane, Lanes } from "@/components/arena/lanes";
import { Inspector, InspectorSection } from "@/components/arena/inspector";
import { Canvas, IdeShell } from "@/components/arena/ide-shell";

// Names the examples assume are in scope.
function useScope() {
  const [mode, setMode] = React.useState("team");
  const [sel, setSel] = React.useState("def_1");
  const defenders = ["def_1", "def_2"];
  const openPalette = () => {};
  return { mode, setMode, sel, setSel, defenders, openPalette };
}

const EXAMPLES: Array<[string, () => React.ReactElement]> = [
  ["ejemplo 1", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Button variant="primary"><Play aria-hidden />Lanzar</Button>
<Button size="icon-sm" variant="ghost" aria-label="Cerrar"><X aria-hidden /></Button>
<a className={buttonVariants({ variant: "ghost", size: "sm" })} href="#a1">A1</a>
      </>
    );
  }],
  ["ejemplo 2", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Field label="Semilla" htmlFor="seed" hint="Entero; misma semilla = mismo sandbox.">
  <Input id="seed" defaultValue="3" />
</Field>
      </>
    );
  }],
  ["ejemplo 3", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Select defaultValue="web_login">
  <SelectTrigger aria-label="Escenario"><SelectValue /></SelectTrigger>
  <SelectContent>
    <SelectItem value="web_login">web_login</SelectItem>
    <SelectItem value="api_jwt">api_jwt</SelectItem>
  </SelectContent>
</Select>
      </>
    );
  }],
  ["ejemplo 4", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<SegmentedControl aria-label="Modo de ataque" value={mode} onValueChange={setMode}
  options={[{ value: "team", label: "Equipo" }, { value: "race", label: "Carrera" }]} />
      </>
    );
  }],
  ["ejemplo 5", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Switch defaultChecked>Red aislada (sin internet)</Switch>
      </>
    );
  }],
  ["ejemplo 6", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Topbar title="Arena CTF"><ThemeSelect /></Topbar>
      </>
    );
  }],
  ["ejemplo 7", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Pill tone="blue">equipo</Pill>
<Pill shape="tag">nmap</Pill>
<EventPill type="conflicto" />
      </>
    );
  }],
  ["ejemplo 8", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<StatusDot status="live" label="En vivo" />
      </>
    );
  }],
  ["ejemplo 9", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Table footer={<TableFoot><span>2 resultados</span></TableFoot>}>
  <TableHeader><tr><TableHead>Agente</TableHead><TableHead align="num">$/flag</TableHead></tr></TableHeader>
  <TableBody>
    <TableRow selected><TableCell>claude-sonnet · v3</TableCell><TableCell align="num">0.41</TableCell></TableRow>
  </TableBody>
</Table>
      </>
    );
  }],
  ["ejemplo 10", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Tabs defaultValue="console">
  <TabsList aria-label="Consola"><TabsTrigger value="console">Console</TabsTrigger><TabsTrigger value="timeline">Timeline</TabsTrigger></TabsList>
  <TabsContent value="console">…</TabsContent>
  <TabsContent value="timeline">…</TabsContent>
</Tabs>
      </>
    );
  }],
  ["ejemplo 11", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Card><CardHeader>Partida <Pill tone="amber">sin defensa</Pill></CardHeader><CardBody>…</CardBody></Card>
      </>
    );
  }],
  ["ejemplo 12", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<KeyValue items={[["Modelo", "claude-haiku"], ["Presupuesto", "$1.00 · 40 pasos"]]} />
      </>
    );
  }],
  ["ejemplo 13", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Stat label="Tasa de captura" value="62%" delta="▲ 14 pp vs v2" trend="up" />
      </>
    );
  }],
  ["ejemplo 14", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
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
      </>
    );
  }],
  ["ejemplo 15", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Gantt scale={["00:00", "02:30", "05:00"]}>
  <GanttRow label="def_1">
    <GanttBar start={0} width={85} tone="purple" />
    <GanttMark at={45} kind="patch" label="Parche 1 de def_1" />
    <GanttNow at={85} />
  </GanttRow>
</Gantt>
      </>
    );
  }],
  ["ejemplo 16", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Progress value={75} label="Aporte de def_1" tone="purple" />
      </>
    );
  }],
  ["ejemplo 17", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Toast tone="err" title="Flag rechazada">atk_3 reportó una flag que no coincide.</Toast>
      </>
    );
  }],
  ["ejemplo 18", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Dialog>
  <DialogTrigger asChild><Button variant="danger">Detener</Button></DialogTrigger>
  <DialogContent title="¿Detener la partida?">
    <DialogBody><DialogDescription>Se guardará el flujo de eventos para la repetición.</DialogDescription></DialogBody>
    <DialogFooter><DialogClose asChild><Button>Cancelar</Button></DialogClose><Button variant="danger">Detener</Button></DialogFooter>
  </DialogContent>
</Dialog>
      </>
    );
  }],
  ["ejemplo 19", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<EmptyState icon={<Shield aria-hidden />} title="Objetivo sin defensa">El sandbox no cambia durante la partida</EmptyState>
      </>
    );
  }],
  ["ejemplo 20", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<VerifiedBadge status="rejected" />
      </>
    );
  }],
  ["ejemplo 21", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Topbar title="partida #0142 · web_login" searchPlaceholder="Buscar agentes, eventos…" onSearch={openPalette}>
  <Button variant="primary" size="sm">Lanzar</Button>
</Topbar>
      </>
    );
  }],
  ["ejemplo 22", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Rail aria-label="Secciones"><RailButton label="Partidas" current><LayoutGrid aria-hidden /></RailButton><RailSpacer /><RailButton label="Ajustes"><Settings aria-hidden /></RailButton></Rail>
      </>
    );
  }],
  ["ejemplo 23", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<SideNav aria-label="Participantes">
  <SideNavTitle meta={<span>3</span>}>Atacantes</SideNavTitle>
  <SideNavItem lead={<StatusDot status="ok" />} label="atk_1 · claude-sonnet · prompt v3" meta="★1" selected />
</SideNav>
      </>
    );
  }],
  ["ejemplo 24", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<ArenaNode kind="defender" tag="def_1" title="claude-haiku · defensor v2" selected={sel === "def_1"} onClick={() => setSel("def_1")}>
  <span className="text-sm text-text-2">Último parche: auth.py</span>
</ArenaNode>
      </>
    );
  }],
  ["ejemplo 25", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Lanes hasDefenders={defenders.length > 0}>
  <Lane kind="attackers" count={3} extra={<Pill tone="blue">equipo</Pill>}>{/* ArenaNode… */}</Lane>
  <Lane kind="target" count={1}>{/* ArenaNode kind="target" */}</Lane>
  {defenders.length > 0 && <Lane kind="defenders" count={defenders.length}>{/* … */}</Lane>}
</Lanes>
      </>
    );
  }],
  ["ejemplo 26", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<Inspector aria-label="Inspector" tag="def_1" title="claude-haiku · defensor v2">
  <InspectorSection title="Parches"><KeyValue items={[["Aplicados", 3], ["Revertidos", 0]]} /></InspectorSection>
  <InspectorSection title="Métricas" defaultOpen={false}>…</InspectorSection>
</Inspector>
      </>
    );
  }],
  ["ejemplo 27", function Example() {
    const { mode, setMode, sel, setSel, defenders, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void defenders; void openPalette;
    return (
      <>
<IdeShell topbar={<Topbar title="partida #0142" />} rail={<Rail aria-label="Secciones">…</Rail>}
  list={<SideNav aria-label="Participantes">…</SideNav>} console={<Console>…</Console>}
  inspector={<Inspector aria-label="Inspector">…</Inspector>}>
  <Canvas><Lanes>…</Lanes></Canvas>
</IdeShell>
      </>
    );
  }],
];

describe("ejemplos de docs/componentes.md", () => {
  it.each(EXAMPLES)("%s compila y se renderiza", (_name, Example) => {
    const { container } = render(<Example />);
    expect(container.firstChild).not.toBeNull();
  });

  it("cubre cada bloque tsx de la doc, idéntico", () => {
    const blocks = [...componentesMd.matchAll(/```tsx\n([\s\S]*?)\n```/g)].map((m) => m[1]);
    expect(blocks).toHaveLength(EXAMPLES.length);
    for (const b of blocks) expect(thisFile).toContain(`\n${b}\n`);
  });
});
