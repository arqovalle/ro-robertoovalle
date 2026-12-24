/* ==========================================================================
   RO · Roberto Ovalle — Bilingual i18n (ES/EN), Gallery Filter & Lightbox
   Privacidad reforzada: sin teléfono/WhatsApp, sin email/URLs expuestos en DOM
   ========================================================================== */

const CONTACT_CHANNEL = {
  // Assembled dynamically at click time so static scrapers cannot read the email/profile URL
  user: "arqovallec",
  domain: "gmail.com",
  liSlug: "arqovalle"
};

const TRANSLATIONS = {
  es: {
    "nav.sub": "BIM · ILUMINACIÓN · CAD",
    "nav.services": "Servicios B2B",
    "nav.projects": "Proyectos",
    "nav.process": "Metodología",
    "nav.profile": "Trayectoria",
    "nav.contact": "Contacto",
    "nav.cta": "Solicitar propuesta",

    "hero.kicker": "OUTSOURCING TÉCNICO B2B · GUATEMALA & REMOTO",
    "hero.title": "Soporte técnico externo en <span class=\"accent\">BIM, Iluminación y CAD.</span>",
    "hero.lead": "Incorpore capacidad técnica especializada a su estudio de arquitectura, constructora o desarrolladora bajo un modelo flexible por entregables: coordinación BIM multidisciplinaria, estudios fotométricos con especificación de luminarias y documentación constructiva lista para trámites en Guatemala, sin costos fijos de planilla ni curva de capacitación.",
    "hero.ctaPrimary": "Enviar correo electrónico →",
    "hero.ctaSecondary": "Conectar en LinkedIn",
    "hero.ctaProjects": "Explorar proyectos",
    "hero.m1": "Trayectoria en diseño, BIM, iluminación y CAD",
    "hero.m2": "Desarrollos verticales, residenciales y de salud",
    "hero.m3": "Certificaciones Autodesk, Capacitación & IA",
    "hero.cardTitle": "BIM Management — Proyectos de Gran Complejidad",
    "hero.cardSub": "Integración de Arquitectura e Instalaciones MEP en modelos federados",
    "hero.profileRole": "Arquitectura, Diseño y Desarrollo de Proyectos",
    "hero.profileCreds": "BIM Manager · Iluminación · CAD Manager · Capacitación",

    "b2b.code": "01 / MODELO DE COLABORACIÓN B2B",
    "b2b.title": "Ventajas estratégicas de la tercerización técnica",
    "b2b.sub": "Una estructura diseñada para firmas de arquitectura, desarrolladoras inmobiliarias y constructoras que requieren ejecución senior sin incrementar costos fijos operativos.",
    "b2b.c1t": "Optimización de estructura fija",
    "b2b.c1d": "Inversión exclusiva por proyecto, etapa o entregable definido; sin pasivo laboral, cargas administrativas ni licencias de software subutilizadas.",
    "b2b.c2t": "Integración inmediata sin capacitación",
    "b2b.c2d": "Aporte técnico desde el primer día con respaldo de certificaciones oficiales (AutoCAD Certified Professional, BIM Modeler y Capacitación Certificada).",
    "b2b.c3t": "Mitigación de reprocesos en obra",
    "b2b.c3d": "Coordinación BIM preventiva, validación fotométrica rigurosa y expedientes constructivos completos que agilizan licencias y reducen desviaciones en campo.",
    "b2b.c4t": "Flujos potenciados con IA y datos",
    "b2b.c4d": "Implementación de inteligencia artificial para optimización de tiempos de producción, estandarización documental y control analítico.",

    "services.code": "02 / SERVICIOS ESPECIALIZADOS",
    "services.title": "Cuatro pilares técnicos bajo un mismo estándar",
    "services.sub": "Contratación flexible por especialidad puntual —como coordinación MEP o ingeniería lumínica— o mediante la integración completa de la documentación del proyecto.",
    "services.s1tag": "01 · METODOLOGÍA BIM",
    "services.s1t": "Modelado, Coordinación y Gestión BIM",
    "services.s1p": "Desarrollo de modelos constructivos enfocados en la trazabilidad de la información y la resolución temprana de conflictos multidisciplinarios.",
    "services.s1l1": "Modelado BIM multidisciplinario en Autodesk Revit (Arquitectura, Estructura e Instalaciones MEP).",
    "services.s1l2": "Federación de modelos y auditoría de interferencias mediante Navisworks Manage y BIM 360 / ACC.",
    "services.s1l3": "Extracción automatizada de cuantificaciones y control estructurado de información constructiva.",
    "services.s1l4": "Elaboración de Planes de Ejecución BIM (BEP), plantillas corporativas y familias paramétricas.",
    "services.s2tag": "02 · ILUMINACIÓN ARQUITECTÓNICA",
    "services.s2tools": "Fotometría · IES/LDT · AutoCAD",
    "services.s2t": "Diseño de Iluminación y Especificación",
    "services.s2p": "Propuestas lumínicas respaldadas por simulación fotométrica normativa para espacios interiores, fachadas, comercio y arquitectura residencial.",
    "services.s2l1": "Estudios fotométricos, análisis de niveles lumínicos y curvas isolux con software especializado.",
    "services.s2l2": "Desarrollo de plantas de iluminación, diseño de fachadas, cielos reflejados y detalles de montaje.",
    "services.s2l3": "Definición de circuitos, lógicas de control y programación de escenas de encendido.",
    "services.s2l4": "Especificación técnica de luminarias (potencia, flujo, temperatura, ópticas) y auditoría de cotizaciones.",
    "services.s3tag": "03 · CAD MANAGEMENT",
    "services.s3t": "Documentación Constructiva y Trámites GT",
    "services.s3p": "Producción y administración de planificaciones constructivas precisas y normadas para agilizar aprobaciones municipales y ejecución en obra.",
    "services.s3l1": "Planificaciones integrales en CAD/BIM para trámites de licencias municipales y expedientes MARN en Guatemala.",
    "services.s3l2": "Elaboración de detalles técnico-constructivos, modulaciones, acabados, cielos e instalaciones.",
    "services.s3l3": "Gestión de estándares gráficos, plumillas, capas y bibliotecas corporativas de bloques y familias.",
    "services.s3l4": "Acompañamiento técnico en supervisión de obra, bitácoras de campo y verificación contra planos.",
    "services.s4tag": "04 · CAPACITACIÓN & IA",
    "services.s4tools": "AutoCAD · Revit · IA Aplicada",
    "services.s4t": "Capacitación Técnica y Flujos con IA",
    "services.s4p": "Transferencia metodológica y optimización operativa orientada a equipos técnicos que buscan elevar su estándar documental y productividad.",
    "services.s4l1": "Capacitación corporativa en AutoCAD, Revit y metodología BIM con respaldo oficial certificado.",
    "services.s4l2": "Implementación práctica de Inteligencia Artificial para optimización de tiempos y mejora de procesos.",
    "services.s4l3": "Auditoría y estructuración de repositorios, plantillas y bibliotecas técnicas internas para estudios.",
    "services.s4l4": "Respaldo docente técnico activo y actualización continua en analítica de datos e innovación tecnológica.",

    "gallery.code": "03 / GALERÍA DE PROYECTOS & EVIDENCIA TÉCNICA",
    "gallery.title": "Experiencia comprobada en BIM, Iluminación y CAD",
    "gallery.sub": "Seleccione cualquier proyecto para inspeccionar en detalle el alcance técnico, la disciplina ejecutada y el ecosistema de software aplicado.",
    "gallery.fAll": "Todos (08)",
    "gallery.fBim": "Metodología BIM",
    "gallery.fLight": "Iluminación",
    "gallery.fCad": "CAD & Obra",
    "gallery.zoom": "Ampliar ↗",
    "gallery.autoHint": "AUTO-AVANCE ACTIVO · PAUSA AL PASAR EL CURSOR",
    "gallery.pausedHint": "CARRUSEL EN PAUSA",
    "gallery.note": "Nota de confidencialidad: diversos proyectos ejecutados en colaboración con firmas aliadas —entre ellos edificios de apartamentos en Zona 13 y Zona 14, residencias unifamiliares categoría Triple A y residencias de descanso en Amatitlán— se presentan bajo criterios de anonimización comercial.",

    "process.code": "04 / METODOLOGÍA DE TRABAJO",
    "process.title": "Esquema de colaboración B2B en cuatro etapas",
    "process.sub": "Un flujo estructurado, con cronogramas definidos y entregables plenamente compatibles con los estándares internos de cada firma.",
    "process.p1t": "Evaluación de alcance",
    "process.p1d": "Recepción de información base, anteproyecto o requerimientos técnicos (BIM, iluminación o documentación CAD) para definir el alcance exacto.",
    "process.p2t": "Propuesta técnica y económica",
    "process.p2d": "Presentación formal de cronograma, hitos de validación y honorarios cerrados por entregable o fase, sin compromisos fijos mensuales.",
    "process.p3t": "Desarrollo y control de calidad",
    "process.p3d": "Producción bajo estándares CAD/BIM acordados, incorporando entregas parciales de verificación junto al equipo directivo del proyecto.",
    "process.p4t": "Entrega final verificada",
    "process.p4d": "Emisión de archivos editables y documentación lista para trámite u obra (.RVT, .NWD, .DWG, .PDF, reportes fotométricos y tablas de especificación).",

    "about.code": "05 / TRAYECTORIA & RESPALDO TÉCNICO",
    "about.title": "Respaldo técnico y formación verificada",
    "about.sub": "Formación en arquitectura sostenible, más de diez años en producción documental y certificaciones oficiales en Autodesk, análisis de datos e IA aplicada.",
    "about.roleLine": "RO · ROBERTO OVALLE · GUATEMALA",
    "about.statement1": "En el camino de la arquitectura —forjado entre el arte y la técnica— nunca se puede dar por sentado que se ha alcanzado todo el conocimiento posible. Con esa convicción he recorrido una trayectoria de aprendizaje continuo en métodos, prácticas y tecnologías aplicadas al diseño, la construcción y el ciclo de vida de las edificaciones, siempre con el objetivo de generar beneficio real para todas las partes involucradas.",
    "about.statement2": "Hoy enfoco mi práctica en las especialidades BIM, entendiéndolo como una metodología que vincula la documentación técnica, el modelo tridimensional y la información constructiva relevante en un proceso bidireccional de diseño y retroalimentación, logrando una mejor comprensión de los retos de obra y soluciones óptimas.",
    "about.credsTitle": "ESPECIALIDADES Y CREDENCIALES",
    "about.c4t": "Arquitectura — Diseño Sostenible",
    "about.c5t": "Estrategias Basadas en Datos con Power BI",
    "about.c6t": "Productividad con IA y Docencia Técnica",
    "about.contactBoxTitle": "Contacto para Cotizar o Colaborar",
    "about.contactBoxDesc": "Si desea cotizar un servicio técnico o evaluar un esquema de colaboración B2B para su estudio o proyecto, póngase en contacto por correo electrónico o vía LinkedIn.",

    "contact.title": "¿Requiere soporte técnico especializado para su próximo proyecto?",
    "contact.desc": "Será un gusto analizar el alcance de sus planos, requerimientos BIM o proyecto de iluminación arquitectónica y preparar una propuesta técnica formal con entregables y plazos definidos.",
    "contact.email": "Enviar Correo Electrónico",
    "contact.linkedin": "Contactar vía LinkedIn",
    "contact.emailBtnSub": "Mensaje directo →",
    "contact.liBtnSub": "Perfil profesional →",
    "footer.rights": "GUATEMALA · BIM · ILUMINACIÓN · CAD MANAGEMENT",
    "footer.email": "Correo",
    "mail.subject": "Solicitud de Servicios Técnicos B2B — RO Roberto Ovalle",
    "mail.body": "Estimado Roberto,\n\nQuisiera conversar sobre un requerimiento técnico en (BIM / Iluminación / CAD Management) para nuestra firma.\n\nSaludos cordiales,"
  },
  en: {
    "nav.sub": "BIM · LIGHTING · CAD",
    "nav.services": "B2B Services",
    "nav.projects": "Projects",
    "nav.process": "Methodology",
    "nav.profile": "Profile",
    "nav.contact": "Contact",
    "nav.cta": "Request Proposal",

    "hero.kicker": "B2B TECHNICAL OUTSOURCING · GUATEMALA & REMOTE",
    "hero.title": "External technical support in <span class=\"accent\">BIM, Lighting &amp; CAD.</span>",
    "hero.lead": "Extend the technical capacity of your architecture firm, construction company, or development team under a flexible deliverable-based model: multi-discipline BIM coordination, photometric lighting engineering with luminaire specifications, and permit-ready documentation—without fixed payroll overhead or onboarding delays.",
    "hero.ctaPrimary": "Send Email Inquiry →",
    "hero.ctaSecondary": "Connect on LinkedIn",
    "hero.ctaProjects": "Explore Projects",
    "hero.m1": "Track record in design, BIM, lighting & CAD",
    "hero.m2": "High-rise, residential & healthcare developments",
    "hero.m3": "Autodesk Certifications, Training & AI",
    "hero.cardTitle": "BIM Management — High-Complexity Developments",
    "hero.cardSub": "Architecture & MEP systems integration in federated models",
    "hero.profileRole": "Architecture, Design & Project Development",
    "hero.profileCreds": "BIM Manager · Lighting · CAD Manager · Training",

    "b2b.code": "01 / B2B COLLABORATION MODEL",
    "b2b.title": "Strategic advantages of technical outsourcing",
    "b2b.sub": "A collaboration framework built for architecture practices, real-estate developers, and contractors seeking senior execution without expanding fixed overhead.",
    "b2b.c1t": "Lean fixed-cost structure",
    "b2b.c1d": "Investment aligned strictly with approved projects, phases, or deliverables—eliminating payroll liabilities, idle capacity, and unused software seats.",
    "b2b.c2t": "Immediate deployment, zero ramp-up",
    "b2b.c2d": "Senior technical contribution from day one, backed by official certifications (AutoCAD Certified Professional, BIM Modeler, and Certified Training).",
    "b2b.c3t": "Reduced field rework and delays",
    "b2b.c3d": "Preventive BIM clash coordination, rigorous photometric verification, and code-compliant drawing sets that accelerate permitting and construction.",
    "b2b.c4t": "AI-enhanced & data-driven workflows",
    "b2b.c4d": "Applied artificial intelligence to optimize turnaround efficiency, enforce documentation standards, and strengthen analytical control.",

    "services.code": "02 / SPECIALIZED SERVICES",
    "services.title": "Four technical pillars under one cohesive standard",
    "services.sub": "Flexible engagement for targeted specialties—such as MEP coordination or photometric lighting engineering—or comprehensive end-to-end project documentation.",
    "services.s1tag": "01 · BIM METHODOLOGY",
    "services.s1t": "BIM Modeling, Coordination & Management",
    "services.s1p": "Constructability-focused BIM models engineered for reliable information traceability and early cross-discipline conflict resolution.",
    "services.s1l1": "Multi-discipline Autodesk Revit modeling spanning Architecture, Structure, and MEP systems.",
    "services.s1l2": "Model federation and clash auditing across disciplines using Navisworks Manage and BIM 360 / ACC.",
    "services.s1l3": "Automated quantity takeoffs and structured control of relevant construction data.",
    "services.s1l4": "Authoring of BIM Execution Plans (BEP), corporate templates, and custom parametric families.",
    "services.s2tag": "02 · ARCHITECTURAL LIGHTING",
    "services.s2tools": "Photometrics · IES/LDT · AutoCAD",
    "services.s2t": "Lighting Design & Technical Specification",
    "services.s2p": "Lighting solutions validated through code-compliant photometric simulations for interiors, facades, commercial spaces, and custom residences.",
    "services.s2l1": "Photometric studies, illuminance verification, and isolux mapping using specialized software.",
    "services.s2l2": "Comprehensive lighting layouts, facade grazing studies, reflected ceiling plans, and mounting details.",
    "services.s2l3": "Circuit organization, switching control logics, and tailored architectural scene programming.",
    "services.s2l4": "Technical luminaire specifications (wattage, lumens, CCT, optics) and supplier quotation audits.",
    "services.s3tag": "03 · CAD MANAGEMENT",
    "services.s3t": "Construction Documentation & GT Permits",
    "services.s3p": "Production and management of standardized construction drawing packages engineered to streamline municipal approvals and site execution.",
    "services.s3l1": "Complete CAD/BIM drawing sets for municipal building permits and MARN filings in Guatemala.",
    "services.s3l2": "Technical construction details, material layouts, finishes, reflected ceilings, and building systems.",
    "services.s3l3": "Corporate graphic standards, plot styles, layer management, and reusable block/family libraries.",
    "services.s3l4": "Technical construction supervision support, inspection logs, and on-site drawing verification.",
    "services.s4tag": "04 · TRAINING & AI",
    "services.s4tools": "AutoCAD · Revit · Applied AI",
    "services.s4t": "Technical Training & AI Workflows",
    "services.s4p": "Methodological enablement and process optimization designed for technical teams aiming to elevate documentation quality and productivity.",
    "services.s4l1": "Corporate AutoCAD, Revit, and BIM workflow training backed by official certifications.",
    "services.s4l2": "Practical implementation of Artificial Intelligence to optimize turnaround times and technical workflows.",
    "services.s4l3": "Audit and restructuring of studio repositories, templates, and internal CAD/BIM asset libraries.",
    "services.s4l4": "Active technical teaching practice and continuous specialization in data analytics and workflow innovation.",

    "gallery.code": "03 / PROJECT GALLERY & TECHNICAL EVIDENCE",
    "gallery.title": "Verified experience in BIM, Lighting & CAD",
    "gallery.sub": "Select any project to inspect the technical scope, executed discipline, and software ecosystem applied.",
    "gallery.fAll": "All (08)",
    "gallery.fBim": "BIM Methodology",
    "gallery.fLight": "Lighting Design",
    "gallery.fCad": "CAD & Field",
    "gallery.zoom": "Inspect ↗",
    "gallery.autoHint": "AUTO-ADVANCE ON · PAUSES ON HOVER",
    "gallery.pausedHint": "CAROUSEL PAUSED",
    "gallery.note": "Confidentiality notice: selected projects executed in collaboration with partner firms—including apartment buildings in Zone 13 and Zone 14, Triple-A single-family residences, and Amatitlán retreat chalets—are presented anonymously in accordance with client privacy.",

    "process.code": "04 / B2B METHODOLOGY",
    "process.title": "Four-stage B2B collaboration workflow",
    "process.sub": "A structured process with committed schedules and deliverables fully compatible with your firm's internal documentation standards.",
    "process.p1t": "Scope assessment",
    "process.p1d": "Review of base drawings, design intent, or technical requirements (BIM, lighting, or CAD documentation) to establish precise deliverables.",
    "process.p2t": "Formal proposal",
    "process.p2d": "Submission of schedule, review milestones, and fixed project or phase fees—without recurring monthly payroll commitments.",
    "process.p3t": "Production & QA checkpoints",
    "process.p3d": "Execution under agreed CAD/BIM standards, incorporating interim review milestones with your project leadership team.",
    "process.p4t": "Verified final delivery",
    "process.p4d": "Handover of editable native files and permit/construction-ready documentation (.RVT, .NWD, .DWG, .PDF, photometric reports, and luminaire schedules).",

    "about.code": "05 / PROFILE & TECHNICAL BACKGROUND",
    "about.title": "Verified technical background",
    "about.sub": "Training in sustainable architecture, over ten years of technical production, and official credentials across Autodesk, data analytics, and applied AI.",
    "about.roleLine": "RO · ROBERTO OVALLE · GUATEMALA",
    "about.statement1": "Along the path of architecture—paved with both art and technique—one can never take for granted that all possible understanding has been acquired. With this conviction, I have pursued continuous learning in methods, practices, and technologies across the design, construction, and lifecycle of buildings, without losing sight of bringing tangible value to all stakeholders involved.",
    "about.statement2": "Today, I focus my practice on BIM specialties—viewing BIM as a methodology that binds technical documentation, 3D modeling, and relevant building information in a two-way process of design and feedback to better understand construction challenges and deliver optimal solutions.",
    "about.credsTitle": "SPECIALTIES & CREDENTIALS",
    "about.c4t": "Architecture — Sustainable Design",
    "about.c5t": "Data-Driven Business Strategies with Power BI",
    "about.c6t": "AI Productivity & Technical Teaching",
    "about.contactBoxTitle": "Contact to Request a Quote or Collaborate",
    "about.contactBoxDesc": "To request a quote for a technical service or explore a B2B collaboration scheme for your firm or project, please reach out via email or LinkedIn.",

    "contact.title": "Seeking specialized technical support for your next project?",
    "contact.desc": "It will be a pleasure to review your drawings, BIM requirements, or architectural lighting scope and prepare a formal technical proposal with clear deliverables and timelines.",
    "contact.email": "Send Email Inquiry",
    "contact.linkedin": "Connect via LinkedIn",
    "contact.emailBtnSub": "Direct message →",
    "contact.liBtnSub": "Professional profile →",
    "footer.rights": "GUATEMALA · BIM · LIGHTING DESIGN · CAD MANAGEMENT",
    "footer.email": "Email",
    "mail.subject": "B2B Technical Services Inquiry — RO Roberto Ovalle",
    "mail.body": "Dear Roberto,\n\nWe would like to discuss a technical collaboration in (BIM / Lighting Design / CAD Management) for our firm.\n\nBest regards,"
  }
};

const PROJECTS = [
  {
    id: 0,
    categories: ["bim"],
    img: "assets/projects/01-bim-coordinacion-federada.jpg",
    badge: { es: "BIM · FEDERADO", en: "BIM · FEDERATED" },
    title: {
      es: "BIM Management — Proyectos de Gran Complejidad",
      en: "BIM Management — High-Complexity Developments"
    },
    desc: {
      es: "Integración de arquitectura e instalaciones MEP en modelos federados de Navisworks Manage para detección temprana de interferencias y validación espacial previa a la etapa constructiva.",
      en: "Integration of architectural and MEP systems inside federated Navisworks Manage models for early clash detection and pre-construction spatial validation."
    },
    tools: "Revit MEP · Navisworks Manage",
    collab: { es: "En colaboración con WP Arquitectura", en: "In collaboration with WP Arquitectura" }
  },
  {
    id: 1,
    categories: ["bim"],
    img: "assets/projects/02-bim-mep-coordinacion.jpg",
    badge: { es: "BIM · MEP MULTIDISCIPLINA", en: "BIM · MULTI-DISCIPLINE MEP" },
    title: {
      es: "Coordinación de Instalaciones Especiales y Ductería",
      en: "Multi-System MEP & Ductwork Coordination"
    },
    desc: {
      es: "Ruteo coordinado de redes hidrosanitarias, climatización y sistemas especiales en complejos verticales de alta densidad, resguardando alturas libres de cielo y mantenibilidad.",
      en: "Coordinated routing of plumbing, HVAC, and building systems in high-density vertical developments, preserving ceiling clearances and constructability."
    },
    tools: "Revit MEP · Navisworks · BIM 360",
    collab: { es: "Desarrollos verticales de alta complejidad", en: "High-complexity vertical developments" }
  },
  {
    id: 2,
    categories: ["lighting"],
    img: "assets/projects/03-luz-dialux-fotometria.jpg",
    badge: { es: "ILUMINACIÓN · FOTOMETRÍA", en: "LIGHTING · PHOTOMETRICS" },
    title: {
      es: "Estudio Fotométrico DIALux evo y Curvas Isolux",
      en: "DIALux evo Photometric Study & Isolux Mapping"
    },
    desc: {
      es: "Simulación lumínica con archivos fotométricos reales (.IES), análisis mediante colores falsos, verificación de niveles normativos e integración directa con documentación constructiva CAD.",
      en: "Lighting simulation using real manufacturer .IES photometrics, false-color illuminance verification, isolux contour reports, and direct CAD construction layout integration."
    },
    tools: "DIALux evo · Archivos IES · AutoCAD",
    collab: { es: "Estudios lumínicos comerciales y estacionamientos", en: "Commercial & parking photometric engineering" }
  },
  {
    id: 3,
    categories: ["lighting"],
    img: "assets/projects/04-luz-showroom-nocturno.jpg",
    badge: { es: "ILUMINACIÓN · COMERCIAL", en: "LIGHTING · COMMERCIAL" },
    title: {
      es: "Showroom Comercial — Iluminación Arquitectónica y Escenas",
      en: "Commercial Showroom — Architectural Lighting & Scenes"
    },
    desc: {
      es: "Propuesta lumínica de acento con iluminación lineal especializada.",
      en: "Accent lighting proposal featuring specialized linear architectural lighting."
    },
    tools: "Diseño Lumínico · D5 Render · Especificación",
    collab: { es: "Para CArquitectura (anonimizado)", en: "For CArquitectura (anonymized)" }
  },
  {
    id: 4,
    categories: ["bim", "cad"],
    img: "assets/projects/05-bim-estructura-detalles.jpg",
    badge: { es: "BIM · ESTRUCTURA & DETALLES", en: "BIM · STRUCTURE & DETAILS" },
    title: {
      es: "Modelado Estructural BIM y Cortes de Muro Constructivos",
      en: "Structural BIM Modeling & Rebar Wall Sections"
    },
    desc: {
      es: "Generación sincronizada entre modelo estructural tridimensional y planos de cortes de muro a escala 1:25 (soleras, refuerzos, cimientos y niveles), asegurando consistencia entre planta y detalle.",
      en: "Bidirectional sync between 3D structural models and 1:25 wall section sheets (tie beams, rebar callouts, footings, and datum elevations), ensuring drawing consistency."
    },
    tools: "Autodesk Revit · Estándares Constructivos GT",
    collab: { es: "En colaboración con Asesoría Urbana S.A.", en: "In collaboration with Asesoría Urbana S.A." }
  },
  {
    id: 5,
    categories: ["bim", "cad"],
    img: "assets/projects/06-cad-bim-documentacion.jpg",
    badge: { es: "CAD / BIM · DOCUMENTACIÓN", en: "CAD / BIM · DOCUMENTATION" },
    title: {
      es: "Planificación Integral, Acabados y Tablas de Puertas/Ventanas",
      en: "Full Permit Documentation, Finishes & Schedules"
    },
    desc: {
      es: "Producción completa de plantas de acabados, secciones arquitectónicas, detalles de carpintería y ventanería, así como tablas dinámicas estructuradas para trámite municipal y licitación.",
      en: "Complete finish plans, architectural sections, door/window detail elevations, and automated schedules engineered for municipal permitting and bidding."
    },
    tools: "Autodesk Revit · AutoCAD · Bibliotecas BIM",
    collab: { es: "Proyectos residenciales y corporativos", en: "Residential & corporate documentation" }
  },
  {
    id: 6,
    categories: ["bim"],
    img: "assets/projects/07-bim-residencial-mep.jpg",
    badge: { es: "BIM · HIDROSANITARIO", en: "BIM · PLUMBING MEP" },
    title: {
      es: "Coordinación MEP Hidrosanitaria y Cuantificación Automatizada",
      en: "Plumbing MEP Coordination & Automated Takeoffs"
    },
    desc: {
      es: "Modelado 3D de redes de agua potable, drenajes y ventilaciones con extracción automática de cuantificaciones de tubería, accesorios y válvulas para proyectos residenciales y de salud.",
      en: "3D modeling of water supply, sanitary drainage, and vent networks with automated piping, fitting, and valve schedules for residential and healthcare developments."
    },
    tools: "Revit MEP · Cuantificación",
    collab: { es: "Sector Salud y Residencias Multidisciplinarias", en: "Healthcare & Multi-Discipline Residences" }
  },
  {
    id: 7,
    categories: ["cad", "lighting"],
    img: "assets/projects/08-obra-arquitectura-residencial.jpg",
    badge: { es: "OBRA · DISEÑO & SUPERVISIÓN", en: "BUILT · DESIGN & SUPERVISION" },
    title: {
      es: "Arquitectura Residencial — Planificación, Luz y Supervisión",
      en: "Residential Architecture — Planning, Lighting & Supervision"
    },
    desc: {
      es: "Acompañamiento técnico integral desde el desarrollo de planos constructivos, supervisión estructural en obra y especificación de luminarias hasta la verificación nocturna del espacio terminado.",
      en: "End-to-end technical follow-through from construction drawings, on-site structural supervision, and luminaire specification to nocturnal verification of the finished residence."
    },
    tools: "AutoCAD · Iluminación · Supervisión de Obra",
    collab: { es: "Proyectos residenciales en Guatemala", en: "Residential projects in Guatemala" }
  }
];

let currentLang = localStorage.getItem("ro_lang") || "es";
let currentFilter = "all";
let currentLightboxIdx = 0;

// Carousel state
let carouselIndex = 0;
let userPaused = false;
let hoverPaused = false;
let autoplayTimer = null;
const AUTOPLAY_MS = 4500;

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.es[key] || key;
}

function openEmailClient() {
  const addr = `${CONTACT_CHANNEL.user}@${CONTACT_CHANNEL.domain}`;
  const subject = encodeURIComponent(t("mail.subject"));
  const body = encodeURIComponent(t("mail.body"));
  window.location.href = `mailto:${addr}?subject=${subject}&body=${body}`;
}

function openLinkedInProfile() {
  const url = `https://www.linkedin.com/in/${CONTACT_CHANNEL.liSlug}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function getFilteredProjects() {
  return PROJECTS.filter(p => currentFilter === "all" || p.categories.includes(currentFilter));
}

function getSlidesPerView() {
  return window.innerWidth <= 980 ? 1 : 2;
}

function getMaxCarouselIndex() {
  const count = getFilteredProjects().length;
  const perView = getSlidesPerView();
  return Math.max(0, count - perView);
}

function updateCarouselTransform() {
  const track = document.getElementById("gallery-grid");
  const counter = document.getElementById("carousel-counter");
  const dotsWrap = document.getElementById("carousel-dots");
  const items = getFilteredProjects();
  if (!track || !items.length) return;

  const maxIdx = getMaxCarouselIndex();
  if (carouselIndex > maxIdx) carouselIndex = 0;
  if (carouselIndex < 0) carouselIndex = maxIdx;

  const firstTile = track.querySelector(".project-tile");
  if (firstTile) {
    const gap = 22;
    const stepPx = firstTile.getBoundingClientRect().width + gap;
    track.style.transform = `translateX(-${carouselIndex * stepPx}px)`;
  } else {
    track.style.transform = "translateX(0)";
  }

  const totalPositions = maxIdx + 1;
  const pad = n => String(n).padStart(2, "0");
  if (counter) {
    counter.textContent = `${pad(carouselIndex + 1)} / ${pad(totalPositions)}`;
  }
  if (dotsWrap) {
    dotsWrap.querySelectorAll(".car-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === carouselIndex);
      dot.setAttribute("aria-selected", i === carouselIndex ? "true" : "false");
    });
  }
}

function renderDots() {
  const dotsWrap = document.getElementById("carousel-dots");
  if (!dotsWrap) return;
  const totalPositions = getMaxCarouselIndex() + 1;
  dotsWrap.innerHTML = Array.from({ length: totalPositions }, (_, i) =>
    `<button type="button" class="car-dot ${i === carouselIndex ? "active" : ""}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>`
  ).join("");

  dotsWrap.querySelectorAll(".car-dot").forEach(dot => {
    dot.addEventListener("click", () => {
      carouselIndex = Number(dot.dataset.slide);
      updateCarouselTransform();
      restartAutoplay();
    });
  });
}

function stepCarousel(delta) {
  const maxIdx = getMaxCarouselIndex();
  if (maxIdx === 0) {
    carouselIndex = 0;
  } else {
    carouselIndex = (carouselIndex + delta + (maxIdx + 1)) % (maxIdx + 1);
  }
  updateCarouselTransform();
}

function updateAutoplayStatusUI() {
  const toggleBtn = document.getElementById("car-toggle");
  const statusEl = document.getElementById("carousel-status");
  if (toggleBtn) {
    toggleBtn.textContent = userPaused ? "▶" : "❚❚";
    toggleBtn.classList.toggle("is-paused", userPaused);
  }
  if (statusEl) {
    statusEl.textContent = userPaused ? t("gallery.pausedHint") : t("gallery.autoHint");
  }
}

function startAutoplay() {
  stopAutoplay();
  if (userPaused) return;
  autoplayTimer = setInterval(() => {
    const lbOpen = document.getElementById("lightbox").classList.contains("open");
    if (!userPaused && !hoverPaused && !lbOpen) {
      stepCarousel(1);
    }
  }, AUTOPLAY_MS);
}

function stopAutoplay() {
  if (autoplayTimer) {
    clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
}

function restartAutoplay() {
  stopAutoplay();
  startAutoplay();
}

function applyTranslations() {
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.dataset.i18nHtml;
    el.innerHTML = t(key);
  });

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  renderGallery();
  updateAutoplayStatusUI();
  if (document.getElementById("lightbox").classList.contains("open")) {
    renderLightboxContent();
  }
}

function renderGallery() {
  const track = document.getElementById("gallery-grid");
  if (!track) return;

  const items = getFilteredProjects();
  track.innerHTML = items.map(p => `
    <article class="project-tile" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.title[currentLang]}">
      <div class="project-thumb">
        <img src="${p.img}" alt="${p.title[currentLang]}" loading="lazy" />
        <span class="project-badge">${p.badge[currentLang]}</span>
        <span class="project-zoom-hint">${t("gallery.zoom")}</span>
      </div>
      <div class="project-info">
        <h3>${p.title[currentLang]}</h3>
        <p>${p.desc[currentLang]}</p>
        <div class="project-meta-row">
          <span>${p.tools}</span>
          <span>${p.collab[currentLang]}</span>
        </div>
      </div>
    </article>
  `).join("");

  track.querySelectorAll(".project-tile").forEach(tile => {
    const open = () => openLightbox(Number(tile.dataset.id));
    tile.addEventListener("click", open);
    tile.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  renderDots();
  requestAnimationFrame(updateCarouselTransform);
}

function getVisibleProjectIds() {
  return getFilteredProjects().map(p => p.id);
}

function openLightbox(projectId) {
  currentLightboxIdx = projectId;
  renderLightboxContent();
  document.getElementById("lightbox").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflow = "";
}

function stepLightbox(delta) {
  const ids = getVisibleProjectIds();
  if (!ids.length) return;
  const pos = ids.indexOf(currentLightboxIdx);
  const nextPos = (pos + delta + ids.length) % ids.length;
  currentLightboxIdx = ids[nextPos];
  renderLightboxContent();
}

function renderLightboxContent() {
  const p = PROJECTS[currentLightboxIdx];
  if (!p) return;
  document.getElementById("lb-tag").textContent = p.badge[currentLang];
  document.getElementById("lb-img").src = p.img;
  document.getElementById("lb-img").alt = p.title[currentLang];
  document.getElementById("lb-title").textContent = p.title[currentLang];
  document.getElementById("lb-desc").textContent = p.desc[currentLang];
  document.getElementById("lb-tools").textContent = `STACK: ${p.tools}`;
  document.getElementById("lb-collab").textContent = p.collab[currentLang];
}

document.querySelectorAll(".js-email-action").forEach(btn => {
  btn.addEventListener("click", openEmailClient);
});

document.querySelectorAll(".js-linkedin-action").forEach(btn => {
  btn.addEventListener("click", openLinkedInProfile);
});

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentLang = btn.dataset.lang;
    localStorage.setItem("ro_lang", currentLang);
    applyTranslations();
  });
});

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    carouselIndex = 0;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("active", b === btn));
    renderGallery();
    restartAutoplay();
  });
});

// Carousel controls, hover pause, resize sync & touch swipe
const carPrev = document.getElementById("car-prev");
const carNext = document.getElementById("car-next");
const carToggle = document.getElementById("car-toggle");
const carViewport = document.getElementById("carousel-viewport");

if (carPrev) carPrev.addEventListener("click", () => { stepCarousel(-1); restartAutoplay(); });
if (carNext) carNext.addEventListener("click", () => { stepCarousel(1); restartAutoplay(); });
if (carToggle) {
  carToggle.addEventListener("click", () => {
    userPaused = !userPaused;
    updateAutoplayStatusUI();
    if (userPaused) stopAutoplay();
    else startAutoplay();
  });
}

if (carViewport) {
  carViewport.addEventListener("mouseenter", () => { hoverPaused = true; });
  carViewport.addEventListener("mouseleave", () => { hoverPaused = false; });

  let touchStartX = 0;
  carViewport.addEventListener("touchstart", e => {
    touchStartX = e.changedTouches[0].screenX;
    hoverPaused = true;
  }, { passive: true });
  carViewport.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 45) {
      stepCarousel(dx < 0 ? 1 : -1);
      restartAutoplay();
    }
    hoverPaused = false;
  }, { passive: true });
}

window.addEventListener("resize", () => {
  renderDots();
  updateCarouselTransform();
});

document.getElementById("lb-close").addEventListener("click", closeLightbox);
document.getElementById("lb-prev").addEventListener("click", () => stepLightbox(-1));
document.getElementById("lb-next").addEventListener("click", () => stepLightbox(1));

document.getElementById("lightbox").addEventListener("click", e => {
  if (e.target.id === "lightbox") closeLightbox();
});

document.addEventListener("keydown", e => {
  if (!document.getElementById("lightbox").classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

const menuBtn = document.getElementById("mobile-menu-btn");
const navLinks = document.getElementById("nav-links");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

applyTranslations();
startAutoplay();
