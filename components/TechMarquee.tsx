"use client";

import React, { useState } from "react";
import { techStackData, TechItem } from "@/data/techStack";
import { Layers, CheckCircle } from "lucide-react";

export function TechMarquee() {
  const [activeItem, setActiveItem] = useState<TechItem | null>(null);

  // Duplicate list to achieve seamless infinite marquee loop
  const duplicatedTech = [...techStackData, ...techStackData];

  return (
    <section id="stack" className="py-20 border-y border-slate-200 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-mono mb-3 shadow-subtle">
          <Layers className="w-3.5 h-3.5 text-docker-500" />
          <span>Ecosistema Tecnológico de Producción</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slateDark-900 tracking-tight">
          Estándares de ingeniería abiertos y de nivel empresarial
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-xl mx-auto">
          Pasa el cursor sobre cualquier tecnología para conocer su rol específico en la arquitectura.
        </p>
      </div>

      {/* Marquee Container with hover pause */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max space-x-4 animate-marquee hover:[animation-play-state:paused] py-2">
          {duplicatedTech.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              onMouseEnter={() => setActiveItem(item)}
              className="group relative cursor-pointer px-5 py-3.5 rounded-xl bg-white border border-slate-200 shadow-subtle hover:border-docker-500 hover:shadow-card transition-all duration-150 flex items-center gap-3 shrink-0"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-docker-500 group-hover:scale-125 transition-transform"></div>
              <div>
                <span className="font-mono text-sm font-bold text-slateDark-900 group-hover:text-docker-600 transition-colors">
                  {item.name}
                </span>
                <span className="block text-[11px] text-slate-500 font-mono">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail card on hover */}
      {activeItem && (
        <div className="max-w-md mx-auto mt-6 px-5 py-3 rounded-xl bg-blue-50 border border-blue-200 text-center shadow-subtle">
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-docker-600 font-bold mb-1">
            <CheckCircle className="w-4 h-4 text-docker-500" />
            <span>{activeItem.name} — {activeItem.category}</span>
          </div>
          <p className="text-xs text-slate-700 font-medium">
            {activeItem.desc}
          </p>
        </div>
      )}
    </section>
  );
}
