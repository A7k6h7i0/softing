"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeLink = useScrollSpy(navLinks.map((l) => l.href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-white/95 py-3 shadow-lg shadow-black/5 backdrop-blur-md"
          : "bg-transparent py-5"
      )}
    >
      <div className="flex w-full items-center justify-between px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <a href="#home" className="group flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-softing-purple transition-transform group-hover:scale-105">
            <span className="text-lg font-bold text-white">S</span>
          </div>
          <span
            className={cn(
              "text-xl font-bold transition-colors",
              scrolled ? "text-softing-dark" : "text-white"
            )}
          >
            Soft<span className="text-softing-teal">ing</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-300",
                activeLink === link.href
                  ? scrolled
                    ? "bg-softing-purple/10 text-softing-purple"
                    : "bg-white/15 text-white"
                  : scrolled
                    ? "text-softing-gray hover:text-softing-purple"
                    : "text-white/80 hover:text-white"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Button
            href="#pricing"
            variant={scrolled ? "primary" : "secondary"}
            size="sm"
          >
            Get Started
          </Button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={cn(
            "rounded-lg p-2 transition-colors xl:hidden",
            scrolled ? "text-softing-dark" : "text-white"
          )}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-white xl:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                    activeLink === link.href
                      ? "bg-softing-purple/10 text-softing-purple"
                      : "text-softing-gray hover:bg-gray-50"
                  )}
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 px-4">
                <Button href="#pricing" variant="primary" size="md" className="w-full">
                  Get Started
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
