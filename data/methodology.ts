export interface MethodologyStep {
  step: string;
  title: string;
  duration: string;
  desc: string;
  deliverables: string[];
}

export const methodologyData: MethodologyStep[] = [
  {
    step: "01",
    title: "Auditoría de Arquitectura & Costos",
    duration: "48 - 72 Horas",
    desc: "Inspección técnica directa de tu infraestructura actual, consumo de nube y dependencias de software sin interrumpir operaciones.",
    deliverables: ["Reporte de vulnerabilidades e ineficiencias", "Plan de reducción de costos cloud", "Matriz de tiempos y entregables"],
  },
  {
    step: "02",
    title: "Especificación Técnica & Entorno Docker",
    duration: "Semana 1",
    desc: "Definición de arquitectura modular, especificación de APIs y contenedorización del entorno de desarrollo para reproducibilidad total.",
    deliverables: ["Diagramas de arquitectura C4", "Docker Compose / manifests validados", "Contratos de interfaz y roadmap técnico"],
  },
  {
    step: "03",
    title: "Construcción en Sprints con CI/CD",
    duration: "Semanas 2 - 4",
    desc: "Desarrollo iterativo de microservicios y pipelines con pruebas automatizadas y despliegues continuos a ambientes de validación.",
    deliverables: ["Código limpio versionado en tu Git", "Pruebas unitarias y de integración", "Pipelines de despliegue continuo"],
  },
  {
    step: "04",
    title: "Despliegue Productivo & Telemetría",
    duration: "Continuo",
    desc: "Migración controlada a producción con zero-downtime, configuración de monitoreo (Prometheus/Grafana) y entrega total de accesos.",
    deliverables: ["Dashboard de métricas de producción", "Documentación operativa y runbooks", "Capacitación al equipo interno"],
  },
];

export interface MetricItem {
  value: string;
  label: string;
  sublabel: string;
}

export const metricsData: MetricItem[] = [
  { value: "30% - 50%", label: "Ahorro Cloud Comprobado", sublabel: "En facturas mensuales de AWS y Google Cloud" },
  { value: "< 24h", label: "Tiempo de Respuesta", sublabel: "Atención técnica directa con ingenieros de software" },
  { value: "99.95%", label: "Disponibilidad Objetivo", sublabel: "SLA garantizado en microservicios y APIs" },
  { value: "100%", label: "Propiedad de Código", sublabel: "Infraestructura como código en tus propios repositorios" },
];
