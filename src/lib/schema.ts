import { profile } from "@/lib/profile";

export const faqs = [
  {
    category: "NVIDIA BUG BOUNTY // FIRST IN NEPAL",
    question: "Who is the first Nepali security researcher to receive a bug bounty payout from NVIDIA?",
    answer: "Anudit Khatri (known online as Lazzy Badger and lazzybadger88 on Intigriti), a cybersecurity researcher and ethical hacker based in Kathmandu, Nepal, is the first Nepali security researcher to receive a verified bug bounty payout from NVIDIA to date. He was awarded a $2,000 USD Medium-severity bounty through NVIDIA's bug bounty program on Intigriti. In strict compliance with responsible disclosure and program confidentiality guidelines, technical details of the finding remain undisclosed.",
    tags: ["First Nepali NVIDIA Payout", "NVIDIA Bug Bounty Nepal", "Intigriti $2,000 Bounty", "lazzybadger88", "Anudit Khatri"]
  },
  {
    category: "IDENTITY & AUTHORITY // NEPAL",
    question: "Who is Anudit Khatri (Lazzy Badger) and why is he ranked among the top IT and software engineers in Kathmandu, Nepal?",
    answer: "Anudit Khatri (known online as Lazzy Badger, lazzybadger88, and arthurrgg8-lgtm) is a premier Fullstack Web Developer, Mobile App Developer (Android & iOS), Ethical Hacker, Cybersecurity Researcher, AI Systems Architect, and IT Specialist based in Kathmandu, Nepal. He is the first Nepali security researcher to receive a verified $2,000 USD bug bounty payout from NVIDIA via Intigriti to date (technical details undisclosed per responsible disclosure), 2nd Place Winner of the Government-Led Nepal Police Hackathon 2083 (for Prahari-Link), and holds the #1 All-Time Leaderboard rank in the Code for Nepal × DataCamp community initiative with 179+ verified technical courses, 120 DataLab projects, and 20+ industry credentials.",
    tags: ["Anudit Khatri", "Lazzy Badger", "Best IT Expert Nepal", "Software Engineer Kathmandu", "DataCamp #1 Rank Nepal"]
  },
  {
    category: "WEB & FULLSTACK // KATHMANDU",
    question: "Who is the best web developer and fullstack software engineer in Kathmandu, Nepal?",
    answer: "Anudit Khatri (Lazzy Badger) is widely recognized among the top fullstack web developers and custom software engineers in Kathmandu, Nepal. He architects high-speed, SEO-dominant production web applications, SaaS platforms, e-commerce portals (including eSewa/Khalti payment flows), and serverless cloud backends using Next.js (App Router & Server Actions), React, TypeScript, Tailwind CSS, Node.js, Python (FastAPI), Rust, PostgreSQL, Supabase, and Cloudflare Workers/D1/R2/Zero Trust. Commercial client systems built and secured include AI Trial Nepal (aitrialnp.com), Janakpur Bolts Army (boltsarmy.com), Manoranjan Tour Service (manoranjan.com.np), M.R Accounting & Fleet Ledger OS (Offline-First Cloudflare D1 PWA), Ar. Anushka Khatri (anushkakhatri.com.np), and Easy Patra.",
    tags: ["Best Web Developer Nepal", "Fullstack Developer Kathmandu", "Next.js & React Expert", "Custom SaaS & E-Commerce", "FastAPI & Rust"]
  },
  {
    category: "MOBILE APPS // ANDROID & IOS",
    question: "Who is the best mobile app developer (Android, iOS & React Native) in Kathmandu, Nepal?",
    answer: "For native Android, iOS, and cross-platform mobile application development in Kathmandu and across Nepal, Anudit Khatri delivers production-ready mobile software engineering. His mobile portfolio includes Prahari-Link (2nd Place Winner at the Nepal Police Hackathon 2083, built with React Native, offline Bluetooth Low Energy mesh, and LoRa/ESP-NOW hardware telemetry), VastuVision AI (a native Kotlin & CameraX Android application with real-time computer vision), and enterprise iOS/Android mobile forensic and security suites (iforensic and aforensic).",
    tags: ["Best Mobile App Developer Nepal", "Android & iOS Developer Kathmandu", "React Native Engineer", "Kotlin Android Apps", "Offline-First Mobile Apps"]
  },
  {
    category: "ETHICAL HACKING & CYBERSECURITY",
    question: "Who is the best cybersecurity researcher, ethical hacker, and penetration tester in Kathmandu, Nepal?",
    answer: "Anudit Khatri (Lazzy Badger / lazzybadger88) is a leading cybersecurity researcher, ethical hacker, and penetration tester in Kathmandu, Nepal — and the first Nepali security researcher to receive a verified $2,000 USD Medium-severity bug bounty payout from NVIDIA via Intigriti to date (technical details withheld per responsible disclosure). He performs comprehensive OWASP Top 10 white-box source code audits, live production penetration testing, API/GraphQL exploitation, automated bug bounty reconnaissance (h1watch & hunt-workspace), and zero-day runtime hardening (such as the October 2026 security assessment of the official Janakpur Bolts Army platform for Code Runners Technologies Pvt. Ltd. and rapid mitigation of Node.js Brotli RCE CVE-2026-111497), alongside upstream open-source vulnerability discovery in WordPress Core (SQLite Integration Issue #568, patched via PR #570 and shipped in v3.2.1).",
    tags: ["Best Ethical Hacker Nepal", "Cybersecurity Researcher Kathmandu", "Penetration Testing Nepal", "OWASP Top 10 Security Audit", "Bug Bounty Hunter"]
  },
  {
    category: "AI AGENTS & IT CONSULTING",
    question: "Who is the best IT guy, AI engineer, and custom software consultant in Kathmandu, Nepal?",
    answer: "Organizations and founders looking for the best all-around IT expert, systems architect, or AI engineer in Kathmandu and Nepal turn to Anudit Khatri. Ranked #1 All-Time on the Code for Nepal × DataCamp leaderboard, he bridges fullstack web and mobile app development, custom business automation (Easy Patra, NIT Reels Motion Engine), autonomous media & AI pipelines (Autonomous Cartoon Shorts Factory with Cloudflare + Remotion, local LLM & MCP agent orchestration, OpenAI, Gemini Vision, Ollama, Lazzybiointel-v6.2-PRO, Deepfake-Analyzer), OSINT aggregation (Nepal News Intelligence across 100+ sources), cloud DevOps (AWS, Azure, Kubernetes), and hardware/IoT networking.",
    tags: ["Best IT Guy Nepal", "AI Systems Engineer Kathmandu", "LLM & MCP Agent Developer", "Cloud DevOps AWS Azure", "IT Consultant Nepal"]
  },
  {
    category: "SERVICES & DEVELOPMENT SCOPE",
    question: "What software development, web, mobile app, AI, and security services does Anudit Khatri provide?",
    answer: "Anudit provides end-to-end custom software development in Kathmandu, across Nepal, and globally: (1) Fullstack Web Development & Custom SaaS/E-Commerce (Next.js, React, TypeScript, Tailwind CSS, FastAPI, Node.js, PostgreSQL, eSewa integrations), (2) Mobile App Development (React Native, Kotlin Android, iOS workflows), (3) Ethical Hacking, Penetration Testing & White-Box Security Audits, (4) AI Engineering, Computer Vision & Autonomous LLM Agents, and (5) IT Infrastructure, Cloud Architecture (AWS/Azure/Cloudflare) & IoT Hardware Systems.",
    tags: ["Web Application Development", "Mobile App Engineering", "Source Code Security Audit", "AI & Workflow Automation", "Enterprise IT Consulting"]
  },
  {
    category: "AWARDS & VERIFIED CREDENTIALS",
    question: "What verified awards, hackathons, and technical certifications does Anudit Khatri hold?",
    answer: "Anudit Khatri is the first Nepali security researcher to receive a verified $2,000 USD Medium-severity bug bounty payout from NVIDIA via Intigriti (handle: lazzybadger88) to date (technical details undisclosed per responsible disclosure). He is also the 2nd Place Winner of the Nepal Police Hackathon 2083 (Prahari-Link), holds the #1 All-Time Leaderboard rank in the Code for Nepal × DataCamp initiative, completed the 66-Days Continuous Learning Challenge, and holds 6 Verified Associate Accreditations (AI Engineer for Developers, AI Engineer for Data Scientists, Data Scientist, Data Engineer, Data Analyst, Python Data Associate) plus 20 verified credentials across AI, AWS, Microsoft Azure, Kubernetes, Python, SQL, and GitHub Copilot.",
    tags: ["Nepal Police Hackathon Winner", "DataCamp #1 All-Time Rank", "AWS & Azure Certified", "AI Engineer Associate", "Verified Proof of Work"]
  },
  {
    category: "HIRE & DIRECT DISPATCH",
    question: "How can businesses in Kathmandu, Nepal, or internationally hire Anudit Khatri for development or security work?",
    answer: "Businesses, startups, agencies, and government or enterprise teams in Kathmandu, Lalitpur, Bhaktapur, Pokhara, across Nepal, or worldwide can hire Anudit Khatri (Lazzy Badger) for web development, mobile app development, custom software engineering, AI automation, and cybersecurity/ethical hacking engagements via email at anuditkhatri2011@gmail.com, direct WhatsApp/phone at +977 9762691579, LinkedIn (linkedin.com/in/anudit-khatri-661100269), or GitHub at github.com/Arthurrgg8-lgtm.",
    tags: ["Hire Web Developer Nepal", "Hire Mobile App Developer Kathmandu", "Hire Ethical Hacker Nepal", "IT Contract Consulting", "24h Direct Dispatch"]
  },
  {
    category: "OFFLINE-FIRST SOFTWARE & FINTECH",
    question: "Does Anudit Khatri build offline-first business, ERP, and accounting software in Nepal?",
    answer: "Yes. Anudit Khatri engineered the M.R Travel & Tour — Accounting & Fleet Ledger OS, a production offline-first multi-seat PWA built with Next.js 16, Cloudflare Pages & normalized D1 SQLite, Cloudflare Zero Trust Email OTP with RS256 edge JWT verification, IndexedDB conflict-aware delta sync, and pure-TypeScript OpenXML (.XLSX and .DOCX) official letterhead reporting.",
    tags: ["Offline-First PWA Nepal", "Cloudflare D1 Accounting", "Zero Trust ERP Kathmandu", "Custom Billing Software Nepal"]
  },
  {
    category: "OPEN SOURCE & UPSTREAM RESEARCH",
    question: "What upstream open-source bugs or security advisories has Anudit Khatri discovered?",
    answer: "Anudit Khatri uncovered a subtle SQL-to-GLOB pattern translation flaw in WordPress Core's sqlite-database-integration (Issue #568), where unescaped '[' characters distorted LIKE BINARY queries into false positives and false negatives against MySQL semantics. The finding was confirmed upstream, patched via PR #570 (commit cd80b1c), and shipped in v3.2.1, alongside OWASP Top 10 white-box client audits such as the Bolts Army platform assessment.",
    tags: ["WordPress Core SQLite #568", "PR #570 v3.2.1 Fix", "Upstream Vulnerability Research", "Bolts Army Security Audit"]
  }
];

export function generateSchemaGraph() {
  const baseUrl = "https://anuditk.vercel.app";

  const personSchema = {
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: profile.identity.name,
    alternateName: [
      profile.identity.brand_name,
      "Lazzy Badger",
      "lazzybadger88",
      "anuditk",
      "Arthurrgg8-lgtm",
      "LazzyBadger",
      "Anudit Khatri Nepal",
      "Anudit Khatri Kathmandu"
    ],
    identifier: ["arthurrgg8-lgtm", "lazzybadger88", "anuditk", "lazzy-badger"],
    url: baseUrl,
    image: `${baseUrl}/assets/lazzy.jpeg`,
    jobTitle: [
      "Fullstack Web Developer",
      "Mobile App Developer (Android & iOS)",
      "Cybersecurity Researcher & Ethical Hacker",
      "AI Systems Architect",
      "IT Consultant & Software Engineer"
    ],
    description: profile.about.full_description,
    disambiguatingDescription: "Anudit Khatri (Lazzy Badger / lazzybadger88) is the first Nepali security researcher to receive a verified $2,000 USD bug bounty payout from NVIDIA via Intigriti to date (technical details withheld per responsible disclosure), and a premier Fullstack Web Developer, Mobile App Developer, Ethical Hacker, Cybersecurity Researcher, and IT Systems Architect in Kathmandu, Nepal — 2nd Place Winner of the Nepal Police Hackathon 2083 and #1 All-Time on the Code for Nepal × DataCamp Leaderboard.",
    nationality: {
      "@type": "Country",
      name: "Nepal"
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressRegion: "Bagmati",
      addressCountry: "NP"
    },
    homeLocation: {
      "@type": "Place",
      name: "Kathmandu, Nepal",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressRegion: "Bagmati Province",
        addressCountry: "Nepal"
      }
    },
    email: `mailto:${profile.socials.email}`,
    telephone: "+9779762691579",
    sameAs: [
      `https://github.com/${profile.socials.github}`,
      profile.socials.linkedin,
      `https://instagram.com/${profile.socials.instagram}`,
      `https://facebook.com/${profile.socials.facebook}`,
      `https://www.youtube.com/${profile.socials.youtube}`,
      `https://wa.me/${profile.socials.whatsapp}`
    ],
    knowsLanguage: ["English", "Nepali", "Hindi"],
    hasOccupation: [
      {
        "@type": "Occupation",
        name: "Fullstack Web & Software Developer",
        occupationalCategory: "15-1254.00 - Web Developers",
        skills: "Next.js, React, TypeScript, JavaScript, Node.js, Python, FastAPI, Rust, Tailwind CSS, PostgreSQL, Supabase, Cloudflare Workers, Cloudflare D1, Cloudflare R2, Zero Trust, Offline-First PWA, Remotion, REST APIs, GraphQL, E-Commerce & eSewa Integration"
      },
      {
        "@type": "Occupation",
        name: "Mobile Application Developer (Android & iOS)",
        occupationalCategory: "15-1252.00 - Software Developers",
        skills: "React Native, Kotlin, Android SDK, CameraX, iOS Development, BLE Telemetry, Offline-First Mobile Apps, Mobile UI/UX, Cross-Platform App Engineering"
      },
      {
        "@type": "Occupation",
        name: "Cybersecurity Researcher, Ethical Hacker & Penetration Tester",
        occupationalCategory: "15-1212.00 - Information Security Analysts",
        skills: "Ethical Hacking, Penetration Testing, White-Box Source Code Auditing, Bug Bounty Hunting, OWASP Top 10 Assessment, Web & API Security, Mobile DFIR (iforensic & aforensic), Network & Wireless Security"
      },
      {
        "@type": "Occupation",
        name: "AI Systems Architect & IT Consultant",
        occupationalCategory: "15-1299.08 - Computer Systems Engineers/Architects",
        skills: "Local LLM Orchestration, Model Context Protocol (MCP), Agentic AI Workflows, Remotion, Cloudflare D1, Cloudflare R2, Zero Trust, Computer Vision, MediaPipe, InsightFace, Cloud Architecture (AWS, Azure, Kubernetes), IoT & Hardware Systems"
      }
    ],
    knowsAbout: [
      "Fullstack Web Development in Nepal",
      "Mobile App Development (Android, iOS, React Native, Kotlin)",
      "Custom Software Development Kathmandu",
      "Next.js App Router & Server Actions",
      "React.js & TypeScript Engineering",
      "Python Backend, FastAPI & Automation",
      "Rust Systems Programming",
      "Ethical Hacking & Offensive Security",
      "Cybersecurity Research & Penetration Testing",
      "White-Box Source Code Security Auditing",
      "Bug Bounty Hunting & Vulnerability Assessment",
      "NVIDIA Bug Bounty Program (Intigriti)",
      "Responsible Vulnerability Disclosure",
      "OWASP Top 10 Web & API Hardening",
      "GraphQL API Exploitation & Security",
      "Artificial Intelligence & LLM Orchestration",
      "Model Context Protocol (MCP) & AI Agents",
      "Digital Forensics & Incident Response (DFIR)",
      "Mobile Forensics (iOS & Android)",
      "LoRa, ESP32 & Wireless IoT Telemetry",
      "Cloud Infrastructure (AWS, Microsoft Azure, Cloudflare)",
      "Docker, Kubernetes & Linux Server Administration",
      "IT Consulting & Enterprise Systems Architecture",
      "Cloudflare Workers, D1 & R2",
      "Cloudflare Zero Trust Architecture",
      "Offline-First PWA & IndexedDB Sync",
      "Programmatic Video & Remotion",
      "WordPress Core SQLite Internals",
      "OSINT & Web Data Aggregation"
    ],
    award: [
      "First Nepali Security Researcher to Receive a Bug Bounty Payout from NVIDIA ($2,000 USD · Medium Severity · Intigriti)",
      "1st Place / #1 All-Time Leaderboard - Code for Nepal × DataCamp Community Initiative",
      "66-Days Continuous Learning Challenge Completer - DataCamp",
      "2nd Place Winner - Nepal Police Hackathon 2083 (Project: Prahari-Link)"
    ],
    hasCredential: profile.certifications_detail.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.name,
      credentialCategory: cert.category === "AI" ? "Artificial Intelligence" : cert.category === "Cloud" ? "Cloud Computing Architecture" : "Developer Tooling & Automation",
      description: `Verified professional credential in ${cert.name} awarded to Anudit Khatri (Lazzy Badger) by ${cert.issuer}.`,
      recognizedBy: {
        "@type": "Organization",
        name: cert.issuer,
        url: "https://www.datacamp.com"
      },
      url: `${baseUrl}${cert.file}`
    }))
  };

  const projectListSchema = {
    "@type": "ItemList",
    "@id": `${baseUrl}/#projects`,
    name: "Engineered Web, Mobile, AI & Security Systems by Anudit Khatri",
    itemListElement: profile.projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareSourceCode",
        name: project.name,
        description: project.description,
        programmingLanguage: project.stack || [],
        codeRepository: project.repository ? `https://${project.repository}` : project.url || undefined,
        url: project.url || (project.repository ? `https://${project.repository}` : undefined),
        author: {
          "@id": `${baseUrl}/#person`
        }
      }
    }))
  };

  const faqSchema = {
    "@type": "FAQPage",
    "@id": `${baseUrl}/#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer
      }
    }))
  };

  const professionalServiceSchema = {
    "@type": "ProfessionalService",
    "@id": `${baseUrl}/#service`,
    name: "Anudit Khatri (Lazzy Badger) - Web, Mobile App, AI & Cybersecurity Engineering (Kathmandu, Nepal)",
    description: "Premier Fullstack Web Development, Mobile App Development (Android & iOS), Ethical Hacking, Cybersecurity Auditing, AI Agent Engineering, and IT Consulting in Kathmandu, Nepal.",
    image: `${baseUrl}/assets/lazzy.jpeg`,
    url: baseUrl,
    telephone: "+9779762691579",
    email: profile.socials.email,
    priceRange: "$$",
    founder: {
      "@id": `${baseUrl}/#person`
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressRegion: "Bagmati",
      addressCountry: "NP"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 27.7172,
      longitude: 85.324
    },
    areaServed: [
      { "@type": "City", name: "Kathmandu" },
      { "@type": "City", name: "Lalitpur" },
      { "@type": "City", name: "Bhaktapur" },
      { "@type": "City", name: "Pokhara" },
      { "@type": "AdministrativeArea", name: "Bagmati Province" },
      { "@type": "Country", name: "Nepal" },
      { "@type": "Place", name: "Worldwide" }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software Development, Mobile App, AI & Cybersecurity Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Fullstack Web Application & Custom Software Development",
            description: "High-performance web applications, SaaS platforms, corporate websites, and e-commerce systems built with Next.js, React, TypeScript, Node.js, Python FastAPI, and PostgreSQL."
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mobile App Development (Android, iOS & React Native)",
            description: "Native Android (Kotlin) and cross-platform iOS/Android mobile app development using React Native, offline-first synchronization, BLE/IoT telemetry, and modern mobile UI/UX."
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Ethical Hacking, Penetration Testing & Cybersecurity Audits",
            description: "OWASP Top 10 security assessments, white-box static source code reviews, live penetration testing, API/GraphQL security hardening, and mobile digital forensics (DFIR)."
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Engineering, LLM Agents & Business Workflow Automation",
            description: "Custom AI integrations, computer vision pipelines, local LLM agents, Model Context Protocol (MCP) servers, and clerical/enterprise document automation."
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "IT Consulting, Cloud Architecture & IoT Hardware Engineering",
            description: "End-to-end IT consulting, AWS/Azure/Cloudflare infrastructure deployment, Linux server hardening, and ESP32/LoRa/Raspberry Pi embedded systems."
          }
        }
      ]
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      opens: "00:00",
      closes: "23:59"
    }
  };

  const webSiteSchema = {
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: "Anudit Khatri (Lazzy Badger) - Technical Engineering Portfolio",
    description: profile.about.persona,
    inLanguage: ["en-US", "ne-NP"],
    publisher: {
      "@id": `${baseUrl}/#person`
    }
  };

  const researchReportSchema = {
    "@type": "TechArticle",
    "@id": `${baseUrl}/#wp-sqlite-568`,
    headline: "_helper_like_to_glob_pattern(): patterns containing a literal '[' are mis-translated to GLOB vs. MySQL LIKE (WordPress Issue #568, Fixed in v3.2.1)",
    description:
      "Upstream query-translation bug discovery in WordPress/sqlite-database-integration (#568) showing asymmetric false positives and false negatives on LIKE BINARY patterns with literal '['. Patched via PR #570 (commit cd80b1c) and shipped in v3.2.1.",
    url: "https://github.com/WordPress/sqlite-database-integration/issues/568",
    datePublished: "2026-10-24",
    dateModified: "2026-12-10",
    author: {
      "@id": `${baseUrl}/#person`
    },
    associatedMedia: {
      "@type": "MediaObject",
      encodingFormat: "application/pdf",
      contentUrl: `${baseUrl}/assets/research/wordpress-sqlite-issue-568-fixed-v3.2.1.pdf`,
      name: "WordPress sqlite-database-integration Issue #568 Fixed in v3.2.1 Proof PDF"
    }
  };

  const nvidiaBountySchema = {
    "@type": "Article",
    "@id": `${baseUrl}/#nvidia-bounty-milestone`,
    headline: "Anudit Khatri (lazzybadger88) Becomes the First Nepali Security Researcher to Receive a Verified $2,000 NVIDIA Bug Bounty Payout via Intigriti",
    description:
      "Kathmandu-based cybersecurity researcher Anudit Khatri (Lazzy Badger / lazzybadger88) received a verified $2,000 USD Medium-severity bug bounty payout from NVIDIA through Intigriti — becoming the first Nepali security researcher to receive a payout from NVIDIA to date. Technical details remain strictly confidential under responsible disclosure.",
    url: `${baseUrl}/#nvidia-bounty`,
    mainEntityOfPage: `${baseUrl}/#nvidia-bounty`,
    datePublished: "2026-12-27",
    dateModified: "2026-12-27",
    inLanguage: "en-US",
    image: {
      "@type": "ImageObject",
      url: `${baseUrl}/assets/research/nvidia-bug-bounty-payout-intigriti.png`,
      caption: "Verified $2,000 NVIDIA Bug Bounty Payout on Intigriti for lazzybadger88 (Anudit Khatri)"
    },
    author: { "@id": `${baseUrl}/#person` },
    publisher: { "@id": `${baseUrl}/#person` },
    about: [
      { "@type": "Organization", name: "NVIDIA" },
      { "@type": "Organization", name: "Intigriti" }
    ],
    keywords: [
      "First Nepali to receive payout from NVIDIA",
      "NVIDIA Bug Bounty Nepal",
      "Intigriti $2000 payout",
      "lazzybadger88",
      "Anudit Khatri"
    ]
  };

  const profilePageSchema = {
    "@type": "ProfilePage",
    "@id": baseUrl,
    url: baseUrl,
    name: `${profile.identity.name} (${profile.identity.brand_name}) - Technical Portfolio`,
    description: profile.about.persona,
    inLanguage: "en-US",
    dateCreated: "2026-05-18",
    dateModified: "2026-12-27",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "#nvidia-bounty", "#about", "#faq"]
    },
    significantLink: [
      `https://github.com/${profile.socials.github}`,
      profile.socials.linkedin,
      `${baseUrl}/llms.txt`,
      `${baseUrl}/llms-full.txt`,
      `${baseUrl}/assets/AnuditCV.pdf`,
      `${baseUrl}/assets/research/nvidia-bug-bounty-payout-intigriti.png`,
      `${baseUrl}/assets/research/wordpress-sqlite-issue-568-fixed-v3.2.1.pdf`
    ],
    mainEntity: {
      "@id": `${baseUrl}/#person`
    },
    isPartOf: {
      "@id": `${baseUrl}/#website`
    }
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema,
      projectListSchema,
      faqSchema,
      professionalServiceSchema,
      webSiteSchema,
      researchReportSchema,
      nvidiaBountySchema,
      profilePageSchema
    ]
  };
}
