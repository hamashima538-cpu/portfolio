"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { hero, navLinks, site } from "@/lib/content";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-white/10 bg-[#030712] shadow-md shadow-black/30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 md:px-6 md:py-4">
        <Link
          href="#"
          className="shrink-0 text-lg font-bold tracking-tight text-white md:text-xl"
          onClick={() => setOpen(false)}
        >
          {site.name}
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="メイン">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={hero.ctaPrimaryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-[#030712] transition hover:bg-accent-soft lg:inline-flex"
        >
          {hero.ctaPrimary}
        </a>

        <button
          type="button"
          className="rounded-lg p-2 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 bg-[#0a0f1a] px-4 py-4 lg:hidden"
          aria-label="モバイルメニュー"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-3 text-slate-200 hover:bg-white/10 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={hero.ctaPrimaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-xl bg-accent py-3 text-center font-semibold text-[#030712]"
              onClick={() => setOpen(false)}
            >
              {hero.ctaPrimary}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
