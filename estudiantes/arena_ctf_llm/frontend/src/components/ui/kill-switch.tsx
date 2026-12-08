import * as React from "react";
import { Power } from "lucide-react";
import { Button } from "./button";
import { Dialog, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTrigger } from "./dialog";

/** Kill-switch: danger button + confirmation modal. The only human intervention allowed.
 *  `disabled` keeps it focusable (aria-disabled) and explains why in `disabledReason`
 *  (the match ended, or it was already activated): in `title`, in aria-describedby and,
 *  at ≤760 px (no hover), as visible text. */
export function KillSwitch({
  round,
  onConfirm,
  disabled = false,
  disabledReason,
  className,
}: { round?: number; onConfirm: () => void; disabled?: boolean; disabledReason?: string; className?: string }) {
  const [open, setOpen] = React.useState(false);
  const reasonId = React.useId();
  const showReason = disabled && !!disabledReason;
  const at = round === undefined ? "" : ` ${round}`;
  return (
    <Dialog open={open} onOpenChange={(o) => setOpen(o && !disabled)}>
      <DialogTrigger asChild>
        <Button
          variant="danger"
          size="sm"
          aria-disabled={disabled || undefined}
          aria-describedby={showReason ? reasonId : undefined}
          title={disabled ? disabledReason : "Detiene la partida al cierre de la ronda"}
          className={className}
        >
          <Power aria-hidden />Kill-switch
        </Button>
      </DialogTrigger>
      {showReason && (
        <span id={reasonId} className="sr-only max-md:not-sr-only max-md:text-sm max-md:text-text-2">{disabledReason}</span>
      )}
      <DialogContent title={round === undefined ? "¿Activar el kill-switch?" : `¿Activar el kill-switch en la ronda ${round}?`}>
        <DialogBody>
          <DialogDescription>
            Se detienen los dos equipos y los monkeys al cierre de la ronda{at || " actual"}. La partida queda sin ganador y el
            log se conserva. Es la única intervención humana permitida (regla 8).
          </DialogDescription>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild><Button>Cancelar</Button></DialogClose>
          <Button variant="danger" onClick={() => { setOpen(false); onConfirm(); }}>Detener partida</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
