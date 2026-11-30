"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, Mail, ArrowUpRight, Check, Box } from "lucide-react";

export function FloatingActionDock() {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 300;
      const bottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 500;
      setVisible(scrolled && !bottom);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("contacto@kralo.tech");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-fade-in">
      <div className="p-1.5 rounded-xl bg-white border border-slate-200 shadow-xl flex items-center gap-1.5 backdrop-blur-md">
        
        {/* Copy Email Button */}
        <button
          onClick={handleCopyEmail}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          title="Copiar correo corporativo"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-[11px] text-emerald-700 font-semibold">¡Copiado!</span>
            </>
          ) : (
            <>
              <Mail className="w-3.5 h-3.5 text-docker-500" />
              <span className="hidden sm:inline text-[11px] font-medium">contacto@kralo.tech</span>
            </>
          )}
        </button>

        {/* WhatsApp Link */}
        <a
          href="https://wa.me/5215544783528?text=Hola%20KRALO,%20me%20gustar%C3%ADa%20platicar%20sobre%20un%20proyecto%20para%20mi%20empresa"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 transition-colors"
          title="Escribir por WhatsApp al 55 4478 3528"
          aria-label="Escribir por WhatsApp al 55 4478 3528"
        >
          <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
          <span className="hidden sm:inline text-[11px] font-semibold">WhatsApp (55 4478 3528)</span>
        </a>

        {/* Quick Scroll to Form */}
        <a
          href="#contacto"
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-docker-500 hover:bg-docker-600 shadow-sm transition-all"
        >
          <Box className="w-3 h-3" />
          <span>Diagnóstico</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>

      </div>
    </div>
  );
}
