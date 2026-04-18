"use client";

import { motion } from "framer-motion";

const layers = [
  {
    id: "interface",
    label: "Interfaces",
    items: ["CLI", "REST API", "WebUI", "MCP"],
    color: "#00D9A3",
    desc: "Superficie pública",
  },
  {
    id: "orchestration",
    label: "Orquestación",
    items: ["OpenClaw Core", "Router de modelos", "Planificador", "Memory Manager"],
    color: "#00C492",
    desc: "Motor de agentes",
  },
  {
    id: "models",
    label: "Capa de modelos",
    items: ["Claude Opus/Sonnet", "Llama 3.3:70b", "Gemma 3", "Mistral", "Custom GGUF"],
    color: "#FF8A3D",
    desc: "Agnóstico — switch sin reinicio",
  },
  {
    id: "tools",
    label: "Herramientas",
    items: ["filesystem", "browser", "calendar", "email", "code exec", "web search"],
    color: "#A1A1AA",
    desc: "Acceso al sistema operativo real",
  },
  {
    id: "storage",
    label: "Persistencia local",
    items: ["SQLite (memoria)", "Vector DB", "File store"],
    color: "#6B6B76",
    desc: "Todo en disco local — 0 nube",
  },
];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 border-t border-[#1F1F23]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-[#00D9A3] uppercase tracking-widest">
            Arquitectura
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F5F5F7] tracking-tight mt-3 mb-4">
            Capas, no cajas negras
          </h2>
          <p className="text-[#A1A1AA] max-w-lg leading-relaxed">
            AgentWorkroom es una pila de componentes con responsabilidades claras.
            Podés reemplazar cualquier capa sin que el resto colapse.
          </p>
        </motion.div>

        {/* Layer diagram */}
        <div className="flex flex-col gap-3 max-w-3xl">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative"
            >
              <div className="flex items-stretch rounded-lg border border-[#1F1F23] bg-[#111113] overflow-hidden hover:border-[#2F2F33] transition-colors">
                {/* Color stripe */}
                <div
                  className="w-1 flex-shrink-0"
                  style={{ background: layer.color }}
                />

                <div className="flex-1 px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="sm:w-40 flex-shrink-0">
                    <div className="text-sm font-semibold text-[#F5F5F7]">
                      {layer.label}
                    </div>
                    <div className="text-xs text-[#A1A1AA] mt-0.5 font-mono">
                      {layer.desc}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {layer.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-[#0A0A0B] border border-[#1F1F23] text-[#A1A1AA]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Arrow connector */}
              {i < layers.length - 1 && (
                <div className="absolute -bottom-3 left-8 text-[#1F1F23] text-xs font-mono z-10">
                  ↓
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Hardware note */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-12 inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-[#111113] border border-[#1F1F23]"
        >
          <div className="w-2 h-2 rounded-full bg-[#FF8A3D] animate-pulse" />
          <span className="text-sm text-[#A1A1AA] font-mono">
            Corriendo en{" "}
            <span className="text-[#F5F5F7]">Mac Mini M4 (16GB)</span> —
            inferencia local para modelos hasta 70B cuantizados
          </span>
        </motion.div>
      </div>
    </section>
  );
}
