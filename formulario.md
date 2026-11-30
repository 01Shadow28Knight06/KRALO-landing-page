# Formulario de Contacto y Captación de Leads — KRALO

Este documento contiene el copy editable para el formulario, canales de contacto directo, y un análisis profundo junto a **5 ideas de UX/diseño** para maximizar la tasa de conversión en PYMEs.

---

## 1. Copywriting Editable del Formulario

### Bloque de Encabezado
- **Badge superior**: `Diagnóstico Inicial Sin Compromiso`
- **Titular Principal**: *Hablemos de la tecnología que tu empresa necesita hoy.*
- **Subtítulo / Bajada**: *Cuéntanos tu reto actual. Evaluamos tu arquitectura o proceso y te entregamos un plan técnico claro en menos de 24 horas.*
- **Nota de confianza**: `🔒 Respetamos tu privacidad. No enviamos spam. Acuerdo de confidencialidad disponible.`

---

### Campos del Formulario (Configurables)

1. **Nombre y Apellido**:
   - *Label*: Nombre completo
   - *Placeholder*: Ej. Alejandro Morales
   - *Validación*: Requerido (mínimo 2 caracteres)

2. **Correo Corporativo**:
   - *Label*: Correo de contacto
   - *Placeholder*: alejandro@tuempresa.com
   - *Micro-copy inferior*: Te responderemos directamente aquí con el análisis preliminar.

3. **Nombre de la Empresa & Sitio Web (Opcional)**:
   - *Label*: Empresa / Web
   - *Placeholder*: Tu Empresa S.A. (opcional: tuempresa.com)

4. **Área de Interés Principal (Pills / Radio interactivo)**:
   - [ ] ☁️ Nube & Microservicios (Migración, Costos, Escalabilidad)
   - [ ] 🤖 Inteligencia Artificial & MLOps (RAG, Automatización, Modelos)
   - [ ] 📈 Tech Marketing & Integración CRM / Automatizaciones
   - [ ] ⚙️ Modernización de Software Interno / APIs
   - [ ] 🔍 Auditoría / Diagnóstico 360°

5. **Detalle o Reto Actual**:
   - *Label*: ¿Cuál es tu objetivo o principal obstáculo tecnológico hoy?
   - *Placeholder*: Describe brevemente tu sistema actual, problema o lo que te gustaría construir...

6. **Plazo / Urgencia (Dropdown o Pill selector)**:
   - [ ] Inmediato (< 2 semanas)
   - [ ] En este trimestre (1 a 3 meses)
   - [ ] Solo explorando opciones

---

### Botón de Envío y Estados
- **Texto Normal**: `Solicitar Diagnóstico Técnico ->`
- **Texto en Carga**: `Analizando tu solicitud...`
- **Mensaje de Éxito**:
  - *Título*: ¡Recibido! Nos pondremos en contacto en breve.
  - *Mensaje*: Revisaremos tu caso y te escribiremos a tu correo en menos de 24 horas hábiles. Si prefieres hablar ya mismo, escríbenos directamente por WhatsApp.
- **Canal de Contacto Rápido Alternativo**:
  - `Escríbenos por WhatsApp`: `+52 (o código de país) ...`
  - `Agenda 15 min en Calendly`: `[Link a calendario]`

---

## 2. Análisis Contextual: El Dilema del Formulario B2B para PYMEs

### El Perfil del Usuario PYME
1. **Poco tiempo / Ansiedad operativa**: Los dueños o gerentes de PYMEs no tienen tiempo para formularios de 12 preguntas tediosas ni llamadas comerciales agresivas.
2. **Miedo al costo desconocido**: Asumen que "consultoría tecnológica" significa presupuestos astronómicos fuera de su alcance.
3. **Falta de lenguaje técnico estándar**: A veces no saben si necesitan "microservicios" o simplemente "que su base de datos no se caiga cuando hay muchas ventas".

### Directrices Clave para KRALO
- **Reducir la fricción inicial**: Permitir contacto rápido con 3 campos clave o permitir profundizar solo si el usuario lo desea.
- **Transparencia en el siguiente paso**: Indicar exactamente qué sucederá después de enviar el formulario (*"En 24h recibirás un correo de un ingeniero de KRALO, no de un bot vendedor"*).
- **Opción de auto-servicio**: Dar la opción de agendar directamente en calendario o saltar a WhatsApp para dudas urgentes.

---

## 3. Brainstorming: 5 Ideas de UX para el Formulario

### Idea 1: "Smart Progressive / Multi-Step Glass Card" (Paso a Paso sin Sobrecarga)
- **Concepto**: Un formulario dividido en 2 pasos ligeros dentro de una tarjeta con efecto de cristal translúcido:
  - *Paso 1 (10 segundos)*: "¿Qué te gustaría resolver hoy?" (Selector visual con iconos grandes: Nube, IA, Automatización, Software).
  - *Paso 2*: "¿A dónde te enviamos la propuesta?" (Nombre, Correo de la empresa y botón final).
- **Ventaja**: El usuario hace clic en el servicio casi como jugando (micro-compromiso) y terminar el paso 2 se siente natural y sin esfuerzo.

### Idea 2: "Terminal / Code-Vibe Interactive Form" (Estética Tech Startup)
- **Concepto**: Un formulario estilizado con apariencia de consola de desarrollo moderna (estilo Raycast / Linear / Vercel), donde los campos tienen estilo de prompts interactivos o selectores limpios con teclas rápidas (o clics táctiles en móvil).
- **Ventaja**: Refuerza inmediatamente que KRALO es un equipo técnico de alto nivel y no una agencia genérica de marketing tradicional.

### Idea 3: "Real-Time Cal.com / Calendly Direct Embed Toggle"
- **Concepto**: Un switch arriba del formulario: `[Enviar Mensaje]` | `[Agendar Videollamada Directa de 15 min]`.
- **Ventaja**: Quienes tienen prisa o toman decisiones inmediatas pueden saltarse el intercambio de correos y agendar una sesión de Google Meet / Zoom al instante.

### Idea 4: "Scope & Budget Estimator Form" (Configurador con Feedback en Tiempo Real)
- **Concepto**: A medida que el usuario marca las casillas de lo que necesita (ej. "Nube", "Urgencia < 1 mes"), una tarjeta lateral dinámica actualiza un resumen visual:
  - *Tipo de solución estimada*: Sprint Ágil de Implementación.
  - *Entregables esperados*: Infraestructura Dockerizada + Pipeline CI/CD + Documentación.
  - *Tiempo estimado*: 2 a 3 semanas.
- **Ventaja**: Proporciona satisfacción inmediata y certeza antes de hacer clic en enviar.

### Idea 5: "Floating Quick-Action Dock (WhatsApp + Copiar Email + Form)"
- **Concepto**: Además de la sección fija del formulario al final de la página, un dock translúcido flotante muy sutil en la esquina inferior derecha que ofrece:
  - Ícono de chat WhatsApp directo pre-configurado con mensaje: *"Hola KRALO, me interesa revisar una implementación de..."*
  - Botón de 1-clic para copiar el email corporativo (`contacto@kralo.tech` con feedback de "Copiado al portapapeles").
  - Botón que scrollea suavemente al formulario principal.
- **Ventaja**: Captura al visitante que está convencido a mitad del scroll sin obligarlo a bajar hasta el footer.
