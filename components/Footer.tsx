"use client";

import React from "react";
import Link from "next/link";
import { Shield, ArrowUp, Box } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 text-xs py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-200">
          
          {/* Brand info */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-docker-500 flex items-center justify-center">
                <img
                  src="/assets/kralo-logo-symbol.svg"
                  alt="KRALO Logo"
                  className="w-5 h-5 object-contain invert brightness-0 filter"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-slateDark-900 font-sans">
                KRALO
              </span>
            </Link>
            <p className="text-slate-600 text-xs leading-relaxed">
              Ingeniería de software, contenedores Docker, microservicios y optimización de costos cloud para PYMEs.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-600 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Todos los sistemas operativos</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <span className="text-slateDark-900 font-bold font-mono tracking-wider text-xs uppercase block">
              Navegación
            </span>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="#servicios" className="hover:text-docker-500 transition-colors">
                  Servicios de Ingeniería
                </Link>
              </li>
              <li>
                <Link href="#arquitectura" className="hover:text-docker-500 transition-colors">
                  Arquitectura Interactiva
                </Link>
              </li>
              <li>
                <Link href="#metodologia" className="hover:text-docker-500 transition-colors">
                  Metodología en 4 Fases
                </Link>
              </li>
              <li>
                <Link href="#stack" className="hover:text-docker-500 transition-colors">
                  Stack Tecnológico
                </Link>
              </li>
              <li>
                <Link href="#contacto" className="hover:text-docker-500 transition-colors">
                  Diagnóstico y Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Specialties */}
          <div className="space-y-3">
            <span className="text-slateDark-900 font-bold font-mono tracking-wider text-xs uppercase block">
              Especialidades
            </span>
            <ul className="space-y-2.5 text-sm">
              <li>Docker & Kubernetes</li>
              <li>Cloud & FinOps (AWS / GCP)</li>
              <li>MLOps & Inferencia Privada</li>
              <li>Microservicios & Serverless</li>
              <li>Modernización Legacy & APIs</li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3">
            <span className="text-slateDark-900 font-bold font-mono tracking-wider text-xs uppercase block">
              Contacto Directo
            </span>
            <p className="text-slateDark-900 font-mono text-sm font-semibold">
              contacto@kralo.tech
            </p>
            <a
              href="https://wa.me/5215544783528?text=Hola%20KRALO,%20quisiera%20consultar%20sobre%20un%20proyecto"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-600 hover:text-emerald-700"
            >
              <span>WhatsApp: +52 55 4478 3528</span>
            </a>
            <p className="text-xs text-slate-500 leading-relaxed">
              Atención técnica directa de ingenieros de software. Sin intermediarios ni compromisos comerciales forzados.
            </p>
            <div className="pt-2 flex items-center gap-2 text-[11px] text-slate-500 font-mono">
              <Shield className="w-4 h-4 text-docker-500" />
              <span>Acuerdos NDA de confidencialidad disponibles</span>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-xs">
          <div>
            © {new Date().getFullYear()} KRALO Tech Studio. Todos los derechos reservados.
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 hover:text-docker-500 transition-colors font-mono"
            >
              <span>Volver arriba</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
