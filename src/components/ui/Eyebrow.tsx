import type { ComponentProps } from "react";

export function Eyebrow({
  children,
  className = "",
  ...props
}: ComponentProps<"p">) {
  return (
    <p
      className={`mb-4 flex items-center gap-2.5 text-label font-semibold tracking-label text-accent uppercase ${className}`}
      {...props}
    >
      <span aria-hidden="true" className="shrink-0 font-mono font-bold">
        {"//"}
      </span>
      {children}
    </p>
  );
}
