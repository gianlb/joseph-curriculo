"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Para Quem É", href: "#who-its-for" },
  { label: "Resultados", href: "#outcomes" },
  { label: "Sobre", href: "#about" },
  { label: "Processo", href: "#how-it-works" },
  { label: "Recomendações", href: "#stories" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-6 pt-5 md:px-10 lg:px-16">
        <div className="flex items-center justify-between rounded-full border border-line/80 bg-white/75 px-5 py-3 shadow-[0_4px_24px_-12px_rgba(36,58,82,0.25)] backdrop-blur-md">
          <Link href="#top" className="flex items-center gap-2">
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-soft transition-colors hover:text-navy-deep"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="https://wa.me/00000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-navy px-5 py-2 text-sm font-semibold text-paper transition-colors duration-300 hover:bg-navy-deep"
          >
            Agendar Sessão
          </a>
        </div>
      </div>
    </motion.header>
  );
}
