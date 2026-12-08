import { render, screen } from "@testing-library/react";
import { Inspector, InspectorSection } from "./inspector";

describe("Inspector", () => {
  it("acepta un ReactNode como title (no solo string)", () => {
    render(
      <Inspector aria-label="Inspector" tag="def_1" title={<em>claude-haiku · defensor v2</em>}>
        <InspectorSection title={<span>Parches</span>}>3 aplicados</InspectorSection>
        <InspectorSection title="Métricas" defaultOpen={false}>Costo $0.22</InspectorSection>
      </Inspector>,
    );
    const aside = screen.getByRole("complementary", { name: "Inspector" });
    expect(aside.querySelector("em")).toHaveTextContent("claude-haiku · defensor v2");
    expect(aside).not.toHaveAttribute("title");
    const [open, closed] = aside.querySelectorAll("details");
    expect(open).toHaveAttribute("open");
    expect(closed).not.toHaveAttribute("open");
  });
});
