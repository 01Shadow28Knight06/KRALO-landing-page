"use client";

import React from "react";

export function BeforeAfterComparison() {
  const comparisonItems = [
    {
      dimension: "Facturación de Nube (AWS / Google Cloud)",
      bad: "Sobreaprovisionamiento ciego. Gastos que suben mes con mes sin saber qué servicio está consumiendo presupuesto.",
      kralo: "Contenedores Docker calibrados y apagado de recursos ociosos. Reducción comprobable del 30% al 50% en tu recibo mensual.",
    },
    {
      dimension: "Comportamiento en Días de Tráfico Alto",
      bad: "Servidor congelado, errores 502 Bad Gateway y caídas en plena quincena o campaña publicitaria con pérdida de ventas.",
      kralo: "Arquitectura auto-escalable con balanceo de carga: la nube absorbe el pico y tú no tienes que reiniciar nada manualmente.",
    },
    {
      dimension: "Atención de Prospectos Comerciales",
      bad: "Leads dispersos en hojas de Excel. El equipo comercial tarda horas en contestar y la mitad de los prospectos se enfría.",
      kralo: "Webhooks en tiempo real: sincronización de anuncios a WhatsApp Business y CRM en menos de 3 segundos con alertas automáticas.",
    },
    {
      dimension: "Inteligencia Artificial y Datos Privados",
      bad: "Uso descontrolado de ChatGPT por empleados con fuga de contratos confidenciales, balances contables y secretos comerciales.",
      kralo: "Modelos privados desplegados en tu propio servidor con cifrado de extremo a extremo, base vectorial aislada y NDA firmado.",
    },
    {
      dimension: "Propiedad Intelectual y Código",
      bad: "Dependencia de agencias cerradas o freelancers que desaparecen dejando sistemas sin documentar que nadie más puede tocar.",
      kralo: "Repositorio Git bajo tu control absoluto, pipelines de despliegue automatizado CI/CD y documentación técnica paso a paso.",
    },
  ];

  return (
    <section id="comparativa" className="py-24 sm:py-32 bg-[#EFECE6] border-y border-[rgba(93,90,86,0.18)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl space-y-4">
            <div className="eyebrow-box" style={{ background: "rgba(255,253,250,0.9)" }}>
              <span className="dot"></span>
              <span>Análisis de Impacto Real</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1D1D1D] tracking-tight font-display leading-[1.08]">
              El costo oculto de parchar sistemas vs. <br />
              la arquitectura KRALO.
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[#5D5A56] max-w-md font-body leading-relaxed">
            Los problemas de TI no son solo técnicos; son financieros. Cada minuto que tu sistema cae en día de cobro o cada lead no atendido cuesta dinero.
          </p>
        </div>

        {/* Matriz Editorial de Comparativa */}
        <div className="bg-[#FFFDFA] border border-[rgba(93,90,86,0.22)] rounded-[20px] overflow-hidden shadow-lg">
          <div className="hidden md:grid grid-cols-12 bg-[#FAF8F5] px-8 py-5 border-b border-[rgba(93,90,86,0.14)] font-mono text-xs uppercase tracking-wider text-[#5D5A56] font-bold">
            <div className="col-span-4">Dimensión Operativa</div>
            <div className="col-span-4">Infraestructura Improvisada</div>
            <div className="col-span-4 text-[#0056E0]">Estándar de Ingeniería KRALO</div>
          </div>

          <div className="divide-y divide-[rgba(93,90,86,0.12)]">
            {comparisonItems.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 px-6 sm:px-8 py-6 gap-3 md:gap-6 items-center hover:bg-[#F5F2EE]/40 transition-colors"
              >
                <div className="col-span-4 font-display font-bold text-[#1D1D1D] text-base sm:text-lg">
                  {item.dimension}
                </div>
                <div className="col-span-4 text-sm sm:text-[15px] text-[#7A736B] leading-relaxed">
                  <span className="md:hidden font-mono text-[11px] font-bold text-rose-700 block mb-1">
                    ANTES / CAOS:
                  </span>
                  {item.bad}
                </div>
                <div className="col-span-4 text-sm sm:text-[15px] text-[#0056E0] font-medium leading-relaxed">
                  <span className="md:hidden font-mono text-[11px] font-bold text-[#0056E0] block mb-1">
                    CON KRALO:
                  </span>
                  {item.kralo}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
