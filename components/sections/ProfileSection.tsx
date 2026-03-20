import { FadeIn } from "@/components/ui/FadeIn";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { profile } from "@/lib/content";
import { User, GraduationCap } from "lucide-react";

export function ProfileSection() {
  return (
    <section id="profile" className="scroll-mt-24 px-4 py-20 md:py-28">
      <FadeIn>
        <SectionTitle
          eyebrow="PROFILE"
          title="プロフィール"
          description={profile.headline}
        />
      </FadeIn>
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
        <FadeIn className="lg:col-span-4" delay={0.05}>
          <GlassCard className="flex h-full flex-col border-white/[0.08] lg:items-start lg:text-left">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-accent/15 text-accent-soft ring-1 ring-accent/20 lg:mx-0">
              <User className="h-12 w-12" aria-hidden />
            </div>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-400">
              {profile.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </GlassCard>
        </FadeIn>
        <div className="flex flex-col gap-6 lg:col-span-8">
          <FadeIn delay={0.1}>
            <GlassCard className="border-white/[0.08]">
              <h3 className="text-lg font-bold text-white">経歴</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                {profile.experience.map((e) => (
                  <li key={e} className="flex gap-2 border-l-2 border-white/10 pl-3">
                    {e}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </FadeIn>
          <FadeIn delay={0.14}>
            <GlassCard className="border-white/[0.08]">
              <div className="mb-3 flex items-center gap-2 text-accent-soft">
                <GraduationCap className="h-5 w-5" aria-hidden />
                <h3 className="text-lg font-bold text-white">学習中の分野</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-400">
                {profile.learningAreas.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span className="text-accent">▸</span>
                    {a}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </FadeIn>
          <FadeIn delay={0.18}>
            <GlassCard className="border-white/[0.08]">
              <h3 className="text-lg font-bold text-white">活かせるスキル（習得レベル）</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 text-sm text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          </FadeIn>
          <FadeIn delay={0.22}>
            <GlassCard className="border border-accent/20 bg-accent/[0.06]">
              <h3 className="text-lg font-bold text-white">スタンス・想い</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">
                {profile.vision}
              </p>
            </GlassCard>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
