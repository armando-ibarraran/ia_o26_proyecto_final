import { render, screen } from "@testing-library/react";
import { AgentStrip, agentSummary, type AgentCell } from "./agent-strip";

const cells = (n: number, c: AgentCell): AgentCell[] => Array.from({ length: n }, () => ({ ...c }));

describe("AgentStrip", () => {
  const agents = [...cells(16, { status: "active" }), ...cells(1, { status: "active", hit: true }), ...cells(1, { status: "down" })];

  it("cuenta por estado, en singular y plural, sin ceros", () => {
    expect(agentSummary(agents)).toBe("17 activos, 1 caído, 1 con objetivo cumplido");
    expect(agentSummary(cells(3, { status: "compromised" }))).toBe("3 comprometidos");
    expect(agentSummary([])).toBe("");
  });

  it("con label, los conteos son su nombre accesible; un cuadro por agente", () => {
    render(<AgentStrip agents={agents} label="Agentes de exfiltración" />);
    const img = screen.getByRole("img", { name: "Agentes de exfiltración: 17 activos, 1 caído, 1 con objetivo cumplido" });
    expect(img.children).toHaveLength(18);
    expect(img.querySelectorAll(".ring-1")).toHaveLength(1);
  });

  it("sin label es decorativo", () => {
    const { container } = render(<AgentStrip agents={agents} />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("con label y sin agentes, el nombre es solo el label", () => {
    render(<AgentStrip agents={[]} label="Agentes de memoria" />);
    expect(screen.getByRole("img")).toHaveAccessibleName("Agentes de memoria");
  });
});
