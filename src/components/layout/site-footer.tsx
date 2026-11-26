import Link from "next/link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-sm font-extrabold text-ink">
            {siteConfig.name}
          </p>
          <p className="mt-1 max-w-md text-xs leading-relaxed text-ink/50">
            {siteConfig.description}
          </p>
        </div>
        <nav aria-label="Navigasi kategori" className="flex flex-wrap gap-x-5 gap-y-2">
          {siteConfig.nav
            .filter((item) => item.href.startsWith("/categories/"))
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-ink/60 transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
        </nav>
      </Container>
      <Container className="border-t border-line py-4">
        <p className="text-xs text-ink/40">
          © {siteConfig.copyrightYear} {siteConfig.name}
        </p>
      </Container>
    </footer>
  );
}
