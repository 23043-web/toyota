"use client";

import { useFormStatus } from "react-dom";

type SubmitButtonProps = {
  children: string;
  /** Label shown while the form is submitting. */
  pendingLabel: string;
  className?: string;
};

/** Primary submit button, disabled while its form is pending to prevent duplicate submissions. */
export function SubmitButton({ children, pendingLabel, className = "" }: SubmitButtonProps) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className={`inline-flex min-h-12 cursor-pointer items-center justify-center rounded-sm bg-brand px-6 text-base font-semibold text-on-brand transition-colors duration-200 hover:bg-machine-900 disabled:cursor-wait disabled:opacity-60 ${className}`}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
