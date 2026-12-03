const lineClasses = "mx-auto block h-0.5 w-4.5 bg-foreground";

export function MenuIcon() {
  return (
    <span aria-hidden="true" className="flex flex-col gap-1.25">
      <span className={lineClasses} />
      <span className={lineClasses} />
      <span className={lineClasses} />
    </span>
  );
}

export function CloseIcon() {
  return (
    <span aria-hidden="true" className="flex flex-col gap-1.25">
      <span className={`${lineClasses} translate-y-1.75 rotate-45`} />
      <span className={`${lineClasses} opacity-0`} />
      <span className={`${lineClasses} -translate-y-1.75 -rotate-45`} />
    </span>
  );
}
