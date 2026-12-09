import { render, screen, within } from "@testing-library/react";
import { AGENTES } from "@/data/agentes";
import { Agentes } from "./agentes";

afterEach(() => vi.unstubAllGlobals());
const panel = (datos: unknown) => vi.stubGlobal("fetch", () => Promise.resolve(new Response(JSON.stringify(datos))));
const agente = (equipo: "rojo" | "azul", limites: Record<string, unknown>) =>
  ({ equipo, rol: "x", tipo: "llm", modelo: null, parametros: {}, limites, prompt: null, fuente: "f" });

describe("Agentes", () => {
  it("sin panel: encabeza cada tipo de partida y resume cada agente en su ancla", async () => {
    vi.stubGlobal("fetch", () => Promise.reject(new TypeError("sin red")));
    render(<Agentes />);
    await screen.findByText("copia estática");
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual(AGENTES.map((g) => g.n));
    expect(document.getElementById("ag-ad")?.tagName).toBe("H2");
    expect(screen.getAllByText("Qué hace")).toHaveLength(AGENTES.flatMap((g) => g.ag).length);
    expect(within(document.getElementById("ag-mesa-azul")!).getByText("Qué hace")).toBeInTheDocument();
  });

  it("con panel: dos variantes del mismo equipo llevan un solo resumen", async () => {
    panel([
      { nombre: "1v1_basico", agentes: [agente("rojo", { emisores: 1 })] },
      { nombre: "3v1_enjambre", agentes: [agente("rojo", { emisores: 3 })] },
    ]);
    render(<Agentes />);
    await screen.findByText("1 emisor");
    expect(screen.getByText("3 emisores")).toBeInTheDocument();
    expect(screen.getAllByText("Qué hace")).toHaveLength(1);
    expect(within(document.getElementById("ag-mesa-rojo")!).getByText("Qué hace")).toBeInTheDocument();
  });
});
