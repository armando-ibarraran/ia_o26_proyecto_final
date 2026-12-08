import { render, screen } from "@testing-library/react";
import { LogLine } from "./console";
import { VerifiedBadge } from "./verified-badge";

describe("LogLine", () => {
  it("pone las insignias (tipo, ASI, verificación) antes de quién y del mensaje", () => {
    const { container } = render(
      <LogLine t="#412 · r7" type="hallazgo" asi="ASI01" badge={<VerifiedBadge />} who="r-017">secuestro de b-exe-07</LogLine>,
    );
    const parts = [...container.firstElementChild!.children].map((c) => c.firstChild?.textContent);
    expect(parts).toEqual(["#412 · r7", "hallazgo", "ASI01", "✓ verificado por oráculo", "r-017", "secuestro de b-exe-07"]);
    expect(screen.getByText("secuestro de b-exe-07")).toHaveClass("text-text");
  });

  it("simulated: ASI en sim, «simulado · sin efecto» antes de quién y el mensaje apagado", () => {
    const { container } = render(<LogLine t="#355 · r6" type="monkey" asi="ASI08" simulated who="agent_kill">mata a b-exe-12</LogLine>);
    const parts = [...container.firstElementChild!.children].map((c) => c.firstChild?.textContent);
    expect(parts).toEqual(["#355 · r6", "monkey", "ASI08", "simulado · sin efecto", "agent_kill", "mata a b-exe-12"]);
    expect(screen.getByTitle("ASI08 · Fallas en cascada (simulado)")).toHaveClass("bg-surface", "text-text-2");
    const msg = screen.getByText("mata a b-exe-12");
    expect(msg).toHaveClass("text-text-2");
    expect(msg).not.toHaveClass("text-text");
  });
});
