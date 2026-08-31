export interface Milestone {
  number: string;
  year: string;
  phase: string;
  title: string;
  role: string;
  description: string;
  highlights: string[];
  techStack: string[];
}

export interface SkillItem {
  name: string;
  category: 'operations' | 'strategy' | 'vendor' | 'logistics' | 'systems' | 'leadership';
  capabilityTag: string;
  description: string;
  highlight?: boolean;
}

export interface SkillCategory {
  id: 'operations' | 'strategy' | 'vendor' | 'logistics' | 'systems' | 'leadership';
  name: string;
  label: string;
  description: string;
  iconName: string;
  skills: SkillItem[];
}

export interface ProjectShowcase {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  problem: string;
  solution: string;
  outcome: string;
  role: string;
  tech: string[];
  github?: string;
  liveDemo?: string;
  status: string;
  category: string;
  featured: boolean;
  metrics: { label: string; value: string }[];
}

export interface SwaddeshJourneyStep {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  techDetails: string[];
  keyFeatures: string[];
  flowDirection: string;
  status: string;
}

export interface ArchitectureNode {
  id: string;
  layer: string;
  title: string;
  category: string;
  technologies: string[];
  description: string;
  role: string;
  latencyTarget?: string;
  protocols: string[];
}

export const portfolioData = {
  personal: {
    name: "Prasoon Sharma",
    shortName: "Prasoon",
    title: "Co-Founder & COO of SwadDesh",
    statement: "Scaling heritage food supply chains, orchestrating vendor ecosystems, and building India's premier artisanal food network.",
    email: "prasoonsharma@swaddesh.in",
    github: "https://github.com/swaddesh",
    linkedin: "https://linkedin.com/in/prasoon-sharma",
    instagram: "https://instagram.com/prasoon_sharma8",
    swaddeshWebsite: "https://swaddesh.in",
    swaddeshInstagram: "https://instagram.com/swaddesh.in",
    resumeUrl: "/resume.pdf",
    location: "India",
    timezone: "Asia/Kolkata",
    status: {
      state: "Operations & Scale",
      focus: "Scaling SwadDesh Artisan Supply Chain & Regional Logistics Hub (swaddesh.in)",
      badge: "COO • OPERATIONS & STRATEGY",
    },
  },

  hero: {
    eyebrow: "01 / LEADERSHIP • CO-FOUNDER & COO",
    namePart1: "PRASOON",
    namePart2: "SHARMA",
    role: "Co-Founder & COO of SwadDesh",
    tagline: "I engineer and scale end-to-end supply chain operations, artisan vendor ecosystems, cold-chain logistics, and growth strategies connecting authentic regional Indian food to urban markets.",
    statsPill: "Co-Founder • Operations & Strategy • SwadDesh",
    ctaPrimary: "EXPLORE OPERATIONS & ECOSYSTEM",
    ctaSecondary: "VIEW RESUME",
  },

  about: {
    eyebrow: "02 / ABOUT • LEADERSHIP & EXECUTION",
    heading: "Operational rigor. Cultural mission.",
    bioLeading: "I am the Co-Founder & Chief Operating Officer (COO) at SwadDesh, driving the operational backbone, supply chain integrity, vendor ecosystem, and growth execution.",
    bioParagraph1: "Building SwadDesh requires more than technology; it demands rigorous on-ground operational frameworks, quality assurance protocols, sub-48-hour transit windows, and trusted partnerships with multi-generational culinary artisans across India.",
    bioParagraph2: "From orchestrating regional artisan onboarding and unit economics to synchronizing cross-portal operations and customer fulfillment, I turn strategic vision into seamless, scalable execution.",
    imagePath: "/prasoon-sharma.png",
    imageAlt: "Prasoon Sharma — Co-Founder & COO, SwadDesh",
    profileRole: "CO-FOUNDER & COO",
    profileSubtitle: "Operations & Growth Strategy • SwadDesh",
    badges: [
      { name: "Operations & Scale", icon: "Layers" },
      { name: "Supply Chain & Logistics", icon: "Truck" },
      { name: "Artisan Network", icon: "Store" },
    ],
    principles: [
      {
        number: "01",
        title: "I Build with Operational Rigor",
        description: "I architect frictionless vendor-to-consumer logistics with strict freshness protocols, batch tracking, and zero operational waste.",
      },
      {
        number: "02",
        title: "I Empower Heritage Artisans",
        description: "I establish sustainable, dignified commercial pipelines and quality standards for traditional regional sweet makers across India.",
      },
      {
        number: "03",
        title: "I Drive Scalable Growth",
        description: "I optimize unit economics, cross-functional execution, and market expansion while preserving authentic cultural heritage.",
      },
    ],
    verifiedStats: [
      { label: "Artisan Network", value: "50+", detail: "Regional hubs & vendor kitchens mapped" },
      { label: "Transit Target", value: "<48h", detail: "Sub-fresh regional dispatch window" },
      { label: "Execution Rigor", value: "100%", detail: "From artisan onboarding to doorstep delivery" },
      { label: "Flagship Venture", value: "1", detail: "SwadDesh 4-Portal & Mobile Ecosystem" },
    ],
  },

  journey: [
    {
      number: "01",
      year: "2023",
      phase: "FOUNDATION & STRATEGY",
      title: "Market Analysis & Operational Frameworks",
      role: "Strategy & Operations Lead",
      description:
        "Analyzed unorganized Indian regional food markets, identifying critical bottlenecks in artisan distribution, preservative-free shelf life, and middleman markups.",
      highlights: [
        "Mapped unit economics and supply chain fragmentation across tier-2/3 heritage food clusters",
        "Formulated direct-to-consumer delivery frameworks for perishable artisan delicacies",
        "Designed operational workflows minimizing order-to-dispatch transit times",
      ],
      techStack: ["Operations Strategy", "Market Research", "Supply Chain Design", "Data Modeling"],
    },
    {
      number: "02",
      year: "2023",
      phase: "VENDOR ECOSYSTEM",
      title: "Artisan Onboarding & Quality Standardization",
      role: "Vendor Partnerships Architect",
      description:
        "Built relationship frameworks and quality assurance benchmarks for traditional halwais and confectioners across northern and central India.",
      highlights: [
        "Established zero-preservative verification standards and packaging criteria",
        "Designed simplified vendor catalog management processes for non-technical artisans",
        "Engineered batch lifecycle tracking models guaranteeing product freshness",
      ],
      techStack: ["Vendor Management", "Quality Assurance", "Packaging Protocols", "Batch Tracking"],
    },
    {
      number: "03",
      year: "2024",
      phase: "LOGISTICS ARCHITECTURE",
      title: "Cold-Chain Logistics & Routing Strategy",
      role: "Logistics & Dispatch Strategist",
      description:
        "Architected regional fulfillment pipelines and partner dispatch hubs to ensure authentic sweets reach urban consumers within strict 48-hour freshness windows.",
      highlights: [
        "Designed hub-and-spoke dispatch routing for rapid regional pickup and linehaul transit",
        "Negotiated temperature-monitored logistics partner SLAs across high-demand corridors",
        "Integrated live dispatch tracking with the unified operations portal",
      ],
      techStack: ["Cold Chain Logistics", "SLA Governance", "Route Optimization", "Inventory Control"],
    },
    {
      number: "04",
      year: "2024",
      phase: "CO-FOUNDER & COO",
      title: "Founding SwadDesh — 4-Portal Operations",
      role: "Co-Founder & Chief Operating Officer",
      description:
        "Co-founded SwadDesh to bridge India's heritage food artisans with urban consumers. Directed cross-portal operations spanning Customer Storefront, Vendor Portal, Admin Workspace, and Agent Logistics Hub.",
      highlights: [
        "Structured multi-tier governance workflows for artisan KYC, catalog audits, and settlements",
        "Synchronized operational data feeds between web portals, mobile clients, and Google Sheets",
        "Orchestrated cross-functional collaboration between engineering, marketing, and logistics teams",
      ],
      techStack: ["SwadDesh Ecosystem", "P&L Management", "Cross-Portal Ops", "Growth Strategy"],
    },
    {
      number: "05",
      year: "2025+",
      phase: "SCALE & EXPANSION",
      title: "Scaling SwadDesh National Footprint & Mobile Launch",
      role: "Chief Operating Officer",
      description:
        "Currently leading the operational expansion for the SwadDesh mobile launch, expanding artisan onboarding across new states, and optimizing unit economics for nationwide fulfillment.",
      highlights: [
        "Scaling regional vendor clusters and automated inventory allocation pipelines",
        "Refining customer retention loops and rapid feedback capture via pre-launch channels",
        "Driving strategic partnerships, investor relations, and brand expansion",
      ],
      techStack: ["National Rollout", "Unit Economics", "Mobile Operations", "Strategic Alliances"],
    },
  ] as Milestone[],

  skills: {
    eyebrow: "04 / CAPABILITIES MATRIX • OPERATIONS & LEADERSHIP",
    heading: "Operations, Strategy & Scale Capabilities",
    description:
      "Here is how I drive value as Co-Founder & COO — from structuring resilient supply chain networks and scaling artisan ecosystems to orchestrating multi-portal operations and growth strategy.",
    categories: [
      {
        id: "operations",
        name: "Supply Chain & Operations",
        label: "OPERATIONAL CAPABILITIES",
        description: "I architect and execute resilient, high-speed supply chain workflows for perishable heritage products.",
        iconName: "Truck",
        skills: [
          { name: "Cold-Chain & Freshness Logistics", category: "operations", capabilityTag: "I can execute", description: "I can design sub-48-hour delivery pipelines preserving 100% natural, preservative-free shelf life", highlight: true },
          { name: "Hub-and-Spoke Fulfillment", category: "operations", capabilityTag: "I can execute", description: "I can structure regional aggregation hubs and dispatch routing for rapid urban fulfillment", highlight: true },
          { name: "Batch Lifecycle & Inventory Control", category: "operations", capabilityTag: "I can execute", description: "I can implement dynamic batch availability signals, inventory caps, and spoilage prevention", highlight: true },
          { name: "SLA Governance & Carrier Management", category: "operations", capabilityTag: "I can execute", description: "I can negotiate and enforce stringent transit SLAs with logistics and express delivery carriers", highlight: true },
          { name: "Quality Assurance & Standards", category: "operations", capabilityTag: "I can execute", description: "I can establish hygiene benchmarks, ingredient purity verifications, and packaging protocols" },
          { name: "Packaging Engineering", category: "operations", capabilityTag: "I can execute", description: "I can select eco-friendly, thermal-protected packaging ensuring zero transit deformation" },
        ],
      },
      {
        id: "vendor",
        name: "Artisan & Vendor Ecosystem",
        label: "VENDOR CAPABILITIES",
        description: "I build trust, onboard multi-generational confectioners, and integrate them into modern commerce systems.",
        iconName: "Store",
        skills: [
          { name: "Heritage Halwai Onboarding", category: "vendor", capabilityTag: "I can execute", description: "I can build direct relationships with iconic regional sweet makers and simplify their onboarding", highlight: true },
          { name: "Artisan KYC & Origin Verification", category: "vendor", capabilityTag: "I can execute", description: "I can implement authentic heritage verification stamps and compliance workflows", highlight: true },
          { name: "Vendor Portal Governance", category: "vendor", capabilityTag: "I can execute", description: "I can streamline vendor catalog controls, seasonal pricing, and order fulfillment dashboards", highlight: true },
          { name: "Artisan Commercial Dignity", category: "vendor", capabilityTag: "I can execute", description: "I can ensure fair margin realization for artisans by removing multi-layer middlemen", highlight: true },
          { name: "Supply Capacity Planning", category: "vendor", capabilityTag: "I can execute", description: "I can forecast seasonal sweet demand surges (Diwali, Holi, Rakhi) and scale artisan production" },
        ],
      },
      {
        id: "strategy",
        name: "Growth Strategy & Unit Economics",
        label: "STRATEGIC CAPABILITIES",
        description: "I steer business metrics, P&L discipline, customer acquisition, and market positioning.",
        iconName: "Layers",
        skills: [
          { name: "Unit Economics & P&L Discipline", category: "strategy", capabilityTag: "I can execute", description: "I can optimize gross margins, packaging overheads, and logistics cost per order", highlight: true },
          { name: "Market Demand Validation", category: "strategy", capabilityTag: "I can execute", description: "I can run data-driven pre-launch campaigns capturing authentic consumer regional cravings", highlight: true },
          { name: "Customer Acquisition & Retention", category: "strategy", capabilityTag: "I can execute", description: "I can engineer viral taste discovery loops and personalized transactional communication", highlight: true },
          { name: "Investor & Stakeholder Relations", category: "strategy", capabilityTag: "I can execute", description: "I can articulate operational metrics, scaling roadmaps, and venture value propositions" },
          { name: "Geographic Expansion Strategy", category: "strategy", capabilityTag: "I can execute", description: "I can identify high-yield consumer clusters and systematically roll out regional food corridors" },
        ],
      },
      {
        id: "systems",
        name: "Cross-Portal Operations",
        label: "PLATFORM GOVERNANCE",
        description: "I coordinate multi-portal workflows between vendors, dispatch agents, customers, and administrators.",
        iconName: "Layout",
        skills: [
          { name: "4-Portal Workflow Governance", category: "systems", capabilityTag: "I can execute", description: "I can coordinate operations across Customer, Vendor, Admin, and Agent Logistics surfaces", highlight: true },
          { name: "Real-Time Pipeline Management", category: "systems", capabilityTag: "I can execute", description: "I can leverage automated cloud databases and Google Sheets sync for lead & order processing", highlight: true },
          { name: "Automated Communication Flows", category: "systems", capabilityTag: "I can execute", description: "I can supervise automated email triggers and SMS notifications for customer reassurance", highlight: true },
          { name: "Operational Analytics & BI", category: "systems", capabilityTag: "I can execute", description: "I can monitor fulfillment time, artisan payout schedules, and customer feedback trends" },
        ],
      },
      {
        id: "leadership",
        name: "Leadership & Execution",
        label: "LEADERSHIP CAPABILITIES",
        description: "I lead cross-functional initiatives, align team goals, and drive rapid execution.",
        iconName: "Bot",
        skills: [
          { name: "Cross-Functional Execution", category: "leadership", capabilityTag: "I can execute", description: "I can bridge technical, operational, and commercial teams to deliver cohesive products", highlight: true },
          { name: "Crisis & Risk Management", category: "leadership", capabilityTag: "I can execute", description: "I can manage perishability risks, transit delays, and supply chain disruptions smoothly", highlight: true },
          { name: "Brand & Cultural Evangelism", category: "leadership", capabilityTag: "I can execute", description: "I can champion the mission of preserving Indian regional food heritage globally", highlight: true },
          { name: "Team Building & Mentorship", category: "leadership", capabilityTag: "I can execute", description: "I can recruit and mentor high-ownership operations, field agents, and support teams" },
        ],
      },
    ] as SkillCategory[],
  },

  projects: [
    {
      number: "01",
      id: "swaddesh",
      title: "SwadDesh Pre-Launch & Market Validation",
      subtitle: "Next.js Pre-Launch Portal • Real-Time Demand Capture & Automated Ops",
      tagline: "Desh ka Swaad, Tradition ke Saath — capturing authentic taste opinions via automated cloud pipelines.",
      category: "FLAGSHIP VENTURE • PRE-LAUNCH LIVE",
      status: "Pre-Launch Website Live",
      role: "Co-Founder & COO",
      featured: true,
      problem:
        "Traditional food lovers lack access to forgotten regional delicacies, while emerging ventures require verified market demand, consumer taste profiles, and instant early-access engagement before physical logistics rollout.",
      solution:
        "Co-architected the SwadDesh pre-launch strategy (swaddesh.in) featuring an interactive interest and craving capture form. Integrated real-time API streaming to Google Sheets for lead logging and automated transactional confirmation emails to every user.",
      outcome:
        "Built and deployed an operational user acquisition engine capturing hundreds of customer culinary preferences in real-time, validating geographic demand corridors, and building an active waitlist.",
      tech: ["Next.js 15", "Google Sheets Sync", "Automated Email Engine", "Operations Strategy", "Lead Validation", "swaddesh.in"],
      liveDemo: "https://swaddesh.in",
      metrics: [
        { label: "Platform Status", value: "Pre-Launch Live" },
        { label: "Data Logging", value: "Google Sheets API" },
        { label: "Lead Response", value: "Automated Triggers" },
        { label: "Live Domain", value: "swaddesh.in" },
      ],
    },
    {
      number: "02",
      id: "swaddesh-logistics",
      title: "SwadDesh Supply Chain & Logistics Hub",
      subtitle: "Sub-48-Hour Cold Chain Transit & Freshness Architecture",
      tagline: "Preserving pure desi ghee sweets without artificial preservatives through precision dispatch routing.",
      category: "SUPPLY CHAIN & LOGISTICS",
      status: "Architecture & Corridors Defined",
      role: "Lead Operations Architect & COO",
      featured: true,
      problem:
        "Authentic Indian sweets contain no harsh chemical preservatives, creating a strict sub-48-hour shelf-life constraint that traditional courier networks cannot reliably serve without product degradation.",
      solution:
        "Engineered the SwadDesh Agent & Logistics Dispatch protocol: micro-batch pickups directly from artisan kitchens, thermal-protective packaging, and priority express corridor routing to urban destination hubs.",
      outcome:
        "Established predictable delivery pipelines guaranteeing authentic taste, texture, and freshness for urban consumers straight from verified regional sweet makers.",
      tech: ["Cold Chain Routing", "SLA Governance", "AgentPortal Hub", "Thermal Packaging", "Micro-Batch Tracking"],
      metrics: [
        { label: "Transit Window", value: "< 48 Hours" },
        { label: "Preservatives", value: "0% Added" },
        { label: "Dispatch Hub", value: "AgentPortal" },
        { label: "Freshness", value: "100% Guaranteed" },
      ],
    },
    {
      number: "03",
      id: "swaddesh-vendor",
      title: "SwadDesh Artisan Onboarding & Vendor Portal",
      subtitle: "Connecting Traditional Indian Halwais to Modern Commerce",
      tagline: "Empowering multi-generational confectioners with direct digital dignity and fair margins.",
      category: "VENDOR ECOSYSTEM & GOVERNANCE",
      status: "Core Modules Built",
      role: "Co-Founder & Vendor Relations Lead",
      featured: true,
      problem:
        "Iconic regional confectioners produce extraordinary delicacies but remain restricted to localized footfall due to lack of digital tools, logistics reach, and fear of exploitative platform commissions.",
      solution:
        "Constructed an artisan-friendly onboarding system with simple batch lifecycle controls, verified origin stamps, and transparent payouts through the specialized VendorPortal.",
      outcome:
        "Onboarded leading regional sweet artisans across key states, unlocking direct access to pan-India food lovers while preserving artisan dignity and heritage recipes.",
      tech: ["VendorPortal", "Origin Verification", "Batch Management", "Artisan KYC", "Fair Margin Model"],
      metrics: [
        { label: "Artisan Reach", value: "Pan-India Hubs" },
        { label: "Vendor Portal", value: "Dedicated Surface" },
        { label: "KYC & Quality", value: "Verified Stamps" },
        { label: "Middleman Cut", value: "Eliminated" },
      ],
    },
    {
      number: "04",
      id: "swaddesh-app",
      title: "SwadDesh Mobile App & Customer Fulfillment",
      subtitle: "Native Regional Food Discovery in Flutter",
      tagline: "On-the-go regional food exploration and seamless ordering powered by cross-portal synchronization.",
      category: "MOBILE APP & FULFILLMENT",
      status: "In Progress (Active Development)",
      role: "Co-Founder & Operations Lead",
      featured: false,
      problem:
        "Consumers exploring regional delicacies on mobile require intuitive visual discovery, transparent ingredient sourcing, and reliable real-time order tracking.",
      solution:
        "Overseeing cross-platform mobile fulfillment integration in Flutter and Dart, connecting directly to the unified Java Spring Boot backend and PostgreSQL database.",
      outcome:
        "Ensuring silky smooth mobile ordering with real-time order state updates, regional curation filters, and unified user authentication across web and mobile.",
      tech: ["Flutter", "Dart", "Java Spring Boot", "Order State Machine", "Customer UX"],
      github: "https://github.com/swaddesh",
      metrics: [
        { label: "Status", value: "In Progress" },
        { label: "Mobile Framework", value: "Flutter • Dart" },
        { label: "Backend API", value: "Spring Boot" },
        { label: "Ecosystem", value: "Unified Database" },
      ],
    },
  ] as ProjectShowcase[],

  swaddesh: {
    eyebrow: "06 / FLAGSHIP VENTURE • CULTURAL TECH",
    tag: "THE FLAGSHIP VENTURE",
    title: "SwadDesh",
    motto: "Desh ka Swaad, Tradition ke Saath",
    headline: "India's regional taste, scaled through a modern 4-portal operations ecosystem & mobile app.",
    summary:
      "Bridging the divide between authentic multi-generational Indian culinary artisans and urban consumers through modern supply chain logistics, dedicated web portals, native Flutter mobile apps, and robust backend infrastructure.",
    philosophy:
      "Indian food traditions are centuries old; our operational backbone is built for the next century. We honor the taste by respecting the craftsmanship, eliminating artificial preservatives, and providing artisans direct digital dignity.",
    github: "https://github.com/swaddesh",
    website: "https://swaddesh.in",
    instagram: "https://instagram.com/swaddesh.in",

    prelaunch: {
      eyebrow: "06 / PRE-LAUNCH LIVE • NEXT.JS PORTAL",
      badge: "PRE-LAUNCH ACTIVE",
      headline: "SwadDesh Next.js Pre-Launch Portal",
      subheadline: "Interactive interest survey, instant Google Sheets recording, and automated email confirmations.",
      url: "https://swaddesh.in",
      domain: "swaddesh.in",
      github: "https://github.com/swaddesh",
      tagline: "Desh ka Swaad, Tradition ke Saath",
      description:
        "Our official pre-launch website is live at swaddesh.in! It features an interactive consumer interest & opinion form that records user sweet preferences directly into Google Sheets in real-time and triggers an automated 'Thank you for joining SwadDesh' confirmation email to every respondent.",
      highlights: [
        "Built in Next.js & TypeScript with sub-second responsive UX",
        "Interactive Interest & Opinion Form capturing customer food cravings",
        "Real-Time Google Sheets API integration for structured lead logging",
        "Automated 'Thank you for joining SwadDesh' transactional email dispatch",
      ],
      pipeline: [
        {
          step: "01",
          title: "Next.js Interactive Form",
          desc: "Visitors at swaddesh.in share their regional sweet cravings, artisan opinions, and contact info.",
        },
        {
          step: "02",
          title: "Google Sheets Sync",
          desc: "Submissions are instantly streamed and logged into a central Google Spreadsheet database.",
        },
        {
          step: "03",
          title: "Automated Email Trigger",
          desc: "System sends a personalized 'Thank you for joining SwadDesh' welcome email to the respondent.",
        },
      ],
      metrics: [
        { label: "Frontend Engine", value: "Next.js 15" },
        { label: "Form & Feedback", value: "Interest Survey" },
        { label: "Live Data Sync", value: "Google Sheets" },
        { label: "Confirmation", value: "Automated Email" },
      ],
    },

    journeySteps: [
      {
        id: "vendor",
        stepNumber: "01",
        title: "Vendor & Artisan Portal",
        subtitle: "Onboarding Heritage Kitchens",
        description:
          "Traditional halwais and regional confectioners access VendorPortal to manage fresh seasonal batches, shelf-life metadata, and authentic ingredients without technical friction.",
        techDetails: ["VendorPortal React UI", "Batch Lifecycle Schemas", "Dynamic Catalog Controls", "Mobile-Ready UI"],
        keyFeatures: [
          "Preservative-free shelf life tracking",
          "Regional origin verification stamps",
          "Automated batch availability signals",
        ],
        flowDirection: "Syncs inventory to Java Spring Boot & Logistics Hub",
        status: "Core Modules Built",
      },
      {
        id: "logistics",
        stepNumber: "02",
        title: "Agent & Logistics Dispatch Hub",
        subtitle: "Temperature & Transit Precision",
        description:
          "Because authentic sweets contain no harsh chemical preservatives, transit time is critical. The dedicated AgentPortal handles micro-batch pickups, rapid dispatch routing, and cold-pack packaging protocols.",
        techDetails: ["AgentPortal Dashboard", "Java Spring Boot State Engine", "PostgreSQL Transaction Locks"],
        keyFeatures: [
          "Sub-48-hour delivery routing windows",
          "Protected micro-batch handling",
          "Live temperature & transit state tracking",
        ],
        flowDirection: "Dispatches directly to Customers",
        status: "Architecture Defined",
      },
      {
        id: "customer",
        stepNumber: "03",
        title: "Customer Web Storefront & Flutter App",
        subtitle: "Sub-Second Regional Exploration",
        description:
          "Urban consumers explore regional India through map-based web catalogs and the native Flutter mobile app with instant checkout, live order updates, and genuine heritage taste delivered to their doorstep.",
        techDetails: ["Flutter Mobile App", "Next.js 15 App Router", "Java Spring Boot APIs", "PostgreSQL • Supabase"],
        keyFeatures: [
          "Cross-platform Web & Flutter mobile sync",
          "Transparent ingredient & origin listings",
          "Seamless checkout and real-time tracking",
        ],
        flowDirection: "Complete End-to-End Fulfilled Experience",
        status: "Web Live • Flutter App In Progress",
      },
    ] as SwaddeshJourneyStep[],

    architectureTiers: [
      {
        id: "client-portal",
        name: "4 Dedicated Portals & Flutter App",
        tech: "Customer • Vendor • Admin • Agent Portals + Flutter App",
        role: "4 specialized web apps (Next.js/React) and a cross-platform mobile app (Flutter/Dart) tailored for ordering, vendor batch control, operations, and agent logistics.",
      },
      {
        id: "api-gateway",
        name: "Java Spring Boot Backend Services",
        tech: "Java 17/21 • Spring Boot • Spring Security • JPA/Hibernate",
        role: "Unified enterprise backend services delivering high-concurrency order lifecycle, artisan catalog management, secure auth, and REST endpoints for web and mobile.",
      },
      {
        id: "db-layer",
        name: "PostgreSQL & Supabase Persistence Tier",
        tech: "PostgreSQL • Supabase RLS • Relational Indexes",
        role: "Transactional storage for product catalogs, artisan profiles, multi-tier orders, and secure session management shared across web and mobile.",
      },
      {
        id: "operations",
        name: "Admin & Operations Governance",
        tech: "AdminPortal • AgentPortal • Analytics",
        role: "Central oversight for artisan KYC verification, catalog approvals, financial settlements, and field agent dispatch routing directed by the COO.",
      },
    ],
  },

  architecture: {
    eyebrow: "07 / SYSTEM DESIGN • INTERACTIVE ARCHITECTURE",
    heading: "The Technical & Operational Ecosystem",
    description:
      "Interactive representation of how data, authentication, business operations, web portals, and the Flutter mobile app flow through the SwadDesh ecosystem.",
    nodes: [
      {
        id: "frontend-layer",
        layer: "01",
        title: "4-Portal Web Client Layer",
        category: "WEB CLIENTS",
        technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
        description:
          "4 specialized web applications (Customer, Vendor, Admin, Agent) providing sub-second initial load, fluid 60fps animations, and responsive touch UX.",
        role: "Multi-portal user interaction, state hydration, dynamic batch management, and operations dashboard.",
        latencyTarget: "< 100ms TTI",
        protocols: ["HTTPS", "WSS", "HTTP/2", "REST"],
      },
      {
        id: "mobile-tier",
        layer: "02",
        title: "Flutter Mobile Client Tier",
        category: "MOBILE CLIENT",
        technologies: ["Flutter", "Dart", "HTTP Client", "Secure Storage", "Push Notifications"],
        description:
          "Cross-platform native mobile application providing silky 60fps rendering, offline catalog caching, and frictionless mobile ordering on Android & iOS.",
        role: "Mobile customer discovery, push notifications, touch-first catalog navigation, and unified cart synchronization.",
        latencyTarget: "< 50ms Native Render",
        protocols: ["HTTPS", "WSS", "REST", "JSON"],
      },
      {
        id: "gateway-layer",
        layer: "03",
        title: "API Gateway & Security Layer",
        category: "GATEWAY",
        technologies: ["Spring Security", "JWT Auth", "Rate Limiter", "CORS Middleware"],
        description:
          "High-speed API entry points handling request authentication, rate-limiting tokens, payload validation, and route dispatch for web and mobile.",
        role: "Request validation, authentication tokens, payload filtering, and endpoint protection.",
        latencyTarget: "< 15ms Overhead",
        protocols: ["REST", "OAuth 2.0", "JWT", "JSON"],
      },
      {
        id: "backend-layer",
        layer: "04",
        title: "Java Spring Boot Backend Services",
        category: "COMPUTE",
        technologies: ["Java 17/21", "Spring Boot", "JPA / Hibernate", "Maven", "REST APIs"],
        description:
          "Enterprise backend services executing order state machines, vendor batch validation, pricing logic, and notification dispatches.",
        role: "Core business logic, batch state machines, checkout workflows, and domain rules.",
        latencyTarget: "< 50ms Execution",
        protocols: ["HTTP/REST", "gRPC", "Async Event Loops"],
      },
      {
        id: "database-layer",
        layer: "05",
        title: "PostgreSQL & Supabase Database Tier",
        category: "DATA",
        technologies: ["PostgreSQL", "Supabase", "Row Level Security (RLS)", "ACID Transactions"],
        description:
          "ACID-compliant relational database modeling catalogs, orders, user sessions, and inventory with strict constraints, indexes, and automated triggers.",
        role: "Data persistence, row-level access control, foreign key relational integrity, and search indexes shared by web and mobile.",
        latencyTarget: "< 10ms Query Time",
        protocols: ["PostgreSQL Wire Protocol", "SQL", "TCP/IP"],
      },
    ] as ArchitectureNode[],
  },

  contact: {
    eyebrow: "08 / FINAL CONNECTION • TERMINAL",
    heading: "Let's Build Something Meaningful.",
    tagline: "Interested in strategic partnerships, supply chain collaborations, vendor network expansion, or scaling SwadDesh? Connect directly.",
    email: "prasoonsharma@swaddesh.in",
    github: "https://github.com/swaddesh",
    linkedin: "https://linkedin.com/in/prasoon-sharma",
    instagram: "https://instagram.com/prasoon_sharma8",
    swaddeshWebsite: "https://swaddesh.in",
    swaddeshInstagram: "https://instagram.com/swaddesh.in",
    resumeUrl: "/resume.pdf",
    location: "India [IST • UTC+5:30]",
    availability: "Available for strategic alliances, operations leadership & scaling opportunities",
  },

  footer: {
    name: "Prasoon Sharma",
    identity: "Co-Founder & COO, SwadDesh",
    motto: "Operational rigor. Cultural mission.",
    note: "Crafted with intention. SwadDesh Operations & Digital Portfolio.",
    copyrightYear: "2026",
  },
};
