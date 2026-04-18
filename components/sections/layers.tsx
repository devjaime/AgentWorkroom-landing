"use client";

import { motion } from "framer-motion";

const layers = [
  {
    emoji: "⚙️",
    title: "Cache semántico",
    desc: "Memoria externa del ingeniero. Lo que ya resolví no lo vuelvo a pagar. El agente consulta embeddings locales antes de enviar tokens a cualquier frontier model.",
    metric: "Casos reales: 73% menos factura, hit rate 67%",
    metricColor: "#00D9A3",
    tag: "ahorro",
  },
  {
    emoji: "🔀",
    title: "Routing local-first",
    desc: "El modelo correcto para la tarea correcta. Tareas simples van a modelos locales (Llama, Gemma). Cloud solo cuando la complejidad lo justifica.",
    metric: "RouteLLM: 95% de la calidad de GPT-4 usando solo el 26% de las queries en frontier",
    metricColor: "#FF8A3D",
    tag: "eficiencia",
  },
  {
    emoji: "🔓",
    title: "Portabilidad real",
    desc: "Prompts, tools y memoria desacoplados del proveedor. Migrar de Claude a Llama es cambiar una línea de config, no reescribir el sistema.",
    metric: "MCP ya es estándar abierto bajo la Linux Foundation",
    metricColor: "#A78BFA",
    tag: "libertad",
  },
];

const tagColors: Record<string, string> = {
  ahorro: "#00D9A3",
  eficiencia: "#FF8A3D",
  libertad: "#A78BFA",
};

export function LayersSection() {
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
          <span className="text-xs font-mono text-[#00D9A3] uppercase tracking-widest">
            Las 3 capas
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F5F5F7] tracking-tight mt-3 mb-3">
            Las 3 capas del agnosticismo
          </h2>
          <p className="text-[#A1A1AA] max-w-lg text-sm leading-relaxed">
            No es un manifiesto, es una arquitectura concreta con métricas reales.
            Cada capa resuelve una dimensión del problema de acoplamiento.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {layers.map((layer, i) => {
            const tagColor = tagColors[layer.tag];
            return (
              <motion.div
                key={layer.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.12 }}
                className="rounded-xl border border-[#1F1F23] bg-[#111113] p-7 flex flex-col gap-5 hover:border-[#2F2F33] transition-colors"
              >
                {/* Icon + tag */}
                <div className="flex items-start justify-between">
                  <span className="text-3xl" role="img" aria-label={layer.title}>
                    {layer.emoji}
                  </span>
                  <span
                    className="text-xs font-mono px-2 py-0.5 rounded mt-1"
                    style={{
                      color: tagColor,
                      background: `${tagColor}18`,
                    }}
                  >
                    {layer.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-bold text-[#F5F5F7]">{layer.title}</h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{layer.desc}</p>
                </div>

                {/* Metric */}
                <div className="mt-auto pt-4 border-t border-[#1F1F23]">
                  <p
                    className="text-xs font-mono leading-relaxed"
                    style={{ color: layer.metricColor }}
                  >
                    {layer.metric}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
