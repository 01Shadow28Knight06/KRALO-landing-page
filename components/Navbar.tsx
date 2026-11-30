"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, Cpu } from "lucide-react";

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-subtle py-3.5"
          : "bg-white/80 backdrop-blur-sm border-b border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="h-10 w-10 rounded-lg bg-docker-500 flex items-center justify-center shadow-sm group-hover:bg-docker-600 transition-colors">
              <img
                src="/assets/kralo-logo-symbol.svg"
                alt="KRALO Logo"
                className="w-6 h-6 object-contain invert brightness-0 filter"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-slateDark-900 font-sans flex items-center gap-1.5">
                KRALO
                <span className="inline-block w-2 h-2 rounded-full bg-docker-500"></span>
              </span>
              <span className="text-[11px] font-semibold tracking-wider uppercase font-mono text-slate-500">
                Software Engineering
              </span>
            </div>
          </Link>

          {/* Status Indicator Badge */}
          <div className="hidden lg:flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-700 text-xs font-mono">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="font-medium">Capacidad disponible: 2 proyectos Q1</span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-[15px] font-semibold text-slate-600">
            <Link
              href="#servicios"
              className="hover:text-docker-500 transition-colors duration-150"
            >
              Servicios
            </Link>
            <Link
              href="#arquitectura"
              className="hover:text-docker-500 transition-colors duration-150"
            >
              Arquitectura
            </Link>
            <Link
              href="#metodologia"
              className="hover:text-docker-500 transition-colors duration-150"
            >
              Metodología
            </Link>
            <Link
              href="#stack"
              className="hover:text-docker-500 transition-colors duration-150"
            >
              Stack
            </Link>
            <Link
              href="#contacto"
              className="hover:text-docker-500 transition-colors duration-150"
            >
              Contacto
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="#contacto"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-lg text-sm font-semibold text-white bg-docker-500 hover:bg-docker-600 shadow-sm transition-all duration-150 active:scale-[0.98]"
            >
              <Cpu className="w-4 h-4" />
              <span>Diagnóstico Express</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 py-6 space-y-4 shadow-lg">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>2 proyectos disponibles Q1</span>
          </div>

          <div className="flex flex-col space-y-3 pt-2 text-base font-medium text-slate-700">
            <Link
              href="#servicios"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-docker-500"
            >
              Servicios
            </Link>
            <Link
              href="#arquitectura"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-docker-500"
            >
              Arquitectura Interactiva
            </Link>
            <Link
              href="#metodologia"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-docker-500"
            >
              Metodología
            </Link>
            <Link
              href="#stack"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-docker-500"
            >
              Stack Tecnológico
            </Link>
            <Link
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-docker-500"
            >
              Contacto
            </Link>
          </div>

          <div className="pt-2">
            <Link
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-lg text-base font-semibold text-white bg-docker-500 hover:bg-docker-600"
            >
              <Cpu className="w-4 h-4" />
              <span>Solicitar Diagnóstico Técnico</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
