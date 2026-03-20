import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-black/40 py-12 text-center text-sm text-slate-500">
      <p className="inline-block rounded-lg bg-[#030712] px-4 py-2 font-semibold text-white ring-1 ring-white/15">
        {site.name}
      </p>
      <p className="mt-1 max-w-md mx-auto px-4 text-xs leading-relaxed">{site.tagline}</p>
      <p className="mt-6 text-xs text-slate-600">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
