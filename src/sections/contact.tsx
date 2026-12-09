import { ArrowUpRight, Copy, Github, Mail } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { Copy as CopyText } from "@/lib/content";
import { email, githubUrl } from "@/lib/content";

export function Contact({ copy }: { copy: CopyText }) {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const field = document.createElement("textarea");
      field.value = email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }

    toast.success(copy.contact.copied);
  };

  return (
    <section id="contact" className="scroll-mt-20 mx-auto w-full max-w-6xl px-6 pb-20 md:pb-28">
      <Card className="relative gap-0 overflow-hidden rounded-3xl py-0">
        <div
          className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_80%_at_80%_0%,black,transparent)]"
          aria-hidden="true"
        />
        <div className="relative grid gap-10 p-8 md:p-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div className="flex flex-col items-start gap-5">
            <Badge
              variant="outline"
              className="gap-2 rounded-full px-3 py-1 font-mono text-[11px] tracking-[0.16em] uppercase text-muted-foreground"
            >
              <span className="size-1.5 rounded-full bg-foreground/60" aria-hidden="true" />
              05 / {copy.contact.eyebrow}
            </Badge>
            <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">
              {copy.contact.title}
            </h2>
            <p className="max-w-xl leading-relaxed text-muted-foreground">{copy.contact.text}</p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg" className="rounded-full px-6">
                <a href={githubUrl} target="_blank" rel="noreferrer">
                  <Github />
                  {copy.contact.github}
                  <ArrowUpRight />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-6">
                <a href={`mailto:${email}`}>
                  <Mail />
                  {copy.contact.email}
                </a>
              </Button>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="lg"
                    className="rounded-full px-4"
                    onClick={copyEmail}
                    aria-label={copy.contact.copy}
                  >
                    <Copy />
                    <span>{copy.contact.copy}</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{email}</TooltipContent>
              </Tooltip>
            </div>
          </div>

          <div className="rounded-2xl border bg-background/70 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <Avatar className="size-11">
                <AvatarImage src="https://avatars.githubusercontent.com/u/106792554?v=4" alt="Kyabia" />
                <AvatarFallback>K</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">Kyabia</p>
                <p className="truncate text-xs text-muted-foreground">@STEYZJ</p>
              </div>
              <Badge variant="secondary" className="ml-auto shrink-0 rounded-full text-[11px]">
                <span className="size-1.5 rounded-full bg-foreground/60" aria-hidden="true" />
                {copy.contact.available}
              </Badge>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 border-t pt-4 text-xs text-muted-foreground">
              <span className="truncate font-mono">{email}</span>
              <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
