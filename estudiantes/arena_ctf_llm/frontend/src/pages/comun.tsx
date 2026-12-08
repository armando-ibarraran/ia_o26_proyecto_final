// Small pieces shared by the pages: navigation by URL hash, glossary terms, notices and states.
import * as React from "react";
import { AlertCircle } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { OriginChip } from "@/components/ui/origin-chip";
import { Pill } from "@/components/ui/pill";
import { AVISO_RESPALDO } from "@/lib/api";
import type { Familia, Puntajes, Reporte } from "@/lib/eventos";

export type Pagina = "partidas" | "partida" | "escenarios" | "agentes" | "sandbox";
export type Ruta = { pagina: Pagina; id?: string; tab?: "repeticion" | "resultado"; ancla?: string; filtro?: Familia };

/** #/partidas[?e=ad] · #/partidas/<id>[/resultado] · #/escenarios · #/agentes[/<ancla>] · #/sandbox */
export function leerRuta(hash: string): Ruta {
  const [camino, query = ""] = hash.replace(/^#\/?/, "").split("?");
  const [p, a, b] = camino.split("/");
  if (p === "partidas" && a) return { pagina: "partida", id: a, tab: b === "resultado" ? "resultado" : "repeticion" };
  if (p === "escenarios" || p === "sandbox") return { pagina: p };
  if (p === "agentes") return { pagina: "agentes", ancla: a };
  const e = new URLSearchParams(query).get("e");
  return { pagina: "partidas", filtro: e === "ad" || e === "mesa" || e === "focos" || e === "lab" ? e : undefined };
}

export function hrefDe(r: Ruta): string {
  if (r.pagina === "partida") return `#/partidas/${r.id}${r.tab === "resultado" ? "/resultado" : ""}`;
  if (r.pagina === "agentes") return `#/agentes${r.ancla ? `/${r.ancla}` : ""}`;
  if (r.pagina === "partidas") return `#/partidas${r.filtro ? `?e=${r.filtro}` : ""}`;
  return `#/${r.pagina}`;
}

export const ir = (r: Ruta) => {
  window.location.hash = hrefDe(r);
};

export function useRuta(): Ruta {
  const [hash, setHash] = React.useState(() => window.location.hash);
  React.useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return React.useMemo(() => leerRuta(hash), [hash]);
}

const GLOS = {
  SLA: "acuerdo de servicio: 1 punto por cada prueba de disponibilidad superada",
  checker: "prueba automática que cada 2 s comprueba si el servicio responde",
  SSE: "Server-Sent Events: streaming de eventos del servidor al navegador",
  ASI: "riesgo del OWASP Top 10 para aplicaciones agénticas",
  trazas: "tráfico fijo que manda el rojo, igual en cada partida",
  focos: "los cuatro incidentes que investiga el azul",
  tok: "tokens del modelo de lenguaje",
  cadena: "cada evento guarda el SHA-256 del anterior; si alguien lo cambia, la cadena se rompe",
} as const;

/** Glossary term: an <abbr> whose title explains it. */
export const Term = ({ t, children }: { t: keyof typeof GLOS; children?: React.ReactNode }) => <abbr title={GLOS[t]}>{children ?? t}</abbr>;

export const corto = (id: string) => id.slice(0, 8);

/** Warning (amber) when the panel did not answer and the page shows the saved evidence. */
export function AvisoRespaldo() {
  return (
    <div role="status" className="flex flex-wrap items-center gap-2 px-2.5 py-1.5 border-l-3 border-amber rounded-ctl bg-amber-soft text-amber-ink text-sm min-w-0">
      <OriginChip title="Datos de evidencia/ copiados en la app">evidencia</OriginChip>
      {AVISO_RESPALDO}
    </div>
  );
}

export const Cargando = () => <p role="status" className="m-0 text-sm text-text-2">Cargando…</p>;

export function ErrorPanel({ error }: { error: Error }) {
  const red = error instanceof TypeError;
  return (
    <EmptyState icon={<AlertCircle aria-hidden />} title={red ? "Sin conexión con el panel" : "El panel respondió con un error"}>
      {red ? "No se pudo leer el panel; revisa que esté corriendo y que su CORS acepte este origen." : error.message}
    </EmptyState>
  );
}

export function Ganador({ r }: { r: Pick<Reporte, "ganador"> }) {
  if (r.ganador === "empate") return <Pill>empate</Pill>;
  return <Pill tone={r.ganador === "rojo" ? "red" : "blue"}>gana {r.ganador}</Pill>;
}

export const Marcador = ({ p }: { p: Puntajes }) => (
  <span>
    <span className="text-red-ink">Rojo {p.rojo}</span> · <span className="text-accent-ink">Azul {p.azul}</span>
  </span>
);
