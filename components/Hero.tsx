"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, CheckCircle2 } from "lucide-react";

export function Hero() {
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCursorPos({ x, y });
  };

  return (
    <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden bg-[#101010] text-[#FFFDFA] rounded-b-[40px] lg:rounded-b-[48px] shadow-2xl">
      {/* Sutil haz azul en el fondo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#0056E0]/20 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Columna Izquierda: Mensaje Persuasivo */}
          <div className="lg:col-span-7 space-y-7 text-left">
            {/* Micro-etiqueta Técnica (CERO PÍLDORA) */}
            <div className="eyebrow-box dark">
              <span className="dot"></span>
              <span>Arquitectura Cloud & DevOps para PYMEs</span>
            </div>

            {/* Titular Monumental */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#FFFDFA] leading-[1.04] font-display">
              Construimos la infraestructura <br />
              <span className="text-[#BDB5AC] font-light">
                para los negocios que no pueden permitirse fallar.
              </span>
            </h1>

            {/* Subtítulo de Negocio */}
            <p className="text-lg sm:text-xl text-[rgba(255,253,250,0.78)] max-w-2xl leading-relaxed font-body">
              Eliminamos caídas en días de quincena, reducimos entre un <strong className="text-[#FFFDFA] font-bold">30% y 50%</strong> tu factura de nube y conectamos tus ventas en tiempo real con WhatsApp. Cero tecnicismos vacíos: ingeniería de software respaldada por código documentado y propiedad 100% tuya.
            </p>

            {/* Botones Técnicos */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <a
                href="https://wa.me/525544783528?text=Hola%20KRALO,%20quiero%20agendar%20un%20diagnóstico%20técnico%20de%20mi%20infraestructura"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-[4px] font-semibold text-sm text-[#FFFDFA] bg-[#0056E0] hover:bg-[#003EB0] shadow-sm transition-all duration-200 active:scale-[0.985]"
              >
                <span>Agendar Evaluación por WhatsApp</span>
                <span className="font-mono">↗</span>
              </a>

              <Link
                href="#comparativa"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[4px] font-semibold text-sm text-[#FFFDFA] bg-white/5 hover:bg-white/10 border border-white/15 transition-all duration-200"
              >
                <span>Ver Análisis de Costos</span>
              </Link>
            </div>

            {/* Métricas de Confianza */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-[rgba(255,253,250,0.65)] font-mono border-t border-white/10">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00D2B4] shrink-0" />
                <span className="font-medium text-[#FFFDFA]">Zero-downtime deploys</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00D2B4] shrink-0" />
                <span className="font-medium text-[#FFFDFA]">Código 100% tuyo</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#00D2B4] shrink-0" />
                <span className="font-medium text-[#FFFDFA]">SLA 99.99% en CDMX</span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Terminal Interactiva con Haz Especular */}
          <div className="lg:col-span-5 flex flex-col items-center gap-4">
            <div
              onMouseMove={handleMouseMove}
              className="w-full bg-[#1D1D1D]/90 border border-white/15 rounded-lg shadow-2xl overflow-hidden backdrop-blur-xl transition-all duration-200 relative group"
              style={{
                backgroundImage: `radial-gradient(450px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(45,45,45,0.95), rgba(20,20,20,0.92))`,
              }}
            >
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-black/40">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20"></span>
                </div>
                <div className="font-mono text-xs text-white/50 tracking-wider">
                  kralo-runtime :: cluster-mex-01
                </div>
                <span className="font-mono text-[10px] text-[#00D2B4] font-bold px-2 py-0.5 bg-[#00D2B4]/10 rounded-[2px]">
                  ONLINE
                </span>
              </div>

              <div className="p-5 font-mono text-xs sm:text-sm text-[#D1D6FF] space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-[#00D2B4] select-none">$</span>
                  <span className="text-white font-medium">kralo inspect --service core-erp</span>
                </div>
                <div className="text-[#8592FF] pl-4 text-xs space-y-1">
                  <div>✔ Docker microVMs: 8 instanciadas</div>
                  <div>✔ Zero-downtime deploy: ACTIVO</div>
                  <div>✔ Latencia de red: 18ms (CDMX)</div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <span className="text-[#00D2B4] select-none">$</span>
                  <span className="text-white font-medium">kralo cost-reduction audit</span>
                </div>
                <div className="pl-4 py-2 text-xs text-white bg-[#0056E0]/20 border-l-2 border-[#0056E0] rounded-r-[4px] space-y-0.5">
                  <div className="text-white/60">Gasto previo nube: $4,200 USD/mes</div>
                  <div className="font-bold text-[#FFFDFA]">
                    Arquitectura KRALO: $1,850 USD/mes (-56%)
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <span className="text-[#00D2B4] select-none">$</span>
                  <span className="text-white font-medium">kralo assistant infer --private-db</span>
                </div>
                <div className="pl-4 text-xs text-white/60">
                  Cero fugas hacia terceros. Cifrado AES-256 en reposo.
                </div>
              </div>
            </div>

            {/* Tarjeta de Respaldo */}
            <div className="w-full bg-[#1D1D1D] p-3.5 rounded-md border border-white/10 flex items-center justify-between text-xs font-mono text-white/70">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00D2B4] animate-pulse"></span>
                <span>Monitoreo 24/7 de Infraestructura</span>
              </span>
              <span className="text-white/40">CDMX · MEX</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
