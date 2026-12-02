import type { Dictionary } from "./zh";

// English copy. Must keep the same shape as zh.ts.
// Items marked "Sample" are placeholders to be replaced before launch.

export const en: Dictionary = {
  meta: {
    title: "Hy.C Studio | Digital Transformation & Brand Websites",
    description:
      "Hy.C Studio helps businesses go digital: custom online systems, internal admin tools, booking and ordering platforms, and memorable brand websites.",
  },
  brand: {
    name: "Hy.C Studio",
    tagline: "Digital transformation × Brand websites",
    replyTime: "1–2 business days",
    email: "contact@hychen.space",
  },
  nav: {
    items: [
      { label: "Work", href: "#work" },
      { label: "Services", href: "#services" },
      { label: "Process", href: "#process" },
      { label: "About", href: "#about" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: "Book a call",
    home: "Hy.C Studio home",
    main: "Main navigation",
    mobile: "Mobile navigation",
    footer: "Footer navigation",
    openMenu: "Open menu",
    menuDescription: "Site navigation",
    contact: "Contact",
    language: "Change language",
  },
  hero: {
    titleLine1: "Turn tedious workflows",
    titleBefore: "into systems that ",
    titleHighlight: "run themselves",
    titleAfter: "",
    description:
      "Hy.C Studio helps businesses go digital — from internal management systems and online booking or ordering platforms to brand websites people remember. Planned, designed and shipped by one team.",
    primaryCta: "Book a free consultation",
    secondaryCta: "See our work",
    techLabel: "Tools we build with",
  },
  pain: {
    eyebrow: "Why now",
    title: "Is your team stuck here too?",
    description:
      "Digital transformation isn't about buying expensive software. It's about making the few things that eat up your day simple.",
    before: "Today",
    after: "With a system",
    toggleLabel: "Toggle before and after",
    items: [
      {
        title: "Orders and customers live in spreadsheets",
        description: "Hours every week spent reconciling and copy-pasting, and mistakes creep in as data grows.",
        afterTitle: "One back office, enter data once",
        afterDescription: "Orders, customers and inventory stay in sync, and reports are one click away.",
      },
      {
        title: "Progress is tracked in group chats",
        description: "Messages get buried, handovers rely on memory, and managers can't see what's happening.",
        afterTitle: "Every task has a status and an owner",
        afterDescription: "Boards and automatic notifications show who's on it and where things are stuck.",
      },
      {
        title: "The website hasn't changed in years",
        description: "Your brand has grown, but the site hasn't, and first impressions suffer.",
        afterTitle: "Your website starts doing business",
        afterDescription: "On-brand design, a CMS your team can update, and SEO that keeps inquiries coming.",
      },
    ],
  },
  services: {
    eyebrow: "Services",
    title: "Two crafts, one team",
    description:
      "Systems and websites are planned by the same team, so your brand and your operations speak the same language from day one.",
    pillars: [
      {
        id: "system",
        eyebrow: "Digital Transformation",
        title: "Online systems",
        description:
          "Move repetitive, manual, error-prone work online. We start by mapping your process, then build a custom system that fits how your team actually works.",
        items: [
          { icon: "layout", title: "Admin dashboards", text: "Orders, inventory, customers and permissions in one place" },
          { icon: "calendar", title: "Booking, ordering & membership", text: "Customers self-serve, your team gets notified" },
          { icon: "workflow", title: "Automation & integrations", text: "LINE, payments, Google Workspace, your existing ERP" },
          { icon: "chart", title: "Data dashboards", text: "Live business numbers, decisions based on facts" },
        ],
      },
      {
        id: "website",
        eyebrow: "Brand Website",
        title: "Brand websites",
        description:
          "Your website is your storefront, open 24/7. We combine design and engineering to build sites that look great, work well and get found.",
        items: [
          { icon: "sparkles", title: "Brand websites", text: "Custom visuals and interactions that match your brand" },
          { icon: "file", title: "Content management", text: "Update news and projects without touching code" },
          { icon: "search", title: "SEO & performance", text: "Core Web Vitals, structured data, multilingual" },
          { icon: "box", title: "3D & interactive", text: "WebGL product showcases and scroll storytelling" },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Process",
    title: "From first conversation to running smoothly",
    description:
      "A transparent process, so you always know what we're doing and what comes next. Pick a stage to see what you'll get.",
    deliverablesLabel: "What you get at this stage",
    steps: [
      {
        no: "01",
        title: "Discovery",
        text: "We interview key people and map your current process to find what's most worth digitizing first.",
        deliverables: ["Current process map", "Prioritized pain points", "Initial feasibility review"],
      },
      {
        no: "02",
        title: "Planning",
        text: "We define scope, priorities, timeline and pricing so your budget goes where it matters.",
        deliverables: ["Functional spec", "Phased timeline", "Quote and contract"],
      },
      {
        no: "03",
        title: "Design & prototype",
        text: "UI/UX design and a clickable prototype you can try before anything is built.",
        deliverables: ["UI designs", "Clickable prototype", "Design guidelines"],
      },
      {
        no: "04",
        title: "Build & test",
        text: "Delivered in iterations with weekly check-ins, validated as we go.",
        deliverables: ["Weekly demos", "Staging environment", "Test report"],
      },
      {
        no: "05",
        title: "Launch & care",
        text: "Training, monitoring and ongoing improvements, so the system grows with your business.",
        deliverables: ["Go-live", "Docs and training", "Maintenance plan"],
      },
    ],
  },
  work: {
    eyebrow: "Selected work",
    title: "Work that solves real problems",
    description:
      "From medical centers and universities to businesses, we turn complex requirements into systems and websites people use every day.",
    visit: "Visit site",
    internal: "Internal system",
    internalNote: "Hospital-internal · screenshot de-identified",
    offline: "Screenshots coming soon",
    filters: { all: "All", system: "Systems", website: "Websites" },
    filterLabel: "Filter projects by type",
    listLabel: "Project list",
    prev: "Previous project",
    next: "Next project",
    bringFront: "Show this project",
    projects: {
      vghtpeEmergency: {
        client: "Taipei Veterans General Hospital",
        title: "Generative AI smart medical records for the emergency department",
        summary:
          "A smart charting system for ER physicians that brings together past records, lab reports and ICD-10 search, with generative AI for chief-complaint inference, diagnosis suggestions, record summaries and voice input.",
        tags: ["Generative AI", "Healthcare IT", "Speech recognition"],
      },
      eshachem: {
        client: "E Sha Chemical Co., Ltd.",
        title: "Brand website",
        summary:
          "A brand website for a chemical importer founded in 1978, using a 3D molecular network to express its expertise, with full product lines, a product catalog and bilingual content.",
        tags: ["Brand website", "3D interactive", "Bilingual"],
      },
      bircWebsite: {
        client: "NTUB Dept. of Information Management · Business Intelligence Research Center",
        title: "Website and admin system",
        summary:
          "The research center's website and content back office, where members, courses, past projects and technologies are maintained in-house.",
        tags: ["Website", "Admin system", "CMS"],
      },
      smartLocker: {
        client: "NTUB Dept. of Information Management",
        title: "Smart locker dashboard",
        summary:
          "A 3D model shows the live status of every campus locker, with usage stats by semester and week. Drag to rotate and click a cell for details.",
        tags: ["3D visualization", "Dashboard"],
      },
      lostCorner: {
        client: "NTUB Dept. of Information Management",
        title: "Lost & found system",
        summary:
          "A campus lost & found platform for logging found items with photos, location and date, tracking pick-ups, with school Google sign-in.",
        tags: ["Campus service", "Google sign-in"],
      },
      printer: {
        client: "NTUB Dept. of Information Management",
        title: "3D printing service",
        summary:
          "Students and staff submit print requests with slicer files and previews; admins review and schedule, and pick-up notices go out by email.",
        tags: ["Online requests", "Approval flow", "Email notices"],
      },
      labPractice: {
        client: "NTUB Dept. of Information Management",
        title: "Server room practice booking",
        summary:
          "Students book practice slots on a calendar and register teammates; confirmations are emailed automatically and access-card pick-up is tracked.",
        tags: ["Booking", "Calendar", "Email notices"],
      },
      cytopathology: {
        client: "Taipei Veterans General Hospital",
        title: "Cytopathology management platform",
        summary: "An internal platform that helps the pathology team manage cytology specimens and reporting workflows.",
        tags: ["Healthcare IT", "Admin system"],
      },
    },
  },
  about: {
    eyebrow: "About",
    title: "The person behind the work",
    description: "The studio lead is personally involved in every project, from the first interview and planning to support after launch.",
    name: "Harry Chen",
    role: "Founder & Studio Lead",
    personalSite: "Founder's personal website",
    photoAlt: "Portrait of Harry Chen, founder of Hy.C Studio",
    quote: "“A good system doesn't ask people to learn yet another tool. It takes a little hassle out of every day.”",
    bio: "I believe technology is only as valuable as how well it's used. From a generative AI charting system for a medical center's emergency department and campus services for a university research center to brand websites for businesses, I take part in every project's interviews, architecture and development, so what we build actually gets used.",
    principlesTitle: "How we work",
    principles: [
      { title: "Understand the workflow first", text: "We learn how work really happens before deciding what's worth digitizing and what's better left as is." },
      { title: "Ship small, improve continuously", text: "We deliver a usable version early and iterate on real feedback, instead of locking your budget into one big-bang plan." },
      { title: "Launch isn't the finish line", text: "Training, maintenance and updates are part of the job, so the system grows with your business." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    description: "Don't see your question? Send us a message or email contact@hychen.space.",
    items: [
      {
        q: "How long does a project take?",
        a: "Brand websites usually take 4–8 weeks. Online systems launch as an MVP first, then grow based on real usage. We'll give you a precise timeline after discovery.",
      },
      {
        q: "How is pricing calculated?",
        a: "We quote based on scope and complexity, split into phases you can fund step by step. The first consultation is free, and we'll help you decide what's worth building first.",
      },
      {
        q: "We don't have engineers. What happens after launch?",
        a: "We provide training and documentation, plus a maintenance plan covering hosting, backups, monitoring and small changes, so you don't need an in-house tech team.",
      },
      {
        q: "Can you integrate with our existing tools?",
        a: "Yes. Common integrations include LINE, payment gateways, e-invoicing, Google Sheets / Workspace, and existing ERP or POS systems. We assess them during planning.",
      },
      {
        q: "Can we update the website ourselves?",
        a: "Yes. We set up a CMS so your team can edit news, projects and products without writing code.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk about your next step",
    description:
      "Not sure whether you need a system or a website, or what budget to set? That's fine. Just tell us what problem you're facing.",
    emailLabel: "Prefer email? Write to",
    copyEmail: "Copy email",
    copied: "Copied",
    promises: ["Free first consultation, scope before pricing", "Reply within 1–2 business days", "Happy to sign an NDA"],
    form: {
      name: "Name",
      namePlaceholder: "Jane Doe",
      email: "Email",
      emailPlaceholder: "you@company.com",
      company: "Company / brand",
      optional: "Optional",
      service: "What do you need?",
      budget: "Budget (TWD)",
      select: "Select one",
      message: "Tell us about your project",
      messagePlaceholder:
        "e.g. We manage orders in Excel and want customers to order online, with automatic reporting in the back office.",
      submit: "Send request",
      submitting: "Sending…",
      successToast: "Message received!",
      successTitle: "Thanks!",
      successTitleNamed: "Thanks, {name}!",
      successBody: "We've received your request and will get back to you within 1–2 business days.",
      again: "Send another message",
      serviceOptions: {
        system: "Digital transformation / online system",
        website: "Brand website",
        both: "Both",
        other: "Not sure yet, let's talk",
      },
      budgetOptions: {
        "lt-10": "Under NT$100k",
        "10-30": "NT$100k–300k",
        "30-80": "NT$300k–800k",
        "gt-80": "Over NT$800k",
        unknown: "Not sure yet",
      },
      errors: {
        nameRequired: "Please enter your name",
        nameTooLong: "Name must be 50 characters or fewer",
        email: "Please enter a valid email",
        companyTooLong: "Company name must be 80 characters or fewer",
        service: "Please choose a service",
        messageTooShort: "Please describe your needs (at least 10 characters)",
        messageTooLong: "Message must be 2000 characters or fewer",
        summary: "A few fields need another look.",
        delivery: "Something went wrong. Please try again, or email us at contact@hychen.space.",
      },
    },
  },
  footer: {
    tagline: "A studio for digital transformation and brand websites. We turn ideas into working digital products.",
    rights: "© 2026 Hy.C Studio. All rights reserved.",
  },
  cursor: {
    view: "View",
  },
};
