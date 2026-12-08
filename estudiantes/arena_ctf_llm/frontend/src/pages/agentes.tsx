import * as React from "react";
import { AgentCard, SourceFold } from "@/components/arena/agent-card";
import { Canvas } from "@/components/arena/ide-shell";
import { PageHead } from "@/components/ui/page-head";
import { AGENTES } from "@/data/agentes";
import { ARCHIVOS } from "@/data/archivos";
import { Marco } from "./marco";

const Tec = ({ children }: { children: React.ReactNode }) => (
  <span className="block font-mono text-2xs text-text-3 wrap-anywhere">{children}</span>
);

export function Agentes({ ancla }: { ancla?: string }) {
  // «Ver definición →» lands here: scroll to the group or card and move the focus to it
  React.useEffect(() => {
    const x = ancla && document.getElementById(`ag-${ancla}`);
    if (!x) return;
    x.scrollIntoView({ block: "start" });
    x.focus({ preventScroll: true });
  }, [ancla]);
  return (
    <Marco>
      <Canvas>
        <PageHead title="Agentes" question="¿Quién juega y cómo está definido?"
          source="copia literal de los archivos del backend (src/data/archivos.ts) — la API aún no expone esto" />
        {AGENTES.map((G) => (
          <section key={G.k} aria-labelledby={`ag-${G.k}`} className="grid gap-3 min-w-0">
            <h2 id={`ag-${G.k}`} tabIndex={-1} className="m-0 mt-1 text-sm font-semibold text-text-2 scroll-mt-16">{G.n}</h2>
            {G.aviso && <p className="m-0 text-sm text-text-2">{G.aviso}</p>}
            <div className="grid grid-cols-2 gap-3 items-start min-w-0 max-md:grid-cols-1">
              {G.ag.map((A) => (
                <AgentCard key={A.eq} id={`ag-${G.k}-${A.eq}`} team={A.eq} name={A.n} type={A.tipo}
                  items={A.datos.map((d) => [d.k, d.tec ? <span>{d.v}<Tec>{d.tec}</Tec></span> : d.mono ? <span className="font-mono text-sm">{d.v}</span> : d.v])}>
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
              ))}
            </div>
            {G.antes && <SourceFold summary={G.antes.titulo} path={G.antes.ruta} text={ARCHIVOS[G.antes.ruta]} />}
          </section>
        ))}
      </Canvas>
    </Marco>
  );
}
