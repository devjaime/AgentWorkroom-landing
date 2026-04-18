"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Clonar y configurar",
    code: `git clone https://github.com/devjaime/AgentWorkroom
cd AgentWorkroom
cp .env.example .env
# Editar .env con tus API keys (opcionales para modelos cloud)`,
  },
  {
    step: "02",
    title: "Instalar dependencias",
    code: `pip install -r requirements.txt
# O con uv (recomendado):
uv sync`,
  },
  {
    step: "03",
    title: "Levantar el workroom",
    code: `python -m agentworkroom serve
# → API en http://localhost:8000
# → UI en http://localhost:3000
# → MCP en ws://localhost:8001`,
  },
  {
    step: "04",
    title: "Tu primer agente",
    code: `agent run \\
  --model llama3.3:70b \\
  --task "Resume este PDF y crea un Notion page" \\
  --tools fs,browser,notion`,
  },
];

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group mt-3">
      <pre className="bg-[#0A0A0B] border border-[#1F1F23] rounded-lg p-4 text-xs font-mono text-[#A1A1AA] overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 p-1.5 rounded bg-[#1F1F23] border border-[#2F2F33] text-[#A1A1AA] hover:text-[#F5F5F7] opacity-0 group-hover:opacity-100 transition-all"
        aria-label="Copy code"
      >
        {copied ? <Check size={12} className="text-[#00D9A3]" /> : <Copy size={12} />}
      </button>
    </div>
  );
}

export function QuickstartSection() {
  return (
    <section className="py-24 border-t border-[#1F1F23] bg-[#111113]">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-[#00D9A3] uppercase tracking-widest">
            Quickstart
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F5F5F7] tracking-tight mt-3 mb-4">
            En marcha en 4 pasos
          </h2>
          <p className="text-[#A1A1AA] max-w-md mx-auto">
            Sin Docker requerido. Sin cuenta en ningún servicio. Solo Python y tu hardware.
          </p>
        </motion.div>

        <div className="flex flex-col gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex gap-6"
            >
              {/* Step number + line */}
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0 w-10 h-10 rounded-full border border-[#00D9A3]/30 bg-[#00D9A3]/10 flex items-center justify-center">
                  <span className="text-xs font-mono font-bold text-[#00D9A3]">
                    {s.step}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 bg-[#1F1F23] mt-3" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-8">
                <h3 className="text-base font-semibold text-[#F5F5F7]">
                  {s.title}
                </h3>
                <CodeBlock code={s.code} />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="text-center mt-8"
        >
          <a
            href="https://github.com/devjaime/AgentWorkroom"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-[#00D9A3] text-[#0A0A0B] font-semibold text-sm hover:bg-[#00C492] transition-colors"
          >
            Ver documentación completa →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
