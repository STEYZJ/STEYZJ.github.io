import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionHeading } from "@/components/section-heading";
import type { Copy } from "@/lib/content";

export function Stack({ copy }: { copy: Copy }) {
  return (
    <section id="stack" className="scroll-mt-20 mx-auto w-full max-w-6xl px-6 pb-20 md:pb-28">
      <SectionHeading
        index="04"
        eyebrow={copy.stack.eyebrow}
        title={copy.stack.title}
        intro={copy.stack.intro}
      />

      <Card className="mt-12 rounded-3xl">
        <CardContent>
          <Tabs defaultValue={copy.stack.tabs[0].id} className="gap-6">
            <TabsList className="w-full sm:w-fit">
              {copy.stack.tabs.map((tab) => (
                <TabsTrigger key={tab.id} value={tab.id} className="flex-1 sm:flex-none">
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {copy.stack.tabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id} className="min-h-16">
                <ul className="flex flex-wrap gap-2">
                  {tab.tools.map((tool) => (
                    <li key={tool}>
                      <Badge
                        variant="outline"
                        className="rounded-full px-3 py-1.5 text-sm font-normal"
                      >
                        {tool}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </section>
  );
}
