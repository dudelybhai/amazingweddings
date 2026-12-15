"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { navigation } from "@/content/site";
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label="Amazing Weddings home"
        >
          <Image
            className="logo"
            src="/logo.svg"
            alt="Amazing Weddings"
            width={158}
            height={72}
            priority
          />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close ✕" : "Menu ☰"}
        </button>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={open ? "navigation open" : "navigation"}
        >
          {navigation.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="button nav-cta"
            onClick={() => setOpen(false)}
          >
            Plan with us <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
