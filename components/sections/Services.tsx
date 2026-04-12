import { FadeIn } from "@/components/ui/FadeIn";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { services, servicesLead } from "@/lib/content";

export function Services() {
  return (
    <section
      id="services"
      className="section-surface scroll-mt-24 border-y border-white/[0.06] px-4 py-20 md:py-28"
    >
      <FadeIn>
        <SectionTitle
          eyebrow="SERVICES"
          title="提供できること"
          description="いま対応できる範囲と、これから広げていく方向性です。ご相談は DM でお気軽にどうぞ。"
        />
      </FadeIn>
      <FadeIn delay={0.06}>
        <div className="mx-auto mb-14 max-w-3xl space-y-4 text-base leading-relaxed text-slate-300 md:text-lg">
          {servicesLead.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </FadeIn>
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <FadeIn key={s.title} delay={i * 0.08}>
              <GlassCard className="flex h-full flex-col border-white/[0.08]">
                {s.badge && (
                  <span className="mb-4 w-fit rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-soft">
                    {s.badge}
                  </span>
                )}
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-accent-soft ring-1 ring-white/10">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="text-xl font-bold tracking-tight text-white">
                  {s.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-400">
                  {s.description}
                </p>
              </GlassCard>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
