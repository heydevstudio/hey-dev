import { Eyebrow } from "@/components/ui/Eyebrow";

type Props = {
  eyebrow: string;
  title: string;
  hasSpacing?: boolean;
};

export function SectionHeading({ eyebrow, title, hasSpacing = true }: Props) {
  return (
    <div className={hasSpacing ? "mb-14 max-w-160" : undefined}>
      <Eyebrow data-reveal>{eyebrow}</Eyebrow>
      <h2 data-reveal className="text-title tracking-title">
        {title}
      </h2>
    </div>
  );
}
