"use client";

import React, { useState } from "react";
import { XCircle, CheckCircle2, AlertTriangle, ShieldCheck, Zap } from "lucide-react";

export function BeforeAfterComparison() {
  const [activeTab, setActiveTab] = useState<"before" | "after">("after");

  const comparisonItems = [
    {
      title: "Costos e Infraestructura Cloud",
      before: "Facturas de AWS/GCP infladas por instancias sobredimensionadas sin monitoreo y almacenamiento ocioso. Incertidumbre sobre el gasto mensual.",
      after: "Arquitectura FinOps contenerizada en Docker: reducción directa del 30-50% con auto-escalado real y derechos de uso optimizados.",
    },
    {
      title: "Despliegues y Mantenimiento",
      before: "Despliegues manuales los fines de semana, errores inesperados por discrepancias de entorno y caídas del servicio durante horas.",
      after: "Contenedores Docker y pipelines CI/CD automatizados en GitHub Actions: pases a producción en segundos con zero-downtime.",
    },
    {
      title: "Procesamiento de Datos e Inferencia",
      before: "Scripts frágiles en notebooks que fallan al escalar y ponen en riesgo la confidencialidad de la información interna.",
      after: "Servicios de inferencia y bases vectoriales privadas (Qdrant) desplegadas en contenedores aislados con SLA y cifrado de extremo a extremo.",
    },
    {
      title: "Integración de Sistemas y CRM",
      before: "Leads y transacciones duplicadas o perdidas por falta de sincronización, reportes manuales y retrasos operativos.",
      after: "Webhooks resilientes, colas Redis y tracking server-side que conectan Landing Pages, CRM y ERP en tiempo real (<5 segundos).",
    },
  ];

  return (
    <section className="py-24 bg-slate-50 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-mono mb-4 shadow-subtle">
            <Zap className="w-3.5 h-3.5 text-docker-500" />
            <span>Impacto Técnico y Operativo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slateDark-900 tracking-tight">
            El antes y el después en la infraestructura de tu empresa
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed">
            La diferencia técnica y de negocio entre la incertidumbre operativa y una arquitectura modular estandarizada.
          </p>

          {/* Switcher Toggle */}
          <div className="inline-flex p-1.5 rounded-xl bg-white border border-slate-200 shadow-subtle mt-8">
            <button
              onClick={() => setActiveTab("before")}
              className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-150 flex items-center gap-2 ${
                activeTab === "before"
                  ? "bg-rose-50 text-rose-700 border border-rose-200 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Antes de KRALO (El Caos Típico)</span>
            </button>

            <button
              onClick={() => setActiveTab("after")}
              className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-150 flex items-center gap-2 ${
                activeTab === "after"
                  ? "bg-docker-500 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-white" />
              <span>Con KRALO (Ingeniería Robusta)</span>
            </button>
          </div>
        </div>

        {/* Comparison Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {comparisonItems.map((item, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-2xl border transition-all duration-200 shadow-card ${
                activeTab === "after"
                  ? "bg-white border-docker-500 shadow-card-hover"
                  : "bg-white border-rose-300 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                {activeTab === "after" ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
                )}
                <h3 className="text-lg font-bold text-slateDark-900 font-sans">
                  {item.title}
                </h3>
              </div>

              <p className={`text-base leading-relaxed ${
                activeTab === "after" ? "text-slate-700 font-medium" : "text-slate-600"
              }`}>
                {activeTab === "after" ? item.after : item.before}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
