"use client";

import { motion } from "framer-motion";

const theirColumn = [
  "Precios que escalan sin aviso",
  "Deprecaciones de endpoints",
  "Regresiones silenciosas entre versiones",
  "Cambios de términos de servicio",
  "Rate limits arbitrarios",
  "Latencia dictada por su infraestructura",
];

const ourColumn = [
  "La arquitectura que absorbe esos cambios",
  "El router que decide qué modelo usar",
  "La capa de memoria desacoplada del proveedor",
  "El cache semántico que reduce dependencia",
  "Los workflows definidos como código",
  "El hardware propio como fallback garantizado",
];

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="py-28 border-t border-[#1F1F23] bg-[#111113]"
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <span className="text-xs font-mono text-[#00D9A3] uppercase tracking-widest">
            Filosofía
          </span>
        </motion.div>

        {/* Epicteto blockquote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-8 mb-14"
        >
          <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F5F5F7] tracking-tight leading-[1.15] italic">
            "Algunas cosas dependen de nosotros,{" "}
            <span className="text-[#A1A1AA] not-italic font-normal">
              otras no.
            </span>
            "
          </p>
          <cite className="block mt-4 text-sm font-mono text-[#A1A1AA] not-italic">
            — Epicteto, Enquiridión, § I
          </cite>
        </motion.blockquote>

        {/* Two-column table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid md:grid-cols-2 gap-px bg-[#1F1F23] rounded-xl overflow-hidden border border-[#1F1F23]"
        >
          {/* Not in our control */}
          <div className="bg-[#0E0E10] p-8">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-[#FF8A3D]" />
              <span className="text-xs font-mono text-[#FF8A3D] uppercase tracking-widest">
                No dependen de nosotros
              </span>
            </div>
            <ul className="flex flex-col gap-3">
              {theirColumn.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 flex-shrink-0 w-4 h-4 rounded border border-[#FF8A3D]/30 flex items-center justify-center">
                    <span className="text-[#FF8A3D] text-[10px] leading-none">✕</span>
                  </span>
                  <span className="text-sm text-[#A1A1AA]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* In our control */}
          <div className="bg-[#0A0A0B] p-8">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-[#00D9A3]" />
              <span className="text-xs font-mono text-[#00D9A3] uppercase tracking-widest">
                Sí dependen de nosotros
              </span>
            </div>
            <ul className="flex flex-col gap-3">
              {ourColumn.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 flex-shrink-0 w-4 h-4 rounded border border-[#00D9A3]/30 flex items-center justify-center">
                    <span className="text-[#00D9A3] text-[10px] leading-none">✓</span>
                  </span>
                  <span className="text-sm text-[#F5F5F7]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Closer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-10 text-base text-[#A1A1AA] text-center"
        >
          A eso lo llamo{" "}
          <span className="text-[#00D9A3] font-semibold">agnosticismo de IA.</span>
        </motion.p>
      </div>
    </section>
  );
}
