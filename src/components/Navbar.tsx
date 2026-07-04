"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Heart } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "px-3 py-2 sm:px-6" : "px-0 py-4"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 transition-all duration-500 sm:px-6 ${
          scrolled ? "glass-panel shadow-lg shadow-maroon/5" : "bg-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-3 py-2">
          <span className="relative flex h-16 w-16 items-center justify-center sm:h-[4.5rem] sm:w-[4.5rem]">
            <Image
              src="/images/logo.png"
              alt="Shri Hari Dham Sanatan Trust logo"
              width={96}
              height={96}
              className="relative h-full w-full rounded-full object-cover"
              priority
            />
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-sm font-bold text-maroon">Shri Hari Dham</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-ink-soft">Sanatan Trust</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap text-sm font-medium text-ink-soft transition-colors hover:text-saffron after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-saffron after:to-temple-red after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#donate"
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-saffron to-temple-red px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-saffron/30 transition-transform hover:scale-105 sm:flex"
          >
            <Heart className="h-4 w-4" /> Donate
          </Link>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-maroon transition-colors hover:bg-saffron-pale lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mx-3 mt-2 overflow-hidden rounded-2xl glass-panel lg:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-ink-soft transition-colors hover:bg-saffron-pale hover:text-saffron"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/#donate"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-saffron to-temple-red px-5 py-3 text-sm font-semibold text-white"
              >
                <Heart className="h-4 w-4" /> Donate Now
              </Link>
              <p className="mt-3 px-4 text-xs text-ink-soft">{SITE.tagline}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
