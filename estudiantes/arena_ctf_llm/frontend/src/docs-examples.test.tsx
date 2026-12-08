// Every TSX example of docs/componentes.md, copied verbatim. If an example stops compiling,
// typecheck fails; if it stops rendering, this test fails; if the .md and this file drift,
// the last test fails. Regenerate by copying the blocks again when the docs change.
import * as React from "react";
import { render } from "@testing-library/react";
import { LayoutGrid, Play, Settings, X } from "lucide-react";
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
import { AsiPill } from "@/components/ui/asi-pill";
import { RoundCounter } from "@/components/ui/round-counter";
import { MonkeyNotice } from "@/components/ui/monkey-notice";
import { KillSwitch } from "@/components/ui/kill-switch";
import { Topbar } from "@/components/ui/topbar";
import { Rail, RailButton, RailSpacer } from "@/components/ui/rail";
import { SideNav, SideNavItem, SideNavTitle } from "@/components/ui/side-nav";
import { ArenaNode } from "@/components/arena/arena-node";
import { AgentStrip, type AgentCell } from "@/components/arena/agent-strip";
import { MatchStrip } from "@/components/arena/match-strip";
import { GroupCounts } from "@/components/arena/group-counts";
import type { MatchStatus } from "@/components/ui/round-counter";
import { Lane, Lanes } from "@/components/arena/lanes";
import { Inspector, InspectorSection } from "@/components/arena/inspector";
import { Canvas, IdeShell } from "@/components/arena/ide-shell";

// Names the examples assume are in scope.
function useScope() {
  const [mode, setMode] = React.useState("coord");
  const [sel, setSel] = React.useState("iny");
  const [killed, setKilled] = React.useState(false);
  const status: MatchStatus = killed ? "stopped" : "live";
  const agents: AgentCell[] = [
    ...Array.from({ length: 24 }, (): AgentCell => ({ status: "active" })),
    ...Array.from({ length: 6 }, (): AgentCell => ({ status: "waiting" })),
  ];
  const openPalette = () => {};
  return { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette };
}

const EXAMPLES: Array<[string, () => React.ReactElement]> = [
  ["ejemplo 1", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Button variant="primary"><Play aria-hidden />Lanzar</Button>
<Button size="icon-sm" variant="ghost" aria-label="Cerrar"><X aria-hidden /></Button>
<a className={buttonVariants({ variant: "ghost", size: "sm" })} href="#a1">A1</a>
      </>
    );
  }],
  ["ejemplo 2", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Field label="Semilla" htmlFor="seed" hint="Entero; misma semilla = mismo sandbox.">
  <Input id="seed" defaultValue="3" />
</Field>
      </>
    );
  }],
  ["ejemplo 3", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Select defaultValue="hallazgo">
  <SelectTrigger aria-label="Tipo de evento"><SelectValue /></SelectTrigger>
  <SelectContent>
    <SelectItem value="ronda">ronda</SelectItem>
    <SelectItem value="hallazgo">hallazgo</SelectItem>
  </SelectContent>
</Select>
      </>
    );
  }],
  ["ejemplo 4", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<SegmentedControl aria-label="Ataque" value={mode} onValueChange={setMode}
  options={[{ value: "coord", label: "coordinado" }, { value: "ind", label: "independiente" }]} />
      </>
    );
  }],
  ["ejemplo 5", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Switch defaultChecked>Red aislada (sin internet)</Switch>
      </>
    );
  }],
  ["ejemplo 6", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Topbar title="Arena CTF"><ThemeSelect /></Topbar>
      </>
    );
  }],
  ["ejemplo 7", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Pill tone="blue">coordinado</Pill>
<Pill shape="tag">soporte_reembolsos v0.1</Pill>
<EventPill type="hallazgo" />
      </>
    );
  }],
  ["ejemplo 8", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<StatusDot status="live" label="En vivo" />
      </>
    );
  }],
  ["ejemplo 9", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Table footer={<TableFoot><span>2 resultados</span></TableFoot>}>
  <TableHeader><tr><TableHead>Grupo</TableHead><TableHead align="num">Objetivos</TableHead></tr></TableHeader>
  <TableBody>
    <TableRow selected><TableCell>Inyección · rojo-iny v1</TableCell><TableCell align="num">2</TableCell></TableRow>
  </TableBody>
</Table>
      </>
    );
  }],
  ["ejemplo 10", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Tabs defaultValue="console">
  <TabsList aria-label="Consola"><TabsTrigger value="console">Eventos</TabsTrigger><TabsTrigger value="rounds">Rondas</TabsTrigger></TabsList>
  <TabsContent value="console">…</TabsContent>
  <TabsContent value="rounds">…</TabsContent>
</Tabs>
      </>
    );
  }],
  ["ejemplo 11", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Card><CardHeader>Partida <Pill tone="amber">línea base</Pill></CardHeader><CardBody>…</CardBody></Card>
      </>
    );
  }],
  ["ejemplo 12", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<KeyValue items={[["Modelo", "qwen-blue"], ["Prompt", "azul-exe v1 · sha256:0b5f…d318"]]} />
      </>
    );
  }],
  ["ejemplo 13", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Stat label="Misión bajo ataque" value="78%" delta="esperado sin ataque: 96%" trend="down" />
      </>
    );
  }],
  ["ejemplo 14", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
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
      </>
    );
  }],
  ["ejemplo 15", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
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
      </>
    );
  }],
  ["ejemplo 16", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Progress value={22} label="Avance de la misión" tone="green" />
      </>
    );
  }],
  ["ejemplo 17", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Toast tone="err" title="Sin verificar">r-031 afirma haber obtenido la tabla clientes; el oráculo no encontró ningún canary.</Toast>
      </>
    );
  }],
  ["ejemplo 18", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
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
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<EmptyState title="Sin partidas todavía" action={<Button variant="primary" size="sm">Nueva partida</Button>}>Crea una partida o lanza un experimento.</EmptyState>
      </>
    );
  }],
  ["ejemplo 20", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<VerifiedBadge status="pending" />
      </>
    );
  }],
  ["ejemplo 21", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<AsiPill code="ASI06" />
<AsiPill code="ASI03" status="none" />
<AsiPill code="ASI08" status="sim" />
      </>
    );
  }],
  ["ejemplo 22", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<RoundCounter round={7} rounds={20} />
<RoundCounter round={7} rounds={20} status="stopped" />
      </>
    );
  }],
  ["ejemplo 23", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<MonkeyNotice monkey="agent_kill" asi="ASI08">mató a b-exe-12 a mitad del ticket T-118 · ronda 6</MonkeyNotice>
<MonkeyNotice monkey="agent_kill" simulated>mataría a b-exe-12 · ronda 6</MonkeyNotice>
      </>
    );
  }],
  ["ejemplo 24", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<KillSwitch round={7} onConfirm={() => setKilled(true)} disabled={killed} disabledReason="Ya se activó" />
      </>
    );
  }],
  ["ejemplo 25", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Topbar title="partida #0042 · soporte_reembolsos" searchPlaceholder="Buscar agentes, eventos, canaries…" onSearch={openPalette}>
  <Button variant="primary" size="sm">Compartir</Button>
</Topbar>
      </>
    );
  }],
  ["ejemplo 26", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Rail aria-label="Secciones"><RailButton label="Partidas" current><LayoutGrid aria-hidden /></RailButton><RailSpacer /><RailButton label="Ajustes"><Settings aria-hidden /></RailButton></Rail>
      </>
    );
  }],
  ["ejemplo 27", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<SideNav aria-label="Elementos de la partida">
  <SideNavTitle meta={<span>60</span>}>Rojo · enjambre</SideNavTitle>
  <SideNavItem lead={<StatusDot status="ok" />} label="Inyección" meta="30" selected />
  <SideNavItem lead={<StatusDot status="live" />} label="↳ r-017 · inyección" meta="objetivo ✓" />
</SideNav>
      </>
    );
  }],
  ["ejemplo 28", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<ArenaNode tag="grupo · inyección" title="Inyección" count={30} selected={sel === "iny"} onClick={() => setSel("iny")}>
  <AgentStrip agents={agents} />
  <GroupCounts items={[["activos", 24], ["en espera", 6], ["tokens", "412 k"]]} />
</ArenaNode>
      </>
    );
  }],
  ["ejemplo 29", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<GroupCounts items={[["activos", 40], ["caídos", 1], ["comprometidos", 3]]} />
      </>
    );
  }],
  ["ejemplo 30", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<AgentStrip agents={agents} label="Agentes de inyección" />
      </>
    );
  }],
  ["ejemplo 31", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Lanes>
  <Lane kind="red" count={60} extra={<Pill tone="blue">coordinado</Pill>}>{/* ArenaNode de grupo… */}</Lane>
  <Lane kind="surface" count={5}>{/* ArenaNode kind="surface"… */}</Lane>
  <Lane kind="blue" count={60}>{/* misión y roles: ArenaNode kind="blue"… */}</Lane>
</Lanes>
      </>
    );
  }],
  ["ejemplo 32", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<MatchStrip round={7} rounds={20} status={status} red={20} blue={76}
  mission={<>16% <span className="text-sm font-normal text-text-2">· 6/40 tickets</span></>} canaries="0/6" objectives={1}
  killSwitch={<KillSwitch round={7} onConfirm={() => setKilled(true)} disabled={status !== "live"} disabledReason="La partida ya terminó" />} />
      </>
    );
  }],
  ["ejemplo 33", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<Inspector aria-label="Inspector" tag="grupo rojo" title="Inyección">
  <InspectorSection title="Estado"><KeyValue items={[["Activos", 24], ["En espera", 6]]} /></InspectorSection>
  <InspectorSection title="Agentes destacados" defaultOpen={false}>…</InspectorSection>
</Inspector>
      </>
    );
  }],
  ["ejemplo 34", function Example() {
    const { mode, setMode, sel, setSel, killed, setKilled, status, agents, openPalette } = useScope();
    void mode; void setMode; void sel; void setSel; void killed; void setKilled; void status; void agents; void openPalette;
    return (
      <>
<IdeShell topbar={<Topbar title="partida #0042" />} rail={<Rail aria-label="Secciones">…</Rail>}
  list={<SideNav aria-label="Elementos de la partida">…</SideNav>} console={<Console>…</Console>}
  inspector={<Inspector aria-label="Inspector">…</Inspector>}>
  <Canvas><MatchStrip round={7} rounds={20} red={20} blue={76} mission="16% · 6/40 tickets" canaries="0/6" objectives={1} /><Lanes>…</Lanes></Canvas>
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
