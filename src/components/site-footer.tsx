import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Copy } from "@/lib/content";
import { githubUrl } from "@/lib/content";

export function SiteFooter({ copy }: { copy: Copy }) {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
              K
            </span>
            <span className="text-sm font-semibold tracking-tight">Kyabia / STEYZJ</span>
          </div>
          <p className="text-xs text-muted-foreground">{copy.footer.note}</p>
        </div>

        <nav className="flex flex-wrap items-center gap-1" aria-label="Footer">
          {copy.footer.links.map((link) => (
            <Button key={link.href} asChild variant="ghost" size="sm" className="rounded-full">
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </Button>
          ))}
          <Separator orientation="vertical" className="mx-2 hidden h-5 sm:block" />
          <Button asChild variant="ghost" size="icon" className="rounded-full">
            <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github />
            </a>
          </Button>
        </nav>
      </div>
    </footer>
  );
}
