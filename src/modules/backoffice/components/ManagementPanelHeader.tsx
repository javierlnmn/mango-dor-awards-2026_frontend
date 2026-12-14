interface ManagementPanelHeaderProps {
  title: string;
  createLabel: string;
  onCreate: () => void;
}

const ManagementPanelHeader = ({
  title,
  createLabel,
  onCreate,
}: ManagementPanelHeaderProps) => (
  <div className="flex items-center justify-between gap-3">
    <h2 className="font-display text-2xl uppercase text-white">{title}</h2>
    <button
      type="button"
      onClick={onCreate}
      className="font-mono-retro h-11 rounded-lg bg-cyan-300 px-4 text-[11px] font-bold uppercase tracking-[0.15em] text-ink transition duration-200 hover:bg-cyan-200 active:scale-95"
    >
      + {createLabel}
    </button>
  </div>
);

export default ManagementPanelHeader;
