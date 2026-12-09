import { Badge } from "@/components/ui/badge";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  intro: string;
};

export function SectionHeading({ index, eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-start gap-4">
      <Badge
        variant="outline"
        className="gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-muted-foreground"
      >
        <span className="size-1.5 rounded-full bg-foreground/60" aria-hidden="true" />
        {index} / {eyebrow}
      </Badge>
      <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">
        {title}
      </h2>
      <p className="max-w-2xl text-base text-muted-foreground md:text-lg">{intro}</p>
    </div>
  );
}
