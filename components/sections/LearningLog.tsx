import { FadeIn } from "@/components/ui/FadeIn";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { learningLog } from "@/lib/content";
import { BookOpen, FolderGit2 } from "lucide-react";

export function LearningLog() {
  return (
    <section
      id="log"
      className="section-surface scroll-mt-24 border-y border-white/[0.06] px-4 py-20 md:py-28"
    >
      <FadeIn>
        <SectionTitle
          eyebrow="LOG"
          title="学習・開発ログ / 取り組み中"
          description={learningLog.intro}
        />
      </FadeIn>
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <FadeIn delay={0.05}>
          <GlassCard className="h-full">
            <div className="mb-4 flex items-center gap-2 text-accent-soft">
              <BookOpen className="h-5 w-5" aria-hidden />
              <h3 className="text-lg font-semibold text-white">いま学んでいること</h3>
            </div>
            <ul className="space-y-3 text-sm leading-relaxed text-muted">
              {learningLog.technologies.map((t) => (
                <li key={t} className="flex gap-2 border-l-2 border-accent/40 pl-3">
                  {t}
                </li>
              ))}
            </ul>
          </GlassCard>
        </FadeIn>
        <FadeIn delay={0.1}>
          <GlassCard className="h-full">
            <div className="mb-4 flex items-center gap-2 text-accent-soft">
              <FolderGit2 className="h-5 w-5" aria-hidden />
              <h3 className="text-lg font-semibold text-white">作成中・実験中のプロジェクト</h3>
            </div>
            <ul className="space-y-6">
              {learningLog.projects.map((p) => (
                <li
                  key={p.title}
                  className="rounded-xl border border-white/10 bg-black/20 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-white">{p.title}</span>
                    <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-medium text-accent-soft">
                      {p.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted">{p.desc}</p>
                </li>
              ))}
            </ul>
          </GlassCard>
        </FadeIn>
      </div>
    </section>
  );
}
