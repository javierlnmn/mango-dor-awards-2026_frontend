import { type ReactNode } from 'react';

import { cn } from '@/lib/cn';

export const INPUT_CLASS_NAME =
  'w-full min-w-0 rounded-lg border border-white/15 bg-ink/60 px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-cyan-300/70 focus:outline-none disabled:opacity-50';

const INVALID_INPUT_CLASS_NAME = 'border-fuchsia-400/70 focus:border-fuchsia-300';

const inputClassName = (error?: string) =>
  cn(INPUT_CLASS_NAME, error && INVALID_INPUT_CLASS_NAME);

export interface SelectOption<Value extends string> {
  value: Value;
  label: string;
}

interface FormFieldProps {
  label: string;
  error?: string;
  children: ReactNode;
}

export const FormField = ({ label, error, children }: FormFieldProps) => (
  <label className="flex flex-col gap-2">
    <span className="font-mono-retro text-[10px] uppercase tracking-[0.2em] text-cyan-300/70">
      {label}
    </span>
    {children}
    {error && <span className="text-xs text-fuchsia-300">{error}</span>}
  </label>
);

interface TextFieldProps {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: 'text' | 'number' | 'url' | 'date' | 'datetime-local';
  required?: boolean;
  maxLength?: number;
  min?: number;
  error?: string;
}

export const TextField = ({
  label,
  value,
  onChange,
  type = 'text',
  required,
  maxLength,
  min,
  error,
}: TextFieldProps) => (
  <FormField label={label} error={error}>
    <input
      type={type}
      required={required}
      maxLength={maxLength}
      min={min}
      value={value}
      aria-invalid={Boolean(error)}
      onChange={event => onChange(event.target.value)}
      className={inputClassName(error)}
    />
  </FormField>
);

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows: number;
  error?: string;
}

export const TextAreaField = ({
  label,
  value,
  onChange,
  rows,
  error,
}: TextAreaFieldProps) => (
  <FormField label={label} error={error}>
    <textarea
      rows={rows}
      value={value}
      aria-invalid={Boolean(error)}
      onChange={event => onChange(event.target.value)}
      className={inputClassName(error)}
    />
  </FormField>
);

interface SelectFieldProps<Value extends string> {
  label: string;
  value: Value;
  options: SelectOption<Value>[];
  onChange: (value: Value) => void;
  disabled?: boolean;
  error?: string;
}

export const SelectField = <Value extends string>({
  label,
  value,
  options,
  onChange,
  disabled,
  error,
}: SelectFieldProps<Value>) => (
  <FormField label={label} error={error}>
    <select
      disabled={disabled}
      value={value}
      aria-invalid={Boolean(error)}
      onChange={event => onChange(event.target.value as Value)}
      className={inputClassName(error)}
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
