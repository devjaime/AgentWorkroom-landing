"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const features = [
  "Datos procesados localmente",
  "Agnóstico de modelo (switch en <1s)",
  "Sin suscripción mensual",
  "Hardware propio",
  "Memoria persistente sin nube",
  "Acceso a herramientas del sistema",
  "Open-source y auditable",
  "Costo marginal ~$0",
];

const products = [
  {
    name: "AgentWorkroom",
    accent: "#00D9A3",
    featured: true,
    checks: [true, true, true, true, true, true, true, true],
  },
  {
    name: "Perplexity PC",
    accent: "#A1A1AA",
    featured: false,
    checks: [false, false, true, true, false, false, false, false],
  },
  {
    name: "ChatGPT Plus",
    accent: "#A1A1AA",
    featured: false,
    checks: [false, false, false, false, false, false, false, false],
  },
  {
    name: "Claude.ai Pro",
    accent: "#A1A1AA",
    featured: false,
    checks: [false, false, false, false, false, false, false, false],
  },
];

export function ComparisonSection() {
  return (
    <section className="py-24 max-w-6xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#F5F5F7] tracking-tight mb-4">
          ¿Por qué no simplemente usar{" "}
          <span className="text-[#A1A1AA]">X</span>?
        </h2>
        <p className="text-[#A1A1AA] max-w-xl mx-auto">
          Cada alternativa resuelve el problema del usuario siendo el problema.
          AgentWorkroom opera en tu stack, no en el de ellos.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="overflow-x-auto"
      >
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[#1F1F23]">
              <th className="text-left py-4 pr-6 text-sm text-[#A1A1AA] font-normal w-1/3">
                Característica
              </th>
              {products.map((p) => (
                <th
                  key={p.name}
                  className={`py-4 px-4 text-center text-sm font-semibold ${
                    p.featured ? "text-[#00D9A3]" : "text-[#A1A1AA]"
                  }`}
                >
                  <div
                    className={`inline-block px-3 py-1 rounded-md ${
                      p.featured ? "bg-[#00D9A3]/10 border border-[#00D9A3]/30" : ""
                    }`}
                  >
                    {p.name}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map((feat, fi) => (
              <tr
                key={feat}
                className="border-b border-[#1F1F23] hover:bg-[#111113] transition-colors"
              >
                <td className="py-4 pr-6 text-sm text-[#F5F5F7]">{feat}</td>
                {products.map((p) => (
                  <td key={p.name} className="py-4 px-4 text-center">
                    {p.checks[fi] ? (
                      <Check
                        size={16}
                        className="mx-auto text-[#00D9A3]"
                        strokeWidth={2.5}
                      />
                    ) : (
                      <X
                        size={16}
                        className="mx-auto text-[#1F1F23]"
                        strokeWidth={2}
                      />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </section>
  );
}
