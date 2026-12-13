import { type ReactNode } from 'react';

export const INPUT_CLASS_NAME =
  'w-full rounded-lg border border-white/15 bg-ink/60 px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-cyan-300/70 focus:outline-none disabled:opacity-50';

interface FormFieldProps {
  label: string;
  children: ReactNode;
}

const FormField = ({ label, children }: FormFieldProps) => (
  <label className="flex flex-col gap-2">
    <span className="font-mono-retro text-[10px] uppercase tracking-[0.2em] text-cyan-300/70">
      {label}
    </span>
    {children}
  </label>
);

export default FormField;
