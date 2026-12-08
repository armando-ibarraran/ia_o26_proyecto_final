import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";
import { Dialog, DialogBody, DialogContent, DialogFooter, DialogTrigger, DialogClose } from "./dialog";
import { Button } from "./button";

describe("Tabs", () => {
  it("cambia de pestaña con las flechas", async () => {
    render(
      <Tabs defaultValue="console">
        <TabsList aria-label="Consola">
          <TabsTrigger value="console">Console</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="state">State</TabsTrigger>
        </TabsList>
        <TabsContent value="console">Panel Console</TabsContent>
        <TabsContent value="timeline">Panel Timeline</TabsContent>
        <TabsContent value="state">Panel State</TabsContent>
      </Tabs>,
    );
    await userEvent.tab();
    expect(screen.getByRole("tab", { name: "Console" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Timeline" })).toHaveFocus();
    expect(screen.getByRole("tab", { name: "Timeline" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel Timeline");
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "State" })).toHaveAttribute("aria-selected", "true");
  });
});

describe("Dialog", () => {
  it("atrapa el foco y se cierra con Escape devolviendo el foco", async () => {
    render(
      <Dialog>
        <DialogTrigger asChild><Button>Detener</Button></DialogTrigger>
        <DialogContent title={<>¿Detener <strong>la partida</strong>?</>}>
          <DialogBody>Se guardará el flujo de eventos para la repetición.</DialogBody>
          <DialogFooter>
            <DialogClose asChild><Button>Cancelar</Button></DialogClose>
            <Button variant="danger">Confirmar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );
    const trigger = screen.getByRole("button", { name: "Detener" });
    await userEvent.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "¿Detener la partida?" });
    expect(dialog).toContainElement(document.activeElement as HTMLElement);

    // Tab cycles inside the dialog: 3 focusable buttons, the 4th Tab wraps around.
    for (let i = 0; i < 4; i++) {
      await userEvent.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
    await userEvent.tab({ shift: true });
    expect(dialog).toContainElement(document.activeElement as HTMLElement);

    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});
