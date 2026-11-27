"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  DesktopNav,
  DesktopNavFallback,
  MobileNavLinks,
  MobileNavLinksFallback,
} from "@/components/layout/site-nav";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={cn(
        "sticky top-0 z-50 border-b text-white transition-all duration-300",
        scrolled
          ? "border-white/10 bg-ink/95 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          : "border-white/5 bg-ink/80 backdrop-blur-lg",
      )}
    >
      <ScrollProgress />
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="Cmon Competition! — beranda"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-lime font-display text-sm font-extrabold text-ink shadow-[0_0_28px_-4px_rgba(216,255,62,0.55)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            C!
          </span>
          <span className="font-display text-base font-extrabold tracking-tight text-white">
            Cmon <span className="text-white/45">Competition!</span>
          </span>
        </Link>

        <Suspense fallback={<DesktopNavFallback />}>
          <DesktopNav />
        </Suspense>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "hidden text-white/70 hover:bg-white/10 hover:text-white sm:inline-flex",
            )}
          >
            Masuk
          </Link>
          <Link
            href="/competitions"
            className={cn(
              buttonVariants({ variant: "primary", size: "sm" }),
              "hidden sm:inline-flex",
            )}
          >
            Jelajahi
          </Link>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10 md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Navigasi seluler"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="absolute inset-x-0 top-16 overflow-hidden border-b border-white/10 bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              <Suspense
                fallback={<MobileNavLinksFallback onNavigate={() => setOpen(false)} />}
              >
                <MobileNavLinks onNavigate={() => setOpen(false)} />
              </Suspense>
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                <Link
                  href="/login"
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "sm" }),
                    "border-white/15 bg-white/5 text-white hover:bg-white/10",
                  )}
                  onClick={() => setOpen(false)}
                >
                  Masuk
                </Link>
                <Link
                  href="/competitions"
                  className={buttonVariants({ variant: "primary", size: "sm" })}
                  onClick={() => setOpen(false)}
                >
                  Jelajahi
                </Link>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
