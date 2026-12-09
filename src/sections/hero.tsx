import { ArrowUpRight, Github, Mail, Target } from "lucide-react";
import { Particles } from "@/components/bencho/particles/Particles";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { Copy } from "@/lib/content";
import { githubUrl } from "@/lib/content";

const metaIcons = {
  focus: Target,
  mail: Mail,
  github: Github,
};

export function Hero({ copy }: { copy: Copy }) {
  return (
    <section id="top" className="relative overflow-hidden border-b">
      <div
        className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-24">
        <div className="flex flex-col items-start gap-6">
          <Badge variant="secondary" className="rounded-full px-3 py-1 font-medium">
            <span className="size-1.5 rounded-full bg-foreground/60" aria-hidden="true" />
            {copy.hero.badge}
          </Badge>

          <div className="flex flex-col gap-5">
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {copy.hero.title}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              {copy.hero.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-full px-6">
              <a href="#work">
                {copy.hero.primary}
                <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-6">
              <a href={githubUrl} target="_blank" rel="noreferrer">
                <Github />
                {copy.hero.secondary}
              </a>
            </Button>
          </div>

          <ul className="flex flex-wrap items-center gap-2 pt-2">
            {copy.hero.meta.map((item) => {
              const Icon = metaIcons[item.icon];

              return (
                <li key={item.label}>
                  <Badge
                    variant="outline"
                    className="gap-2 rounded-full px-3 py-1.5 text-xs font-normal text-muted-foreground"
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    {item.value}
                  </Badge>
                </li>
              );
            })}
          </ul>
        </div>

        <Card className="overflow-hidden rounded-3xl py-0 shadow-xl shadow-black/[0.04]">
          <CardHeader className="flex flex-row items-center justify-between gap-3 border-b px-5 py-3.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-foreground/15" />
              <span className="size-2 rounded-full bg-foreground/15" />
              <span className="size-2 rounded-full bg-foreground/15" />
              <span className="ml-2 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                {copy.hero.panelLabel}
              </span>
            </div>
            <Badge variant="secondary" className="rounded-full font-mono text-[10px] tracking-[0.12em] uppercase">
              {copy.hero.panelStatus}
            </Badge>
          </CardHeader>
          <CardContent className="flex h-[300px] items-center justify-center overflow-hidden p-0 sm:h-[360px] lg:h-[360px] xl:h-[400px]">
            <div className="origin-center scale-[0.68] sm:scale-90 xl:scale-100">
              <Particles shape="Flower" reach={90} force={65} grain="Fine" />
            </div>
          </CardContent>
          <CardFooter className="border-t px-5 py-3 text-xs text-muted-foreground">
            {copy.hero.panelHint}
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
