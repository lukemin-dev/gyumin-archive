"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { profile } from "@/data/profile";

const navLinks = [
  { href: "/projects", label: "프로젝트" },
  { href: "/experience", label: "경력" },
  { href: "/notes", label: "기술 노트" },
  { href: "/about", label: "소개" },
  { href: "/resume", label: "이력서" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header lang="ko" className="sticky top-0 z-50 border-b border-stone-300 bg-[#f4f1ea]">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6" aria-label="주요 메뉴">
        <Link href="/" className="text-base font-bold text-stone-950" aria-label="이규민 포트폴리오 첫 화면">
          {profile.name}
        </Link>

        <div className="hidden items-center gap-6 text-sm md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={active ? "font-semibold text-emerald-800" : "text-stone-700 hover:text-stone-950 hover:underline"}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/en" className="text-stone-600 hover:text-stone-950 hover:underline">EN</Link>
          <Link href="/jp" className="text-stone-600 hover:text-stone-950 hover:underline">JP</Link>
        </div>

        <button
          type="button"
          className="-mr-2 p-2 text-sm text-stone-700 md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? "닫기" : "메뉴"}
        </button>
      </nav>

      {mobileOpen && (
        <div id="mobile-navigation" className="border-t border-stone-300 md:hidden">
          <div className="mx-auto grid max-w-5xl px-5 py-3 text-base">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`py-2.5 ${isActive(link.href) ? "font-semibold text-emerald-800" : "text-stone-700"}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-5 border-t border-stone-300 pt-4 text-sm text-stone-700">
              <Link href="/en" onClick={() => setMobileOpen(false)}>English</Link>
              <Link href="/jp" onClick={() => setMobileOpen(false)}>日本語</Link>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
