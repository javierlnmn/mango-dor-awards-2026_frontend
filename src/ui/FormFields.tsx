import { type ReactNode } from 'react';

export const INPUT_CLASS_NAME =
  'w-full rounded-lg border border-white/15 bg-ink/60 px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-cyan-300/70 focus:outline-none disabled:opacity-50';

export interface SelectOption<Value extends string> {
  value: Value;
  label: string;
}

interface FormFieldProps {
  label: string;
  children: ReactNode;
}

export const FormField = ({ label, children }: FormFieldProps) => (
  <label className="flex flex-col gap-2">
    <span className="font-mono-retro text-[10px] uppercase tracking-[0.2em] text-cyan-300/70">
      {label}
    </span>
    {children}
  </label>
);

interface TextFieldProps {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: 'text' | 'number' | 'url' | 'date';
  required?: boolean;
  maxLength?: number;
  min?: number;
}

export const TextField = ({
  label,
  value,
  onChange,
  type = 'text',
  required,
  maxLength,
  min,
}: TextFieldProps) => (
  <FormField label={label}>
    <input
      type={type}
      required={required}
      maxLength={maxLength}
      min={min}
      value={value}
      onChange={event => onChange(event.target.value)}
      className={INPUT_CLASS_NAME}
    />
  </FormField>
);

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows: number;
}

export const TextAreaField = ({
  label,
  value,
  onChange,
  rows,
}: TextAreaFieldProps) => (
  <FormField label={label}>
    <textarea
      rows={rows}
      value={value}
      onChange={event => onChange(event.target.value)}
      className={INPUT_CLASS_NAME}
    />
  </FormField>
);

interface SelectFieldProps<Value extends string> {
  label: string;
  value: Value;
  options: SelectOption<Value>[];
  onChange: (value: Value) => void;
  disabled?: boolean;
}

export const SelectField = <Value extends string>({
  label,
  value,
  options,
  onChange,
  disabled,
}: SelectFieldProps<Value>) => (
  <FormField label={label}>
    <select
      disabled={disabled}
      value={value}
      onChange={event => onChange(event.target.value as Value)}
      className={INPUT_CLASS_NAME}
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </FormField>
);

export const FormTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="font-display pr-14 text-3xl uppercase text-white md:text-4xl lg:pr-0">
    {children}
  </h2>
);
