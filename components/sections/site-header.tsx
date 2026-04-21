"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#e2e8f0]/80 bg-white/95 backdrop-blur">
      <Container className="flex h-24 items-center justify-between">
        <Link href="/" className="flex h-14 items-center">
          <Image
            src="/images/americorp-logo.png"
            alt="Americorp"
            width={336}
            height={56}
            className="h-14 w-auto"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                item.href === "/vendor-transition" && pathname === "/vendor-transition"
                  ? "page"
                  : undefined
              }
              className={`text-sm font-medium transition-colors hover:text-[#0f172a] ${
                item.href === "/vendor-transition" && pathname === "/vendor-transition"
                  ? "text-[#0f172a]"
                  : "text-[#334155]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button asChild size="lg" className="h-10 rounded-none px-6 text-sm">
          <Link href="/#contact">
            Request a Consultation
          </Link>
        </Button>
      </Container>
    </header>
  );
}
