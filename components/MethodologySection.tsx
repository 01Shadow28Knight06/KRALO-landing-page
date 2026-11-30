"use client";

import React, { useState } from "react";
import { methodologyData, metricsData } from "@/data/methodology";
import { CheckCircle2, GitBranch } from "lucide-react";

export function MethodologySection() {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  return (
    <section id="metodologia" className="py-28 relative overflow-hidden bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-mono mb-4 shadow-subtle">
            <GitBranch className="w-3.5 h-3.5 text-docker-500" />
            <span>Flujo de Trabajo de Ingeniería</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slateDark-900 tracking-tight">
            De la auditoría al despliegue en 4 fases estructuradas
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed">
            Sin proyectos eternos. Trabajamos con iteraciones semanales verificables, repositorios Git compartidos y código listo para producción.
          </p>
        </div>

        {/* Scroll-Linked Progress Line in Docker Blue */}
        <div className="relative mb-8 hidden lg:block">
          <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-docker-500 transition-all duration-300"
              style={{ width: `${((activeStepIdx + 1) / methodologyData.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {methodologyData.map((item, idx) => (
            <div
              key={item.step}
              onMouseEnter={() => setActiveStepIdx(idx)}
              className={`relative p-8 rounded-2xl bg-white border transition-all duration-200 flex flex-col justify-between group cursor-pointer ${
                activeStepIdx === idx
                  ? "border-docker-500 shadow-card-hover -translate-y-1"
                  : "border-slate-200 shadow-subtle hover:border-slate-300"
              }`}
            >
              {/* Step indicator */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-2xl font-black font-mono transition-colors ${
                    activeStepIdx === idx ? "text-docker-500" : "text-slate-400"
                  }`}>
                    {item.step}
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                    {item.duration}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slateDark-900 mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              {/* Deliverables list */}
              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-docker-600 font-bold block">
                  Entregables:
                </span>
                {item.deliverables.map((del, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Kinetic Metrics Counters Section */}
        <div className="mt-20 pt-16 border-t border-slate-200">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {metricsData.map((m, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-white border border-slate-200 shadow-card hover:border-docker-500 transition-all"
              >
                <span className="block text-3xl sm:text-4xl font-extrabold font-mono text-docker-500 mb-2">
                  {m.value}
                </span>
                <span className="block text-base font-bold text-slateDark-900 mb-1">
                  {m.label}
                </span>
                <span className="block text-xs font-mono text-slate-500">
                  {m.sublabel}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
