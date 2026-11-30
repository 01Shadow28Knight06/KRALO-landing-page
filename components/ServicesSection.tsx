"use client";

import React, { useState } from "react";
import { servicesData, ServiceItem } from "@/data/services";
import { 
  Cloud, 
  BrainCircuit, 
  TrendingUp, 
  Cpu, 
  CheckCircle2, 
  ArrowRight, 
  Layers, 
  Code2, 
  Briefcase, 
  Clock, 
  ShieldCheck, 
  BarChart3 
} from "lucide-react";
import Link from "next/link";

interface ServicesSectionProps {
  onSelectService?: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  // Map of view mode per card: "business" or "tech"
  const [viewModes, setViewModes] = useState<Record<string, "business" | "tech">>({
    "cloud-microservices": "business",
    "mlops-ai": "business",
    "tech-marketing": "business",
    "legacy-modernization": "business",
  });

  const toggleViewMode = (id: string) => {
    setViewModes((prev) => ({
      ...prev,
      [id]: prev[id] === "business" ? "tech" : "business",
    }));
  };

  const getIcon = (iconName: ServiceItem["iconName"]) => {
    switch (iconName) {
      case "Cloud":
        return <Cloud className="w-6 h-6 text-docker-500" />;
      case "BrainCircuit":
        return <BrainCircuit className="w-6 h-6 text-docker-600" />;
      case "TrendingUp":
        return <TrendingUp className="w-6 h-6 text-docker-500" />;
      case "Cpu":
        return <Cpu className="w-6 h-6 text-slate-700" />;
    }
  };

  return (
    <section id="servicios" className="py-28 relative bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-mono mb-4 shadow-subtle">
            <Layers className="w-3.5 h-3.5 text-docker-500" />
            <span>Módulos de Ingeniería para PYMEs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slateDark-900 tracking-tight">
            Servicios diseñados para generar retorno técnico y económico
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed">
            Sin jerga vacía. Cada módulo está paquetizado con entregables técnicos claros, tiempos cerrados y código 100% de tu propiedad.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service) => {
            const isTech = viewModes[service.id] === "tech";

            return (
              <div
                key={service.id}
                className="group relative rounded-2xl bg-white border border-slate-200 shadow-card hover:border-docker-500 hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between overflow-hidden p-8 sm:p-10"
              >
                {/* Top docker blue indicator */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-docker-500" />

                <div>
                  {/* Top Header: Badge + View Mode Switcher */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="px-3 py-1 rounded-md text-xs font-mono font-semibold tracking-wide bg-blue-50 text-docker-600 border border-blue-100">
                      {service.badge}
                    </span>

                    {/* Toggle: Business vs Dev Spec */}
                    <button
                      onClick={() => toggleViewMode(service.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                      title="Alternar entre visión de negocio y ficha técnica"
                    >
                      {isTech ? (
                        <>
                          <Briefcase className="w-3.5 h-3.5 text-docker-500" />
                          <span>Vista Negocio</span>
                        </>
                      ) : (
                        <>
                          <Code2 className="w-3.5 h-3.5 text-docker-600" />
                          <span>Ficha Técnica Dev</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                      {getIcon(service.iconName)}
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slateDark-900 tracking-tight leading-snug">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  {/* Conditional View: Business View */}
                  {!isTech ? (
                    <div className="space-y-5 pt-1">
                      {/* Human Summary with Metaphor */}
                      {service.humanSummary && (
                        <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80">
                          <span className="text-xs font-mono text-docker-700 uppercase tracking-wider block mb-1 font-bold">
                            En palabras sencillas:
                          </span>
                          <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-semibold">
                            {service.humanSummary}
                          </p>
                        </div>
                      )}

                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-1 font-semibold">
                          El dolor en tu negocio hoy:
                        </span>
                        <p className="text-sm text-slate-700 leading-relaxed font-medium">
                          {service.problem}
                        </p>
                      </div>

                      {/* Proposals */}
                      <div className="space-y-2">
                        <span className="text-xs font-mono text-docker-600 uppercase tracking-wider font-bold block">
                          Cómo lo solucionamos:
                        </span>
                        <ul className="space-y-2 text-sm text-slate-700 font-medium">
                          {service.proposal.map((prop, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="text-docker-500 font-bold text-base leading-none">›</span>
                              <span>{prop}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Value Bullet Points */}
                      <div className="pt-3 border-t border-slate-200 space-y-2">
                        {service.bullets.map((bullet, idx) => (
                          <div key={idx} className="flex items-center gap-2.5 text-sm text-slate-800 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* Technical Spec View */
                    <div className="space-y-4 pt-1 font-mono text-xs">
                      {/* Architecture Vector SVG Diagram */}
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center overflow-hidden">
                        <img
                          src={service.diagramSvg}
                          alt={service.title}
                          className="w-full h-32 sm:h-36 object-contain"
                        />
                      </div>

                      {/* Architecture pattern */}
                      <div className="p-3.5 rounded-lg bg-blue-50/80 border border-blue-200">
                        <span className="text-[11px] text-docker-600 uppercase tracking-wider block font-semibold">
                          Patrón de Arquitectura
                        </span>
                        <span className="text-xs font-bold text-slate-900 block mt-0.5">
                          {service.techSpecs.architecturePattern}
                        </span>
                      </div>

                      {/* Tech stack pills */}
                      <div>
                        <span className="text-[11px] text-slate-500 uppercase tracking-wider block mb-2 font-semibold">
                          Stack Tecnológico Implementado
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {service.techSpecs.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md text-xs bg-slate-100 border border-slate-200 text-slate-800 font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Metric specs */}
                      <div className="grid grid-cols-3 gap-2.5 pt-2">
                        <div className="p-3 rounded-lg bg-white border border-slate-200">
                          <Clock className="w-4 h-4 text-docker-500 mb-1" />
                          <span className="text-[10px] text-slate-500 block uppercase font-medium">Plazo</span>
                          <span className="text-xs font-bold text-slate-900 block">
                            {service.techSpecs.deliveryTime}
                          </span>
                        </div>
                        <div className="p-3 rounded-lg bg-white border border-slate-200">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 mb-1" />
                          <span className="text-[10px] text-slate-500 block uppercase font-medium">SLA</span>
                          <span className="text-xs font-bold text-slate-900 block">
                            {service.techSpecs.sla}
                          </span>
                        </div>
                        <div className="p-3 rounded-lg bg-white border border-slate-200">
                          <BarChart3 className="w-4 h-4 text-docker-600 mb-1" />
                          <span className="text-[10px] text-slate-500 block uppercase font-medium">ROI</span>
                          <span className="text-xs font-bold text-slate-900 block">
                            {service.techSpecs.roiHighlight}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card CTA Footer */}
                <div className="pt-6 mt-6 border-t border-slate-200 flex items-center justify-between">
                  <Link
                    href="#contacto"
                    onClick={() => {
                      if (onSelectService) {
                        onSelectService(service.badge);
                      }
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-docker-500 hover:text-docker-600 transition-colors group-hover:translate-x-1 duration-150"
                  >
                    <span>{service.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <span className="text-xs font-mono font-medium text-slate-500">
                    Módulo KRALO
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
