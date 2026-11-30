export interface TechItem {
  name: string;
  category: "Cloud & DevOps" | "Backend & Datos" | "Frontend & Modern Web" | "Infraestructura & Contenedores";
  desc: string;
}

export const techStackData: TechItem[] = [
  { name: "Docker", category: "Infraestructura & Contenedores", desc: "Contenedorización estándar, ligera y reproducible" },
  { name: "Kubernetes", category: "Infraestructura & Contenedores", desc: "Orquestación escalable de microservicios" },
  { name: "AWS", category: "Cloud & DevOps", desc: "Infraestructura elástica: ECS, Lambda y S3" },
  { name: "Google Cloud", category: "Cloud & DevOps", desc: "Cloud Run, BigQuery y redes VPC seguras" },
  { name: "Terraform", category: "Cloud & DevOps", desc: "Infraestructura como código (IaC) versionada" },
  { name: "GitHub Actions", category: "Cloud & DevOps", desc: "Pipelines de CI/CD con pruebas automáticas" },
  { name: "PostgreSQL", category: "Backend & Datos", desc: "Base de datos relacional de misión crítica" },
  { name: "Redis", category: "Backend & Datos", desc: "Caché de ultra baja latencia y colas de mensajes" },
  { name: "FastAPI", category: "Backend & Datos", desc: "APIs en Python asíncronas de alto rendimiento" },
  { name: "TypeScript", category: "Frontend & Modern Web", desc: "Tipado estricto para código libre de errores en runtime" },
  { name: "Next.js", category: "Frontend & Modern Web", desc: "Frontend React optimizado, SSR y máxima velocidad" },
  { name: "Node.js", category: "Backend & Datos", desc: "Servicios de integración y procesamiento de eventos" },
  { name: "Qdrant", category: "Backend & Datos", desc: "Motor vectorial para búsqueda semántica e indexación" },
  { name: "Tailwind CSS", category: "Frontend & Modern Web", desc: "Sistemas de diseño consistentes y ultra nítidos" },
];
