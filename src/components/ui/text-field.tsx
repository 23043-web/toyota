import type { InputHTMLAttributes, ReactNode, Ref } from "react";

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "name"> & {
  id: string;
  name: string;
  label: string;
  /** First validation message for this field, shown under it. */
  error?: string;
  /** Optional control placed at the end of the input (e.g. show/hide password). */
  trailing?: ReactNode;
  ref?: Ref<HTMLInputElement>;
};

export function TextField({ id, name, label, error, trailing, className = "", ref, ...input }: TextFieldProps) {
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-base font-semibold text-foreground">
        {label}
      </label>
      <div className="mt-2 flex items-stretch rounded-sm border-2 border-line bg-surface focus-within:border-brand">
        <input
          {...input}
          ref={ref}
          id={id}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="min-h-12 w-full min-w-0 bg-transparent px-3 text-base text-foreground outline-none aria-invalid:bg-[color-mix(in_srgb,var(--andon-stop)_6%,transparent)]"
        />
        {trailing}
      </div>
      {error ? (
        <p id={errorId} className="mt-2 text-sm font-medium text-stop">
          {error}
        </p>
      ) : null}
    </div>
  );
}
