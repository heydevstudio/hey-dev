import type { ComponentProps } from "react";

import { ExternalLink } from "@/components/ui/ExternalLink";

const variantClasses = {
  primary:
    "border-transparent bg-accent text-on-accent selection:bg-foreground selection:text-bg hover:bg-accent-hover",
  secondary:
    "border-line-strong text-foreground hover:border-accent hover:text-accent",
};

const sizeClasses = {
  md: "px-6.5 py-3.5 text-ui",
  lg: "px-9 py-4.5 text-ui-lg",
};

type StyleProps = {
  variant?: keyof typeof variantClasses;
  size?: keyof typeof sizeClasses;
};

function buttonClasses(
  { variant = "primary", size = "md" }: StyleProps,
  className = "",
) {
  return `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border font-medium transition-[translate,background-color,border-color,color] motion-safe:hover:-translate-y-0.5 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
}

type ButtonProps = ComponentProps<"button"> & StyleProps;

export function Button({ variant, size, className, ...props }: ButtonProps) {
  return (
    <button
      className={buttonClasses({ variant, size }, className)}
      {...props}
    />
  );
}

type ButtonLinkProps = ComponentProps<"a"> &
  StyleProps & {
    isExternal?: boolean;
  };

export function ButtonLink({
  variant,
  size,
  className,
  isExternal = false,
  ...props
}: ButtonLinkProps) {
  const classes = buttonClasses({ variant, size }, className);

  if (isExternal) return <ExternalLink className={classes} {...props} />;
  return <a className={classes} {...props} />;
}
