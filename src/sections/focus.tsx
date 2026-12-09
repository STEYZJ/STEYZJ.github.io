import { DatabaseZap, Satellite, Sparkles, Workflow } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";
import type { Copy } from "@/lib/content";

const icons = {
  workflow: Workflow,
  satellite: Satellite,
  database: DatabaseZap,
  sparkles: Sparkles,
};

export function Focus({ copy }: { copy: Copy }) {
  return (
    <section id="focus" className="scroll-mt-20 mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
      <SectionHeading
        index="03"
        eyebrow={copy.focus.eyebrow}
        title={copy.focus.title}
        intro={copy.focus.intro}
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {copy.focus.items.map((item) => {
          const Icon = icons[item.icon];

          return (
            <Card key={item.title} className="rounded-3xl">
              <CardHeader>
                <span className="mb-2 grid size-11 place-items-center rounded-xl border bg-secondary text-secondary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <CardTitle className="text-lg tracking-tight">{item.title}</CardTitle>
                <CardDescription className="leading-relaxed">{item.text}</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
