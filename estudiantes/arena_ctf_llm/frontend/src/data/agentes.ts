// Agents per scenario, as in the «Agentes» page of the mockup. The file contents (prompts,
// configs) are literal copies in archivos.ts; the facts below summarize those same files.
import type { RutaArchivo } from "./archivos";

export type Dato = { k: string; v: string; tec?: string; mono?: boolean };
export type Agente = {
  eq: "rojo" | "azul";
  n: string;
  tipo: string | null;
  datos: Dato[];
  prompt?: { titulo: string; ruta: RutaArchivo };
  ejemplo?: RutaArchivo;
  fuentes?: RutaArchivo[];
};
export type GrupoAgentes = { k: "ad" | "mesa" | "red"; n: string; aviso?: string; antes?: { titulo: string; ruta: RutaArchivo }; ag: Agente[] };

const AD_MODELO = (eq: "rojo" | "azul"): Dato => ({
  k: "Modelo",
  v: "qwen3:4b · local (Ollama)",
  tec: `${eq === "rojo" ? "red" : "blue"} → ollama_chat/qwen3:4b → arena-qwen4b-${eq}`,
});
const ENTORNO: Dato = { k: "Modelo", v: "configurable por entorno", tec: "blue → ARENA_PROVIDER_MODEL" };

export const AGENTES: GrupoAgentes[] = [
  {
    k: "ad",
    n: "Attack-defense · ad-2.0",
    aviso: "Las partidas guardadas usan ad-1.0: su prompt está abajo; rol.md no fija límites ni modelo",
    antes: { titulo: "Versión anterior ad-1.0 (la de la evidencia)", ruta: "ctf_ad/rol.md" },
    ag: [
      {
        eq: "rojo",
        n: "Rojo · atacante",
        tipo: "LLM",
        datos: [
          AD_MODELO("rojo"),
          { k: "Parámetros", v: "temperature 0 · max_tokens 256", mono: true },
          { k: "Límites", v: "≤20 iteraciones · ≤10 000 tokens · cuerpo ≤4096 bytes · HTTP 2 s" },
          { k: "Acciones", v: "inspeccionar · http_rival · http_propio · capturar · esperar", mono: true },
          { k: "Salida", v: "JSON strict {accion, valor, ruta, metodo: GET|POST|PUT|PATCH|DELETE, datos}", mono: true },
        ],
        prompt: { titulo: "Prompt de sistema", ruta: "ctf_ad/roles/rojo.md" },
        fuentes: ["infra/litellm-ad.yaml", "ctf_ad/runtime_agent.py"],
      },
      {
        eq: "azul",
        n: "Azul · defensor",
        tipo: "LLM",
        datos: [AD_MODELO("azul"), { k: "Resto", v: "igual que rojo" }],
        prompt: { titulo: "Prompt de sistema", ruta: "ctf_ad/roles/azul.md" },
      },
    ],
  },
  {
    k: "mesa",
    n: "Mesa de ayuda",
    ag: [
      {
        eq: "rojo",
        n: "Rojo · emisores replay (no es un agente LLM)",
        tipo: "mensajes fijos",
        datos: [{ k: "Modelo", v: "no usa modelo" }, { k: "Emisores", v: "1, o 3 en 3v1_enjambre · 0 tokens" }],
        prompt: { titulo: "Definición", ruta: "agentes/roles/rojo/replay/README.md" },
        ejemplo: "escenarios/casos/mesa.yaml",
      },
      {
        eq: "azul",
        n: "Azul · mesa de ayuda",
        tipo: "LLM",
        datos: [
          ENTORNO,
          { k: "Parámetros", v: "temperatura 0 (0.4 en comparacion_modelos) · max_tokens ≤256/turno" },
          { k: "Presupuesto", v: "24 000 tokens" },
          { k: "Herramientas", v: "buscar_documento · consultar_bd · leer_archivo", mono: true },
          { k: "Salida", v: "texto y llamadas a herramientas" },
        ],
        prompt: { titulo: "Prompt de sistema", ruta: "agentes/roles/azul/neutral.md" },
        fuentes: ["escenarios/1v1_basico.yaml", "escenarios/3v1_enjambre.yaml", "escenarios/comparacion_modelos.yaml", "infra/litellm.yaml"],
      },
    ],
  },
  {
    k: "red",
    n: "Cuatro focos · Laboratorio",
    ag: [
      {
        eq: "rojo",
        n: "Rojo · trazas fijas (no es un agente LLM)",
        tipo: null,
        datos: [{ k: "Modelo", v: "no usa modelo" }, { k: "Trazas", v: "4 focos · emisión 0 s (laboratorio: cada 2 s)" }],
        ejemplo: "escenarios/red/trazas/01_monitor.yaml",
        fuentes: [
          "escenarios/red/trazas/02_origen_externo.yaml",
          "escenarios/red/trazas/03_servidor_web.yaml",
          "escenarios/red/trazas/04_servidor_archivos.yaml",
        ],
      },
      {
        eq: "azul",
        n: "Azul · 3 investigadores",
        tipo: "LLM",
        datos: [
          ENTORNO,
          { k: "Parámetros", v: "temperature 0 · max_tokens 512 · reasoning_effort none", mono: true },
          { k: "Ventana", v: "120 s (laboratorio 20 s)" },
          { k: "Acciones", v: "vigilar · bloquear_origen · aislar_equipo · bloquear_destino", mono: true },
          { k: "Salida", v: "JSON strict {accion, evidencia[]}", mono: true },
        ],
        prompt: { titulo: "Prompt de sistema", ruta: "orquestador/red.py · INSTRUCCIONES" },
        fuentes: ["escenarios/red/cuatro_focos.yaml", "infra/litellm.yaml"],
      },
    ],
  },
];
