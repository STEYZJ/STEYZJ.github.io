import { ArrowUpRight, Github, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";
import type { Copy } from "@/lib/content";

export function Projects({ copy }: { copy: Copy }) {
  return (
    <section id="work" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
        <SectionHeading
          index="02"
          eyebrow={copy.projects.eyebrow}
          title={copy.projects.title}
          intro={copy.projects.intro}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:grid-rows-[auto_1fr_auto] xl:grid-cols-4">
          {copy.projects.items.map((project) => (
            <Card
              key={project.name}
              className="flex flex-col gap-0 overflow-hidden rounded-3xl py-0 sm:row-span-3 sm:grid sm:grid-rows-subgrid"
            >
              <div className="flex flex-col gap-3 p-5">
                <Badge variant="outline" className="w-fit rounded-full text-[11px]">
                  {project.status}
                </Badge>
                <CardTitle className="text-xl tracking-tight">{project.name}</CardTitle>
                <CardDescription className="text-[13px] leading-relaxed">
                  {project.description}
                </CardDescription>
                <ul className="flex flex-wrap gap-1.5">
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>
                      <Badge variant="secondary" className="rounded-full text-[11px] font-normal">
                        {bullet}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-1 flex-col border-t bg-muted/40 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                    {copy.projects.routeLabel}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                    {String(project.route.length).padStart(2, "0")} steps
                  </span>
                </div>

                <ol className="mt-4 flex flex-col">
                  {project.route.map((step, index) => (
                    <li
                      key={step.title}
                      className="relative flex gap-3 pb-5 before:absolute before:top-7 before:bottom-0 before:left-[11px] before:w-px before:bg-border last:pb-0 last:before:hidden"
                    >
                      <Badge
                        variant="outline"
                        className="relative z-10 h-6 w-6 shrink-0 justify-center rounded-full bg-background px-0 font-mono text-[10px] text-muted-foreground"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </Badge>
                      <div className="flex flex-col gap-1 pt-0.5">
                        <h3 className="text-[13px] font-semibold tracking-tight">{step.title}</h3>
                        <p className="text-[13px] leading-relaxed text-muted-foreground">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-col gap-3 border-t p-4">
                <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                  {project.meta}
                </p>

                {project.href ? (
                  <Button asChild variant="secondary" className="w-full rounded-full">
                    <a href={project.href} target="_blank" rel="noreferrer">
                      <Github />
                      {copy.projects.viewRepo}
                      <ArrowUpRight className="ml-auto" />
                    </a>
                  </Button>
                ) : (
                  <div className="flex h-9 w-full items-center justify-center gap-2 rounded-full border border-dashed text-xs text-muted-foreground">
                    <Lock className="size-3.5" aria-hidden="true" />
                    {copy.projects.privateLabel}
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
