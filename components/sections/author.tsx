"use client";

import { motion } from "framer-motion";
import { GithubIcon } from "@/components/icons";

export function AuthorSection() {
  return (
    <section className="py-24 border-t border-[#1F1F23] bg-[#111113]">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row gap-10 items-start"
        >
          {/* Avatar placeholder */}
          <div className="flex-shrink-0">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#00D9A3]/20 to-[#FF8A3D]/20 border border-[#1F1F23] flex items-center justify-center">
              <span className="text-3xl font-bold text-[#00D9A3] font-mono">JH</span>
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-4">
            <div>
              <span className="text-xs font-mono text-[#00D9A3] uppercase tracking-widest">
                Autor
              </span>
              <h2 className="text-2xl font-bold text-[#F5F5F7] tracking-tight mt-2">
                Jaime Hernández
              </h2>
              <p className="text-sm font-mono text-[#A1A1AA] mt-1">
                @devjaime · Backend/AI Engineer · Santiago, Chile
              </p>
            </div>

            <p className="text-[#A1A1AA] leading-relaxed max-w-xl">
              Construyo sistemas de backend e IA que operan en producción real.
              AgentWorkroom nació de la frustración con herramientas de IA que
              resuelven el problema siendo el cuello de botella: costosas,
              opacas, atadas a un proveedor. Prefiero infraestructura aburrida
              y confiable sobre demos brillantes e inestables.
            </p>

            <blockquote className="border-l-2 border-[#00D9A3] pl-4 italic">
              <p className="text-sm text-[#A1A1AA]">
                "La distinción más útil en ingeniería de sistemas: qué depende
                de mí y qué no. El modelo de turno no depende de mí.
                La arquitectura que lo contiene, sí."
              </p>
            </blockquote>

            <div className="flex gap-4 pt-2">
              <a
                href="https://github.com/devjaime"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
              >
                <GithubIcon size={16} />
                github.com/devjaime
              </a>
              <a
                href="https://twitter.com/devjaime"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
              >
                𝕏 @devjaime
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
