import { Check, CircleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const fieldId = (name: string) => `quote-${name}`;
const errorId = (name: string) => `quote-${name}-error`;

export function FieldError({ name, message }: { name: string; message?: string }) {
  return (
    <p
      id={errorId(name)}
      role={message ? "alert" : undefined}
      className="mt-2 flex items-start gap-1.5 text-base font-medium text-[#b3261e] empty:hidden"
    >
      {message && (
        <>
          <CircleAlert className="mt-1 size-4 shrink-0" aria-hidden /> {message}
        </>
      )}
    </p>
  );
}

export function Label({ children, optional }: { children: ReactNode; optional?: boolean }) {
  return (
    <span className="font-semibold">
      {children}
      {optional ? (
        <span className="font-normal text-s-muted"> (optional)</span>
      ) : (
        <span className="text-[#b3261e]" aria-hidden>
          {" "}
          *
        </span>
      )}
    </span>
  );
}

export function TextField({
  name,
  label,
  error,
  value,
  onChange,
  className,
  ...input
}: {
  name: string;
  label: string;
  error?: string;
  value: string;
  onChange: (value: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "name">) {
  return (
    <div className={className}>
      <label htmlFor={fieldId(name)} className="mb-2 block">
        <Label>{label}</Label>
      </label>
      <input
        {...input}
        id={fieldId(name)}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId(name) : undefined}
        className="radiant-field"
      />
      <FieldError name={name} message={error} />
    </div>
  );
}

/** A group of cards or chips backed by real radio buttons or checkboxes. */
export function ChoiceGroup({
  name,
  legend,
  optional,
  error,
  children,
  className,
}: {
  name: string;
  legend: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <fieldset aria-describedby={error ? errorId(name) : undefined} className="min-w-0">
      <legend className="mb-2.5">
        <Label optional={optional}>{legend}</Label>
      </legend>
      <div className={className}>{children}</div>
      <FieldError name={name} message={error} />
    </fieldset>
  );
}

export function Choice({
  type,
  name,
  id,
  checked,
  onChange,
  title,
  text,
  icon,
  compact,
  className,
}: {
  type: "radio" | "checkbox";
  name: string;
  /** Given to the first choice so an error can move focus to its group. */
  id?: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  text?: string;
  icon?: ReactNode;
  compact?: boolean;
  className?: string;
}) {
  return (
    <label
      className={cn(
        "relative flex cursor-pointer rounded-[0.625rem] border border-[rgb(11_13_16/0.45)] transition-colors hover:border-s-ink has-checked:border-s-ink has-checked:bg-[#dff1fd] has-checked:shadow-[0_0_0_1px_#07090c] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--r-focus)]",
        compact
          ? "min-h-[3.25rem] items-center justify-center gap-2 px-3 text-center"
          : "min-h-[4.5rem] items-start gap-3.5 p-4",
        className,
      )}
    >
      <input
        type={type}
        name={name}
        id={id}
        checked={checked}
        onChange={onChange}
        className="absolute inset-0 cursor-pointer opacity-0"
      />
      {!compact && (
        <span
          aria-hidden
          className={cn(
            "mt-0.5 grid size-6 shrink-0 place-items-center border",
            type === "radio" ? "rounded-full" : "rounded-md",
            checked ? "border-s-solid bg-s-solid text-white" : "border-[rgb(11_13_16/0.45)]",
          )}
        >
          {checked && <Check className="size-4" strokeWidth={3} />}
        </span>
      )}
      {icon}
      <span className="min-w-0">
        <span className="block font-semibold">{title}</span>
        {text && <span className="mt-0.5 block text-base leading-snug text-s-muted">{text}</span>}
      </span>
    </label>
  );
}
