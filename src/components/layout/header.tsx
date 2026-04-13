"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "./nav-links";

const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "Rapid MVP Starter";

function getLinkClass(isActive: boolean) {
  return [
    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-100",
  ].join(" ");
}

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="site-container flex items-center justify-between py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          {appName}
        </Link>

        <button
          type="button"
          className="rounded-md border border-gray-300 px-3 py-2 text-sm md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          Menu
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={getLinkClass(pathname === link.href)}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {isOpen && (
        <nav id="mobile-nav" className="border-t border-gray-200 md:hidden">
          <div className="site-container flex flex-col gap-1 py-3" aria-label="Mobile Main">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={getLinkClass(pathname === link.href)}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
