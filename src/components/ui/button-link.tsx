import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand text-on-brand hover:bg-machine-900",
  secondary: "border-2 border-brand text-brand hover:bg-brand hover:text-on-brand",
};

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  return (
    <Link
      {...props}
      className={`inline-flex min-h-11 items-center justify-center rounded-sm px-5 text-base font-semibold transition-colors duration-200 ${VARIANTS[variant]} ${className}`}
    />
  );
}
