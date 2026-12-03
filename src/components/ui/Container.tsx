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
      className={`relative z-1 mx-auto px-6 ${maxWidth} ${className}`}
      {...props}
    />
  );
}
