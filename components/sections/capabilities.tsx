"use client";

import { motion } from "framer-motion";
import {
  Brain,
  GitBranch,
  HardDrive,
  Layers,
  Lock,
  Repeat,
  Terminal,
  Zap,
} from "lucide-react";

const capabilities = [
  {
    icon: Repeat,
    title: "Switch de modelo en caliente",
    desc: "Cambia entre Claude, Llama, Gemma o Mistral sin reiniciar el agente ni perder contexto. El router selecciona el modelo óptimo por costo/capacidad.",
    tag: "core",
  },
  {
    icon: Brain,
    title: "Memoria persistente local",
    desc: "SQLite + vector DB en disco. El agente recuerda conversaciones, preferencias y contexto de proyectos. Sin APIs de memoria externas.",
    tag: "core",
  },
  {
    icon: Terminal,
    title: "Herramientas del sistema real",
    desc: "Acceso a filesystem, ejecución de código, browser headless, calendario, email. No es un chatbot: es un agente que opera en tu Mac.",
    tag: "tools",
  },
  {
    icon: Layers,
    title: "Orquestación multi-agente",
    desc: "Spawning de sub-agentes especializados. Un agente de research + uno de código + uno de redacción, coordinados por el planificador.",
    tag: "core",
  },
  {
    icon: GitBranch,
    title: "Workflows reproducibles",
    desc: "Define flujos como código YAML/Python. Cada workflow es versionable, testeable y auditable. Sin drag-and-drop builders que ocultan la lógica.",
    tag: "ops",
  },
  {
    icon: HardDrive,
    title: "Inferencia local opcional",
    desc: "Llama.cpp + Ollama integrados. Para tareas sensibles o cuando el presupuesto de tokens importa, todo corre en tu M4 sin salir a internet.",
    tag: "privacy",
  },
  {
    icon: Lock,
    title: "Cero datos en nube por defecto",
    desc: "La telemetría está desactivada. Los logs son tuyos. Las conversaciones no se usan para entrenar modelos. Opt-in para todo, opt-out imposible de ninguna forma implícita.",
    tag: "privacy",
  },
  {
    icon: Zap,
    title: "API REST + MCP",
    desc: "Surface pública con endpoints REST y soporte al Model Context Protocol. Intégralo en tu CI/CD, tu editor, tu dashboard. Es tuyo.",
    tag: "ops",
  },
];

const tagColors: Record<string, string> = {
  core: "#00D9A3",
  tools: "#FF8A3D",
  ops: "#A78BFA",
  privacy: "#60A5FA",
};

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="py-24 border-t border-[#1F1F23]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-[#00D9A3] uppercase tracking-widest">
            Capacidades
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F5F5F7] tracking-tight mt-3 mb-4">
            Lo que puede hacer tu workroom
          </h2>
          <p className="text-[#A1A1AA] max-w-lg leading-relaxed">
            No es un feature list de marketing. Es lo que funciona hoy,
            en producción, en el M4.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {capabilities.map((cap, i) => {
            const Icon = cap.icon;
            const tagColor = tagColors[cap.tag];
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="rounded-xl border border-[#1F1F23] bg-[#111113] p-6 flex flex-col gap-4 hover:border-[#2F2F33] transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-[#0A0A0B] border border-[#1F1F23] group-hover:border-[#2F2F33] transition-colors">
                    <Icon size={18} style={{ color: tagColor }} />
                  </div>
                  <span
                    className="text-xs font-mono px-2 py-0.5 rounded"
                    style={{
                      color: tagColor,
                      background: `${tagColor}15`,
                    }}
                  >
                    {cap.tag}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F5F7] mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {cap.desc}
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
