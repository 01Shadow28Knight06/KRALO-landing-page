export interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  humanSummary: string; // Explicación en lenguaje cotidiano con metáfora
  problem: string;
  proposal: string[];
  bullets: string[];
  cta: string;
  iconName: "Cloud" | "BrainCircuit" | "TrendingUp" | "Cpu";
  colorAccent: string;
  diagramSvg: string;
  techSpecs: {
    stack: string[];
    architecturePattern: string;
    deliveryTime: string;
    sla: string;
    roiHighlight: string;
  };
}

export const servicesData: ServiceItem[] = [
  {
    id: "cloud-microservices",
    badge: "Servidores & Nube que No Fallan",
    title: "Tus sistemas siempre rápidos, estables y pagando solo lo que usas",
    humanSummary: "Como afinar el motor de tu empresa: tu web o sistema no se sobrecalienta ni se apaga en los días de mayor venta, y dejas de pagar facturas de nube infladas.",
    problem: "¿Tu sistema se vuelve lento cuando entran muchos clientes? ¿O sientes que la factura mensual de Amazon Web Services o Google Cloud es como dejar la luz encendida en una casa vacía?",
    proposal: [
      "Empaquetamos y ordenamos tus programas en contenedores limpios (Docker) para que no choquen entre sí y arranquen al instante.",
      "Configuramos tus servidores para que crezcan en segundos si hay muchas visitas y se reduzcan solos de noche.",
      "Apagamos recursos 'fantasma' que te están cobrando sin que nadie los use (FinOps para ahorrar de verdad).",
      "Actualizaciones automáticas sin tener que suspender el servicio ni poner el temido aviso de 'página en mantenimiento'.",
    ],
    bullets: [
      "Ahorro directo de entre 30% y 50% en tu factura mensual de servidores",
      "Tu sistema resiste picos de venta masivos sin colapsar ni ponerse lento",
      "El código y la infraestructura son 100% propiedad de tu negocio (sin atarte a nadie)",
    ],
    cta: "Quiero ahorrar y estabilizar mis servidores",
    iconName: "Cloud",
    colorAccent: "bg-blue-50 text-docker-500 border-blue-200",
    diagramSvg: "/assets/cloud-microservices-node.svg",
    techSpecs: {
      stack: ["Docker", "Kubernetes", "AWS ECS / EKS", "Terraform", "PostgreSQL", "GitHub Actions"],
      architecturePattern: "Microservicios en Contenedores & Autoescalado Elástico",
      deliveryTime: "2 a 4 semanas",
      sla: "99.95% de tiempo activo garantizado",
      roiHighlight: "-35% gasto recurrente mensual en nube",
    },
  },
  {
    id: "mlops-ai",
    badge: "Inteligencia de Datos Útil",
    title: "Asistentes y análisis inteligente con tus propios datos y 100% privados",
    humanSummary: "Ponemos a trabajar tus archivos, inventarios y catálogos con tecnología inteligente que responde a tus clientes en segundos, sin que tu información confidencial salga de tu empresa.",
    problem: "¿Tu equipo pierde horas buscando datos en cientos de PDFs o respondiendo las mismas preguntas una y otra vez? ¿O te preocupa que usar herramientas públicas filtre información confidencial de tus clientes?",
    proposal: [
      "Conectamos tus manuales, políticas y catálogo a un cerebro digital privado que responde con precisión quirúrgica.",
      "Tus datos se quedan dentro de tus propios servidores; ninguna empresa externa tiene acceso a tus secretos comerciales.",
      "Lectura y extracción automática de facturas, órdenes de compra y contratos en segundos.",
      "Monitoreo continuo para asegurar que las respuestas sean exactas, coherentes y sin errores.",
    ],
    bullets: [
      "Respuestas y cotizaciones inmediatas para clientes y equipo las 24 horas",
      "Privacidad blindada: tu información jamás se usa para entrenar sistemas de terceros",
      "Ahorra hasta un 75% del tiempo que tu equipo gasta en papeleo repetitivo",
    ],
    cta: "Ver cómo aplicar esto en mi negocio",
    iconName: "BrainCircuit",
    colorAccent: "bg-blue-50 text-docker-600 border-blue-200",
    diagramSvg: "/assets/mlops-neural-pipeline.svg",
    techSpecs: {
      stack: ["Python", "FastAPI", "Docker", "Qdrant / pgvector", "Redis", "Prometheus"],
      architecturePattern: "Pipelines de Inferencia Privada & Vector Databases",
      deliveryTime: "3 a 5 semanas",
      sla: "<300ms tiempo de respuesta",
      roiHighlight: "75% menos tiempo en tareas manuales",
    },
  },
  {
    id: "tech-marketing",
    badge: "Automatización Comercial",
    title: "Conectamos tu web, WhatsApp y ventas para no perder ni un solo cliente",
    humanSummary: "Como construir una autopista directa entre tu publicidad y tu equipo de ventas: cada persona interesada cae de inmediato en WhatsApp y en tu registro de clientes, sin copiar y pegar nada a mano.",
    problem: "¿Llegan prospectos por anuncios pero se enfrían porque nadie les contesta rápido? ¿Los vendedores copian y pegan prospectos en Excel y se pierden oportunidades valiosas?",
    proposal: [
      "Conectamos tus anuncios (Facebook, Instagram, Google) directamente a tu sistema, burlando bloqueadores de publicidad.",
      "Cuando alguien llena un formulario en tu web, le llega un mensaje directo y una alerta a tu vendedor por WhatsApp en menos de 10 segundos.",
      "Tu inventario, tus ventas y tu base de clientes (CRM / ERP) siempre al día sin intervención manual.",
      "Tableros de control ejecutivos para que veas en tu celular cuánto vendiste y qué campaña trajo a cada cliente.",
    ],
    bullets: [
      "Tiempo de primer contacto con prospectos reducido de horas a menos de 30 segundos",
      "Cero prospectos perdidos en bandejas de correo no deseadas o libretas",
      "Sabes con exactitud qué peso invertido en publicidad se convirtió en dinero en el banco",
    ],
    cta: "Automatizar mi proceso de ventas",
    iconName: "TrendingUp",
    colorAccent: "bg-blue-50 text-docker-500 border-blue-200",
    diagramSvg: "/assets/growth-automation-hub.svg",
    techSpecs: {
      stack: ["Node.js", "TypeScript", "Redis", "Meta CAPI", "Cloud Functions", "PostgreSQL"],
      architecturePattern: "Event-driven Webhook Hub & Server-Side Tracking",
      deliveryTime: "1 a 3 semanas",
      sla: "<10s sincronización entre plataformas",
      roiHighlight: "+30% de cierre en prospectos calificados",
    },
  },
  {
    id: "legacy-modernization",
    badge: "Renovación de Sistemas Viejos",
    title: "Modernizamos tus programas antiguos sin detener la operación de tu negocio",
    humanSummary: "Como remodelar una casa mientras sigues viviendo en ella: cambiamos las tuberías y la fachada de tus sistemas viejos para que sean rápidos, modernos y usables desde el celular, sin frenar ni un solo día de trabajo.",
    problem: "¿Tienes un sistema antiguo que funciona lento, es feo o da miedo moverle porque 'si se rompe nadie sabe cómo arreglarlo'? ¿Tu equipo depende de computadoras viejas en la oficina para poder usarlo?",
    proposal: [
      "Construimos una pantalla moderna, rápida y limpia que se conecta a tu base de datos actual sin destruirla.",
      "Hacemos que tu sistema funcione de forma segura desde cualquier navegador web o teléfono celular.",
      "Migramos pedazo por pedazo de forma invisible, para que tus empleados sigan trabajando sin notar ninguna interrupción.",
      "Dejamos manuales claros y código estándar para que tu empresa sea dueña de su futuro tecnológico.",
    ],
    bullets: [
      "Tu sistema ahora se abre al instante en celulares, tablets y computadoras modernas",
      "Cero días de paro operativo durante la modernización",
      "Multiplica por 4 la velocidad con la que tu personal consulta y guarda información",
    ],
    cta: "Modernizar mi sistema sin riesgos",
    iconName: "Cpu",
    colorAccent: "bg-blue-50 text-slate-800 border-slate-300",
    diagramSvg: "/assets/legacy-bridge-api.svg",
    techSpecs: {
      stack: ["TypeScript", "Next.js", "NestJS / Express", "PostgreSQL", "Docker", "Prisma"],
      architecturePattern: "Strangler Fig Pattern & API Gateway Layer",
      deliveryTime: "3 a 6 semanas",
      sla: "Cero tiempo de inactividad operativo",
      roiHighlight: "4x más rapidez en consultas de inventario y pedidos",
    },
  },
];
