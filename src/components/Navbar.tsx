"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { navigation } from "@/data/site";
import Brand from "./Brand";

export default function Navbar() {
  const path = usePathname();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const open = openAt === path;

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpenAt(null);
        toggle.current?.focus();
      }
    }}>
      <div className="shell nav-shell">
        <Brand />
        <button ref={toggle} type="button" className="menu-toggle" aria-controls="primary-nav" aria-expanded={open} onClick={() => setOpenAt(open ? null : path)}>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7"><path d={open ? "m6 6 12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="primary-nav" className={`primary-nav${open ? " is-open" : ""}`} aria-label="Main navigation">
          {navigation.map(({ href, label }) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpenAt(null)}>{label}</Link>)}
        </nav>
      </div>
    </header>
  );
}