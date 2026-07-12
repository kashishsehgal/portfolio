"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { siteConfig } from "@/lib/config";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/#resume", label: "Resume" },
  { href: "/#certifications", label: "Certifications" },
  { href: "/#contact", label: "Contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 border-b-2 border-ink bg-paper/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-3 flex items-center justify-between">
        <Link href="/" className="font-display font-bold text-lg">
          {siteConfig.name.split(" ")[0]}<span className="text-pink">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-1 font-mono text-[11.5px] uppercase tracking-wide">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="px-3 py-2 rounded-full text-ink-soft hover:bg-ink hover:text-paper transition font-medium"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            className="md:hidden btn"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            Menu
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t-2 border-ink flex flex-col p-3 gap-1 font-mono text-xs uppercase bg-paper">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2 rounded-full text-ink-soft hover:bg-ink hover:text-paper transition"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
