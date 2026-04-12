import { FadeIn } from "@/components/ui/FadeIn";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { contact } from "@/lib/content";
import { ExternalLink, Github, MessageCircle } from "lucide-react";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="section-surface scroll-mt-24 border-t border-white/[0.06] px-4 py-20 pb-28 md:py-28"
    >
      <FadeIn>
        <SectionTitle
          eyebrow="CONTACT"
          title={contact.sectionTitle}
          description={contact.dmLead}
        />
      </FadeIn>
      <div className="mx-auto max-w-3xl space-y-4">
        {contact.social.map((s, i) => {
          const isPrimary = "primary" in s && s.primary;
          const Icon = s.label.includes("GitHub") ? Github : MessageCircle;
          return (
            <FadeIn key={s.href} delay={i * 0.08}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`glass group flex flex-col gap-4 rounded-2xl p-6 transition hover:border-accent/25 hover:bg-white/[0.08] sm:flex-row sm:items-center sm:justify-between ${
                  isPrimary ? "ring-1 ring-accent/35" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                      isPrimary ? "bg-accent text-[#030712]" : "bg-white/10 text-accent-soft"
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{s.label}</h3>
                    <p className="mt-1 text-sm text-muted">{s.description}</p>
                  </div>
                </div>
                <span
                  className={`inline-flex shrink-0 items-center gap-2 text-sm font-semibold group-hover:text-accent-soft ${
                    isPrimary ? "text-accent-soft" : "text-slate-300"
                  }`}
                >
                  開く
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </span>
              </a>
            </FadeIn>
          );
        })}
        <FadeIn delay={0.2}>
          <p className="pt-2 text-center text-xs text-slate-500">{contact.note}</p>
        </FadeIn>
      </div>
    </section>
  );
}
