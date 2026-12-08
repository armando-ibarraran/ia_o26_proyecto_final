import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { KillSwitch } from "./kill-switch";

describe("KillSwitch", () => {
  it("abre con el teclado, atrapa el foco y Escape devuelve el foco sin detener", async () => {
    const onConfirm = vi.fn();
    render(<KillSwitch round={7} onConfirm={onConfirm} />);
    const trigger = screen.getByRole("button", { name: "Kill-switch" });
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    const dialog = screen.getByRole("dialog", { name: "¿Activar el kill-switch en la ronda 7?" });
    expect(dialog).toHaveTextContent("al cierre de la ronda 7.");
    for (let i = 0; i < 4; i++) {
      await userEvent.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it("«Detener partida» confirma y cierra", async () => {
    const onConfirm = vi.fn();
    render(<KillSwitch onConfirm={onConfirm} />);
    await userEvent.click(screen.getByRole("button", { name: "Kill-switch" }));
    expect(screen.getByRole("dialog", { name: "¿Activar el kill-switch?" })).toHaveTextContent("ronda actual");
    await userEvent.click(screen.getByRole("button", { name: "Detener partida" }));
    expect(onConfirm).toHaveBeenCalledOnce();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("deshabilitado: sigue enfocable, dice por qué y no abre", async () => {
    render(<KillSwitch onConfirm={() => {}} disabled disabledReason="La partida ya terminó" />);
    const trigger = screen.getByRole("button", { name: "Kill-switch" });
    expect(trigger).toHaveAttribute("aria-disabled", "true");
    expect(trigger).toHaveAttribute("title", "La partida ya terminó");
    expect(trigger).toHaveAccessibleDescription("La partida ya terminó");
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await userEvent.click(trigger);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
