"use client";

import { motion } from "framer-motion";

const cards = [
  {
    stat: "-73%",
    title: "Colapso de razonamiento en Claude Opus 4.6",
    desc: "Telemetría forense sobre 6.852 sesiones de producción. La misma arquitectura, el modelo actualizado sin aviso.",
    color: "#FF8A3D",
  },
  {
    stat: "#1",
    title: "El backlash de GPT-5 fue el mayor en la historia de OpenAI",
    desc: "Cambio de política de precios, degradación silenciosa de resultados. Equipos enteros reescribiendo prompts de la noche a la mañana.",
    color: "#FF8A3D",
  },
  {
    stat: "7 días",
    title: "Gemini deprecó endpoints en producción con una semana de aviso",
    desc: "No fue un bug. Fue una decisión de negocio. Tu SLA no era parte de su ecuación.",
    color: "#FF8A3D",
  },
];

export function ProblemSection() {
  return (
    <section className="py-24 border-t border-[#1F1F23]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="text-xs font-mono text-[#FF8A3D] uppercase tracking-widest">
            El problema
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F5F5F7] tracking-tight mt-3">
            Los modelos cambian.
            <br />
            <span className="text-[#A1A1AA]">Tu arquitectura no debería.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {cards.map((card, i) => (
            <motion.div
              key={card.stat}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="rounded-xl border border-[#1F1F23] bg-[#111113] p-7 flex flex-col gap-4 hover:border-[#2F2F33] transition-colors"
            >
              {/* Big stat */}
              <div
                className="text-5xl font-bold font-mono leading-none"
                style={{ color: card.color }}
              >
                {card.stat}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#F5F5F7] leading-snug mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section closer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 text-center text-sm font-mono text-[#A1A1AA] border border-[#1F1F23] rounded-lg py-3 px-5 inline-block"
        >
          "El acoplamiento al modelo es la nueva deuda técnica."
        </motion.p>
      </div>
    </section>
  );
}
