"use client";

import React from "react";
import Link from "next/link";
import { TerminalConsole } from "./TerminalConsole";
import { ArrowRight, ShieldCheck, Zap, CheckCircle2, Box } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] pt-36 pb-20 flex items-center justify-center overflow-hidden bg-white">
      {/* Docker style grid background */}
      <div className="absolute inset-0 docker-grid pointer-events-none opacity-80" />

      {/* Top subtle blue glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-docker-100/60 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left / Main text column */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            {/* Top engineering badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-mono font-medium">
              <Box className="w-3.5 h-3.5 text-docker-500" />
              <span>Contenedores Docker & Arquitectura Cloud para PYMEs</span>
            </div>

            {/* Main title - bold, clean, massive */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slateDark-900 leading-[1.1]">
              Hacemos que la tecnología de tu empresa{" "}
              <span className="text-docker-500">
                funcione sin fallar ni costar de más.
              </span>
            </h1>

            {/* Subheading - ultra-sharp, high-contrast, no slop */}
            <p className="text-lg sm:text-xl text-slate-700 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              Modernizamos tus sistemas y servidores para que nunca se caigan en días de venta alta, conectamos tus ventas con WhatsApp y recortamos entre un <strong className="text-slateDark-900 font-bold">30% y 50%</strong> lo que pagas de nube. Sin tecnicismos raros: directo al resultado.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="#contacto"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-14 px-8 rounded-lg font-semibold text-base text-white bg-docker-500 hover:bg-docker-600 shadow-sm transition-all duration-150 hover:shadow-docker-glow active:scale-[0.98]"
              >
                <span>Solicitar Diagnóstico Express</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#arquitectura"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-14 px-8 rounded-lg font-semibold text-base text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-subtle transition-all duration-150"
              >
                <span>Explorar Arquitectura</span>
              </Link>
            </div>

            {/* Trust highlights */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-slate-600 font-mono border-t border-slate-200">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-docker-500 shrink-0" />
                <span className="font-semibold text-slate-800">Zero-downtime deploys</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <ShieldCheck className="w-4 h-4 text-docker-500 shrink-0" />
                <span className="font-semibold text-slate-800">Código 100% tuyo</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Zap className="w-4 h-4 text-docker-500 shrink-0" />
                <span className="font-semibold text-slate-800">Respuesta &lt;24h directa</span>
              </div>
            </div>
          </div>

          {/* Right column: Interactive Dev Console & Real-time Telemetry */}
          <div className="lg:col-span-5 flex flex-col items-center gap-4">
            <div className="w-full">
              <TerminalConsole />
            </div>

            {/* Docker Technical Status Card */}
            <div className="w-full bg-white p-4 rounded-xl border border-slate-200 shadow-card flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/status-beacon-live.svg"
                  alt="Live Status"
                  className="w-8 h-8 shrink-0"
                />
                <div>
                  <span className="text-xs font-mono text-slate-900 block font-bold">
                    Monitoreo SLA Continuo
                  </span>
                  <span className="text-[11px] text-emerald-600 font-mono block font-semibold">
                    Disponibilidad 99.95% verificada ● Cero caídas
                  </span>
                </div>
              </div>

              <div className="hidden sm:block shrink-0">
                <span className="text-xs font-mono font-bold text-docker-600 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
                  FinOps -44.5%
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
