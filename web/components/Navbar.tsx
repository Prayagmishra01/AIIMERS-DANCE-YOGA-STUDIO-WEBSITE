"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "@/lib/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why Us" },
  { href: "#classes", label: "Classes" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const shell = scrolled
    ? "border-b border-maroon/10 bg-white/75 shadow-sm shadow-maroon-900/5 backdrop-blur-xl"
    : "border-b border-transparent bg-transparent";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${shell}`}
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8"
        aria-label="Primary"
      >
        <Link
          href="#top"
          className="group flex items-baseline gap-1.5 text-maroon-900"
        >
          <span className="font-brand text-2xl font-bold text-maroon sm:text-3xl">
            Aiimers
          </span>
          <span className="hidden text-xs font-medium uppercase tracking-widest text-maroon-800/70 sm:inline">
            Dance & Yoga
          </span>
        </Link>

        <ul className="hidden items-center gap-8 text-sm font-medium text-maroon-900/90 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="relative transition-colors hover:text-maroon-700 after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold-500 after:transition-transform hover:after:scale-x-100"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="tel:+918079044424"
              className="rounded-full border border-maroon/15 bg-white/60 px-4 py-2 text-maroon-900 shadow-sm backdrop-blur-sm transition hover:border-gold-500/50"
            >
              Call
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-maroon/10 bg-white/70 text-maroon-900 backdrop-blur-md md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Toggle menu</span>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-maroon-950/40 backdrop-blur-sm transition-opacity md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      />

      <div
        className={`fixed right-0 top-16 z-50 h-[calc(100dvh-4rem)] w-[min(100%,20rem)] border-l border-maroon/10 bg-beige/95 p-6 shadow-2xl shadow-maroon-900/20 backdrop-blur-xl transition-transform duration-300 ease-out md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="flex flex-col gap-4 text-base font-medium text-maroon-900">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2 hover:bg-white/60"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="tel:+918079044424"
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-2 hover:bg-white/60"
            >
              Call {SITE.phoneDisplay}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
