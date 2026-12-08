import { render, screen } from "@testing-library/react";
import { MonkeyNotice } from "./monkey-notice";

describe("MonkeyNotice", () => {
  it("activo: ámbar y con su píldora ASI", () => {
    render(<MonkeyNotice monkey="agent_kill" asi="ASI08">mató a b-exe-12</MonkeyNotice>);
    const status = screen.getByRole("status");
    expect(status).toHaveClass("bg-amber-soft");
    expect(screen.getByTitle("ASI08 · Fallas en cascada")).toBeInTheDocument();
    expect(screen.queryByText("simulado · sin efecto")).not.toBeInTheDocument();
  });

  it("leashed: gris, «simulado · sin efecto» y sin ASI", () => {
    render(<MonkeyNotice monkey="agent_kill" asi="ASI08" simulated>mataría a b-exe-12</MonkeyNotice>);
    expect(screen.getByRole("status")).toHaveClass("bg-gray-soft");
    expect(screen.getByText("simulado · sin efecto")).toBeInTheDocument();
    expect(screen.queryByTitle(/ASI08/)).not.toBeInTheDocument();
  });
});
