"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { RESUME_URL } from "@/lib/site";

interface NavLink {
  label: string;
  href: string;
}

export default function MobileNav({ navLinks }: { navLinks: NavLink[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          aria-label="Open menu"
          className="pill pill-glass !min-h-10 !px-3 !py-2"
        >
          <Menu className="size-5" />
        </SheetTrigger>
        <SheetContent
          side="right"
          className="w-[78vw] max-w-xs border-l border-foam/10 bg-[#061c28]/95 backdrop-blur-xl"
        >
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <nav aria-label="Mobile" className="flex h-full flex-col justify-center gap-2 px-8">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="font-display py-2 text-2xl font-medium tracking-[-0.02em] text-foam transition-colors hover:text-biolume"
              >
                {label}
              </a>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pill pill-primary mt-6 self-start"
            >
              Resume
            </a>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
