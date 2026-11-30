"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ServicesSection() {
  return (
    <section id="servicios" className="py-24 sm:py-32 relative bg-[#F5F2EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado Editorial Tipo "Why Docker" */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl space-y-4">
            <div className="eyebrow-box">
              <span className="dot"></span>
              <span>Pilares de Ejecución Técnica</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1D1D1D] tracking-tight font-display leading-[1.08]">
              Ingeniería silenciosa. <br />
              Tu empresa opera a prueba de balas.
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[#5D5A56] max-w-md font-body leading-relaxed">
            Eliminamos el desorden tecnológico en PYMEs: contenedores Docker, inferencia privada bajo llave y flujos comerciales que no se congelan.
          </p>
        </div>

        {/* Grid de 3 Pilares con Micro-Ilustraciones Técnicas SVG */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Cloud & DevOps */}
          <article className="card-tech">
            <div>
              <div className="h-44 w-full bg-[#EFECE6] border border-[rgba(93,90,86,0.14)] rounded-md mb-6 flex items-center justify-center relative overflow-hidden">
                <svg width="200" height="110" viewBox="0 0 200 110" fill="none">
                  <rect x="20" y="20" width="160" height="70" rx="4" stroke="#1D1D1D" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
                  <rect x="35" y="35" width="55" height="40" rx="3" fill="#FFFDFA" stroke="#1D1D1D" strokeWidth="1.2" />
                  <rect x="110" y="35" width="55" height="40" rx="3" fill="#0056E0" fillOpacity="0.08" stroke="#0056E0" strokeWidth="1.2" />
                  <circle cx="48" cy="48" r="2.5" fill="#1D1D1D" />
                  <circle cx="58" cy="48" r="2.5" fill="#1D1D1D" />
                  <path d="M45 60h25" stroke="#1D1D1D" strokeWidth="1.5" />
                  <path d="M120 48h35" stroke="#0056E0" strokeWidth="1.5" />
                  <path d="M120 60h20" stroke="#0056E0" strokeWidth="1.5" />
                </svg>
              </div>

              <span className="font-mono text-xs text-[#0056E0] font-bold tracking-wider uppercase block mb-2">
                01 / NUBE & CONTENEDORES
              </span>
              <h3 className="text-2xl font-bold text-[#1D1D1D] font-display mb-3">
                Arquitectura Cloud & Docker
              </h3>
              <p className="text-sm sm:text-base text-[#5D5A56] leading-relaxed">
                Empaquetamos tus aplicaciones en microservicios ligeros que escalan automáticamente. Si el tráfico de tu tienda o ERP se multiplica por diez, el servidor absorbe el impacto sin caerse.
              </p>
            </div>

            <div className="pt-6 border-t border-[rgba(93,90,86,0.12)] mt-6">
              <a
                href="https://wa.me/525544783528?text=Hola%20KRALO,%20quiero%20auditar%20mi%20gasto%20de%20Cloud"
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-link"
              >
                <span>Auditoría de Nube y Reducción 30-50%</span>
              </a>
            </div>
          </article>

          {/* Card 2: AI & Inferencia Privada */}
          <article className="card-tech">
            <div>
              <div className="h-44 w-full bg-[#EFECE6] border border-[rgba(93,90,86,0.14)] rounded-md mb-6 flex items-center justify-center relative overflow-hidden">
                <svg width="200" height="110" viewBox="0 0 200 110" fill="none">
                  <rect x="30" y="35" width="36" height="36" rx="4" fill="#FFFDFA" stroke="#1D1D1D" strokeWidth="1.5" />
                  <rect x="134" y="35" width="36" height="36" rx="4" fill="#1D1D1D" />
                  <path d="M66 53h68" stroke="#0056E0" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="100" cy="53" r="5" fill="#00D2B4" />
                  <path d="M40 48h16M40 58h10" stroke="#1D1D1D" strokeWidth="1.5" />
                  <path d="M144 48h16M144 58h10" stroke="#FFFDFA" strokeWidth="1.5" />
                </svg>
              </div>

              <span className="font-mono text-xs text-[#0056E0] font-bold tracking-wider uppercase block mb-2">
                02 / INTELIGENCIA PRIVADA
              </span>
              <h3 className="text-2xl font-bold text-[#1D1D1D] font-display mb-3">
                Inferencia & Datos Protegidos
              </h3>
              <p className="text-sm sm:text-base text-[#5D5A56] leading-relaxed">
                Modelos de lenguaje conectados exclusivamente a tus documentos internos, catálogo y contabilidad. Cero fugas hacia OpenAI o competidores; tus datos se quedan estrictamente en tu base de datos.
              </p>
            </div>

            <div className="pt-6 border-t border-[rgba(93,90,86,0.12)] mt-6">
              <a
                href="https://wa.me/525544783528?text=Hola%20KRALO,%20me%20interesa%20IA%20privada%20sin%20fugas"
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-link"
              >
                <span>Implementar Asistentes Confidenciales</span>
              </a>
            </div>
          </article>

          {/* Card 3: Marketing Tech & CRM */}
          <article className="card-tech">
            <div>
              <div className="h-44 w-full bg-[#EFECE6] border border-[rgba(93,90,86,0.14)] rounded-md mb-6 flex items-center justify-center relative overflow-hidden">
                <svg width="200" height="110" viewBox="0 0 200 110" fill="none">
                  <circle cx="55" cy="55" r="20" stroke="#1D1D1D" strokeWidth="1.5" fill="#FFFDFA" />
                  <circle cx="145" cy="55" r="20" stroke="#0056E0" strokeWidth="1.5" fill="#FFFDFA" />
                  <path d="M75 55h50" stroke="#1D1D1D" strokeWidth="1.5" strokeDasharray="3 3" />
                  <polygon points="115,51 123,55 115,59" fill="#0056E0" />
                  <text x="49" y="59" fontFamily="sans-serif" fontWeight="700" fontSize="11" fill="#1D1D1D">ADS</text>
                  <text x="139" y="59" fontFamily="sans-serif" fontWeight="700" fontSize="11" fill="#0056E0">WA</text>
                </svg>
              </div>

              <span className="font-mono text-xs text-[#0056E0] font-bold tracking-wider uppercase block mb-2">
                03 / VENTAS EN TIEMPO REAL
              </span>
              <h3 className="text-2xl font-bold text-[#1D1D1D] font-display mb-3">
                Growth Tech & WhatsApp API
              </h3>
              <p className="text-sm sm:text-base text-[#5D5A56] leading-relaxed">
                Conectamos tus anuncios de Meta y Google Ads directamente a WhatsApp Business y ERP vía webhooks en tiempo real. Cada cliente potencial es atendido en menos de 3 segundos sin captura manual.
              </p>
            </div>

            <div className="pt-6 border-t border-[rgba(93,90,86,0.12)] mt-6">
              <a
                href="https://wa.me/525544783528?text=Hola%20KRALO,%20quiero%20conectar%20mis%20ventas%20a%20WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-link"
              >
                <span>Automatizar Embudo de WhatsApp</span>
              </a>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
