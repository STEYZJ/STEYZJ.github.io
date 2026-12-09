import { ArrowUpRight, Check, Github, Globe2, Menu, Moon, Monitor, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useTheme } from "@/components/theme-provider";
import type { Copy, Lang } from "@/lib/content";
import { githubUrl } from "@/lib/content";

type SiteHeaderProps = {
  copy: Copy;
  lang: Lang;
  onToggleLang: () => void;
};

const navItems = [
  { id: "work", key: "work" },
  { id: "focus", key: "focus" },
  { id: "stack", key: "stack" },
  { id: "contact", key: "contact" },
] as const;

export function SiteHeader({ copy, lang, onToggleLang }: SiteHeaderProps) {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6">
        <a href="#top" className="flex items-center gap-3" aria-label="Kyabia home">
          <span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            K
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight">Kyabia</span>
            <span className="mt-1 text-[11px] font-medium tracking-[0.18em] text-muted-foreground">
              STEYZJ
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Button key={item.id} asChild variant="ghost" size="sm" className="rounded-full px-3.5">
              <a href={`#${item.id}`}>{copy.nav[item.key]}</a>
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="icon" className="hidden rounded-full sm:inline-flex">
            <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github />
            </a>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full" aria-label={copy.nav.theme}>
                <Sun className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                <Moon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTheme("light")}>
                <Sun />
                {copy.nav.themeLight}
                {theme === "light" ? <Check className="ml-auto size-3.5" /> : null}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("dark")}>
                <Moon />
                {copy.nav.themeDark}
                {theme === "dark" ? <Check className="ml-auto size-3.5" /> : null}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("system")}>
                <Monitor />
                {copy.nav.themeSystem}
                {theme === "system" ? <Check className="ml-auto size-3.5" /> : null}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="outline"
            size="sm"
            className="rounded-full"
            onClick={onToggleLang}
            aria-label={copy.nav.language}
          >
            <Globe2 />
            <span>{lang === "zh" ? "EN" : "中文"}</span>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full md:hidden" aria-label={copy.nav.menu}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>Kyabia / STEYZJ</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4" aria-label="Mobile">
                {navItems.map((item) => (
                  <SheetClose asChild key={item.id}>
                    <Button asChild variant="ghost" className="justify-start rounded-lg">
                      <a href={`#${item.id}`}>{copy.nav[item.key]}</a>
                    </Button>
                  </SheetClose>
                ))}
                <Button asChild variant="ghost" className="justify-start rounded-lg">
                  <a href={githubUrl} target="_blank" rel="noreferrer">
                    <Github />
                    GitHub
                    <ArrowUpRight className="ml-auto" />
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
