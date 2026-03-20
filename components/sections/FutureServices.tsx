import { FadeIn } from "@/components/ui/FadeIn";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { futureServices } from "@/lib/content";
import { Rocket } from "lucide-react";

export function FutureServices() {
  return (
    <section id="future" className="scroll-mt-24 px-4 py-20 md:py-28">
      <FadeIn>
        <SectionTitle
          eyebrow="ROADMAP"
          title="制作予定・今後提供していきたいこと"
          description={futureServices.intro}
        />
      </FadeIn>
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2">
        {futureServices.items.map((item, i) => (
          <FadeIn key={item.title} delay={i * 0.06}>
            <GlassCard className="flex h-full gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-soft">
                <Rocket className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            </GlassCard>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
