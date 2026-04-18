"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { motion, AnimatePresence } from "framer-motion";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Arquitectura", href: "#architecture" },
    { label: "Filosofía", href: "#philosophy" },
    { label: "Capacidades", href: "#capabilities" },
    { label: "Blog", href: "#blog" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0B]/90 backdrop-blur-md border-b border-[#1F1F23]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-mono text-[#00D9A3] text-lg font-bold group-hover:glow-green-text transition-all">
            ▸
          </span>
          <span className="font-semibold text-[#F5F5F7] tracking-tight">
            AgentWorkroom
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/devjaime/AgentWorkroom"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
          >
            <GithubIcon size={16} />
            GitHub
          </a>
          <a
            href="#capabilities"
            className="text-sm px-4 py-2 rounded-md bg-[#00D9A3] text-[#0A0A0B] font-semibold hover:bg-[#00C492] transition-colors"
          >
            Empezar
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-[#A1A1AA] hover:text-[#F5F5F7]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="md:hidden bg-[#111113] border-b border-[#1F1F23] px-6 py-4 flex flex-col gap-4"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors py-1"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://github.com/devjaime/AgentWorkroom"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors py-1"
            >
              <GithubIcon size={16} />
              GitHub
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
