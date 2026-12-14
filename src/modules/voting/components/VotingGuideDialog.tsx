import {
  VOTING_GUIDE_STEPS,
  VOTING_GUIDE_TITLE,
} from '@/modules/voting/config/votingGuide';
import Dialog from '@/ui/Dialog';

interface VotingGuideDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const VotingGuideDialog = ({ isOpen, onClose }: VotingGuideDialogProps) => (
  <Dialog
    label={VOTING_GUIDE_TITLE}
    isOpen={isOpen}
    onClose={onClose}
    className="glass holo-border max-h-[85dvh] w-[92vw] max-w-lg overflow-y-auto rounded-xl bg-ink/90 p-6 md:p-8"
  >
    <p className="font-mono-retro flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-fuchsia-300">
      <span className="animate-blink h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
      Guía de la gala
    </p>
    <h2 className="font-display mt-3 pr-12 text-3xl uppercase leading-none text-white md:text-4xl">
      {VOTING_GUIDE_TITLE}
    </h2>

    <ol className="mt-6 space-y-5">
      {VOTING_GUIDE_STEPS.map((step, stepIndex) => (
        <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-3">
          <span className="font-brutal text-stroke-cyan text-2xl font-black leading-none">
            {String(stepIndex + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="font-display text-lg uppercase leading-tight text-cyan-100">
              {step.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-white/65">
              {step.description}
            </p>
          </div>
        </li>
      ))}
    </ol>

    <button
      type="button"
      onClick={onClose}
      className="font-mono-retro mt-8 h-11 w-full rounded-lg bg-cyan-300 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition duration-200 hover:bg-cyan-200 active:scale-95"
    >
      Entendido
    </button>
  </Dialog>
);

export default VotingGuideDialog;
