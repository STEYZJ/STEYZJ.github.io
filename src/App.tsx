import { useEffect, useState, type MouseEvent } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { copies, type Lang } from "@/lib/content";
import { Contact } from "@/sections/contact";
import { Focus } from "@/sections/focus";
import { Hero } from "@/sections/hero";
import { Projects } from "@/sections/projects";
import { Stack } from "@/sections/stack";

function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const stored = localStorage.getItem("steyzj-lang");

    return stored === "en" || stored === "zh" ? stored : "zh";
  });
  const copy = copies[lang];

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    localStorage.setItem("steyzj-lang", lang);
  }, [lang]);

  const handleAnchorClick = (event: MouseEvent<HTMLDivElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');

    if (!link) {
      return;
    }

    const id = link.getAttribute("href")?.slice(1);

    if (!id) {
      return;
    }

    const target = document.getElementById(id);

    if (!target) {
      return;
    }

    event.preventDefault();
    const top =
      id === "top" ? 0 : target.getBoundingClientRect().top + window.scrollY - 80;
    const startY = window.scrollY;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });

    // Some embedded webviews ignore smooth scrolling entirely; fall back to an
    // instant jump so the section is still reachable.
    if (!reduceMotion) {
      window.setTimeout(() => {
        if (Math.abs(window.scrollY - startY) < 2) {
          window.scrollTo({ top, behavior: "auto" });
        }
      }, 500);
    }

    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <ThemeProvider defaultTheme="light" storageKey="steyzj-ui-theme">
      <TooltipProvider delayDuration={200}>
        <div
          className="flex min-h-dvh flex-col bg-background"
          onClick={handleAnchorClick}
        >
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
          >
            Skip to content
          </a>

          <SiteHeader
            copy={copy}
            lang={lang}
            onToggleLang={() => setLang((current) => (current === "zh" ? "en" : "zh"))}
          />

          <main id="main" className="scroll-mt-20 flex-1">
            <Hero copy={copy} />
            <Projects copy={copy} />
            <Focus copy={copy} />
            <Stack copy={copy} />
            <Contact copy={copy} />
          </main>

          <SiteFooter copy={copy} />
          <Toaster position="bottom-center" />
        </div>
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;
