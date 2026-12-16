import { FiCheck } from 'react-icons/fi';

interface CheckboxProps {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}

const Checkbox = ({ label, checked, disabled, onChange }: CheckboxProps) => (
  <label className="font-mono-retro flex h-11 shrink-0 cursor-pointer items-center gap-2 px-2 text-[10px] uppercase tracking-[0.2em] text-white/55 transition-colors hover:text-white has-[:checked]:text-cyan-100 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50">
    <span className="relative flex h-5 w-5 items-center justify-center">
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={event => onChange(event.target.checked)}
        className="peer absolute inset-0 cursor-[inherit] appearance-none rounded-md border border-cyan-300/50 bg-transparent transition duration-200 checked:border-cyan-300 checked:bg-cyan-300 checked:shadow-[0_0_12px_-2px_rgba(34,211,238,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
      />
      <FiCheck
        aria-hidden
        className="pointer-events-none relative scale-50 text-sm text-ink opacity-0 transition duration-200 peer-checked:scale-100 peer-checked:opacity-100"
        strokeWidth={3}
      />
    </span>
    {label}
  </label>
);

export default Checkbox;
