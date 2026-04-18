"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";

export function CTASection() {
  return (
    <section className="py-32 border-t border-[#1F1F23] relative overflow-hidden">
      {/* Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,217,163,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-mono text-[#00D9A3] uppercase tracking-widest">
            Open source
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#F5F5F7] tracking-tight mt-4 mb-6 leading-[1.1]">
            Tu workroom. Tu hardware.{" "}
            <span className="text-[#00D9A3]">Tus reglas.</span>
          </h2>

          <p className="text-lg text-[#A1A1AA] max-w-xl mx-auto mb-10 leading-relaxed">
            AgentWorkroom es open-source porque la soberanía sobre tu IA
            empieza por poder leer el código que la controla.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://github.com/devjaime/AgentWorkroom"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-[#00D9A3] text-[#0A0A0B] font-bold text-base hover:bg-[#00C492] transition-colors glow-green"
            >
              <GithubIcon size={18} />
              Ver en GitHub
            </a>
            <a
              href="#philosophy"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-[#1F1F23] text-[#A1A1AA] text-base hover:border-[#00D9A3]/30 hover:text-[#F5F5F7] transition-all"
            >
              Leer la filosofía
              <ArrowRight size={16} />
            </a>
          </div>

          <p className="mt-8 text-xs font-mono text-[#A1A1AA]">
            MIT License · Sin VC money · Sin runway que quemar
          </p>
        </motion.div>
      </div>
    </section>
  );
}
