import type { ComponentProps } from "react";

type Props = ComponentProps<"div"> & {
  size?: "default" | "narrow";
};

export function Container({
  size = "default",
  className = "",
  ...props
}: Props) {
  const maxWidth = size === "narrow" ? "max-w-narrow" : "max-w-site";

  return (
    <div
      className={`relative z-1 mx-auto pr-[max(--spacing(6),env(safe-area-inset-right))] pl-[max(--spacing(6),env(safe-area-inset-left))] ${maxWidth} ${className}`}
      {...props}
    />
  );
}
