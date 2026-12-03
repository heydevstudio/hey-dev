import type { ComponentProps } from "react";

export function Section({
  className = "",
  ...props
}: ComponentProps<"section">) {
  return (
    <section
      className={`relative overflow-hidden border-t border-line bg-bg py-20 md:py-29 ${className}`}
      {...props}
    />
  );
}
