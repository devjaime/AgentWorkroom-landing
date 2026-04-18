"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    date: "2026-04-15",
    tag: "filosofía",
    title: "Por qué el lock-in al modelo es la nueva deuda técnica",
    excerpt:
      "Cada abstracción que no puedes reemplazar es una deuda. Los modelos de lenguaje no son la excepción. Cómo diseñar sistemas agnósticos desde el primer commit.",
    readTime: "8 min",
    tagColor: "#00D9A3",
  },
  {
    date: "2026-04-10",
    tag: "arquitectura",
    title: "OpenClaw internals: cómo funciona el router de modelos",
    excerpt:
      "Un tour por el router que decide qué modelo ejecuta cada tarea. Scoring por latencia, costo por token, capacidades requeridas y fallback chain.",
    readTime: "12 min",
    tagColor: "#FF8A3D",
  },
  {
    date: "2026-04-05",
    tag: "ops",
    title: "Mac Mini M4 como servidor de inferencia: la guía real",
    excerpt:
      "Benchmarks de Llama 3.3 70B cuantizado en M4 con 16GB. Cuándo compensa el local, cuándo no, y qué modelo corre en qué condiciones.",
    readTime: "15 min",
    tagColor: "#A78BFA",
  },
];

export function BlogSection() {
  return (
    <section id="blog" className="py-24 border-t border-[#1F1F23]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <span className="text-xs font-mono text-[#00D9A3] uppercase tracking-widest">
              Blog
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#F5F5F7] tracking-tight mt-3">
              Artículos recientes
            </h2>
          </div>
          <a
            href="/blog"
            className="hidden sm:flex items-center gap-1 text-sm text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
          >
            Ver todos <ArrowRight size={14} />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-xl border border-[#1F1F23] bg-[#111113] p-6 flex flex-col gap-4 hover:border-[#2F2F33] transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded"
                  style={{
                    color: post.tagColor,
                    background: `${post.tagColor}15`,
                  }}
                >
                  {post.tag}
                </span>
                <span className="text-xs text-[#A1A1AA] font-mono">
                  {post.date}
                </span>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[#F5F5F7] leading-snug mb-2 group-hover:text-[#00D9A3] transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-auto flex items-center justify-between">
                <span className="text-xs text-[#A1A1AA] font-mono">
                  {post.readTime} lectura
                </span>
                <ArrowRight
                  size={14}
                  className="text-[#A1A1AA] group-hover:text-[#00D9A3] group-hover:translate-x-1 transition-all"
                />
              </div>
            </motion.article>
          ))}
        </div>

        <div className="sm:hidden mt-8 text-center">
          <a
            href="/blog"
            className="text-sm text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors inline-flex items-center gap-1"
          >
            Ver todos los artículos <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
