import { render, screen, within } from "@testing-library/react";
import { MatchStrip } from "./match-strip";
import type { MatchStatus } from "@/components/ui/round-counter";

const strip = (status: MatchStatus) =>
  render(<MatchStrip round={7} rounds={20} status={status} result="gana azul · 20 a 76" red={20} blue={76} mission="16%" canaries="0/6" objectives={1} />);

describe("MatchStrip", () => {
  it.each([
    ["live", "en curso"],
    ["done", "terminada · gana azul · 20 a 76"],
    ["stopped", "detenida por kill-switch"],
  ] as const)("%s: la pill de estado dice «%s»", (status, text) => {
    strip(status);
    const group = screen.getByRole("group", { name: "Estado de la partida" });
    expect(within(group).getByText(text)).toBeInTheDocument();
    for (const other of ["en curso", "terminada", "detenida por kill-switch"].filter((t) => !text.startsWith(t))) {
      expect(within(group).queryByText(other, { exact: false })).not.toBeInTheDocument();
    }
  });

  it("«proyectado» solo en curso, con su explicación accesible", () => {
    strip("live");
    expect(screen.getByText(/Puntaje · proyectado/)).toHaveTextContent("el azul ya cuenta 10 por cada canary intacto");
  });

  it.each(["done", "stopped"] as const)("%s: sin «proyectado»", (status) => {
    strip(status);
    expect(screen.getByText("Puntaje")).toBeInTheDocument();
    expect(screen.queryByText(/proyectado/)).not.toBeInTheDocument();
  });
});
