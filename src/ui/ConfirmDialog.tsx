import Dialog from '@/ui/Dialog';

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel: string;
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmDialog = ({
  title,
  message,
  confirmLabel,
  isOpen,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => (
  <Dialog
    label={title}
    isOpen={isOpen}
    onClose={onCancel}
    className="glass w-[92vw] max-w-sm rounded-xl bg-ink/90 p-6"
  >
    <h2 className="font-display pr-12 text-2xl uppercase leading-tight text-white">
      {title}
    </h2>
    <p className="mt-3 text-sm leading-relaxed text-white/65">{message}</p>
    <div className="mt-6 grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={onCancel}
        className="font-mono-retro h-11 rounded-lg bg-white/5 text-[11px] uppercase tracking-[0.2em] text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      >
        Cancelar
      </button>
      <button
        type="button"
        onClick={onConfirm}
        className="font-mono-retro h-11 rounded-lg bg-fuchsia-400 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition duration-200 hover:bg-fuchsia-300 active:scale-95"
      >
        {confirmLabel}
      </button>
    </div>
  </Dialog>
);

export default ConfirmDialog;
