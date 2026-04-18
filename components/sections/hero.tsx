"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { TerminalMock } from "@/components/terminal-mock";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Radial glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,217,163,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        {/* Left: copy */}
        <div className="flex flex-col gap-6">
          {/* Badge */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-flex"
          >
            <a
              href="https://github.com/openclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#1F1F23] bg-[#111113] text-xs font-mono text-[#A1A1AA] hover:border-[#00D9A3]/40 hover:text-[#00D9A3] transition-all"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00D9A3] animate-pulse" />
              Construido sobre OpenClaw 2026.4.2
              <ExternalLink size={10} />
            </a>
          </motion.div>

          {/* H1 */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-[#F5F5F7]"
          >
            Tu sistema operativo{" "}
            <span className="text-[#00D9A3] glow-green-text">personal</span>{" "}
            de IA.
          </motion.h1>

          {/* Sub */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-lg text-[#A1A1AA] leading-relaxed max-w-md"
          >
            Local-first. Agnóstico por diseño. Corre 24/7 en tu hardware.
            Sin suscripciones, sin lock-in, sin datos en la nube.
          </motion.p>

          {/* Sub-tagline */}
          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-sm font-mono text-[#A1A1AA] border-l-2 border-[#00D9A3] pl-4 italic"
          >
            "Porque el acoplamiento al modelo es la nueva deuda técnica."
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="https://github.com/devjaime/AgentWorkroom"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#00D9A3] text-[#0A0A0B] font-semibold text-sm hover:bg-[#00C492] transition-colors glow-green"
            >
              <GithubIcon size={16} />
              Ver en GitHub
            </a>
            <a
              href="#philosophy"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#1F1F23] text-[#A1A1AA] text-sm hover:border-[#00D9A3]/40 hover:text-[#F5F5F7] transition-all"
            >
              Leer la filosofía
              <ArrowRight size={14} />
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex gap-8 pt-4 border-t border-[#1F1F23]"
          >
            {[
              { value: "4+", label: "Modelos activos" },
              { value: "24/7", label: "Uptime local" },
              { value: "0", label: "Datos en la nube" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-[#FF8A3D] font-mono">
                  {stat.value}
                </div>
                <div className="text-xs text-[#A1A1AA] mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: terminal */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
        >
          <TerminalMock />
        </motion.div>
      </div>
    </section>
  );
}
