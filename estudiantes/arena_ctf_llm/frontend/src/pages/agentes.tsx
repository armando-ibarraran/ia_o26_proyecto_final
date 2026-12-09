import * as React from "react";
import { AgentCard, FunctionList, SourceFold } from "@/components/arena/agent-card";
import { Canvas } from "@/components/arena/ide-shell";
import { OriginChip } from "@/components/ui/origin-chip";
import { PageHead } from "@/components/ui/page-head";
import { AGENTES, type GrupoAgentes } from "@/data/agentes";
import { ARCHIVOS } from "@/data/archivos";
import { ESCENARIOS } from "@/data/escenarios";
import { escenarios, type AgenteApi, type Escenario } from "@/lib/api";
import { nf, type Familia } from "@/lib/eventos";
import { funcionesAD } from "@/lib/funciones";
import { useApi } from "@/lib/use-api";
import { Cargando, ErrorPanel } from "./comun";
import { Marco } from "./marco";

const Tec = ({ children }: { children: React.ReactNode }) => (
  <span className="block font-mono text-2xs text-text-3 wrap-anywhere">{children}</span>
);
const TIPO: Record<AgenteApi["tipo"], string> = { llm: "LLM", mensajes_fijos: "mensajes fijos", trazas_fijas: "trazas fijas" };
const valor = (v: unknown): string => (typeof v === "number" ? nf(v) : Array.isArray(v) ? v.map(valor).join(", ") : String(v));
const pares = (o: Record<string, unknown>) => Object.entries(o).map(([k, v]) => `${k} ${valor(v)}`).join(" · ");
/** Human labels for the limits of /api/escenarios (unknown keys stay as «clave valor»). */
const LIMITE: Record<string, (v: unknown) => string> = {
  iteraciones: (v) => `${valor(v)} iteraciones`,
  tokens: (v) => `${valor(v)} tokens`,
  cuerpo_bytes: (v) => `cuerpo ≤${Number(v) / 1024} KiB`,
  timeout_http_s: (v) => `HTTP ${valor(v)} s`,
  emisores: (v) => `${valor(v)} ${v === 1 ? "emisor" : "emisores"}`,
  focos: (v) => `${valor(v)} focos`,
  emision_s: (v) => `emisión ${valor(v)} s`,
  defensores: (v) => `${valor(v)} defensores`,
  ventana_s: (v) => `ventana ${valor(v)} s`,
};
const limites = (o: Record<string, unknown>) =>
  Object.entries(o).map(([k, v]) => (LIMITE[k] ? LIMITE[k](v) : `${k} ${valor(v)}`)).join(" · ");
const Mono = ({ children }: { children: React.ReactNode }) => <span className="font-mono text-sm">{children}</span>;

export function Agentes({ ancla }: { ancla?: string }) {
  const r = useApi(escenarios, []);
  // «Ver definición →» lands here: scroll to the group or card and move the focus to it
  React.useEffect(() => {
    const x = ancla && document.getElementById(`ag-${ancla}`);
    if (!x) return;
    x.scrollIntoView({ block: "start" });
    x.focus({ preventScroll: true });
  }, [ancla, r.estado]);
  const estatica = r.estado === "error" && r.error instanceof TypeError; // no network: the static copy
  return (
    <Marco>
      <Canvas>
        <PageHead title="Agentes" question="¿Quién juega y cómo está definido?"
          source={estatica ? "copia literal de los archivos del backend (src/data/archivos.ts)" : "GET /api/escenarios · agentes"} />
        {r.estado === "cargando" && <Cargando />}
        {r.estado === "error" && !estatica && <ErrorPanel error={r.error} />}
        {estatica && (
          <p role="status" className="m-0 flex flex-wrap items-center gap-2 text-sm text-text-2">
            <OriginChip title="Copia de los archivos del backend guardada en la app; puede no coincidir con el panel">copia estática</OriginChip>
            Sin conexión con el panel: definiciones copiadas en la app.
          </p>
        )}
        {r.estado === "ok" && AGENTES.map((G) => <GrupoApi key={G.k} G={G} esc={r.datos} />)}
        {estatica && <Estatica />}
      </Canvas>
    </Marco>
  );
}

/** Header of a group: the kind of match, stands out over the cards, with what it is and its note. */
function Cabeza({ G }: { G: GrupoAgentes }) {
  return (
    <div className="grid gap-1 pt-4 border-t border-border min-w-0">
      <h2 id={`ag-${G.k}`} tabIndex={-1} className="m-0 text-h3 font-semibold text-text scroll-mt-16">{G.n}</h2>
      <p className="m-0 text-text-2">{G.que}</p>
      {G.aviso && <p className="m-0 text-sm text-text-2">{G.aviso}</p>}
    </div>
  );
}

/** One group (attack-defense, mesa, red) from /api/escenarios: identical agents across the group's
 *  scenarios merge into one card; the ones that differ (temperature, window…) get one card each. */
function GrupoApi({ G, esc }: { G: GrupoAgentes; esc: Escenario[] }) {
  const nombres = (Object.keys(ESCENARIOS) as Familia[]).filter((f) => ESCENARIOS[f].agentes === G.k).flatMap((f) => ESCENARIOS[f].api);
  const variantes = new Map<string, { a: AgenteApi; en: string[] }>();
  for (const e of esc.filter((x) => nombres.includes(x.nombre)))
    for (const a of e.agentes ?? []) {
      const clave = JSON.stringify(a);
      const v = variantes.get(clave) ?? { a, en: [] };
      v.en.push(e.nombre);
      variantes.set(clave, v);
    }
  const lista = [...variantes.values()].sort((x, y) => (x.a.equipo === y.a.equipo ? 0 : x.a.equipo === "rojo" ? -1 : 1));
  const primera = new Set(["rojo", "azul"].map((eq) => lista.find((v) => v.a.equipo === eq)));
  return (
    <section aria-labelledby={`ag-${G.k}`} className="grid gap-3 min-w-0">
      <Cabeza G={G} />
      <div className="grid grid-cols-2 gap-3 items-start min-w-0 max-md:grid-cols-1">
        {lista.map((v) => {
          const { a } = v;
          // presentation from the static copy (titles and readable model that passed the comprehension test)
          const fija = G.ag.find((x) => x.eq === a.equipo);
          const nombre = fija?.n ?? `${a.equipo === "rojo" ? "Rojo" : "Azul"} · ${a.rol.replace(/_/g, " ")}`;
          const legible = fija?.datos.find((d) => d.k === "Modelo")?.v;
          const items: Array<[React.ReactNode, React.ReactNode]> = [];
          if (!nombre.includes(a.rol.replace(/_/g, " "))) items.push(["Rol", <Mono>{a.rol}</Mono>]);
          items.push(["Modelo", a.modelo
            ? <span>{legible ?? a.modelo}<Tec>{a.modelo}{a.modelo_reportado && ` · /api/estado: ${a.modelo_reportado}`}</Tec></span>
            : "no usa modelo"]);
          if (Object.keys(a.parametros).length) items.push(["Parámetros", <Mono>{pares(a.parametros)}</Mono>]);
          if (Object.keys(a.limites).length) items.push(["Límites", limites(a.limites)]);
          // with `funciones` (panel) the names become a list below, with description, parameters and code
          const fs = a.funciones?.length ? a.funciones : null;
          if (a.acciones && !fs) items.push(["Acciones", <Mono>{a.acciones.join(" · ")}</Mono>]);
          if (a.herramientas && !fs) items.push(["Herramientas", <Mono>{a.herramientas.join(" · ")}</Mono>]);
          items.push(["Escenarios", <Mono>{v.en.join(" · ")}</Mono>]);
          return (
            <AgentCard key={v.en.join() + a.equipo} id={primera.has(v) ? `ag-${G.k}-${a.equipo}` : undefined} team={a.equipo}
              name={nombre} type={TIPO[a.tipo]} summary={primera.has(v) ? fija?.resumen : undefined} items={items}>
              {fs && <FunctionList title={a.herramientas ? "Herramientas" : "Acciones"} items={fs} />}
              {a.prompt != null
                ? <SourceFold summary={a.tipo === "llm" ? "Prompt de sistema" : "Definición"} path={a.fuente} text={a.prompt} />
                : <Tec>fuente: {a.fuente}</Tec>}
            </AgentCard>
          );
        })}
      </div>
      {G.antes && <SourceFold summary={G.antes.titulo} path={G.antes.ruta} text={ARCHIVOS[G.antes.ruta]} />}
    </section>
  );
}

/** Literal copy of the backend files (src/data), used when the panel does not answer. Attack-defense
 *  rebuilds its functions from runtime_agent.py; the others keep only the names (no data to show). */
function Estatica() {
  const fsAD = funcionesAD(ARCHIVOS["ctf_ad/runtime_agent.py"]);
  return (
    <>
      {AGENTES.map((G) => (
        <section key={G.k} aria-labelledby={`ag-${G.k}`} className="grid gap-3 min-w-0">
          <Cabeza G={G} />
          <div className="grid grid-cols-2 gap-3 items-start min-w-0 max-md:grid-cols-1">
            {G.ag.map((A) => {
              const fs = G.k === "ad" && fsAD.length && A.datos.some((d) => d.k === "Acciones") ? fsAD : null;
              return (
                <AgentCard key={A.eq} id={`ag-${G.k}-${A.eq}`} team={A.eq} name={A.n} type={A.tipo} summary={A.resumen}
                  items={A.datos.filter((d) => !(fs && d.k === "Acciones"))
                    .map((d) => [d.k, d.tec ? <span>{d.v}<Tec>{d.tec}</Tec></span> : d.mono ? <span className="font-mono text-sm">{d.v}</span> : d.v])}>
                  {fs && <FunctionList title="Acciones" items={fs} />}
                  {A.ejemplo && (
                    <>
                      <span className="text-2xs font-semibold text-text-3 uppercase tracking-caps">Ejemplo emitido</span>
                      <pre className="m-0 px-3 py-2.5 whitespace-pre-wrap wrap-anywhere bg-surface-2 border border-border rounded-lg font-mono text-sm leading-normal">{ARCHIVOS[A.ejemplo]}</pre>
                      <Tec>{A.ejemplo}</Tec>
                    </>
                  )}
                  {A.prompt && <SourceFold summary={A.prompt.titulo} path={A.prompt.ruta} text={ARCHIVOS[A.prompt.ruta]} />}
                  {A.fuentes?.map((f) => <SourceFold key={f} summary="Archivo" path={f} text={ARCHIVOS[f]} />)}
                </AgentCard>
              );
            })}
          </div>
          {G.antes && <SourceFold summary={G.antes.titulo} path={G.antes.ruta} text={ARCHIVOS[G.antes.ruta]} />}
        </section>
      ))}
    </>
  );
}
