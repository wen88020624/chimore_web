"use client";

import { COMPANY_NAME } from "@utils/site-constants";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./Header.module.scss";

const navItems = [
  { href: "/", label: "首頁" },
  { href: "/intro", label: "公司簡介" },
  { href: "/service", label: "服務項目" },
  { href: "/projects", label: "案例實績" },
  { href: "/contact", label: "聯絡我們" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // 首頁最上方疊在主視覺上；捲動或展開選單後改為白底
  const transparent = pathname === "/" && !scrolled && !menuOpen;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={[
        styles.siteHeader,
        pathname === "/" && styles.overHero,
        transparent && styles.transparent,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.headerInner}>
        <Link href="/" className={styles.brand} onClick={closeMenu}>
          <Image
            src="/assets/brandMark.png"
            alt=""
            width={44}
            height={44}
            priority
            className={styles.brandIcon}
          />
          <span className={styles.brandName}>{COMPANY_NAME}</span>
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path
              d={menuOpen ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"}
            />
          </svg>
          {menuOpen ? "關閉" : "選單"}
        </button>

        <nav
          id="site-nav"
          aria-label="主選單"
          className={menuOpen ? styles.navOpen : styles.nav}
        >
          <ul className={styles.headerNav}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={
                    isActive(item.href) ? styles.activeLink : styles.navLink
                  }
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
