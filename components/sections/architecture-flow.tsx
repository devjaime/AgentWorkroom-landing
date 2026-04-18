"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  type Connection,
  type NodeTypes,
  Handle,
  Position,
  BackgroundVariant,
} from "reactflow";
import "reactflow/dist/style.css";
import { motion } from "framer-motion";

/* ------------------------------------------------------------------ */
/* Custom node types                                                    */
/* ------------------------------------------------------------------ */

function InterfaceNode({ data }: { data: { label: string; sub: string } }) {
  return (
    <div className="px-4 py-3 rounded-lg border border-[#00D9A3]/40 bg-[#00D9A3]/10 min-w-[120px] text-center shadow-lg">
      <div className="text-xs font-mono font-bold text-[#00D9A3]">{data.label}</div>
      {data.sub && (
        <div className="text-[10px] text-[#A1A1AA] mt-0.5">{data.sub}</div>
      )}
      <Handle type="source" position={Position.Bottom} className="!bg-[#00D9A3] !border-0 !w-2 !h-2" />
    </div>
  );
}

function CoreNode({ data }: { data: { label: string; sub: string } }) {
  return (
    <div className="px-5 py-3 rounded-xl border border-[#1F1F23] bg-[#111113] min-w-[160px] text-center shadow-xl">
      <Handle type="target" position={Position.Top} className="!bg-[#00D9A3] !border-0 !w-2 !h-2" />
      <div className="text-xs font-mono font-bold text-[#F5F5F7]">{data.label}</div>
      {data.sub && (
        <div className="text-[10px] text-[#A1A1AA] mt-0.5">{data.sub}</div>
      )}
      <Handle type="source" position={Position.Bottom} className="!bg-[#A1A1AA] !border-0 !w-2 !h-2" />
    </div>
  );
}

function ModelNode({ data }: { data: { label: string; sub: string; local?: boolean } }) {
  return (
    <div
      className={`px-4 py-3 rounded-lg border min-w-[110px] text-center shadow-md ${
        data.local
          ? "border-[#FF8A3D]/40 bg-[#FF8A3D]/08"
          : "border-[#1F1F23] bg-[#0A0A0B]"
      }`}
    >
      <Handle type="target" position={Position.Top} className="!bg-[#A1A1AA] !border-0 !w-2 !h-2" />
      <div
        className="text-xs font-mono font-semibold"
        style={{ color: data.local ? "#FF8A3D" : "#A1A1AA" }}
      >
        {data.label}
      </div>
      {data.sub && (
        <div className="text-[10px] text-[#A1A1AA]/70 mt-0.5">{data.sub}</div>
      )}
    </div>
  );
}

function StorageNode({ data }: { data: { label: string; sub: string } }) {
  return (
    <div className="px-4 py-3 rounded-lg border border-[#A78BFA]/30 bg-[#A78BFA]/08 min-w-[120px] text-center">
      <Handle type="target" position={Position.Top} className="!bg-[#A78BFA] !border-0 !w-2 !h-2" />
      <div className="text-xs font-mono font-semibold text-[#A78BFA]">{data.label}</div>
      {data.sub && (
        <div className="text-[10px] text-[#A1A1AA] mt-0.5">{data.sub}</div>
      )}
    </div>
  );
}

const nodeTypes: NodeTypes = {
  interface: InterfaceNode,
  core: CoreNode,
  model: ModelNode,
  storage: StorageNode,
};

/* ------------------------------------------------------------------ */
/* Graph data                                                           */
/* ------------------------------------------------------------------ */

type NodeData = { label: string; sub: string; local?: boolean };

const initialNodes: import("reactflow").Node<NodeData>[] = [
  // Interfaces (row 1)
  { id: "cli",    type: "interface", position: { x: 0,   y: 0   }, data: { label: "CLI",     sub: "agent run" } },
  { id: "api",    type: "interface", position: { x: 150, y: 0   }, data: { label: "REST API", sub: ":8000"    } },
  { id: "webui",  type: "interface", position: { x: 300, y: 0   }, data: { label: "Web UI",   sub: ":3000"    } },
  { id: "mcp",    type: "interface", position: { x: 450, y: 0   }, data: { label: "MCP",      sub: ":8001"    } },

  // Core (row 2)
  { id: "orch",   type: "core", position: { x: 100, y: 130 }, data: { label: "Orquestador OpenClaw", sub: "plan · act · reflect" } },
  { id: "router", type: "core", position: { x: 320, y: 130 }, data: { label: "Router de Modelos",    sub: "cost · latency · cap"  } },

  // Models (row 3)
  { id: "claude",  type: "model", position: { x: 0,   y: 270 }, data: { label: "Claude Opus/Sonnet", sub: "frontier" } },
  { id: "llama",   type: "model", position: { x: 150, y: 270 }, data: { label: "Llama 3.3:70b",       sub: "local", local: true } },
  { id: "gemma",   type: "model", position: { x: 300, y: 270 }, data: { label: "Gemma 3",             sub: "local", local: true } },
  { id: "mistral", type: "model", position: { x: 450, y: 270 }, data: { label: "Mistral",             sub: "local", local: true } },

  // Storage (row 4)
  { id: "sqlite", type: "storage", position: { x: 60,  y: 400 }, data: { label: "SQLite Memory", sub: "persistente" } },
  { id: "vector", type: "storage", position: { x: 240, y: 400 }, data: { label: "Vector DB",      sub: "embeddings" } },
  { id: "fs",     type: "storage", position: { x: 400, y: 400 }, data: { label: "File Store",     sub: "local"      } },
];

const initialEdges = [
  // Interfaces → Orchestrator
  { id: "e-cli-orch",   source: "cli",   target: "orch",   animated: true, style: { stroke: "#00D9A3", strokeWidth: 1.5 } },
  { id: "e-api-orch",   source: "api",   target: "orch",   animated: true, style: { stroke: "#00D9A3", strokeWidth: 1.5 } },
  { id: "e-webui-orch", source: "webui", target: "orch",   animated: true, style: { stroke: "#00D9A3", strokeWidth: 1.5 } },
  { id: "e-mcp-router", source: "mcp",   target: "router", animated: true, style: { stroke: "#00D9A3", strokeWidth: 1.5 } },

  // Orch ↔ Router
  { id: "e-orch-router", source: "orch", target: "router", style: { stroke: "#1F1F23", strokeWidth: 2, strokeDasharray: "4 4" } },

  // Router → Models
  { id: "e-r-claude",  source: "router", target: "claude",  style: { stroke: "#A1A1AA", strokeWidth: 1 } },
  { id: "e-r-llama",   source: "router", target: "llama",   style: { stroke: "#FF8A3D", strokeWidth: 1.5 } },
  { id: "e-r-gemma",   source: "router", target: "gemma",   style: { stroke: "#FF8A3D", strokeWidth: 1.5 } },
  { id: "e-r-mistral", source: "router", target: "mistral", style: { stroke: "#FF8A3D", strokeWidth: 1.5 } },

  // Orch → Storage
  { id: "e-orch-sqlite", source: "orch", target: "sqlite", style: { stroke: "#A78BFA", strokeWidth: 1 } },
  { id: "e-orch-vector", source: "orch", target: "vector", style: { stroke: "#A78BFA", strokeWidth: 1 } },
  { id: "e-orch-fs",     source: "orch", target: "fs",     style: { stroke: "#A78BFA", strokeWidth: 1 } },
];

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function ArchitectureFlowSection() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  // Only render on client (react-flow needs DOM)
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section id="architecture" className="py-24 border-t border-[#1F1F23]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="text-xs font-mono text-[#00D9A3] uppercase tracking-widest">
            Arquitectura
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F5F5F7] tracking-tight mt-3 mb-3">
            Cómo funciona por dentro
          </h2>
          <p className="text-[#A1A1AA] text-sm max-w-lg leading-relaxed">
            Diagrama interactivo del flujo real. Podés arrastrarlo, hacer zoom y explorar
            las conexiones entre capas. Verde = local. Gris = frontier (cloud).
          </p>
        </motion.div>

        {/* Legend */}
        <div className="flex flex-wrap gap-5 mb-6 text-xs font-mono">
          {[
            { color: "#00D9A3", label: "Interfaces públicas" },
            { color: "#F5F5F7", label: "Core / Orquestación" },
            { color: "#FF8A3D", label: "Modelos locales" },
            { color: "#A1A1AA", label: "Frontier (cloud)" },
            { color: "#A78BFA", label: "Persistencia local" },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
              <span className="text-[#A1A1AA]">{l.label}</span>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-xl border border-[#1F1F23] overflow-hidden"
          style={{ height: 520 }}
        >
          {mounted ? (
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              nodeTypes={nodeTypes}
              fitView
              fitViewOptions={{ padding: 0.2 }}
              style={{ background: "#0A0A0B" }}
              proOptions={{ hideAttribution: true }}
            >
              <Background
                variant={BackgroundVariant.Dots}
                gap={24}
                size={1}
                color="#1F1F23"
              />
              <Controls
                style={{
                  background: "#111113",
                  border: "1px solid #1F1F23",
                  borderRadius: 8,
                }}
              />
              <MiniMap
                style={{ background: "#111113", border: "1px solid #1F1F23" }}
                nodeColor={(n) => {
                  if (n.type === "interface") return "#00D9A3";
                  if (n.type === "model" && n.data?.local) return "#FF8A3D";
                  if (n.type === "storage") return "#A78BFA";
                  return "#1F1F23";
                }}
              />
            </ReactFlow>
          ) : (
            <div className="w-full h-full bg-[#0A0A0B] flex items-center justify-center">
              <span className="text-xs font-mono text-[#A1A1AA]">Cargando diagrama...</span>
            </div>
          )}
        </motion.div>

        <p className="mt-4 text-xs font-mono text-[#A1A1AA]">
          Podés arrastrar los nodos. El router elige el modelo óptimo por tarea — local primero, frontier cuando aporta.
        </p>
      </div>
    </section>
  );
}
