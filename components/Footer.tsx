"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#F5F2EE] border-t border-[rgba(93,90,86,0.18)] pt-20 pb-12 relative z-10 text-[#5D5A56]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner de Contacto Directo WhatsApp */}
        <div id="contacto" className="bg-[#101010] text-[#FFFDFA] rounded-[24px] p-8 sm:p-14 mb-20 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0056E0]/25 blur-[120px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="eyebrow-box dark">
                <span className="dot"></span>
                <span>Línea Directa de Ingeniería</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display leading-[1.08] text-[#FFFDFA]">
                Hablemos directamente de números, <br />
                estabilidad y costos.
              </h2>
              <p className="text-base sm:text-lg text-[rgba(255,253,250,0.72)] max-w-xl font-body leading-relaxed">
                Sin intermediarios ni ejecutivos de ventas sin perfil técnico. Te atenderá directamente un ingeniero de software de nuestro equipo central.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#1D1D1D]/90 border border-white/15 rounded-xl p-6 sm:p-8 backdrop-blur-md space-y-5">
              <span className="font-mono text-xs text-[#00D2B4] font-bold tracking-wider uppercase block">
                ATENCIÓN INMEDIATA WHATSAPP
              </span>
              <div className="font-display text-2xl sm:text-3xl font-black text-[#FFFDFA]">
                +52 55 4478 3528
              </div>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-body">
                Compártenos qué sistema o servidor tienes hoy y te responderemos con una propuesta de diagnóstico técnico sin costo ni compromiso.
              </p>
              <a
                href="https://wa.me/525544783528?text=Hola%20KRALO,%20quiero%20solicitar%20un%20diagnóstico%20técnico%20de%20mi%20infraestructura"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-[4px] bg-[#0056E0] hover:bg-[#003EB0] text-[#FFFDFA] font-semibold text-sm transition-all duration-200 active:scale-[0.985] shadow-lg"
              >
                <span>Abrir Chat de WhatsApp</span>
                <span className="font-mono">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Columnas Principales del Footer */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[rgba(93,90,86,0.14)]">
          
          {/* Info de Marca */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-sm bg-[#0056E0] flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#FFFDFA]">
                  <path d="M4 4h4v16H4zm9 0l-5 8 5 8h5l-5-8 5-8z" />
                </svg>
              </div>
              <span className="text-xl font-black tracking-tight text-[#1D1D1D] font-display">
                KRALO
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#5D5A56]">
              Estudio de ingeniería tecnológica enfocado en arquitectura de infraestructura, contenedores Docker, MLOps e IA privada para PYMEs en México y Latinoamérica.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-[#0056E0] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#00D2B4]"></span>
              <span>Operación y Despliegues en Vivo</span>
            </div>
          </div>

          {/* Navegación */}
          <div className="space-y-3">
            <span className="text-[#1D1D1D] font-bold font-mono tracking-wider text-xs uppercase block">
              Navegación
            </span>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="#servicios" className="hover:text-[#1D1D1D] transition-colors">Infraestructura & Contenedores</Link></li>
              <li><Link href="#servicios" className="hover:text-[#1D1D1D] transition-colors">Inferencia Privada & MLOps</Link></li>
              <li><Link href="#servicios" className="hover:text-[#1D1D1D] transition-colors">Automatización WhatsApp API</Link></li>
              <li><Link href="#comparativa" className="hover:text-[#1D1D1D] transition-colors">Análisis de Costos Nube</Link></li>
              <li><Link href="#contacto" className="hover:text-[#1D1D1D] transition-colors">Diagnóstico Técnico Express</Link></li>
            </ul>
          </div>

          {/* Seguridad & NDA */}
          <div className="space-y-3">
            <span className="text-[#1D1D1D] font-bold font-mono tracking-wider text-xs uppercase block">
              Garantías de Ingeniería
            </span>
            <ul className="space-y-2.5 text-sm">
              <li>Acuerdo NDA de Confidencialidad</li>
              <li>Código 100% de tu Propiedad</li>
              <li>Zero-Downtime Deployments</li>
              <li>Reducción 30-50% Factura Cloud</li>
              <li>Soporte de Emergencia en CDMX</li>
            </ul>
          </div>

          {/* Contacto Oficial */}
          <div className="space-y-3">
            <span className="text-[#1D1D1D] font-bold font-mono tracking-wider text-xs uppercase block">
              Contacto Oficial
            </span>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="https://wa.me/525544783528" target="_blank" rel="noopener noreferrer" className="hover:text-[#0056E0] font-medium">
                  WhatsApp: +52 55 4478 3528
                </a>
              </li>
              <li>contacto@kralo.tech</li>
              <li>Ciudad de México, MX</li>
              <li>Lunes a Sábado: 8:00 - 20:00 CST</li>
            </ul>
          </div>

        </div>

        {/* Fila Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            © 2026 KRALO Tech Studio. Todos los derechos reservados.
          </div>
          <div className="flex items-center gap-6">
            <span>Aviso de Privacidad</span>
            <span>Términos de Servicio</span>
            <button
              onClick={scrollToTop}
              className="hover:text-[#1D1D1D] flex items-center gap-1 font-mono uppercase"
            >
              <span>Subir</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
