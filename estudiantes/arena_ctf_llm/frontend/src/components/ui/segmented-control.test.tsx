import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SegmentedControl } from "./segmented-control";

const OPTIONS = ["0", "1", "2", "3"].map((v) => ({ value: v, label: v }));

describe("SegmentedControl", () => {
  it("marca la opción elegida con aria-pressed y cambia al hacer clic", async () => {
    const onChange = vi.fn();
    render(<SegmentedControl aria-label="Defensores" options={OPTIONS} defaultValue="1" onValueChange={onChange} />);
    expect(screen.getByRole("group", { name: "Defensores" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "1" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "2" })).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(screen.getByRole("button", { name: "3" }));
    expect(onChange).toHaveBeenLastCalledWith("3");
    expect(screen.getByRole("button", { name: "3" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "1" })).toHaveAttribute("aria-pressed", "false");
  });

  it("se maneja con flechas, Home y End", async () => {
    render(<SegmentedControl aria-label="Defensores" options={OPTIONS} defaultValue="1" />);
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "1" })).toHaveFocus();

    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: "2" })).toHaveFocus();
    expect(screen.getByRole("button", { name: "2" })).toHaveAttribute("aria-pressed", "true");

    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}{ArrowLeft}");
    expect(screen.getByRole("button", { name: "3" })).toHaveAttribute("aria-pressed", "true");

    await userEvent.keyboard("{Home}");
    expect(screen.getByRole("button", { name: "0" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("button", { name: "3" })).toHaveFocus();
  });

  it("deja la primera opción en el orden de tabulación si value no está en las opciones", async () => {
    render(<SegmentedControl aria-label="Defensores" options={OPTIONS} value="9" />);
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "0" })).toHaveFocus();
  });
});
