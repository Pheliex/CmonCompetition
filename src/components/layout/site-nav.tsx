"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const desktopLinkClass =
  "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors";

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi utama"
      className="hidden items-center gap-1 md:flex"
    >
      {siteConfig.nav.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              desktopLinkClass,
              active ? "text-white" : "text-white/55 hover:text-white",
            )}
          >
            {item.label}
            {active ? (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-lime"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

export function DesktopNavFallback() {
  return (
    <nav
      aria-label="Navigasi utama"
      className="hidden items-center gap-1 md:flex"
    >
      {siteConfig.nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(desktopLinkClass, "text-white/55 hover:text-white")}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function MobileNavLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();

  return (
    <>
      {siteConfig.nav.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-lime/10 text-lime"
                : "text-white/65 hover:bg-white/5 hover:text-white",
            )}
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

export function MobileNavLinksFallback({
  onNavigate,
}: {
  onNavigate: () => void;
}) {
  return (
    <>
      {siteConfig.nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/65 transition-colors hover:bg-white/5 hover:text-white"
          onClick={onNavigate}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}
