import { render, screen } from "@testing-library/react";
import { RoundCounter } from "./round-counter";

describe("RoundCounter", () => {
  it.each([
    ["live", 7, "bg-accent"],
    ["done", 20, "bg-green"],
    ["stopped", 7, "bg-red"],
  ] as const)("%s: «Ronda %i/20» con su barra", (status, round, bar) => {
    render(<RoundCounter round={round} rounds={20} status={status} />);
    expect(screen.getByText(`Ronda ${round}/20`)).toBeInTheDocument();
    const p = screen.getByRole("progressbar", { name: "Rondas jugadas" });
    expect(p).toHaveAttribute("aria-valuenow", String(round));
    expect(p).toHaveAttribute("aria-valuemax", "20");
    expect(p.firstElementChild).toHaveClass(bar);
    expect(p.firstElementChild).toHaveStyle({ width: `${(round / 20) * 100}%` });
  });

  it("con 0 rondas no produce NaN", () => {
    render(<RoundCounter round={0} rounds={0} />);
    expect(screen.getByRole("progressbar").firstElementChild).toHaveStyle({ width: "0%" });
  });
});
