export type Locale = "es" | "en"

export const portrait = {
  src: "/yo.webp",
  alt: "Luca Alejandro Fisogni, AI Growth Engineer — foto de perfil",
}

export const technologies = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "PHP",
  "PostgreSQL",
  "MySQL",
  "SharePoint",
  "API REST",
  "SCSS",
  "Python",
  "Docker",
  "Supabase",
  "{ai}", // se reemplaza por copy.about.aiAgents (ES "Agentes de IA", EN "AI Agents")
  "n8n",
  "HTML/CSS",
]

/** Proyecto personal que va a la par del caso destacado. Los textos están en copy.work.personal. */
export const personal = {
  name: "NANA",
  caseHref: "https://nana-mates.vercel.app/branding/",
  siteHref: "https://nana-mates.vercel.app",
  image: "/projects/nana.webp",
  imageMobile: "/projects/nana-mobile.webp",
}

/** Otros proyectos, en lista compacta. Para sacar uno, borrar su bloque: el texto va junto. */
export const otherProjects: { name: string; href: string; image: string; stack: string; description: Record<Locale, string> }[] = [
  {
    name: "ClipFlow",
    href: "https://clip-flow-studio.vercel.app",
    image: "/projects/clipflow.webp",
    stack: "React, TypeScript, Supabase, Cloudinary, Gemini AI",
    description: {
      es: "Generador de clips para creadores: a partir de un MP4, la IA propone cortes, títulos y descripciones.",
      en: "Clip generator for creators: from an MP4, the AI suggests cuts, titles and descriptions.",
    },
  },
  {
    name: "Thot",
    href: "https://thot-scout-sys.vercel.app/login",
    image: "/projects/thot.webp",
    stack: "Node.js, Express, PostgreSQL, React, TypeScript",
    description: {
      es: "Gestión de objetivos para equipos: divide metas en subtareas y muestra el avance general.",
      en: "Goal management for teams: breaks goals into subtasks and shows overall progress.",
    },
  },
  {
    name: "Minerva",
    href: "https://minerva-nine-xi.vercel.app",
    image: "/projects/minerva.webp",
    stack: "React, TypeScript, Ant Design",
    description: {
      es: "Documentación técnica con IA: procesa archivos de un proyecto y genera un Word estructurado.",
      en: "Technical documentation with AI: processes project files and generates a structured Word document.",
    },
  },
  {
    name: "Mystic Trading",
    href: "https://mystic-trading.vercel.app",
    image: "/projects/mystic.jpeg",
    stack: "React, TypeScript, Tailwind CSS, shadcn/ui",
    description: {
      es: "Landing para una comunidad de trading, con sistema de temas y formularios validados.",
      en: "Landing for a trading community, with a theme system and validated forms.",
    },
  },
]

export const contact = {
  email: "alfisogni@gmail.com",
  location: "Isidro Casanova, Buenos Aires, Argentina",
  linkedin: "https://www.linkedin.com/in/luca-fisogni-50279a350",
  github: "https://github.com/alfisogni",
}

export const cvHref = "/Fisogni_Luca_Alejandro_CV.pdf"

type Copy = {
  nav: {
    services: string
    work: string
    about: string
    contact: string
    resume: string
    talk: string
    language: string
    menu: string
    closeMenu: string
    menuLabel: string
  }
  hero: {
    lines: readonly string[]
    /** Línea de apoyo debajo del título, con el estilo secundario del sitio. */
    support: string
    cta: string
    prompt: string
    thanks: string
    sending: string
    error: string
    cancel: string
    errorCooldown: string
    work: string
    emailLabel: string
    send: string
    sent: string
    heroMessage: string
  }
  about: {
    title: string
    bio: [string, string, string]
    experience: { title: string; detail: string }[]
    technologies: string
    aiAgents: string
    techHint: string
  }
  /** Servicios: cada tarjeta va de problema a qué hago a resultado. El enlace lleva a Contacto con `message` ya escrito. */
  services: {
    title: string
    problemLabel: string
    doLabel: string
    resultLabel: string
    items: { title: string; problem: string; does: string; result: string; cta: string; message: string }[]
    /** Lo que Luca también hace, más allá de las tres ofertas. Cada uno lo confirmó él. */
    alsoTitle: string
    also: { title: string; detail: string }[]
    openTitle: string
    openBody: string
    openCta: string
    openMessage: string
  }
  work: {
    title: string
    others: string
    personal: {
      label: string
      tagline: string
      description: string
      alt: string
      caseLink: string
      siteLink: string
      tags: string[]
    }
    /**
     * Caso de estudio del proyecto destacado. Cada campo es texto de Luca o null.
     * null muestra un marcador visible en la página; nunca se rellena con texto inventado.
     */
    featured: {
      name: string
      label: string
      tagline: string
      description: string
      problemLabel: string
      decisionLabel: string
      resultLabel: string
      includesLabel: string
      includes: string[]
      stackLabel: string
      openCase: string
      closeCase: string
      missing: string
      problem: string | null
      decision: string | null
      result: string | null
      /**
       * Cifras reales del caso. Vacío = no se muestra nada. Solo cifras que Luca confirme;
       * nunca se completa con números inventados ni con los de la demo.
       */
      metrics: { value: string; label: string }[]
      tags: string[]
      /** Mini demo del análisis de flujo. Todo lo que dibuja es ficticio (ver FlowDemo.tsx). */
      demo: {
        badge: string
        title: string
        note: string
        cycleTitle: string
        cycleAxis: string
        days: string
        weeklyTitle: string
        created: string
        closed: string
        week: string
        loadTitle: string
        loadNote: string
        kpiClosed: string
        kpiCycle: string
        kpiOpen: string
        kpiPace: string
        perWeek: string
      }
    }
  }
  contactSection: {
    title: string
    intro: string
    nameLabel: string
    emailLabel: string
    messageLabel: string
    namePlaceholder: string
    emailPlaceholder: string
    messagePlaceholder: string
    send: string
    sending: string
    sent: string
    success: string
    error: string
    errorOffline: string
    errorLimit: string
    errorCooldown: string
  }
  video: {
    pause: string
    play: string
  }
}

export const copy: Record<Locale, Copy> = {
  es: {
    nav: {
      services: "Servicios",
      work: "Trabajo",
      about: "Sobre mí",
      contact: "Contacto",
      resume: "CV",
      talk: "Dejá tu email",
      language: "Idioma",
      menu: "Abrir menú",
      closeMenu: "Cerrar menú",
      menuLabel: "Navegación principal",
    },
    hero: {
      lines: ["Diseñando y construyendo", "experiencias digitales."],
      support: "Sistemas a medida y automatización con IA para que tu equipo trabaje mejor.",
      cta: "Pedí tu diagnóstico",
      prompt: "Dejá tu email y te escribo",
      thanks: "Gracias, te escribo pronto",
      sending: "Enviando…",
      error: "No se pudo enviar. Escribime a",
      cancel: "Cancelar",
      errorCooldown: "Ya enviaste un mensaje hace un momento. Esperá un minuto antes de mandar otro.",
      work: "Ver proyectos",
      emailLabel: "Email",
      send: "Enviar email",
      sent: "Enviado",
      heroMessage: "Dejó su email en el hero.",
    },
    about: {
      title: "Sobre mí",
      bio: [
        "Soy AI Growth Engineer: uso IA y automatización para que los equipos trabajen mejor, desde entender el problema hasta mantener la solución en producción. Desarrollo con React y TypeScript, con fortaleza en arquitectura e integración con Microsoft 365 y Azure.",
        "Participo en arquitectura, desarrollo de producto y diseño de interfaces, y siempre busco oportunidades de mejora que propongo de forma colaborativa al equipo.",
        "Utilizo herramientas de IA como apoyo para acelerar prototipos, explorar ideas y mejorar la productividad, manteniendo siempre el control sobre la arquitectura del sistema. Me caracterizo por la proactividad y la curiosidad técnica.",
      ],
      experience: [
        { title: "Desarrollo", detail: "React · TypeScript · Node.js" },
        { title: "UX y producto", detail: "Diseño de interfaces y dirección visual" },
        { title: "IA y automatización", detail: "Agentes, n8n y productividad" },
      ],
      technologies: "Tecnologías",
      aiAgents: "Agentes de IA",
      techHint: "Arrastrá para girar",
    },
    services: {
      title: "Servicios",
      problemLabel: "Problema",
      doLabel: "Qué hago",
      resultLabel: "Resultado",
      items: [
        {
          title: "Diagnóstico de flujo de trabajo",
          problem: "No sabés dónde se atasca tu equipo ni cuánto tarda realmente en cerrar el trabajo.",
          does: "Tomo tus tareas (Planner, Excel, DevOps, Jira o Trello) y te muestro tiempo de ciclo, trabajo antiguo, carga por persona y pronóstico.",
          result: "Decisiones con datos, en pocos días.",
          cta: "Pedí tu diagnóstico",
          message: "Hola Luca, quiero pedir un diagnóstico de flujo de trabajo para mi equipo.",
        },
        {
          title: "Sistema de gestión a medida",
          problem: "Tareas repartidas en varias plataformas, equipos desbordados, ausencias y aprobaciones en Excel o WhatsApp.",
          does: "Un tablero único con horas, plantillas, métricas, ausencias, feriados y flujo de aprobación de formaciones.",
          result: "Trazabilidad de cada tarea y proyecto, y un equipo que sabe qué hacer.",
          cta: "Quiero algo así",
          message: "Hola Luca, me interesa un sistema de gestión a medida para mi equipo.",
        },
        {
          title: "Asistente de IA que conoce tu empresa",
          problem: "La información está en documentos que nadie encuentra.",
          does: "Un asistente conectado a tus documentos, que corre en tu propia infraestructura, y opcionalmente un asistente que arma el plan del día.",
          result: "Respuestas al instante y datos que no salen de tu empresa.",
          cta: "Quiero algo así",
          message: "Hola Luca, me interesa un asistente de IA conectado a los documentos de mi empresa.",
        },
      ],
      alsoTitle: "También hago",
      also: [
        { title: "Automatizaciones", detail: "Flujos con n8n e integración entre sistemas para sacarle trabajo manual al equipo." },
        { title: "Apps web a medida", detail: "Plataformas en React, TypeScript y Node, de punta a punta." },
        { title: "Microsoft 365 y Azure", detail: "Integraciones con SharePoint, Graph, Planner, DevOps e identidad de Azure." },
      ],
      openTitle: "¿Tenés otra cosa en mente?",
      openBody: "Si no está en la lista, contame el problema. Lo más probable es que se pueda resolver.",
      openCta: "Contame",
      openMessage: "Hola Luca, tengo otra idea y quiero contarte:",
    },
    work: {
      title: "Proyectos",
      others: "Otros proyectos",
      personal: {
        label: "Proyecto personal",
        tagline: "Identidad de marca y web en 3D",
        description:
          "Marca ficticia de termos y mates inspirada en el manga NANA. Incluye el sistema completo: idea, logo, patrones, packaging, gráfica y manual. En la web, la colección se gira en 3D y se personaliza con un nombre.",
        alt: "Logo de NANA, caja con un ojo troquelado y termo del diseño Estrella",
        caseLink: "Ver el caso",
        siteLink: "Ver la web en 3D",
        tags: ["Branding", "Blender", "Three.js", "JavaScript", "Vite"],
      },
    featured: {
      name: "Sisifo",
      label: "Caso destacado",
      tagline: "Gestor de tareas con sincronización",
      description:
        "Centraliza en un solo tablero las tareas de Marketing y Desarrollo que antes vivían dispersas en distintas plataformas, y las sincroniza con Azure DevOps y Microsoft Planner en los proyectos que lo necesitan. Incluye a Noah, un asistente de IA que cada mañana arma el plan del día de cada persona: qué tareas conviene empezar y por qué.",
      problemLabel: "Problema",
      decisionLabel: "Decisión de arquitectura",
      resultLabel: "Resultado",
      includesLabel: "Qué incluye",
      includes: ["Tablero y lista por estado", "Resumen y KPIs por proyecto", "Análisis de flujo y pronóstico", "Noah, asistente de IA", "Épicas y tareas hijas", "Registro y estadísticas de horas", "Calendario", "Versión móvil"],
      stackLabel: "Stack",
      openCase: "Ver el caso completo",
      closeCase: "Cerrar el caso",
      missing: "Pendiente: texto de Luca",
      problem:
        "Las tareas de Marketing y Desarrollo estaban repartidas en varias plataformas, sin una vista única. El equipo trabajaba sin saber con claridad qué había que hacer, quién lo tenía y qué estaba por vencer.",
      decision:
        "Un solo tablero, sincronizado donde hace falta. SharePoint es la única fuente de verdad, sin base de datos propia: el frontend habla directo con Microsoft Graph y un backend mínimo atiende solo los webhooks de Azure DevOps y los trabajos de sincronización. Tomé estas decisiones de arquitectura y aprendí Azure en el camino: identidad, Key Vault y Graph.",
      result:
        "Más de dos meses en uso por equipos enteros. Trabajo más organizado y trackeado, con mejoras de productividad y de orden, y se terminó la incertidumbre de tener las tareas repartidas en varias plataformas. Las devoluciones son positivas: lo que piden son ajustes menores, como textos o campos nuevos.",
      // TODO(Luca): sumá acá las cifras reales una vez confirmadas, con la forma
      // { value: "…", label: "…" }. Vacío no muestra nada. Nunca los números de la demo.
      metrics: [],
      tags: ["React", "TypeScript", "Ant Design", "MSAL", "Microsoft Graph", "SharePoint", "Azure DevOps", "Microsoft Planner", "Node.js", "Express"],
      demo: {
        badge: "Datos de ejemplo",
        title: "Así se ve el análisis de flujo",
        note: "Personas, tareas y números inventados para mostrar la pantalla. No son datos del proyecto.",
        cycleTitle: "Tiempo de ciclo por tarea cerrada",
        cycleAxis: "días",
        days: "días",
        weeklyTitle: "Creadas vs. cerradas por semana",
        created: "Creadas",
        closed: "Cerradas",
        week: "S",
        loadTitle: "Tareas abiertas por persona",
        loadNote: "Sirve para ver quién viene más cargada, no para rankear.",
        kpiClosed: "Tareas cerradas",
        kpiCycle: "Tiempo de ciclo p85",
        kpiOpen: "Abiertas hoy",
        kpiPace: "Ritmo",
        perWeek: "/sem",
      },
    },
    },
    contactSection: {
      title: "Diagnóstico gratis de 30 minutos",
      intro: "Contame qué tarea de tu equipo te come más tiempo y te digo si se puede automatizar.",
      nameLabel: "Nombre",
      emailLabel: "Email",
      messageLabel: "¿Qué tarea de tu equipo te come más tiempo?",
      namePlaceholder: "Tu nombre",
      emailPlaceholder: "Tu email",
      messagePlaceholder: "Tu mensaje",
      send: "Quiero mi diagnóstico",
      sending: "Enviando…",
      sent: "Mensaje enviado",
      success: "Listo. Te respondo pronto.",
      error: "El servicio de envío no respondió. Tu mensaje sigue en el formulario: probá de nuevo en un rato o escribime a",
      errorOffline: "No hay conexión a internet. Tu mensaje sigue en el formulario: reconectate y volvé a enviarlo.",
      errorLimit: "Se alcanzó el límite de envíos por ahora. Esperá unos minutos y volvé a intentar, o escribime a",
      errorCooldown: "Ya enviaste un mensaje hace un momento. Esperá un minuto antes de mandar otro.",
    },
    video: {
      pause: "Pausar reel",
      play: "Reproducir reel",
    },
  },
  en: {
    nav: {
      services: "Services",
      work: "Work",
      about: "About",
      contact: "Contact",
      resume: "Résumé",
      talk: "Get in touch",
      language: "Language",
      menu: "Open menu",
      closeMenu: "Close menu",
      menuLabel: "Main navigation",
    },
    hero: {
      lines: ["Designing and building", "digital experiences."],
      support: "Custom systems and AI automation so your team works better.",
      cta: "Get your diagnosis",
      prompt: "Leave Your Email And I'll Reach Out",
      thanks: "Thanks, I'll Be In Touch Soon",
      sending: "Sending…",
      error: "Couldn't send. Email me at",
      cancel: "Cancel",
      errorCooldown: "You just sent a message. Please wait a minute before sending another.",
      work: "View Selected Work",
      emailLabel: "Email",
      send: "Send email",
      sent: "Sent",
      heroMessage: "Left their email on the hero.",
    },
    about: {
      title: "About",
      bio: [
        "I'm an AI Growth Engineer: I use AI and automation to help teams work better, from understanding the problem to keeping the solution running in production. I build with React and TypeScript, with strengths in architecture and integration with Microsoft 365 and Azure.",
        "I take part in architecture, product development and interface design, and I'm always looking for improvements that I propose collaboratively to the team.",
        "I use AI tools to speed up prototypes, explore ideas, and work faster, while keeping control of the system architecture. I tend to be proactive and technically curious.",
      ],
      experience: [
        { title: "Development", detail: "React · TypeScript · Node.js" },
        { title: "UX & Product", detail: "Interface design and visual direction" },
        { title: "AI & automation", detail: "Agents, n8n and productivity" },
      ],
      technologies: "Technologies",
      aiAgents: "AI Agents",
      techHint: "Drag to rotate",
    },
    services: {
      title: "Services",
      problemLabel: "Problem",
      doLabel: "What I do",
      resultLabel: "Result",
      items: [
        {
          title: "Workflow diagnosis",
          problem: "You don't know where your team gets stuck or how long it really takes to finish work.",
          does: "I take your tasks (Planner, Excel, DevOps, Jira or Trello) and show you cycle time, aging work, load per person and a forecast.",
          result: "Decisions backed by data, in a few days.",
          cta: "Request your diagnosis",
          message: "Hi Luca, I'd like to request a workflow diagnosis for my team.",
        },
        {
          title: "Custom management system",
          problem: "Tasks spread across several platforms, overloaded teams, absences and approvals in Excel or WhatsApp.",
          does: "A single board with hours, templates, metrics, absences, holidays and an approval flow for trainings.",
          result: "Traceability for every task and project, and a team that knows what to do.",
          cta: "I want something like this",
          message: "Hi Luca, I'm interested in a custom management system for my team.",
        },
        {
          title: "An AI assistant that knows your company",
          problem: "The information lives in documents nobody can find.",
          does: "An assistant connected to your documents, running on your own infrastructure, and optionally an assistant that builds the plan for the day.",
          result: "Instant answers, and data that never leaves your company.",
          cta: "I want something like this",
          message: "Hi Luca, I'm interested in an AI assistant connected to my company's documents.",
        },
      ],
      alsoTitle: "I also do",
      also: [
        { title: "Automation", detail: "n8n workflows and integrations between systems that take manual work off the team." },
        { title: "Custom web apps", detail: "Platforms in React, TypeScript and Node, end to end." },
        { title: "Microsoft 365 and Azure", detail: "Integrations with SharePoint, Graph, Planner, DevOps and Azure identity." },
      ],
      openTitle: "Something else in mind?",
      openBody: "If it isn't on the list, tell me the problem. Chances are it can be solved.",
      openCta: "Tell me",
      openMessage: "Hi Luca, I have another idea I'd like to tell you about:",
    },
    work: {
      title: "Projects",
      others: "Other projects",
      personal: {
        label: "Personal project",
        tagline: "Brand identity and 3D website",
        description:
          "Fictional thermos and mate brand inspired by the manga NANA. It covers the full system: concept, logo, patterns, packaging, graphics and guidelines. On the website, the collection rotates in 3D and can be personalized with a name.",
        alt: "NANA logo, box with a die-cut eye and thermos from the Estrella design",
        caseLink: "View the case (Spanish)",
        siteLink: "View the 3D website",
        tags: ["Branding", "Blender", "Three.js", "JavaScript", "Vite"],
      },
    featured: {
      name: "Sisifo",
      label: "Featured case",
      tagline: "Task manager with sync",
      description:
        "Brings the Marketing and Development tasks that used to live scattered across different platforms into a single board, and syncs them with Azure DevOps and Microsoft Planner in the projects that need it. It includes Noah, an AI assistant that every morning builds each person's plan for the day: which tasks to start with and why.",
      problemLabel: "Problem",
      decisionLabel: "Architecture decision",
      resultLabel: "Result",
      includesLabel: "What it includes",
      includes: ["Board and list by status", "Project summary and KPIs", "Flow analytics and forecast", "Noah, AI assistant", "Epics and child tasks", "Time tracking and hour stats", "Calendar", "Mobile version"],
      stackLabel: "Stack",
      openCase: "View the full case",
      closeCase: "Close the case",
      missing: "Pending: text from Luca",
      problem:
        "Marketing and Development tasks were spread across several platforms with no single view. The team worked without knowing clearly what had to be done, who owned it and what was about to be due.",
      decision:
        "One board, synced where it is needed. SharePoint is the single source of truth, with no database of its own: the frontend talks straight to Microsoft Graph, and a minimal backend handles only Azure DevOps webhooks and the sync jobs. I made these architecture decisions and learned Azure along the way: identity, Key Vault and Graph.",
      result:
        "More than two months in use by whole teams. Work is better organized and tracked, with gains in productivity and order, and an end to the uncertainty of having tasks spread across several platforms. Feedback is positive: what they ask for are minor tweaks, such as text or new fields.",
      // TODO(Luca): the same real figures as in ES, once confirmed. Empty shows nothing.
      metrics: [],
      tags: ["React", "TypeScript", "Ant Design", "MSAL", "Microsoft Graph", "SharePoint", "Azure DevOps", "Microsoft Planner", "Node.js", "Express"],
      demo: {
        badge: "Sample data",
        title: "What the flow analytics look like",
        note: "People, tasks and numbers are made up to show the screen. They are not project data.",
        cycleTitle: "Cycle time per closed task",
        cycleAxis: "days",
        days: "days",
        weeklyTitle: "Created vs. closed per week",
        created: "Created",
        closed: "Closed",
        week: "W",
        loadTitle: "Open tasks per person",
        loadNote: "Shows who is carrying the most, not a ranking.",
        kpiClosed: "Tasks closed",
        kpiCycle: "Cycle time p85",
        kpiOpen: "Open today",
        kpiPace: "Pace",
        perWeek: "/wk",
      },
    },
    },
    contactSection: {
      title: "Free 30-minute diagnosis",
      intro: "Tell me which task eats up most of your team's time and I'll tell you whether it can be automated.",
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "Which task eats up most of your team's time?",
      namePlaceholder: "Your name",
      emailPlaceholder: "Your email",
      messagePlaceholder: "Your message",
      send: "I want my diagnosis",
      sending: "Sending…",
      sent: "Message sent",
      success: "Done. I'll reply soon.",
      error: "The sending service didn't respond. Your message is still in the form: try again in a bit or email me at",
      errorOffline: "You're offline. Your message is still in the form: reconnect and send it again.",
      errorLimit: "The sending limit was reached for now. Wait a few minutes and try again, or email me at",
      errorCooldown: "You just sent a message. Please wait a minute before sending another.",
    },
    video: {
      pause: "Pause reel",
      play: "Play reel",
    },
  },
}
