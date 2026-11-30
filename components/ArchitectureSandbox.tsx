"use client";

import React, { useState } from "react";
import { 
  Cloud, 
  Cpu, 
  Database, 
  RefreshCw, 
  Activity,
  Server,
  Lock,
  Globe,
  Box
} from "lucide-react";

interface SandboxScenario {
  id: string;
  name: string;
  badge: string;
  description: string;
  metrics: {
    latency: string;
    throughput: string;
    availability: string;
    costOptimization: string;
  };
  nodes: {
    client: string;
    gateway: string;
    compute: string;
    storage: string;
  };
}

const scenarios: SandboxScenario[] = [
  {
    id: "microservices",
    name: "Carga Masiva con Contenedores Docker",
    badge: "Docker & Auto-Scaling",
    description: "Tráfico distribuido sin latencia a través de microservicios contenerizados sobre Docker y AWS con balanceo de carga elástico.",
    metrics: {
      latency: "14ms",
      throughput: "14,800 req/s",
      availability: "99.99%",
      costOptimization: "-42% gasto ocioso",
    },
    nodes: {
      client: "Clientes Web / Móviles",
      gateway: "Traefik / NGINX API Gateway",
      compute: "Docker Cluster (ECS / K8s)",
      storage: "PostgreSQL Multi-AZ + Redis",
    },
  },
  {
    id: "mlops",
    name: "Pipeline de Inferencia Privada",
    badge: "MLOps & Vector DB",
    description: "Procesamiento de datos en contenedores aislados que resuelven consultas y vectorización sin exponer información confidencial.",
    metrics: {
      latency: "240ms",
      throughput: "920 tokens/s",
      availability: "99.95%",
      costOptimization: "100% datos privados",
    },
    nodes: {
      client: "ERP / Sistemas Internos",
      gateway: "Auth Gateway & TLS 1.3",
      compute: "FastAPI Ingestion Node",
      storage: "Qdrant Vector DB + S3 Local",
    },
  },
  {
    id: "tracking",
    name: "Integración Server-Side y Webhooks",
    badge: "Webhooks & Sync",
    description: "Eventos transaccionales capturados directamente del lado del servidor y sincronizados con CRM y bases de datos en menos de 5 segundos.",
    metrics: {
      latency: "35ms",
      throughput: "100% trazabilidad",
      availability: "100%",
      costOptimization: "+35% leads efectivos",
    },
    nodes: {
      client: "Evento Webhook / Form",
      gateway: "API Gateway Serverless",
      compute: "Redis Task Queue Worker",
      storage: "HubSpot / Zoho + WhatsApp API",
    },
  },
];

export function ArchitectureSandbox() {
  const [activeScenario, setActiveScenario] = useState<SandboxScenario>(scenarios[0]);
  const [isSimulating, setIsSimulating] = useState(false);

  const triggerSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => setIsSimulating(false), 1200);
  };

  return (
    <section id="arquitectura" className="py-28 relative bg-white">
      {/* Subtle background grid */}
      <div className="absolute inset-0 docker-grid pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-mono mb-4">
            <Activity className="w-3.5 h-3.5 text-docker-500" />
            <span>Simulador de Arquitectura Técnica</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slateDark-900 tracking-tight">
            Prueba cómo fluyen los datos en una arquitectura contenerizada
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed">
            Cambia de escenario para ver cómo KRALO diseña microservicios en Docker, pipelines de datos y automatizaciones de alta precisión.
          </p>

          {/* Scenario Selector Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            {scenarios.map((sc) => (
              <button
                key={sc.id}
                onClick={() => {
                  setActiveScenario(sc);
                  triggerSimulation();
                }}
                className={`px-5 py-3 rounded-lg text-sm font-semibold transition-all duration-150 flex items-center gap-2 ${
                  activeScenario.id === sc.id
                    ? "bg-docker-500 text-white shadow-sm"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                <Box className="w-4 h-4" />
                <span>{sc.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Diagram Canvas */}
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200 shadow-card relative">
          {/* Top Canvas Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-200 gap-4">
            <div>
              <span className="text-xs font-mono uppercase text-docker-600 tracking-wider font-bold">
                {activeScenario.badge}
              </span>
              <h3 className="text-xl font-bold text-slateDark-900 mt-1">
                {activeScenario.name}
              </h3>
              <p className="text-sm text-slate-600 mt-1 max-w-xl">
                {activeScenario.description}
              </p>
            </div>

            <button
              onClick={triggerSimulation}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 border border-blue-200 text-xs font-mono font-semibold text-docker-600 hover:bg-blue-100 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? "animate-spin" : ""}`} />
              <span>Simular Tráfico en Vivo</span>
            </button>
          </div>

          {/* Architecture Nodes Flow (SVG + Cards) */}
          <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-6 relative items-center">
            
            {/* Dynamic Pipeline Stream Connector in Docker Blue */}
            <div className="hidden md:block absolute top-1/2 left-16 right-16 -translate-y-8 h-1 pointer-events-none z-0">
              <svg className="w-full h-8 overflow-visible" fill="none">
                <path
                  d="M 0 4 H 1000"
                  stroke="#E2E8F0"
                  strokeWidth="3"
                />
                <path
                  d="M 0 4 H 1000"
                  stroke="#0066FF"
                  strokeWidth="3"
                  className="pipeline-beam-blue"
                />
              </svg>
            </div>
            
            {/* Node 1: Client */}
            <div className="relative z-10 p-6 rounded-xl bg-white border border-slate-200 shadow-subtle hover:border-docker-500 transition-all text-center">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-docker-500 border border-blue-100 flex items-center justify-center mx-auto mb-3">
                <Globe className="w-6 h-6" />
              </div>
              <span className="text-[11px] uppercase font-mono tracking-wider text-slate-500 block font-semibold">Punto de Entrada</span>
              <span className="text-sm font-bold text-slateDark-900 block mt-1">
                {activeScenario.nodes.client}
              </span>
              <span className="inline-block mt-2.5 px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                Online ● SSL
              </span>
            </div>

            {/* Node 2: Gateway */}
            <div className="relative z-10 p-6 rounded-xl bg-white border border-slate-200 shadow-subtle hover:border-docker-500 transition-all text-center">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-docker-600 border border-blue-100 flex items-center justify-center mx-auto mb-3">
                <Lock className="w-6 h-6" />
              </div>
              <span className="text-[11px] uppercase font-mono tracking-wider text-slate-500 block font-semibold">Orquestación</span>
              <span className="text-sm font-bold text-slateDark-900 block mt-1">
                {activeScenario.nodes.gateway}
              </span>
              <span className="inline-block mt-2.5 px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-blue-50 text-docker-700 border border-blue-200">
                Rate Limit & Auth
              </span>
            </div>

            {/* Node 3: Compute Engine */}
            <div className="relative z-10 p-6 rounded-xl bg-blue-50/70 border-2 border-docker-500 text-center shadow-card">
              <div className="w-12 h-12 rounded-xl bg-docker-500 text-white flex items-center justify-center mx-auto mb-3">
                <Cpu className="w-6 h-6 animate-pulse" />
              </div>
              <span className="text-[11px] uppercase font-mono tracking-wider text-docker-600 block font-bold">Procesamiento</span>
              <span className="text-sm font-bold text-slateDark-900 block mt-1">
                {activeScenario.nodes.compute}
              </span>
              <span className="inline-block mt-2.5 px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-docker-500 text-white">
                Docker Containers
              </span>
            </div>

            {/* Node 4: Storage / Services */}
            <div className="relative z-10 p-6 rounded-xl bg-white border border-slate-200 shadow-subtle hover:border-docker-500 transition-all text-center">
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center mx-auto mb-3">
                <Database className="w-6 h-6" />
              </div>
              <span className="text-[11px] uppercase font-mono tracking-wider text-slate-500 block font-semibold">Persistencia</span>
              <span className="text-sm font-bold text-slateDark-900 block mt-1">
                {activeScenario.nodes.storage}
              </span>
              <span className="inline-block mt-2.5 px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                Encriptado & Réplicas
              </span>
            </div>

          </div>

          {/* Real-time Telemetry Metrics Dashboard */}
          <div className="mt-4 pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="block text-xs font-mono text-slate-500 font-semibold uppercase">Latencia p95</span>
              <span className="text-xl font-bold font-mono text-emerald-600 block mt-1">
                {activeScenario.metrics.latency}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="block text-xs font-mono text-slate-500 font-semibold uppercase">Throughput</span>
              <span className="text-xl font-bold font-mono text-docker-600 block mt-1">
                {activeScenario.metrics.throughput}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="block text-xs font-mono text-slate-500 font-semibold uppercase">Disponibilidad SLA</span>
              <span className="text-xl font-bold font-mono text-slate-900 block mt-1">
                {activeScenario.metrics.availability}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="block text-xs font-mono text-slate-500 font-semibold uppercase">Beneficio Directo</span>
              <span className="text-xl font-bold font-mono text-docker-600 block mt-1">
                {activeScenario.metrics.costOptimization}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
