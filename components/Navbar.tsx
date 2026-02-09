"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { playfair } from "@/app/layout";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const pathname = usePathname();

  // Scroll logic
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      // Glass effect only after scroll
      setScrolled(currentY > 40);

      // Hide / show on direction
      if (currentY > lastScrollY && currentY > 100) {
        setHidden(true);
        setOpen(false);
      } else {
        setHidden(false);
      }

      setLastScrollY(currentY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Active link underline
  const linkClass = (path) =>
    `relative pb-1 transition ${
      pathname === path
        ? "text-[#768665] after:w-full"
        : "after:w-0 hover:after:w-full"
    }
    after:absolute after:left-0 after:-bottom-0.5 after:h-[2px]
    after:bg-[#768665] after:transition-all after:duration-300`;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50"
    >
      {/* Glass container */}
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "bg-white/25 backdrop-blur-xl border-b border-white/30 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">

          {/* LEFT AREA */}
          <div className="flex items-center gap-4 w-full md:w-auto">
            {/* Hamburger (mobile only) */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden relative w-8 h-8 shrink-0"
            >
              <span
                className={`absolute h-0.5 w-8 bg-[#2f3e1f] transition ${
                  open ? "rotate-45 top-3.5" : "top-2"
                }`}
              />
              <span
                className={`absolute h-0.5 w-8 bg-[#2f3e1f] transition ${
                  open ? "opacity-0" : "top-4"
                }`}
              />
              <span
                className={`absolute h-0.5 w-8 bg-[#2f3e1f] transition ${
                  open ? "-rotate-45 top-3.5" : "top-6"
                }`}
              />
            </button>

            {/* LOGO → Mobile RIGHT, Desktop LEFT */}
            <Link
              href="/"
              className="ml-auto md:ml-0 text-2xl sm:text-3xl lg:text-4xl font-medium text-[#2f3e1f]"
            >
              Lilac Template
            </Link>
          </div>

          {/* DESKTOP LINKS */}
          <div
            className={`hidden md:flex gap-8 text-lg lg:text-xl text-[#2f3e1f] ${playfair.className}`}
          >
            <Link href="/blog" className={linkClass("/blog")}>
              Blog
            </Link>
            <Link href="/contact" className={linkClass("/contact")}>
              Contact
            </Link>
          </div>
        </nav>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="md:hidden overflow-hidden"
            >
              <div
                className={`px-6 pb-6 flex flex-col gap-4 text-lg text-[#2f3e1f] ${playfair.className}`}
              >
                <Link
                  href="/blog"
                  onClick={() => setOpen(false)}
                  className={linkClass("/blog")}
                >
                  Blog
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className={linkClass("/contact")}
                >
                  Contact
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
