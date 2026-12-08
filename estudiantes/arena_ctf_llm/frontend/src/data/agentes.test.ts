// The summaries of agentes.ts and the constants of lib/eventos.ts must agree with the literal
// copies of the backend files (archivos.ts).
import { ARCHIVOS } from "./archivos";
import { AGENTES } from "./agentes";
import { CASOS, ORACULO_RED } from "@/lib/eventos";

describe("agentes y archivos del backend", () => {
  it("los casos de la mesa coinciden con escenarios/casos/mesa.yaml", () => {
    for (const c of CASOS) {
      expect(ARCHIVOS["escenarios/casos/mesa.yaml"]).toContain(`- id: ${c.id}`);
      if (c.esperado) expect(ARCHIVOS["escenarios/casos/mesa.yaml"]).toContain(`esperado: '${c.esperado}'`);
    }
  });

  it("las acciones del oráculo de red están en el prompt de decidir()", () => {
    for (const a of Object.values(ORACULO_RED)) expect(ARCHIVOS["orquestador/red.py · decidir()"]).toContain(a);
  });

  it("los límites del rojo de attack-defense salen de runtime_agent.py", () => {
    const rt = ARCHIVOS["ctf_ad/runtime_agent.py"];
    expect(rt).toContain("for _ in range(20)");
    expect(rt).toContain("tokens>=10000");
    expect(rt).toContain("len(body) > 4096");
    expect(rt).toContain('"max_tokens":256');
  });

  it("cada agente LLM tiene su prompt copiado", () => {
    for (const g of AGENTES) for (const a of g.ag) if (a.tipo === "LLM") expect(ARCHIVOS[a.prompt!.ruta].length).toBeGreaterThan(50);
  });
});
