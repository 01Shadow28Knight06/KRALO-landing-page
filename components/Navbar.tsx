"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#F5F2EE]/90 backdrop-blur-md border-b border-[rgba(93,90,86,0.14)] py-3.5 shadow-sm"
          : "bg-[#F5F2EE]/80 backdrop-blur-sm border-b border-[rgba(93,90,86,0.06)] py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Minimalista Suizo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="h-9 w-9 rounded-sm bg-[#0056E0] flex items-center justify-center shadow-sm">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#FFFDFA]">
                <path d="M4 4h4v16H4zm9 0l-5 8 5 8h5l-5-8 5-8z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight text-[#1D1D1D] font-display flex items-center gap-1.5 leading-none">
                KRALO
              </span>
              <span className="text-[10px] font-semibold tracking-widest uppercase font-mono text-[#5D5A56] mt-0.5">
                Cloud & Software Studio
              </span>
            </div>
          </Link>

          {/* Micro-etiqueta Técnica (CERO PÍLDORA) */}
          <div className="hidden lg:flex items-center gap-2.5 px-3 py-1.5 rounded-[2px] bg-[#FFFDFA] border border-[rgba(93,90,86,0.18)] text-[#1D1D1D] text-xs font-mono">
            <span className="w-1.5 h-1.5 bg-[#00D2B4]"></span>
            <span className="font-medium tracking-wide">CAPACIDAD DISPONIBLE: 2 PROYECTOS Q1</span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#5D5A56]">
            <Link
              href="#servicios"
              className="hover:text-[#1D1D1D] transition-colors duration-150"
            >
              Servicios
            </Link>
            <Link
              href="#comparativa"
              className="hover:text-[#1D1D1D] transition-colors duration-150"
            >
              Dolores PYME
            </Link>
            <Link
              href="#metodologia"
              className="hover:text-[#1D1D1D] transition-colors duration-150"
            >
              Metodología
            </Link>
            <Link
              href="#contacto"
              className="hover:text-[#1D1D1D] transition-colors duration-150"
            >
              Contacto
            </Link>
          </nav>

          {/* CTA Técnico (Bordes precisos, no cápsula) */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://wa.me/525544783528?text=Hola%20KRALO,%20quiero%20solicitar%20un%20diagnóstico%20técnico%20de%20mi%20infraestructura"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#1D1D1D] text-[#FFFDFA] text-sm font-semibold hover:bg-black transition-all duration-200 active:scale-[0.985] shadow-sm"
            >
              <span>Diagnóstico Técnico</span>
              <ArrowUpRight className="w-4 h-4 text-[#00D2B4]" />
            </a>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-sm text-[#1D1D1D] hover:bg-[#FFFDFA] border border-[rgba(93,90,86,0.14)]"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFFDFA] border-b border-[rgba(93,90,86,0.18)] px-4 pt-4 pb-6 mt-3 space-y-4 shadow-xl">
          <nav className="flex flex-col space-y-3 font-medium text-[#1D1D1D]">
            <Link
              href="#servicios"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#0056E0]"
            >
              Servicios
            </Link>
            <Link
              href="#comparativa"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#0056E0]"
            >
              Dolores PYME
            </Link>
            <Link
              href="#metodologia"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#0056E0]"
            >
              Metodología
            </Link>
            <Link
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#0056E0]"
            >
              Contacto
            </Link>
          </nav>

          <div className="pt-2">
            <a
              href="https://wa.me/525544783528?text=Hola%20KRALO,%20quiero%20solicitar%20un%20diagnóstico%20técnico%20de%20mi%20infraestructura"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-sm bg-[#0056E0] text-white font-semibold"
            >
              <span>Abrir WhatsApp (+52 55 4478 3528)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
