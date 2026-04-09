"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";

// ─── Types ────────────────────────────────────────────────────
interface NavLink {
  label: string;
  href: string;
}

// ─── Data ─────────────────────────────────────────────────────
const NAV_LINKS: NavLink[] = [
  { label: "The Arsenal", href: "/arsenal" },
  { label: "Case Files", href: "/cases" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// ─── Component ────────────────────────────────────────────────
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Scroll detection
  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-300
        ${isScrolled
          ? "bg-dark/95 backdrop-blur-md border-b border-accent/10 py-4"
          : "bg-transparent py-6"
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="font-display text-accent text-2xl tracking-widest hover:text-white transition-colors"
        >
          M<span className="text-white">.</span>Dev
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`
                font-body font-semibold text-sm tracking-widest uppercase
                transition-colors duration-200
                ${pathname === link.href
                  ? "text-accent"
                  : "text-white/50 hover:text-accent"
                }
              `}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="
            hidden md:block
            font-display text-base tracking-widest
            bg-accent text-dark px-7 py-2.5
            hover:bg-white transition-colors duration-200
          "
        >
          Let's Make a Deal
        </Link>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-dark/98 border-t border-accent/10"
          >
            <div className="flex flex-col px-6 py-6 gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                    font-body font-semibold text-lg tracking-widest uppercase
                    transition-colors text-left
                    ${pathname === link.href
                      ? "text-accent"
                      : "text-white/60 hover:text-accent"
                    }
                  `}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="
                  font-display text-lg tracking-widest
                  bg-accent text-dark px-6 py-3 w-full text-center
                  hover:bg-white transition-colors duration-200
                "
              >
                Let's Make a Deal
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}