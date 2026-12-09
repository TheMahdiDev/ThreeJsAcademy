"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Boxes, Map, BookOpen, Rocket, ClipboardCheck, ListChecks, Dumbbell, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/roadmap", label: "نقشه راه", icon: Map },
  { href: "/learn", label: "آموزش کامل", icon: BookOpen },
  { href: "/projects", label: "پروژه‌های گیتهاب", icon: Rocket },
  { href: "/checklist", label: "چک‌لیست", icon: ClipboardCheck },
  { href: "/quiz", label: "۱۰۰۰ تست", icon: ListChecks },
  { href: "/exercises", label: "تمرین‌ها", icon: Dumbbell },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="size-9 rounded-lg bg-primary/15 border border-primary/40 flex items-center justify-center">
            <Boxes className="size-5 text-primary" />
          </span>
          <span className="font-bold text-lg">آکادمی Three.js</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                pathname.startsWith(l.href)
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          className="lg:hidden p-2 rounded-md hover:bg-accent cursor-pointer"
          onClick={() => setOpen((v) => !v)}
          aria-label="منو"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-border bg-background px-4 py-3 flex flex-col gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-2 px-3 py-2.5 rounded-md text-sm",
                pathname.startsWith(l.href)
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground"
              )}
            >
              <l.icon className="size-4" />
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
