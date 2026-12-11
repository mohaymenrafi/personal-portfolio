"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MobileNav from "./mobile-nav";
import { RESUME_URL } from "@/lib/site";
import DepthReadout from "@/components/ocean/depth-readout";

export const navLinks = [
  { label: "Work", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <div
        className={`glass-nav flex w-full max-w-3xl items-center justify-between gap-6 rounded-full py-2 pl-5 pr-2 transition-shadow duration-500 ${
          scrolled ? "" : "shadow-none"
        }`}
      >
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-[-0.03em] text-foam"
          aria-label="Abdullah Rafi, home"
        >
          rafi<span className="text-biolume">.</span>
        </Link>

        <DepthReadout className="flex min-[1440px]:hidden" />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="rounded-full px-3.5 py-2 text-sm text-tide transition-colors hover:bg-foam/10 hover:text-foam"
            >
              {label}
            </Link>
          ))}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pill pill-primary ml-2 !min-h-9 !px-4 !py-1.5 text-sm"
          >
            Resume
          </a>
        </nav>

        <MobileNav navLinks={navLinks} />
      </div>
    </header>
  );
}
