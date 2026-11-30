"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { 
  Send, 
  Calendar, 
  CheckCircle2, 
  MessageSquare, 
  ShieldCheck, 
  FileText, 
  ArrowRight,
  ExternalLink,
  Phone,
  Box
} from "lucide-react";

interface ContactFormProps {
  initialInterest?: string;
}

const areasOfInterest = [
  { id: "cloud", label: "Contenedores Docker & Cloud", sub: "Migración, Microservicios, FinOps" },
  { id: "ai", label: "MLOps & Inferencia Privada", sub: "Pipelines, Embeddings, Confidencialidad" },
  { id: "marketing", label: "Integraciones Webhook & CRM", sub: "Conexión en tiempo real, Server-Side" },
  { id: "modernization", label: "Modernización de Software", sub: "Refactor APIs, Strangler Fig, Postgres" },
  { id: "audit", label: "Auditoría de Costos Cloud", sub: "Optimización inmediata AWS & GCP" },
];

const urgencyLevels = [
  { id: "immediate", label: "Inmediato (< 2 semanas)", estimate: "Sprint Express (1 - 2 semanas)" },
  { id: "quarter", label: "En este trimestre", estimate: "Fase Estructurada (3 - 4 semanas)" },
  { id: "exploring", label: "Explorando arquitectura", estimate: "Diagnóstico Preliminar (48 horas)" },
];

export function ContactFormSection({ initialInterest }: ContactFormProps) {
  const [mode, setMode] = useState<"form" | "calendar">("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedArea, setSelectedArea] = useState<string>("cloud");
  const [detail, setDetail] = useState("");
  const [urgency, setUrgency] = useState<string>("immediate");

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
          colors: ["#0066FF", "#0052CC", "#0F172A", "#10B981"],
        });
      } catch (err) {
        // Fallback
      }
    }, 900);
  };

  const currentAreaObj = areasOfInterest.find((a) => a.id === selectedArea) || areasOfInterest[0];
  const currentUrgencyObj = urgencyLevels.find((u) => u.id === urgency) || urgencyLevels[0];

  return (
    <section id="contacto" className="py-28 relative bg-white">
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 docker-grid pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-mono mb-4 shadow-subtle">
            <Box className="w-3.5 h-3.5 text-docker-500" />
            <span>Diagnóstico Técnico Sin Compromiso</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slateDark-900 tracking-tight">
            Hablemos de la infraestructura que tu empresa necesita hoy
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed">
            Cuéntanos tu reto actual. Evaluamos tu arquitectura y te entregamos un plan técnico con estimación clara en menos de 24 horas.
          </p>

          {/* Toggle Switcher: Formulario vs Calendario */}
          <div className="inline-flex p-1.5 rounded-xl bg-slate-100 border border-slate-200 mt-8 shadow-subtle">
            <button
              onClick={() => setMode("form")}
              className={`px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                mode === "form"
                  ? "bg-white text-docker-600 shadow-sm border border-slate-200"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Send className="w-4 h-4" />
              <span>Diagnóstico por Formulario</span>
            </button>
            <button
              onClick={() => setMode("calendar")}
              className={`px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                mode === "calendar"
                  ? "bg-white text-docker-600 shadow-sm border border-slate-200"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Videollamada Técnica (15 min)</span>
            </button>
          </div>
        </div>

        {mode === "calendar" ? (
          /* Calendar View */
          <div className="max-w-2xl mx-auto bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-card text-center space-y-6">
            <div className="w-14 h-14 rounded-xl bg-blue-50 text-docker-500 border border-blue-100 flex items-center justify-center mx-auto">
              <Calendar className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-slateDark-900">
              Agenda una sesión técnica directa de 15 minutos
            </h3>
            <p className="text-base text-slate-600 leading-relaxed max-w-lg mx-auto">
              Hablarás directamente con un ingeniero de KRALO, sin intermediarios comerciales ni rodeos. Revisaremos tu stack actual y definiremos próximos pasos.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://cal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-lg font-semibold text-sm text-white bg-docker-500 hover:bg-docker-600 shadow-sm transition-all"
              >
                <span>Abrir Calendario de Citas</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                onClick={() => setMode("form")}
                className="h-12 px-6 rounded-lg text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition-all"
              >
                Prefiero enviar un formulario
              </button>
            </div>
          </div>
        ) : (
          /* Main Form + Live Scope Estimator */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Column */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-card relative">
              {submitted ? (
                /* Success Screen */
                <div className="py-12 text-center space-y-6 animate-fade-in">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slateDark-900">
                    ¡Solicitud recibida correctamente!
                  </h3>
                  <p className="text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                    Un ingeniero senior analizará tus requerimientos y te responderá con una propuesta preliminar a <strong className="text-docker-600 font-bold">{email || "tu correo"}</strong> en menos de 24 horas hábiles.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href="https://wa.me/5215544783528?text=Hola%20KRALO,%20acabo%20de%20enviar%20mi%20solicitud%20para%20revisar%20mi%20proyecto"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-12 px-6 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-sm transition-all"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Escribir por WhatsApp (55 4478 3528)</span>
                    </a>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="h-12 px-6 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                /* Form Fields */
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold font-mono text-slate-700 block uppercase">
                        Nombre y Apellido <span className="text-docker-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Alejandro Morales"
                        className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-docker-500 focus:ring-1 focus:ring-docker-500 transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold font-mono text-slate-700 block uppercase">
                        Correo Corporativo <span className="text-docker-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alejandro@tuempresa.com"
                        className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-docker-500 focus:ring-1 focus:ring-docker-500 transition-all"
                      />
                      <span className="text-[11px] text-slate-500 block">
                        Te responderemos con el diagnóstico técnico aquí.
                      </span>
                    </div>
                  </div>

                  {/* Company & Web */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold font-mono text-slate-700 block uppercase">
                      Empresa & Sitio Web <span className="text-slate-400 font-normal">(Opcional)</span>
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Tu Empresa S.A. de C.V. (ej. tuempresa.com)"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-docker-500 focus:ring-1 focus:ring-docker-500 transition-all"
                    />
                  </div>

                  {/* Area of Interest */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold font-mono text-slate-700 block uppercase">
                      Área Técnica de Interés <span className="text-docker-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {areasOfInterest.map((area) => (
                        <button
                          key={area.id}
                          type="button"
                          onClick={() => setSelectedArea(area.id)}
                          className={`p-3.5 rounded-lg text-left border transition-all ${
                            selectedArea === area.id
                              ? "bg-blue-50 border-docker-500 text-slate-900 shadow-sm"
                              : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          <span className={`text-xs font-bold block ${selectedArea === area.id ? "text-docker-600" : "text-slate-800"}`}>
                            {area.label}
                          </span>
                          <span className="text-[11px] text-slate-500 block mt-0.5">{area.sub}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Problem Description */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold font-mono text-slate-700 block uppercase">
                      ¿Cuál es tu principal reto o arquitectura actual?
                    </label>
                    <textarea
                      rows={3}
                      value={detail}
                      onChange={(e) => setDetail(e.target.value)}
                      placeholder="Describe tus servidores actuales, problemas de latencia, facturación de nube o los microservicios que deseas implementar..."
                      className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-docker-500 focus:ring-1 focus:ring-docker-500 transition-all resize-none"
                    />
                  </div>

                  {/* Urgency */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold font-mono text-slate-700 block uppercase">
                      Plazo de Inicio
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {urgencyLevels.map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => setUrgency(u.id)}
                          className={`px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all ${
                            urgency === u.id
                              ? "bg-docker-500 text-white font-bold shadow-sm"
                              : "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200"
                          }`}
                        >
                          {u.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full h-14 rounded-lg text-base font-semibold text-white bg-docker-500 hover:bg-docker-600 shadow-sm transition-all duration-150 flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Procesando solicitud técnica...</span>
                        </>
                      ) : (
                        <>
                          <span>Solicitar Diagnóstico Técnico</span>
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Privacy note */}
                  <div className="flex items-center justify-center gap-2 text-xs text-slate-500 font-mono pt-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Confidencialidad absoluta. Acuerdos NDA disponibles bajo solicitud.</span>
                  </div>
                </form>
              )}
            </div>

            {/* Live Scope Estimator Side Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-card">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-docker-600 font-bold mb-4">
                  <FileText className="w-4 h-4" />
                  <span>Configuración en Tiempo Real</span>
                </div>

                <h3 className="text-xl font-bold text-slateDark-900 mb-2">
                  Resumen de tu Propuesta Preliminar
                </h3>

                <p className="text-sm text-slate-600 mb-6">
                  Basado en tu selección, estructuraremos los siguientes entregables para tu empresa:
                </p>

                <div className="space-y-4 text-sm">
                  <div className="p-4 rounded-xl bg-white border border-slate-200">
                    <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block font-semibold">
                      Enfoque Tecnológico
                    </span>
                    <span className="font-bold text-slateDark-900 block mt-1">
                      {currentAreaObj.label}
                    </span>
                    <span className="text-xs text-slate-500 block mt-0.5">
                      {currentAreaObj.sub}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-slate-200">
                    <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block font-semibold">
                      Modelo de Ejecución Estimado
                    </span>
                    <span className="font-bold text-docker-600 block mt-1">
                      {currentUrgencyObj.estimate}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-slate-200">
                    <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block font-semibold mb-2">
                      Garantías KRALO
                    </span>
                    <ul className="space-y-2 text-slate-700 font-medium">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Código 100% de tu empresa en tu GitHub</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Respuesta garantizada en &lt;24 horas hábiles</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Sin compromisos comerciales obligatorios</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* WhatsApp Direct alternative */}
                <div className="mt-6 pt-6 border-t border-slate-200 text-center">
                  <span className="text-xs text-slate-500 block mb-2 font-medium">
                    ¿Requieres atención inmediata?
                  </span>
                  <a
                    href="https://wa.me/5215544783528?text=Hola%20KRALO,%20quisiera%20consultar%20sobre%20un%20proyecto"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono text-emerald-600 hover:text-emerald-700 font-bold"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Directo: +52 55 4478 3528</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
