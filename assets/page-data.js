// LinkedIn URLs live on each person as `linkedin`. An empty string hides the button.
const companyRoster = [
  { image: "assets/leadership/mohan.jpg", name: "Mohan Govindasamy", nameJa: "ゴビンダサミ モハン", role: "Co-Founder & Chairman", email: "mohan@thinkinnovnexgen.co.jp", linkedin: "https://www.linkedin.com/in/mohan-govindasamy-9b351021", group: "founders", face: "center 24%" },
  { image: "assets/leadership/rajesh.jpg", name: "Rajeshkumar Sankarlingam", nameJa: "サンカラリンガム ラジェシュクマル", role: "Co-Founder & CEO", email: "rajesh@thinkinnovnexgen.co.jp", linkedin: "https://www.linkedin.com/in/sankaralingamrajeshkumar", group: "founders", face: "center 22%" },
  { image: "assets/leadership/bala.jpg", name: "Bala Sabari Dhandapani", nameJa: "バラサバリダンダパニ", role: "Co-Founder & CEO", email: "bala.sabari@thinkinnovnexgen.co.jp", linkedin: "https://www.linkedin.com/in/sabarid/", group: "founders", face: "center 18%" },
  { image: "assets/leadership/sindhu.jpg", name: "Sindhuja Jayaprakash", nameJa: "", role: "Co-Founder & Executive Director", email: "sindhuja.j@thinkinnovnexgen.co.jp", linkedin: "https://www.linkedin.com/in/sindhuja-jayaprakash-62445b163", group: "founders", face: "center 22%" },
  { image: "assets/leadership/ienaga.jpg", name: "Kazuyuki Ienaga", nameJa: "家永 数行", role: "Principal Consultant, Digital Thread Solutions", email: "ienaga_kazuyuki@thinkinnovnexgen.co.jp", linkedin: "", group: "japan", face: "center 14%" },
  { image: "assets/leadership/ebuchi.jpg", name: "Taku Ebuchi", nameJa: "江渕 拓", role: "Sales Manager", email: "ebuchi_taku@thinkinnovnexgen.co.jp", linkedin: "https://www.linkedin.com/in/taku-ebuchi-1024", group: "japan", face: "center 16%" },
  { image: "assets/leadership/hayakawa.jpg", name: "Masao Hayakawa", nameJa: "早川 正夫", role: "Business Development and Alliance Head", email: "hayakawa_masao@thinkinnovnexgen.co.jp", linkedin: "", group: "japan", face: "center 16%" }
];

const pageContentEn = {
  about: {
    title: "About Us",
    kicker: "ThinkInnov Solution NEXGEN Technology (KK)",
    intro: "ThinkInnov Solution NEXGEN Technology (KK) is a Japan-based joint venture established in Tokyo in 2026, between ThinkInnov Solution Technologies Pvt. Ltd. (India) and NEXGEN (Japan), combining engineering and technology expertise.",
    sections: [
      { id: "identity", title: "Who We Are",
        headline: "Your partner for <span class=\"mark\">PLM</span> and <span class=\"mark\">digital engineering</span> in Japan.",
        badge: "Est. 2026 · Tokyo",
        photoAlt: "ThinkInnov Solution NEXGEN Technology team at the office",
        paragraphs: [
          "ThinkInnov Solution NEXGEN Technology (KK) is a joint venture between ThinkInnov Solution Technologies Pvt. Ltd., India, and NEXGEN, Japan, combining expertise in digital engineering, technology and business transformation.",
          "ThinkInnov Solution Technologies Pvt. Ltd. brings 11+ years of expertise in PLM, digital engineering, product design, simulation, manufacturing solutions and enterprise engineering services.",
          "NEXGEN, with 12+ years of experience and a strong presence in Japan, contributes capabilities in IT consulting, software development, cloud, AI, IoT, SAP, engineering services and business transformation.",
          "Together, we deliver integrated digital engineering and technology solutions — from product design and engineering to PLM, simulation, manufacturing, software development, system integration and adoption.",
          "With strong technical expertise and local market understanding, we help Japanese enterprises accelerate innovation, enhance operational efficiency and achieve their digital transformation goals."
        ],
        parents: [
          ["https://www.thinkinnovsolution.com/", "bulb", "11+", "years", "ThinkInnov Solutions", "PLM, digital engineering, product design, simulation and manufacturing solutions."],
          ["https://www.nexgen-global.com/", "ng", "12+", "years", "NEXGEN", "IT consulting, software development, cloud, AI, IoT, SAP and business transformation in Japan."]
        ]
      },
      { id: "principles", title: "Vision, Mission and Values", cards: [
        ["Vision", "To become a pioneer in next-generation IT services and solutions, empowering individuals and organizations to lead change."],
        ["Mission", "To deliver effective IT services and solutions based on professional experience, best practices, global expertise and advanced technologies."],
        ["Values", "Head, Heart and Hand: clear thinking, commitment and disciplined execution for the customers, teams and work of the joint venture."]
      ] },
      { id: "gallery", title: "Captured Moments", text: "A closer look at the spaces, collaborations and delivery culture behind the ThinkInnov Solution NEXGEN Technology team.", gallery: [
        "assets/gallery-01.jpg", "assets/TI_1.jpeg", "assets/TI_2.jpeg", "assets/TI_3.jpeg", "assets/gallery-04.jpg", "assets/TI_4.jpeg", "assets/gallery-06.jpg",
        "assets/gallery-07.jpg", "assets/TI_5.jpeg", "assets/gallery-12.jpg", "assets/gallery-13.jpg", "assets/gallery-14.jpg"
      ] },
      { id: "leadership", title: "Executive Leadership", text: "", rosterGroups: ["founders", "japan"] },
    ]
  },
  plm: {
    title: "PLM For Everyone",
    kicker: "",
    tagline: "Smart PLM Tools for Small Startups to Global Enterprises!",
    heroSubtitle: "We believe that Product Lifecycle Management (PLM) should be accessible to businesses of all sizes, including small and medium businesses, micro-industries and enterprises.",
    intro: "Traditionally, PLM has been seen as a solution for large corporations. ThinkInnov Solution NEXGEN Technology's aim is to make it affordable and practical for smaller industries by understanding their existing process.",
    sections: [
      { id: "delivery", title: "How PLM can be delivered", text: "Choose the operating model that fits the team.", cards: [
        ["On premises", "Host, manage and support your PLM software with your IT team."],
        ["On cloud", "Choose your cloud provider, managed by your IT team."],
        ["On cloud, SaaS by Siemens", "Get started quickly using software as a service. Operation, maintenance and upgrades are included."]
      ] },
      { id: "benefits", title: "Benefits of PLM", text: "With PLM software, you can reduce time to market, improve quality and sustainability, increase efficiency and reduce costs by making more informed decisions.", cards: [
        ["Interconnect", "Bring together product and process information so knowledge is no longer siloed in separate systems and databases."],
        ["Synchronize", "Help stakeholders find, share and reuse product data, and synchronize and automate processes."],
        ["Integrate", "Integrate systems and sub-systems to avoid late-stage problems and create an accurate product definition the first time."],
        ["Collaborate", "Enable collaboration across domains and teams so the business can handle complexity, make product decisions and accelerate innovation."]
      ] },
      { id: "journey", title: "Streamline Your Product Development Journey", text: "A PLM solution can drive innovation, improve collaboration and enhance product quality. From startups to global enterprises, it helps manage the product journey from concept to market." },
      { id: "choose", title: "Why Choose PLM?", alt: true, text: "Speed up time to market. Reduce operational costs. Improve resource efficiency." },
      { id: "business-size", title: "PLM Solutions for Every Business Size", cards: [
        ["Startups", "Organize product data, facilitate collaboration, ensure product quality and track everything."],
        ["Small and medium-sized businesses", "Simplify data management, enhance communication and accelerate time to market."],
        ["Enterprises", "End-to-end visibility, global collaboration, compliance and risk management, and innovation at scale."]
      ] },
      { id: "npd", title: "New Product Development Process", text: "PLM for Everyone is meant to guide new product development from ideation to commercialization, with a more collaborative, organized and streamlined approach.", cards: [
        ["Structured Ideation Tools", "Capture and manage ideas with a repeatable path toward product decisions."],
        ["Collaborative Design Spaces", "Give teams shared spaces for design, review and product definition."],
        ["Real-Time Project Tracking", "Track milestones and commercialization readiness."],
        ["Quality Control", "Comprehensive quality control through the development process."]
      ] },
      { id: "why", title: "Why ThinkInnov Solution NEXGEN Technology for PLM", dark: true, text: "Whether the work is a first product or a complex global operation, the approach is to fit the operating model and deliver better products, faster.", cards: [
        ["Implementation and integration", "Tailored PLM for the industry and the existing process, including integration with ERP, CAD and other business systems, with accurate data through the lifecycle."],
        ["Business benefits", "Faster time to market, improved product quality, cost reduction, innovation, regulatory compliance, cost control and supply-chain collaboration."],
        ["Collaboration and communication", "Cross-functional collaboration, real-time information sharing, and task management so teams stay aligned."]
      ] }
    ]
  },
  icx: {
    title: "Why Intelligence Center X matters",
    kicker: "",
    bannerImage: "assets/icx-banner-why-matters.jpg",
    bannerImageWebp: "assets/icx-banner-why-matters.webp",
    description: "Intelligence Center X connects engineering, operations and business data so people and AI agents can act on the same picture of the product and the plant.",
    sections: [
      { id: "intro", title: "One picture of the work", paragraphs: [
        "AI only creates value when people, data, apps, and governance work together",
        "Intelligence Center X, from Siemens, links the engineering, operations and business records a manufacturer already keeps. People and AI agents then work from that shared picture, instead of guessing from disconnected files.",
        "The point is to notice problems earlier and turn existing information into action, without building another separate store of data."
      ], outLink: ["Visit Siemens Intelligence Center X", "https://www.siemens.com/en-us/products/intelligence-center-x/"] },
      { id: "workforce", title: "People + AI Intelligence = Smarter Workforce", dark: true, text: "People stay in charge. AI agents help with the connected work, and the result is a workforce that can see more and act sooner." }
    ]
  },
  services: {
    title: "Services",
    kicker: "Consulting to Adoption",
    intro: "From startup to enterprise, ThinkInnov Solution NEXGEN Technology guides teams to the right software solution, manages implementation and supports adoption.",
    sections: [
      { title: "Services", text: "", services: [
        ["Pre-Implementation", [["Consulting", ["Strategic business consulting", "Business process re-engineering", "Solution evaluation consulting"]], ["Sales", ["Solution Mapping", "Service Positioning", "Proof of concepts"]], ["State-Of-Art", ["Cloud Transition & Upgrades", "User Enablement by Training"]]]],
        ["Implementation", [["Development", ["Solution Architecting", "Technical Architecting", "Project Management", "Customization", "Configuration"]], ["Performance Optimization", ["Performance Tuning"]], ["Infrastructure Management", ["Deployment Architecture", "System Setup"]]]],
        ["Post-Implementation", [["Sustenance Support", []], ["Support", ["L1 support", "L2 support", "L3 support"]], ["Enhancements", ["Requirement Analysis", "Design", "Development", "UAT", "Production Development"]]]]
      ] }
    ]
  },
  "digital-transformation": {
    title: "Digital Transformation",
    kicker: "Driving Digital",
    intro: "ThinkInnov Solution NEXGEN Technology enables digital transformation with Product Data Maturity Model strategy, roadmap thinking and connected product data platforms.",
    sections: [
      { id: "pdmm", title: "Product Data Maturity Model", text: "PDMM defines the maturity of product data managed by a company and helps create the PLM strategy and roadmap.", cards: [
        ["PDMM L1", "System Definition: defines the data and information that must be collected or managed for the product."],
        ["PDMM L2", "System to Digital: structured and connected data management with a digital foundation."],
        ["PDMM L3", "Augmented Intelligence Platform: effective usage of existing product data to reduce time-to-market and cost."],
        ["PDMM L4", "Innovation Platform: engineering-powered predictive layer for the right feature mix of the product."]
      ] },
      { id: "outcomes", title: "Digital Outcomes", alt: true, cards: [
        ["Closed Loop Design", "Connect product data and quality feedback into a reusable digital thread."],
        ["Process Data", "Structure process knowledge so teams can make faster and better decisions."],
        ["Predictive Innovation", "Use augmented intelligence to identify patterns and improve product choices."]
      ] }
    ]
  },
  products: {
    title: "Products",
    kicker: "",
    intro: "Siemens products for design, simulation, lifecycle management, manufacturing and low-code delivery.",
    sections: [
      { title: "Catalogue of Products", cards: [
        ["Designcenter NX", "Advanced design solutions for modern product engineering."],
        ["Designcenter Solid Edge", "3D modeling tools for efficient product development."],
        ["Simcenter", "Simulation and test for predicting and verifying product performance."],
        ["Capital", "Electrical design capabilities for connected engineering workflows."],
        ["Teamcenter", "Lifecycle management for product data, collaboration and change control."],
        ["Tecnomatix", "Process automation and digital manufacturing planning."],
        ["Mendix", "Low-code development for connected business applications."]
      ] }
    ]
  },
  solutions: {
    title: "Solutions",
    kicker: "Engineering Outcomes",
    intro: "Each solution opens the relevant Siemens page, or a section of this page when the topic is a joint-venture capability rather than a single Siemens product.",
    sections: [
      { title: "Explore Our Solutions", cards: [
        ["CAD - MCAD & ECAD", "Mechanical and electrical computer-aided design for product development.", "https://www.siemens.com/en-us/products/designcenter/cad-software/workflows/electronics-cad/"],
        ["CAM", "Computer-aided manufacturing for planning and producing parts.", "https://www.siemens.com/en-us/technology/computer-aided-manufacturing-cam/"],
        ["CAE", "Computer-aided engineering for simulation-led product decisions.", "https://www.siemens.com/en-us/technology/computer-aided-engineering-cae/"],
        ["PLM", "Product lifecycle management across concept, design, manufacturing, service and feedback, not a single stage.", "https://www.siemens.com/en-us/products/teamcenter/teamcenter-x-cloud-plm/"],
        ["ALM", "Application lifecycle management for software requirements, development and test.", "https://www.siemens.com/en-us/products/polarion/"],
        ["Digital Twin", "A digital representation used across design, simulation and operations.", "https://www.siemens.com/en-us/campaigns/digital-twin/"],
        ["Digital Thread", "Connected product information across the lifecycle, rather than one isolated stage.", "https://www.siemens.com/en-us/digital-thread/"],
        ["Digital Manufacturing", "Digital manufacturing planning and validation for production.", "https://www.siemens.com/en-us/products/tecnomatix/offerings/"],
        ["Mendix", "Low-code applications that connect product and enterprise processes.", "https://www.siemens.com/en-us/solutions/application-development-platform/"],
        ["Product Verification", "Simulation and test used to verify product performance.", "https://www.siemens.com/en-us/products/simcenter/simulation-test/"],
        ["Simcenter", "Simulation and test software for predicting product performance.", "https://www.siemens.com/en-us/products/simcenter/mechanical-simulation/simcenter-3d/"],
        ["TC-SAP Integration", "Teamcenter to SAP integration, so engineering and enterprise processes can share product information.", "https://www.siemens.com/en-us/products/active-integration/teamcenter-gateway-plm-system-integration-sap/"],
        ["TC-ERP Integration", "Teamcenter to enterprise resource planning integration (TC-ERP Integration).", "https://www.siemens.com/en-us/products/active-integration/teamcenter-gateway-enterprise-applications/"],
        ["SAP", "SAP capability contributed through the joint venture, alongside PLM and enterprise integration.", "solutions.html#sap"],
        ["Cyber Security", "Industrial cybersecurity for connected products and operations.", "https://www.siemens.com/en-us/company/digital-transformation/cybersecurity/industrial-cybersecurity/"],
        ["Data Science & AI", "Industrial data and analytics used to improve product and operations decisions.", "https://www.siemens.com/en-us/products/insights-hub/"]
      ] }
    ]
  },
  industries: {
    title: "Industries",
    kicker: "Industry PLM",
    intro: "Industry-specific PLM solutions tailored to accelerate innovation and digital transformation.",
    sections: [
      { id: "focus", title: "PLM Industry Focus", cards: [
        ["PLM for Component Manufacturers Infographic", "PLM foundations for component design, reuse and supplier collaboration."],
        ["Siemens SW PDM to PLM Infographic", "Move from product data management to connected PLM practices."],
        ["Teamcenter X for Aerospace & Defense infographic", "Cloud PLM workflows for regulated and complex aerospace and defense programs."],
        ["Teamcenter X for AME Industrial Machinery Infographic", "Advanced manufacturing engineering and machinery-focused lifecycle management."],
        ["Teamcenter X for Automotive infographic", "Cloud PLM for automotive development, collaboration and faster launch cycles."],
        ["Teamcenter X for Battery infographic", "Support battery product development with connected cloud PLM."],
        ["Teamcenter X for Battery Machine Builders infographic", "PLM practices for battery machine builders and production ecosystems."],
        ["Teamcenter X for Consumer Products infographic", "Manage consumer product complexity from design through launch."],
        ["Teamcenter X for Electronics infographic", "Support electronics lifecycle and cross-domain product data."],
        ["Teamcenter X for Marine infographic", "PLM workflows for marine product development."],
        ["Teamcenter X infographic- The business value of cloud-based SaaS PLM", "Understand the business value of cloud-based SaaS PLM with Teamcenter X."]
      ] }
    ]
  },
  "behind-the-brand": {
    title: "Behind the Brand",
    kicker: "ThinkInnov Solution NEXGEN Technology (KK)",
    intro: "ThinkInnov Solution NEXGEN Technology (KK) is the 2026 Japan joint venture of ThinkInnov Solutions and NEXGEN. ThinkInnov Solutions brings 11+ years, and NEXGEN brings 12+ years.",
    sections: [
      { id: "problem", title: "What the joint venture brings", text: "The joint venture is new in 2026. The longer record belongs to the parent companies.", problems: [
        ["The joint venture", "ThinkInnov Solution NEXGEN Technology (KK) brings together ThinkInnov Solutions and NEXGEN in digital engineering, technology and business transformation."],
        ["ThinkInnov Solutions", "11+ years of expertise in PLM, digital engineering, product design, simulation, manufacturing solutions and enterprise engineering services. Registered name: ThinkInnov Solution Technologies Pvt. Ltd."],
        ["NEXGEN", "12+ years of experience in Japan across IT consulting, software development, cloud, AI, IoT, SAP, engineering services and business transformation."],
        ["What customers receive", "Integrated support from product design and engineering to PLM, simulation, manufacturing, software development, system integration and adoption."]
      ] },
      { id: "team", title: "Our Team", text: "", team: [
        ["assets/Haritha.jpeg", "Haritha CL", "Solution Architect"],
        ["assets/Muthu.jpg", "Muthukumar S", "Delivery Manager"],
        ["assets/Sri.jpeg", "Srikanth K", "Business Consultant"],
        ["assets/Javid.jpg", "K.S. Mohammed Javid Rahman", "Technical Architect"]
      ] },
      { id: "japan-team", title: "Japan team", text: "", rosterGroups: ["japan"] }
    ]
  },
  careers: {
    title: "Careers",
    kicker: "ThinkInnov Solution NEXGEN Technology (KK)",
    bannerLine: "Build the Future. Shape What's Next. Be part of a team transforming ideas into intelligent engineering solutions.",
    intro: "ThinkInnov Solution NEXGEN Technology (KK) is hiring for the Japan joint venture. The work follows the capabilities of the two parent companies: digital engineering, PLM, simulation, manufacturing, software development, system integration and adoption.",
    sections: [
      { id: "work", title: "Work with the Japan joint venture", text: "Roles support Japanese enterprises. ThinkInnov Solutions contributes PLM, product design, simulation and manufacturing experience. NEXGEN contributes IT consulting, software development, cloud, AI, IoT, SAP and business transformation experience in Japan.", cards: [
        ["Digital engineering", "Product design, engineering, simulation and manufacturing solutions."],
        ["PLM and adoption", "PLM, system integration and adoption so lifecycle knowledge can be reused."],
        ["Technology", "Software development, cloud, AI, IoT and SAP as part of the joint venture."]
      ] },
      { id: "openings", title: "Openings", text: "Specific openings at ThinkInnov Solution NEXGEN Technology (KK) will be announced soon. Share your interest and the team will respond when a matching role is confirmed.", jobs: [], cta: ["Specific openings will be announced soon.", "Share your interest"] }
    ]
  },
  events: {
    title: "Upcoming Events",
    kicker: "ThinkInnov Solution NEXGEN Technology (KK)",
    intro: "Exhibitions, webinars and company events for ThinkInnov Solution NEXGEN Technology (KK).",
    sections: [
      { id: "upcoming", title: "Upcoming events", text: "Upcoming events will be announced soon." }
    ]
  },
  privacy: {
    title: "Privacy notice",
    kicker: "ThinkInnov Solution NEXGEN Technology",
    intro: "How this website handles information you send to ThinkInnov Solution NEXGEN Technology KK.",
    sections: [
      { id: "operator", title: "Who operates this website", paragraphs: [
        "This website is operated by ThinkInnov Solution NEXGEN Technology KK (ThinkInnov Solution NEXGEN Technology), 15F, Harumi Prime Square, 2-1-40 Harumi, Chuo-ku, Tokyo, Japan.",
        "Questions about this notice: info@thinkinnovnexgen.com or 03-3525-8197."
      ] },
      { id: "messages", title: "Messages you send", paragraphs: [
        "On thinkinnovnexgen.co.jp, the contact form emails your message to the ThinkInnov Solution NEXGEN Technology team. The message is not saved on this website. The job application form does not save your message on this website. Submitting it opens your email application with the message addressed to info@thinkinnovnexgen.com. You send that email yourself.",
        "This site stores your language choice, English or Japanese, in this browser so the next visit can use the same language."
      ] },
      { id: "scope", title: "Scope of this notice", paragraphs: [
        "This notice covers this website only. It does not describe every record the company may hold outside the website."
      ] }
    ]
  },
  accessibility: {
    title: "Accessibility",
    kicker: "ThinkInnov Solution NEXGEN Technology",
    intro: "ThinkInnov Solution NEXGEN Technology wants this website to be usable with a keyboard, a screen reader and a phone.",
    sections: [
      { id: "using", title: "Using this website", paragraphs: [
        "You can read the site in English or Japanese. The language control is in the header, and on a smaller screen it is inside the menu.",
        "Menus, search and forms work from the keyboard. A focus ring shows the selected control. Escape closes an open menu or the search.",
        "If a page is difficult to use, email info@thinkinnovnexgen.com with the page address and what you were trying to do. ThinkInnov Solution NEXGEN Technology KK, 15F, Harumi Prime Square, 2-1-40 Harumi, Chuo-ku, Tokyo, Japan."
      ] }
    ]
  },
  sitemap: {
    title: "Sitemap",
    kicker: "ThinkInnov Solution NEXGEN Technology",
    intro: "Pages on the ThinkInnov Solution NEXGEN Technology website.",
    sections: [
      { id: "pages", title: "Pages", links: [
        ["Home", "index.html"],
        ["About Us", "about.html"],
        ["PLM For Everyone", "plm.html"],
        ["Intelligence Center X", "icx.html"],
        ["Services", "services.html"],
        ["Digital Transformation", "digital-transformation.html"],
        ["Products", "products.html"],
        ["Solutions", "solutions.html"],
        ["Industries", "industries.html"],
        ["Careers", "careers.html"],
        ["Upcoming Events", "events.html"],
        ["Contact", "index.html#contact"],
        ["Privacy notice", "privacy.html"],
        ["Accessibility", "accessibility.html"],
        ["Search", "search.html"],
        ["Sitemap", "sitemap.html"],
        ["Job application", "application.html"],
        ["Job details", "jobdetails.html"]
      ] }
    ]
  }
};

function getPageKey() {
  const requested = new URLSearchParams(window.location.search).get("page");
  if (requested) return Object.prototype.hasOwnProperty.call(pageContentEn, requested) ? requested : "missing";
  const preset = document.body && document.body.dataset.pageKey;
  if (preset && Object.prototype.hasOwnProperty.call(pageContentEn, preset)) return preset;
  return "about";
}

const productMarks = {
  "Designcenter NX": ["nx", "NX"],
  "Designcenter Solid Edge": ["se", "SE"],
  Simcenter: ["sc", "SC"],
  Capital: ["cap", "<small>CAP</small>Elc"],
  Teamcenter: ["tc", "Tc"],
  Tecnomatix: ["tx", "Tx"],
  Mendix: ["mx", "mx"]
};

const productSubtitles = {
  "Designcenter NX": "Design Solutions",
  "Designcenter Solid Edge": "3D Modeling",
  Simcenter: "Simulation",
  Capital: "Electrical Design",
  Teamcenter: "Lifecycle Management",
  Tecnomatix: "Process Automation",
  Mendix: "Low Code Development"
};

const productLinks = {
  "Designcenter NX": "https://www.siemens.com/en-us/products/designcenter/cad-software/",
  "Designcenter Solid Edge": "https://www.siemens.com/en-us/products/designcenter/solid-edge/",
  Simcenter: "https://www.siemens.com/en-us/products/simcenter/",
  Capital: "https://www.siemens.com/en-us/products/capital/",
  Teamcenter: "https://www.siemens.com/en-us/products/teamcenter/",
  Tecnomatix: "https://www.siemens.com/en-us/products/tecnomatix/",
  Mendix: "https://www.mendix.com/"
};

const cardIcons = [
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="M12 12l8-4.5"/><path d="M12 12v9"/><path d="M12 12 4 7.5"/></svg>`,
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><path d="M12 5v8l5 3"/><path d="M5 19h14"/></svg>`,
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/><path d="M7 7l10 10"/><path d="M17 7 7 17"/></svg>`,
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18V6"/><path d="M4 18h16"/><path d="M8 15l3-4 3 2 5-7"/></svg>`
];

const descriptionsEn = {
  about: "ThinkInnov Solution NEXGEN Technology (KK) is a Japan-based joint venture established in Tokyo in 2026, between ThinkInnov Solution Technologies Pvt. Ltd. (India) and NEXGEN (Japan).",
  plm: "PLM for every business size, from startups to enterprises. ThinkInnov Solution NEXGEN Technology connects concept, design, manufacturing, service and feedback.",
  services: "Consulting, implementation and Sustenance Support for PLM and digital engineering, from startup to enterprise.",
  "digital-transformation": "Product Data Maturity Model strategy and connected product data for digital transformation with ThinkInnov Solution NEXGEN Technology.",
  products: "Siemens Designcenter NX, Solid Edge, Simcenter, Capital, Teamcenter, Tecnomatix and Mendix, with ThinkInnov Solution NEXGEN Technology in Tokyo.",
  solutions: "CAD, CAM, CAE, PLM, ALM, digital twin, digital thread, manufacturing, Mendix, SAP and industrial cybersecurity.",
  industries: "Industry PLM for automotive, aerospace, electronics, marine, consumer products, battery and industrial machinery.",
  "behind-the-brand": "ThinkInnov Solution NEXGEN Technology is the 2026 Japan joint venture of ThinkInnov Solutions and NEXGEN. The longer record belongs to the parent companies.",
  careers: "Careers at ThinkInnov Solution NEXGEN Technology in Japan. Specific openings will be announced soon. Share your interest with the joint venture.",
  events: "Exhibitions, webinars and company events for ThinkInnov Solution NEXGEN Technology. Upcoming events will be announced soon.",
  privacy: "How this website handles information you send to ThinkInnov Solution NEXGEN Technology KK.",
  accessibility: "How to use the ThinkInnov Solution NEXGEN Technology website with a keyboard, and how to tell us if a page is difficult to use.",
  sitemap: "Pages on the ThinkInnov Solution NEXGEN Technology website."
};
Object.entries(descriptionsEn).forEach(([key, description]) => { pageContentEn[key].description = description; });

function linkPartnerNames(text) {
  if (!text || text.includes("partner-link")) return text;
  const legal = '<a class="partner-link" href="https://www.thinkinnovsolution.com/" target="_blank" rel="noopener">ThinkInnov Solution Technologies Pvt. Ltd.</a>';
  const think = '<a class="partner-link" href="https://www.thinkinnovsolution.com/" target="_blank" rel="noopener">ThinkInnov Solutions</a>';
  const nex = '<a class="partner-link" href="https://www.nexgen-global.com/" target="_blank" rel="noopener">NEXGEN</a>';
  return text
    .replaceAll("ThinkInnov Solution Technologies Pvt. Ltd.", legal)
    .replaceAll("ThinkInnov Solutions", think)
    .replace(/NEXGEN(?! Technology)/g, nex);
}
pageContentEn["behind-the-brand"].intro = linkPartnerNames(pageContentEn["behind-the-brand"].intro);
pageContentEn["behind-the-brand"].sections[0].problems[0][1] = linkPartnerNames(pageContentEn["behind-the-brand"].sections[0].problems[0][1]);

pageContentEn.roster = companyRoster;
const pageContentJp = JSON.parse(JSON.stringify(pageContentEn));
window.localizePage?.(pageContentJp);

const pageContent = window.getPreferredLanguage?.() === "jp" ? pageContentJp : pageContentEn;
window.pageContentEn = pageContentEn;
window.pageContentJp = pageContentJp;

const industryImages = [
  "assets/I1.png", "assets/I2.png", "assets/I3.png", "assets/I4.png", "assets/I5.png",
  "assets/I6.png", "assets/I7.png", "assets/I8.png", "assets/I9.png", "assets/I10.png", "assets/I11.png"
];
const industryPdfs = [
  "assets/industries/component-manufacturers.pdf",
  "assets/industries/sw-pdm-to-plm.pdf",
  "assets/industries/aerospace-defense.pdf",
  "assets/industries/ame-industrial-machinery.pdf",
  "assets/industries/automotive.pdf",
  "assets/industries/battery.pdf",
  "assets/industries/battery-machine-builders.pdf",
  "assets/industries/consumer-products.pdf",
  "assets/industries/electronics.pdf",
  "assets/industries/marine.pdf",
  "assets/industries/saas-plm-business-value.pdf"
];

function anchorId(title) {
  return String(title).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function renderProductCards(cards) {
  const japanese = window.getPreferredLanguage?.() === "jp";
  const englishTitles = pageContentEn.products.sections[0].cards.map((card) => card[0]);
  return `<div class="product-grid page-product-grid">${cards.map(([title, body], index) => {
    const englishTitle = englishTitles[index] || title;
    const [markClass, markText] = productMarks[englishTitle] || productMarks[title] || ["nx", title.slice(0, 2)];
    const href = productLinks[englishTitle] || productLinks[title] || "products.html";
    const external = href.startsWith("http") ? ` target="_blank" rel="noopener"` : "";
    const subtitle = japanese ? body : (productSubtitles[englishTitle] || productSubtitles[title] || body);
    return `<a class="product-card" id="${anchorId(englishTitle)}" href="${href}"${external} data-reveal><span class="product-mark ${markClass}">${markText}</span><h3>${title}<span>${subtitle}</span></h3></a>`;
  }).join("")}</div>`;
}

function renderSolutionCards(cards) {
  const englishTitles = pageContentEn.solutions.sections[0].cards.map((card) => card[0]);
  return `<div class="solution-grid page-solution-grid">${cards.map(([title, body, href], index) => {
    const id = anchorId(englishTitles[index] || title);
    const external = href && href.startsWith("http") ? ` target="_blank" rel="noopener"` : "";
    const tag = href ? "a" : "article";
    const attrs = href ? ` href="${href}"${external}` : "";
    return `<${tag} class="solution-card" id="${id}" data-reveal${attrs}><span></span><h3>${title}</h3><p>${body}</p></${tag}>`;
  }).join("")}</div>`;
}

function framedImage(src, alt, className = "") {
  const webp = src.replace(/\.(png|jpe?g)$/i, ".webp");
  const cls = className ? ` class="${className}"` : "";
  return `<picture><source data-srcset="${webp}" type="image/webp"><img${cls} data-src="${src}" alt="${alt}" loading="lazy"></picture>`;
}

function renderIndustryCards(cards) {
  return `<div class="premium-grid industry-grid">${cards.map(([title, body], index) => `<article class="premium-card industry-card" data-reveal><figure class="industry-media">${framedImage(industryImages[index % industryImages.length], title)}</figure><h3>${title}</h3><p>${body}</p><a class="infographic-link" href="${industryPdfs[index]}" target="_blank" rel="noopener">View infographic</a></article>`).join("")}</div>`;
}

function renderCards(cards, pageKey) {
  if (pageKey === "products") return renderProductCards(cards);
  if (pageKey === "solutions") return renderSolutionCards(cards);
  if (pageKey === "industries") return renderIndustryCards(cards);
  return `<div class="premium-grid${cards.length === 2 ? " two" : ""}${pageKey === "services" ? " service-grid" : ""}">${cards.map(([title, body], index) => {
    const statement = title === "Vision" || title === "Mission" || title === "ビジョン" || title === "ミッション";
    return `<article class="premium-card${statement ? " statement" : ""}" data-reveal><span class="card-icon">${cardIcons[index % cardIcons.length]}</span><h3>${title}</h3><p>${body}</p></article>`;
  }).join("")}</div>`;
}

function renderServices(groups) {
  const anchors = ["pre-implementation", "implementation", "post-implementation"];
  return `<div class="services-board">${groups.map(([title, blocks], index) => `<article class="service-column" id="${anchors[index] || anchorId(title)}" data-reveal><span class="card-icon">${cardIcons[index % cardIcons.length]}</span><h3>${title}</h3>${blocks.map(([label, items]) => `<div class="service-block"><h4>${label}</h4>${items.length ? `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>` : `<p class="service-note">Ongoing support after the system is in use.</p>`}</div>`).join("")}</article>`).join("")}</div>`;
}

function renderDetails(details) {
  return `<div class="detail-list" data-reveal>${details.map(([label, value]) => `<div class="detail-row"><strong>${label}</strong><span>${value}</span></div>`).join("")}</div>`;
}

function renderGallery(images) {
  return `<div class="gallery-grid premium-gallery" data-gallery data-reveal>${images.map((image, index) => `<figure class="gallery-item"><button type="button" data-gallery-index="${index}" aria-label="Open gallery image ${index + 1}">${framedImage(image, `ThinkInnov Solution NEXGEN Technology gallery ${index + 1}`)}</button></figure>`).join("")}</div>`;
}

function personMail(email) {
  const value = String(email || "").trim();
  if (!value || !/^[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value)) return "";
  const shown = value.replace("@", "@<wbr>").replace(/\./g, ".<wbr>");
  return `<a class="person-mail" href="mailto:${value}">${shown}</a>`;
}

function renderLeaders(leaders) {
  return `<div class="leadership-grid">${leaders.map(([image, name, role, href, email]) => {
    const external = href ? ` target="_blank" rel="noopener"` : "";
    const linkedinNote = href ? "" : `<!-- TODO(confirm): LinkedIn URL for ${name} is not in the repo. No link until a confirmed profile URL is provided. -->`;
    const photoInner = image
      ? framedImage(image, name)
      : `<span class="leader-initials" aria-hidden="true">TE</span>`;
    const photo = href
      ? `<a class="leader-photo" href="${href}"${external}>${photoInner}</a>`
      : `<div class="leader-photo${image ? "" : " is-initials"}">${photoInner}</div>`;
    return `<article class="leader-card" data-reveal>${image ? linkedinNote : ""}${photo}<div><h3>${name}</h3><p>${role}</p>${personMail(email)}</div></article>`;
  }).join("")}</div>`;
}

function renderDreamTeam([image, title, body, highlight, cta]) {
  return `<div class="dream-team" data-reveal><figure><img src="${image}" alt="ThinkInnov Solution NEXGEN Technology team culture" loading="lazy"></figure><div><p class="eyebrow">Careers</p><h3>${title}</h3><p>${body}</p><strong>${highlight}</strong><a class="btn dream-link magnetic" href="careers.html">${cta || "Keen to know more"}</a></div></div>`;
}

function renderPartnership([title, intro, label, items]) {
  return `<div class="partnership-panel" data-reveal><div class="partnership-top"></div>${framedImage("assets/siemens-expert-partner-plm.jpg", "Siemens Expert Partner - PLM", "partner-badge")}<!-- siemens-solution-partner-dis.jpg is kept in assets and is not shown. Sindhu asked which badge is final. --><h3>${title}</h3><p>${intro}</p><h4>${label}</h4><ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul></div>`;
}

function renderProblems(items) {
  return `<div class="problem-layout" data-reveal><figure>${framedImage("assets/about-digital-engineering.png", "Digital product development foundation")}</figure><div class="problem-list">${items.map(([title, body], index) => `<details ${index === 0 ? "open" : ""}><summary>${title}</summary><p>${body}</p></details>`).join("")}</div></div>`;
}

function renderTeam(items) {
  return `<div class="team-grid">${items.map(([image, name, role, email]) => `<article class="team-card${image ? "" : " no-photo"}" data-reveal>${image ? framedImage(image, name) : ""}<h3>${name}</h3><p>${role}</p>${personMail(email)}</article>`).join("")}</div>`;
}

function renderJobs(items, cta) {
  return `<div class="job-grid">${items.map(([title, body], index) => `<a class="job-card" href="jobdetails.html?id=${index + 1}" data-reveal><span>${String(index + 1).padStart(2, "0")}</span><h3>${title}</h3><p>${body}</p></a>`).join("")}</div>${cta ? `<div class="career-cta" data-reveal><p>${cta[0]}</p><a class="btn magnetic" href="application.html">${cta[1]}</a></div>` : ""}`;
}

function renderMissingPage() {
  document.body.dataset.titleEn = "Page not found | ThinkInnov Solution NEXGEN Technology";
  document.body.dataset.titleJa = "ページが見つかりません | ThinkInnov Solution NEXGEN Technology";
  document.body.dataset.descriptionEn = "That page is not on the ThinkInnov Solution NEXGEN Technology site.";
  document.body.dataset.descriptionJa = "このサイトに該当するページはありません。";
  document.body.dataset.path = "/page.html";
  document.body.dataset.query = JSON.stringify({ page: new URLSearchParams(location.search).get("page") || "missing" });
  const hero = document.getElementById("page-hero");
  if (hero) {
    hero.querySelector(".page-kicker").textContent = "ThinkInnov Solution NEXGEN Technology";
    hero.querySelector("h1").textContent = "Page not found";
    const intro = document.createElement("p");
    intro.textContent = "That page is not on this site.";
    const actions = document.createElement("div");
    actions.className = "hero-actions";
    actions.innerHTML = `<a class="btn" href="index.html">Back to home</a>`;
    hero.querySelector(".container").append(intro, actions);
  }
  window.applyPreferredLanguage?.();
}

function nexgenMark() {
  return `<span class="parent-mark is-arrow" aria-hidden="true"><picture><source srcset="assets/nexgen-arrow.webp" type="image/webp"><img src="assets/nexgen-arrow.png" alt="" width="256" height="256"></picture></span>`;
}

function parentStatCard([href, kind, stat, unit, name, line]) {
  const go = `<span class="parent-go" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" focusable="false"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
  const icon = kind === "bulb"
    ? `<span class="parent-mark is-bulb" aria-hidden="true"><img src="assets/ti-bulb.png" alt="" width="40" height="43"></span>`
    : nexgenMark();
  return `<a class="parent-card" data-reveal href="${href}" target="_blank" rel="noopener"><span class="parent-top">${icon}<span class="parent-stat"><strong>${stat}</strong> <span>${unit}</span></span>${go}</span><span class="parent-name">${name}</span><span class="parent-line">${line}</span></a>`;
}

const rosterGroupLabels = {
  founders: ["Founders", "創業者"],
  japan: ["Japan Leadership", "日本リーダーシップ"]
};
const mailIcon = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m4.5 7.5 7.5 6 7.5-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`;
const linkedinIcon = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M6.2 9.2H3.7V20h2.5V9.2zM4.9 3.6a1.55 1.55 0 1 0 0 3.1 1.55 1.55 0 0 0 0-3.1zM20.3 20h-2.5v-5.4c0-1.7-.6-2.5-1.8-2.5-1.1 0-1.8.8-1.8 2.6V20h-2.5V9.2h2.4v1.4c.5-.8 1.6-1.6 3.2-1.6 2.2 0 3.5 1.4 3.5 4.3V20z"/></svg>`;

function renderRosterCard(person) {
  const jp = window.getPreferredLanguage?.() === "jp";
  const primary = jp && person.nameJa ? person.nameJa : person.name;
  const secondary = jp && person.nameJa ? person.name : person.nameJa;
  const photo = `<figure class="roster-photo" style="--face:${person.face}"><picture><source data-srcset="${person.image.replace(/\.jpe?g$/i, ".webp")}" type="image/webp"><img data-src="${person.image}" alt="${primary}" width="800" height="800" loading="lazy"></picture></figure>`;
  const mail = person.email
    ? `<a class="roster-icon" href="mailto:${person.email}" aria-label="${person.email}" title="${person.email}">${mailIcon}</a>`
    : "";
  const link = /^https?:\/\//.test(person.linkedin || "") ? person.linkedin : "";
  const linkedin = link
    ? `<a class="roster-icon" href="${link}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn: ${primary}">${linkedinIcon}</a>`
    : "";
  return `<article class="roster-card" data-reveal>${photo}<div class="roster-body"><h3 class="roster-name">${primary}</h3>${secondary ? `<p class="roster-kana">${secondary}</p>` : ""}<p class="roster-role">${person.role}</p><div class="roster-actions">${mail}${linkedin}</div></div></article>`;
}

function renderRoster(groups) {
  const people = pageContent.roster || [];
  const jp = window.getPreferredLanguage?.() === "jp";
  return `<div class="roster-groups">${groups.map((group) => {
    const label = rosterGroupLabels[group][jp ? 1 : 0];
    const cards = people.filter((person) => person.group === group).map(renderRosterCard).join("");
    return `<div class="roster-group"><h3 class="roster-label">${label}</h3><div class="roster-grid">${cards}</div></div>`;
  }).join("")}</div>`;
}

function renderAbout(page) {
  const who = page.sections[0];
  const principles = page.sections[1];
  const gallery = page.sections[2];
  const jp = window.getPreferredLanguage?.() === "jp";
  const cards = who.parents.map(parentStatCard).join("");
  const notes = who.paragraphs.slice(1, 3).map((paragraph) => `<p data-reveal>${paragraph}</p>`).join("");
  const principleIcons = [
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5 14.2 10H20l-4.6 3.4L17.2 19 12 15.8 6.8 19l1.8-5.6L4 10h5.8L12 4.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
    `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 8v4.2l2.6 1.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-6.2-3.7-6.2-8.2A3.6 3.6 0 0 1 12 9.2a3.6 3.6 0 0 1 6.2 2.6C18.2 16.3 12 20 12 20Z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`
  ];
  const caps = jp
    ? ["製品設計とエンジニアリング", "PLM", "シミュレーション", "製造", "ソフトウェア開発", "システム連携", "定着"]
    : ["Product design and engineering", "PLM", "Simulation", "Manufacturing", "Software development", "System integration", "Adoption"];
  const places = jp
    ? [
      ["日本 · 本社", "東京都中央区晴海2-1-40 晴海プライムスクエア15階", "03-3525-8197"],
      ["インド", "チェンナイ、コインバトール、バンガロール、プネー、ノイダ", "+91 9790211844 · +91 8056296768"],
      ["シンガポール", "Lip Hing Industrial Building, Singapore", ""]
    ]
    : [
      ["Japan · Head office", "15F, Harumi Prime Square, 2-1-40 Harumi, Chuo-ku, Tokyo, Japan", "03-3525-8197"],
      ["India", "Chennai, Coimbatore, Bangalore, Pune, Noida", "+91 9790211844 · +91 8056296768"],
      ["Singapore", "Lip Hing Industrial Building, Singapore", ""]
    ];
  return `
    <section class="about-block" id="identity" aria-labelledby="identity-title">
      <div class="container">
        <div class="who-split">
          <figure class="who-photo" data-reveal>
            <picture>
              <source srcset="assets/TI_2.webp" type="image/webp">
              <img src="assets/TI_2.jpeg" alt="${who.photoAlt}" width="1600" height="1200">
            </picture>
            <figcaption class="about-est">${who.badge}</figcaption>
          </figure>
          <div class="who-copy">
            <p class="about-eyebrow" data-reveal>${who.title}</p>
            <h2 id="identity-title" data-reveal>${who.headline}</h2>
            <p class="about-lead" data-reveal>${who.paragraphs[0]}</p>
            <div class="about-parents">${cards}</div>
          </div>
        </div>
        <div class="who-notes">${notes}</div>
      </div>
    </section>
    <section class="about-block alt" id="principles" aria-labelledby="principles-title">
      <div class="container">
        <div class="about-head" data-reveal><h2 id="principles-title">${principles.title}</h2></div>
        <div class="principle-grid">${principles.cards.map(([title, body], index) => `<article class="principle-card" data-reveal><span class="about-icon">${principleIcons[index] || ""}</span><h3>${title}</h3><p>${body}</p></article>`).join("")}</div>
      </div>
    </section>
    <section class="about-block" id="capabilities" aria-labelledby="capabilities-title">
      <div class="container">
        <div class="about-head" data-reveal><h2 id="capabilities-title">${jp ? "届けていること" : "What we deliver"}</h2><p>${who.paragraphs[3]}</p></div>
        <ul class="cap-row">${caps.map((label) => `<li data-reveal>${label}</li>`).join("")}</ul>
      </div>
    </section>
    <section class="about-block alt" id="presence" aria-labelledby="presence-title">
      <div class="container">
        <div class="about-head" data-reveal><h2 id="presence-title">${jp ? "拠点" : "Where we work"}</h2></div>
        <div class="presence-grid">${places.map(([title, line, phone]) => `<article class="presence-card" data-reveal><h3>${title}</h3><p>${line}</p>${phone ? `<p class="presence-phone">${phone}</p>` : ""}</article>`).join("")}</div>
      </div>
    </section>
    <section class="about-block" id="leadership" aria-labelledby="leadership-title">
      <div class="container">
        <div class="about-head" data-reveal><h2 id="leadership-title">${page.sections[3].title}</h2></div>
        ${renderRoster(["founders", "japan"])}
      </div>
    </section>
    <section class="about-block alt" id="gallery" aria-labelledby="gallery-title">
      <div class="container">
        <div class="about-head" data-reveal><h2 id="gallery-title">${gallery.title}</h2><p>${gallery.text}</p></div>
        ${renderGallery(gallery.gallery)}
      </div>
    </section>
    <section class="about-cta" aria-labelledby="about-cta-title">
      <div class="container">
        <h2 id="about-cta-title" data-reveal>${jp ? "次の一歩" : "Talk with the team"}</h2>
        <p data-reveal>${who.paragraphs[4]}</p>
        <a class="btn" data-reveal href="index.html#contact">${jp ? "お問い合わせ" : "Contact us"}</a>
      </div>
    </section>`;
}

function renderPage() {
  const key = getPageKey();
  if (key === "missing") {
    renderMissingPage();
    return;
  }
  const page = pageContent[key];
  const english = pageContentEn[key];
  const japanese = pageContentJp[key];
  document.body.dataset.titleEn = `${english.title} | ThinkInnov Solution NEXGEN Technology`;
  document.body.dataset.titleJa = `${japanese.title} | ThinkInnov Solution NEXGEN Technology`;
  document.body.dataset.descriptionEn = english.description || english.intro;
  document.body.dataset.descriptionJa = japanese.description || japanese.intro;
  document.body.dataset.path = `/${key}.html`;
  document.body.dataset.query = "{}";
  document.body.classList.toggle("is-about-page", key === "about");
  document.querySelectorAll("[data-page-link].is-active").forEach((link) => link.classList.remove("is-active"));
  document.querySelectorAll(`[data-page-link="${key}"]`).forEach((link) => link.classList.add("is-active"));
  if (key === "about") return;
  const hero = document.getElementById("page-hero");
  if (hero) {
    hero.classList.toggle("is-plm-banner", key === "plm");
    hero.classList.toggle("is-icx-photo", Boolean(page.bannerImage));
    const kicker = hero.querySelector(".page-kicker");
    const heading = hero.querySelector("h1");
    kicker.textContent = page.kicker || "";
    kicker.hidden = !page.kicker;
    heading.textContent = page.title;
    if (page.title === "デジタルトランスフォーメーション") {
      heading.innerHTML = "デジタル<span class=\"mob-break\"></span>トランスフォーメーション";
    }
    heading.classList.toggle("visually-hidden", Boolean(page.bannerImage));
    if (key === "about") {
      hero.classList.add("is-about-hero");
      const jpHero = window.getPreferredLanguage?.() === "jp";
      const crumb = document.createElement("nav");
      crumb.className = "about-crumb";
      crumb.setAttribute("aria-label", jpHero ? "パンくず" : "Breadcrumb");
      crumb.innerHTML = `<a href="index.html">${jpHero ? "ホーム" : "Home"}</a><span aria-hidden="true">/</span><span aria-current="page">${page.title}</span>`;
      hero.querySelector(".container").prepend(crumb);
    }
    if (page.bannerLine) {
      const line = document.createElement("p");
      line.className = "page-banner-line";
      if (String(page.bannerLine).includes("<")) line.innerHTML = page.bannerLine;
      else line.textContent = page.bannerLine;
      hero.querySelector(".container").appendChild(line);
    }
    if (page.bannerImage) {
      const picture = document.createElement("picture");
      picture.className = "page-hero-photo";
      const source = document.createElement("source");
      source.type = "image/webp";
      source.srcset = page.bannerImageWebp || page.bannerImage;
      const image = document.createElement("img");
      image.src = page.bannerImage;
      image.alt = "";
      image.width = 1600;
      image.height = 900;
      picture.append(source, image);
      hero.prepend(picture);
    }
    if (page.tagline) {
      const tagline = document.createElement("p");
      tagline.className = "page-hero-tagline";
      if (String(page.tagline).includes("<")) tagline.innerHTML = page.tagline;
      else tagline.textContent = page.tagline;
      hero.querySelector("h1").before(tagline);
    }
    if (page.heroSubtitle) {
      const subtitle = document.createElement("p");
      subtitle.className = "page-hero-sub";
      subtitle.textContent = page.heroSubtitle;
      hero.querySelector(".container").appendChild(subtitle);
    } else if (page.intro && !page.bannerImage && !page.bannerLine) {
      const intro = document.createElement("p");
      if (String(page.intro).includes("<")) intro.innerHTML = page.intro;
      else intro.textContent = page.intro;
      hero.querySelector(".container").appendChild(intro);
    }
    if (page.bannerBenefits && !page.bannerImage) {
      const scene = document.createElement("div");
      scene.className = "icx-scene";
      scene.setAttribute("aria-hidden", "true");
      scene.innerHTML = '<span class="icx-x">X</span>';
      hero.prepend(scene);
      const icons = [
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8.5 12.2 11 14.6 15.8 9.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16.5V19M10 12.5V19M15 8.5V19M20 5.5V19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3 6 13h5l-1 8 8-12h-5l0-6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20c4-3 6-6.2 6-9.2A6 6 0 0 0 6 10.8C6 13.8 8 17 12 20z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
      ];
      const row = document.createElement("ul");
      row.className = "icx-benefits";
      page.bannerBenefits.forEach((label, index) => {
        const item = document.createElement("li");
        item.innerHTML = icons[index] || "";
        const span = document.createElement("span");
        span.textContent = label;
        item.append(span);
        row.append(item);
      });
      hero.querySelector(".container").append(row);
    }
  }
  const lead = page.heroSubtitle && page.intro
    ? `<section class="page-section"><div class="container"><div class="about-copy" data-reveal><p>${page.intro}</p></div></div></section>`
    : "";
  if (key === "about") {
    document.getElementById("page-body").innerHTML = renderAbout(page);
    window.applyPreferredLanguage?.();
    return;
  }
  document.getElementById("page-body").innerHTML = `
    ${lead}
    ${page.sections.map((section) => section.id === "identity" ? "" : `
      <section class="page-section${section.alt ? " alt" : ""}${section.dark ? " dark" : ""}${section.id === "workforce" ? " icx-workforce" : ""}"${section.id ? ` id="${section.id}"` : ""}>
        <div class="container">
          ${section.title || section.text ? `<div class="section-head${section.title && !section.text ? " is-title-only" : ""}" data-reveal>
            ${section.title ? `<h2>${section.title}</h2>` : ""}
            ${section.text && section.id === "upcoming" ? `<p class="events-note">${section.text}</p>` : section.text ? `<p>${section.text}</p>` : ""}
          </div>` : ""}
          ${section.id === "workforce" ? `<div class="icx-equation"><span>People</span><b>+</b><span>AI Intelligence</span><b>=</b><span class="result">Smarter Workforce</span></div>` : ""}
          ${section.paragraphs ? `<div class="about-copy" data-reveal>${section.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}</div>` : ""}
          ${section.outLink ? `<p class="out-link" data-reveal><a href="${section.outLink[1]}" target="_blank" rel="noopener">${section.outLink[0]}</a></p>` : ""}
          ${section.links ? `<ul class="sitemap-list" data-reveal>${section.links.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul>` : ""}
          ${section.cards ? renderCards(section.cards, key) : ""}
          ${section.details ? renderDetails(section.details) : ""}
          ${section.gallery ? renderGallery(section.gallery) : ""}
          ${section.rosterGroups ? renderRoster(section.rosterGroups) : ""}
          ${section.leaders ? renderLeaders(section.leaders) : ""}
          ${section.dreamTeam ? renderDreamTeam(section.dreamTeam) : ""}
          ${section.services ? renderServices(section.services) : ""}
          ${section.problems ? renderProblems(section.problems) : ""}
          ${section.team ? renderTeam(section.team) : ""}
          ${section.jobs ? renderJobs(section.jobs, section.cta) : ""}
          ${section.partnership ? renderPartnership(section.partnership) : ""}
        </div>
      </section>
    `).join("")}
  `;
  window.applyPreferredLanguage?.();
  if (window.location.hash) {
    requestAnimationFrame(() => document.querySelector(window.location.hash)?.scrollIntoView());
  }
}

if (document.getElementById("page-body")) renderPage();
