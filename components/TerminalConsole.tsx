"use client";

import React, { useState } from "react";
import { Terminal, Copy, Check, Play } from "lucide-react";

interface CommandScenario {
  id: string;
  label: string;
  command: string;
  output: { text: string; status: "success" | "info" | "highlight" }[];
}

const scenarios: CommandScenario[] = [
  {
    id: "docker-compose",
    label: "Docker Compose Cluster",
    command: "docker compose -f docker-compose.prod.yml up -d --build",
    output: [
      { text: "✔ Network kralo-internal-mesh created (bridge driver)", status: "info" },
      { text: "✔ Container kralo-api-gateway started [Port :443 -> :8080]", status: "success" },
      { text: "✔ Container kralo-microservices (4 replicas) healthy", status: "success" },
      { text: "🚀 Cluster online: Zero-downtime deployment finished cleanly.", status: "highlight" },
    ],
  },
  {
    id: "finops",
    label: "Cloud FinOps Audit",
    command: "kralo audit:finops --cloud=aws --detect-waste --auto-rightsize",
    output: [
      { text: "🔍 Scanning provisioned EC2, unused EBS volumes and idle NAT Gateways...", status: "info" },
      { text: "✔ 12 over-provisioned instances rightsized without latency impact", status: "success" },
      { text: "✔ Reserved Instances and Savings Plans strategy applied", status: "success" },
      { text: "💰 Facturación mensual reducida en un 44.5% (-$2,650 USD/mes)", status: "highlight" },
    ],
  },
  {
    id: "data-pipeline",
    label: "Pipeline Inferencia Privada",
    command: "kralo pipeline:sync --db=postgres --vector=qdrant --secure",
    output: [
      { text: "⚙ Conectando base de datos interna vía TLS 1.3...", status: "info" },
      { text: "✔ 35,000 registros indexados localmente en Qdrant Vector Engine", status: "success" },
      { text: "✔ Aislamiento de red verificado: Cero fuga hacia servicios externos", status: "success" },
      { text: "⚡ API de inferencia privada lista (latencia sub-120ms).", status: "highlight" },
    ],
  },
];

export function TerminalConsole() {
  const [activeScenario, setActiveScenario] = useState<CommandScenario>(scenarios[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(activeScenario.command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-xl mx-auto rounded-xl docker-terminal shadow-xl overflow-hidden font-mono text-xs">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#070A10] border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
          <span className="ml-2 text-slate-400 text-[11px] font-semibold flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-docker-400" />
            kralo-engine @ production [docker-cli]
          </span>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors px-2 py-1 rounded hover:bg-slate-800/80"
          title="Copiar comando"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span className="text-[10px]">{copied ? "Copiado" : "Copiar"}</span>
        </button>
      </div>

      {/* Scenario switcher tabs */}
      <div className="flex items-center gap-2 px-3 py-2 bg-[#0C1220] border-b border-slate-800/80 overflow-x-auto scrollbar-none">
        <span className="text-[10px] uppercase text-slate-400 tracking-wider font-semibold pl-1">
          Comando:
        </span>
        {scenarios.map((sc) => (
          <button
            key={sc.id}
            onClick={() => setActiveScenario(sc)}
            className={`px-3 py-1 rounded text-[11px] transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeScenario.id === sc.id
                ? "bg-docker-500 text-white font-medium shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
            }`}
          >
            <Play className={`w-2.5 h-2.5 ${activeScenario.id === sc.id ? "text-white" : "text-slate-400"}`} />
            {sc.label}
          </button>
        ))}
      </div>

      {/* Terminal Body */}
      <div className="p-4 sm:p-5 space-y-3 bg-[#0B0F19] min-h-[220px]">
        {/* Command line */}
        <div className="flex items-start gap-2 text-slate-200 font-medium">
          <span className="text-docker-400 font-bold select-none">➜</span>
          <span className="text-emerald-400 select-none">kralo-node</span>
          <span className="text-white flex-1 break-all">
            {activeScenario.command}
          </span>
        </div>

        {/* Outputs */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          {activeScenario.output.map((line, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-2 text-[12px] leading-relaxed ${
                line.status === "success"
                  ? "text-emerald-400"
                  : line.status === "highlight"
                  ? "text-docker-300 font-medium bg-docker-950/60 p-2.5 rounded border border-docker-800/60"
                  : "text-slate-300"
              }`}
            >
              <span>{line.text}</span>
            </div>
          ))}
        </div>

        {/* Blinking cursor */}
        <div className="flex items-center gap-1 pt-1 text-slate-400 font-mono text-[11px]">
          <span className="text-emerald-400 font-semibold">STATUS: OK</span>
          <span className="text-slate-500">—</span>
          <span className="text-slate-400">Containers healthy</span>
          <span className="inline-block w-2 h-4 bg-docker-400 animate-pulse ml-1"></span>
        </div>
      </div>
    </div>
  );
}
