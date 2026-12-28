import type { ServiceContent } from "@/content/types";

export const moreServices: ServiceContent[] = [
  {
    slug: "website-development",
    icon: "layout",
    name: "Website Development",
    summary: "Fast, search-friendly business websites that turn visitors into enquiries.",
    seoTitle: "Website Development for Businesses in Slovenia",
    seoDescription:
      "Business website development in Maribor, Slovenia: fast, secure, mobile-first websites with built-in SEO, a simple admin and clear calls to action.",
    h1: "Website development for businesses that want enquiries, not just a nice page",
    intro: [
      "Your website is usually the first place a potential client checks before contacting you. If it loads slowly, looks dated on a phone or does not explain clearly what you do, people leave and call someone else.",
      "We build business websites that are fast, easy to manage and designed around one goal: helping the right visitors understand your offer and get in touch. Search engine optimisation, accessibility and security are part of the build, not extras added later.",
    ],
    problems: [
      {
        title: "A website that is slow or broken on mobile",
        description:
          "Most visitors arrive on a phone. Slow pages and layouts that do not fit the screen cost you enquiries and rankings.",
      },
      {
        title: "Nobody finds you on Google",
        description:
          "The site exists, but it does not appear for the searches your customers actually type, so it brings little new business.",
      },
      {
        title: "Changing content requires a developer",
        description:
          "Updating a price, a photo or a news item means waiting for someone else, so the website quickly goes out of date.",
      },
      {
        title: "An outdated look that undersells your company",
        description:
          "Your work has moved on, but the website still reflects the business you were years ago.",
      },
    ],
    sections: [
      {
        title: "What we build",
        body: [
          "Company and service websites, landing pages for campaigns, multilingual websites for companies working across borders, and websites with a blog or news section. Where a website needs more, such as bookings, customer accounts or integrations, we build it as a web application on the same foundation.",
          "Every page is planned around what your visitors are looking for: clear headings, a short explanation of what you offer, proof of your work and an obvious next step.",
        ],
      },
      {
        title: "Fast, findable and easy to manage",
        body: [
          "We build on modern technology such as Next.js, which produces lightweight pages that load quickly and are easy for search engines to read. Each page gets proper titles, descriptions, structured data, a sitemap and language versions where needed.",
          "You get a simple admin where you can edit texts, images and articles yourself. The source code and content belong to you.",
        ],
      },
    ],
    process: [
      {
        title: "Goals and content",
        description:
          "We agree who the website is for, which searches it should appear for and what visitors should do next.",
      },
      {
        title: "Structure and design",
        description:
          "A page structure and design that you review before development, on desktop and mobile.",
      },
      {
        title: "Development",
        description:
          "We build the website with SEO, accessibility and performance checks along the way, on a preview address you can test.",
      },
      {
        title: "Launch",
        description:
          "Domain, redirects from the old website, Google Search Console and analytics set up, so you keep existing rankings.",
      },
      {
        title: "Care after launch",
        description: "Updates, backups, security fixes and new pages when you need them.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Headless or custom CMS",
      "Vercel",
      "Schema.org structured data",
    ],
    benefits: [
      {
        title: "More enquiries",
        description: "Clear pages and calls to action that make it easy to contact you.",
      },
      {
        title: "Built for search",
        description: "Technical SEO foundations in place from day one.",
      },
      {
        title: "Fast on every device",
        description: "Lightweight pages that load quickly on phones and slow connections.",
      },
      {
        title: "You stay in control",
        description: "Edit content yourself and own the code, the domain and the data.",
      },
    ],
    relatedProjects: [],
    relatedServices: ["seo-optimization", "ui-ux-design", "web-application-development"],
    relatedIndustries: ["hospitality", "restaurant-management"],
    faqs: [
      {
        question: "How much does a business website cost?",
        answer:
          "It depends mainly on the number of pages, languages, how much content we prepare and whether the site needs features such as bookings or customer accounts. After a short call we send a written quote broken down by item.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "A smaller company website is usually a matter of weeks rather than months. The biggest factor is often how quickly texts and photos are ready, so we agree on content early.",
      },
      {
        question: "Will we lose our Google rankings if we replace the old website?",
        answer:
          "Not if the move is planned. We map old addresses to new ones with permanent redirects, keep important content and submit the new sitemap to Google Search Console.",
      },
      {
        question: "Can we edit the website ourselves?",
        answer:
          "Yes. You get an admin area for texts, images and articles, without needing to touch code.",
      },
      {
        question: "Do you also redesign existing websites?",
        answer:
          "Yes. We first review what works today, including which pages bring visitors from Google, and keep that while improving the rest.",
      },
    ],
    cta: {
      title: "Need a website that brings you clients?",
      body: "Send us your current website, or tell us about your business, and we will suggest what the new one should do.",
    },
  },
  {
    slug: "software-maintenance",
    icon: "wrench",
    name: "Software Maintenance & Repair",
    summary:
      "We fix, stabilise and maintain existing apps and software, including ones we did not build.",
    seoTitle: "Software Maintenance & Repair | App Fixes",
    seoDescription:
      "Maintenance and repair of existing web apps, mobile apps and business software: bug fixes, security updates, performance and taking over projects from other developers.",
    h1: "Software maintenance and repair, including apps built by someone else",
    intro: [
      "Software rarely fails all at once. It starts with an error nobody can explain, a page that gets slower every month, an update that breaks something else, or a developer who is no longer available. Before long, the business depends on a system nobody dares to touch.",
      "We take over, fix and maintain existing web applications, mobile apps and business software. We start by understanding what you have, make it stable and safe, and then keep it running and improving, whether we built it or not.",
    ],
    problems: [
      {
        title: "Errors and crashes nobody can fix",
        description:
          "Users report problems, but the cause is unclear and every fix seems to create a new issue.",
      },
      {
        title: "The original developer is gone",
        description:
          "The freelancer or agency that built the system has moved on, and there is little or no documentation.",
      },
      {
        title: "Outdated and insecure dependencies",
        description:
          "Frameworks, libraries and servers have not been updated for years, which creates security risks and blocks new features.",
      },
      {
        title: "A slow application",
        description:
          "Pages and screens take seconds to load, reports time out and users work around the system instead of with it.",
      },
      {
        title: "App store or platform changes",
        description:
          "A mobile app stops working after an operating system update, or needs changes to meet new store requirements.",
      },
    ],
    sections: [
      {
        title: "Taking over an existing project",
        body: [
          "We begin with a technical review: we get access to the code, servers and services, check how the system is built and deployed, and identify the most urgent risks. You get a clear, written summary of the state of the system and what we recommend fixing first.",
          "Where documentation is missing, we write it as we go, so the knowledge stays with your company and not with one person.",
        ],
      },
      {
        title: "Ongoing maintenance",
        body: [
          "Regular security and dependency updates, backups that are actually tested, monitoring of errors and performance, and small improvements in agreed monthly hours. When something breaks, you have a team that already knows the system.",
          "If a review shows that a part of the system cannot reasonably be repaired, we say so and propose a step-by-step replacement instead of a risky big rewrite.",
        ],
      },
    ],
    process: [
      {
        title: "Access and review",
        description:
          "We review code, infrastructure, error logs and open issues, and list the risks by urgency.",
      },
      {
        title: "Stabilisation",
        description:
          "We fix critical errors, close security gaps and set up backups and monitoring.",
      },
      {
        title: "Documentation",
        description: "How the system works, how it is deployed and where everything runs.",
      },
      {
        title: "Maintenance plan",
        description: "Agreed scope for updates, fixes and improvements, with regular reports.",
      },
    ],
    technologies: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "React Native",
      "PostgreSQL",
      "MongoDB",
      "Docker",
    ],
    benefits: [
      {
        title: "A stable system",
        description: "Fewer errors and outages, and fixes that do not break something else.",
      },
      {
        title: "Lower security risk",
        description: "Up-to-date dependencies, servers and access controls.",
      },
      {
        title: "Knowledge stays with you",
        description: "Documentation and a clear picture of what you own.",
      },
      {
        title: "A team that knows your system",
        description: "No need to explain everything from scratch when something goes wrong.",
      },
    ],
    relatedProjects: [],
    relatedServices: [
      "web-application-development",
      "mobile-app-development",
      "software-consulting",
    ],
    relatedIndustries: [],
    faqs: [
      {
        question: "Can you fix software that another company built?",
        answer:
          "Yes. Most maintenance projects start with someone else's code. We first review it, then tell you honestly what can be fixed, what should be improved and what it will take.",
      },
      {
        question: "What do you need to start?",
        answer:
          "Access to the source code and the places where the system runs, such as servers, hosting, databases, app store accounts and domains. If some access is missing, we help you recover it.",
      },
      {
        question: "Which technologies do you maintain?",
        answer:
          "Primarily web and mobile applications built with JavaScript and TypeScript, such as React, Next.js, Node.js and React Native. For other technologies, tell us what you have and we will say openly whether we are the right team.",
      },
      {
        question: "Is it better to repair or rebuild?",
        answer:
          "Usually repair and improve step by step. A full rewrite is expensive and risky, so we recommend it only for parts of a system where repair clearly costs more.",
      },
      {
        question: "How is maintenance billed?",
        answer:
          "Typically as an agreed number of hours per month for updates and fixes, or by the hour for one-off repairs. We agree the model in writing before work starts.",
      },
    ],
    cta: {
      title: "Have software that needs fixing?",
      body: "Describe the problem and what the system is built with. We will tell you how we would approach it.",
    },
  },
  {
    slug: "ui-ux-design",
    icon: "palette",
    name: "UI/UX Design",
    summary: "Interfaces for apps and websites that people understand without instructions.",
    seoTitle: "UI/UX Design for Apps and Websites",
    seoDescription:
      "UI/UX design for web apps, mobile apps and websites: user research, wireframes, interactive prototypes and design systems, designed by the team that also builds it.",
    h1: "UI/UX design for apps and websites that are easy to use",
    intro: [
      "Users decide within seconds whether an app or a website is worth their time. If they cannot find what they need, do not understand a form or get lost in menus, they leave, call support or stop using the product.",
      "We design interfaces around the people who use them: what they are trying to do, what they already know and where they get stuck. Because the same team also builds the software, designs are realistic to develop and nothing gets lost between design and code.",
    ],
    problems: [
      {
        title: "Users get lost or give up",
        description:
          "People abandon registration, orders or forms halfway, and you do not know exactly why.",
      },
      {
        title: "Too many support questions",
        description:
          "Your team spends time explaining how the application works instead of doing their own work.",
      },
      {
        title: "An inconsistent interface",
        description:
          "Every screen looks and behaves a little differently, because the product grew without a design system.",
      },
      {
        title: "A product that works but looks outdated",
        description:
          "The functionality is there, but the interface makes the product look older and less trustworthy than it is.",
      },
    ],
    sections: [
      {
        title: "What we design",
        body: [
          "User flows, wireframes, interactive prototypes and final interface design for web applications, mobile apps and websites. For growing products, we create a design system of reusable components, colours and typography so new screens stay consistent.",
          "We design for accessibility from the start: readable contrast, clear labels, keyboard use and layouts that work on small screens.",
        ],
      },
      {
        title: "Tested with real users",
        body: [
          "Before development, we test prototypes with people from your target group. Problems found in a prototype cost minutes to fix; the same problems found after launch cost weeks.",
          "For existing products, we review the current interface, look at where users drop off and propose improvements in order of impact.",
        ],
      },
    ],
    process: [
      {
        title: "Research",
        description: "Conversations with users and your team, and a review of the current product.",
      },
      {
        title: "Flows and wireframes",
        description: "The structure of each screen and the path users take to complete a task.",
      },
      {
        title: "Prototype and testing",
        description: "An interactive prototype tested with real users before development.",
      },
      {
        title: "Visual design",
        description: "Final screens and a design system, ready for development.",
      },
      {
        title: "Development and refinement",
        description:
          "We build the interface and adjust details based on how people use it after launch.",
      },
    ],
    technologies: [
      "Figma",
      "Interactive prototypes",
      "Design systems",
      "WCAG accessibility",
      "Tailwind CSS",
      "React",
    ],
    benefits: [
      {
        title: "Fewer abandoned tasks",
        description: "Clear flows that help users finish what they started.",
      },
      {
        title: "Less support work",
        description: "An interface that explains itself.",
      },
      {
        title: "Faster development",
        description: "Decisions made in the prototype, not during coding.",
      },
      {
        title: "A consistent product",
        description: "A design system that keeps new features in line with the rest.",
      },
    ],
    relatedProjects: ["fixmanhr", "foodnesi"],
    relatedServices: [
      "web-application-development",
      "mobile-app-development",
      "website-development",
    ],
    relatedIndustries: [],
    faqs: [
      {
        question: "What is the difference between UI and UX?",
        answer:
          "UX (user experience) is about how the product works for the user: the flow, the structure and how easy it is to complete a task. UI (user interface) is how it looks: layout, colours, typography and components. Good products need both.",
      },
      {
        question: "Can you redesign only the interface of an existing app?",
        answer:
          "Yes. We can redesign an existing product step by step, starting with the screens where users struggle most, without rebuilding the whole application.",
      },
      {
        question: "Do we get the design files?",
        answer: "Yes. Design files, prototypes and the design system are yours.",
      },
      {
        question: "Do you design only or also build?",
        answer:
          "Both. We can design only, but most clients choose design and development together, so the result matches the design.",
      },
    ],
    cta: {
      title: "Want an app your users enjoy using?",
      body: "Show us your product or idea and where users get stuck. We will suggest where to start.",
    },
  },
  {
    slug: "seo-optimization",
    icon: "search",
    name: "SEO Optimisation",
    summary: "Technical and content SEO so customers find you on Google and in AI assistants.",
    seoTitle: "SEO Optimisation for Websites and Apps",
    seoDescription:
      "SEO optimisation from FIXMAN in Maribor: technical SEO, site speed, structured data, content and local SEO, so customers find you on Google and in AI assistants.",
    h1: "SEO optimisation that helps customers find you on Google and in AI assistants",
    intro: [
      "Most people look for a supplier by typing a question into Google or, more and more often, by asking an AI assistant such as ChatGPT or Gemini. If your website does not appear in those answers, new customers find your competitors instead.",
      "We improve the technical foundations of your website, its speed, structure and content so search engines and AI assistants can understand what you offer and recommend it for the right searches. We are developers, so we fix technical problems in the code ourselves instead of only listing them in a report.",
    ],
    problems: [
      {
        title: "The website is not visible for important searches",
        description:
          "You appear for your company name, but not for the services people search for.",
      },
      {
        title: "Technical errors hold the site back",
        description:
          "Slow pages, missing titles, duplicate content, broken links or pages Google cannot index.",
      },
      {
        title: "No local visibility",
        description:
          'Searches with a city or region, such as "near me" searches, show other companies on the map and in results.',
      },
      {
        title: "Content that does not answer questions",
        description:
          "Pages describe the company, but do not answer the questions customers ask before they buy.",
      },
    ],
    sections: [
      {
        title: "What we do",
        body: [
          "A technical SEO audit and fixes: indexing, page speed and Core Web Vitals, titles and descriptions, headings, internal links, redirects, sitemaps and structured data (schema.org). For multilingual websites, correct language versions and hreflang.",
          "Content: a plan of service pages and articles based on what your customers really search for, written to answer their questions clearly. Local SEO: help with your Google Business Profile, consistent company details and local signals on the website.",
        ],
      },
      {
        title: "Honest about results",
        body: [
          "Nobody can guarantee first place on Google, and we will not promise it. Rankings depend on competition, the age and reputation of your website and links from other sites. What we can do is remove everything that holds your website back and build content that deserves to rank, and then measure progress in Google Search Console.",
        ],
      },
    ],
    process: [
      {
        title: "Audit",
        description:
          "Technical review, current rankings and searches, and a comparison with competitors.",
      },
      {
        title: "Plan",
        description: "Priorities by impact: technical fixes, pages to improve and new content.",
      },
      {
        title: "Implementation",
        description: "We fix the code and content ourselves, or work with your developers.",
      },
      {
        title: "Measurement",
        description: "Regular reports from Google Search Console and analytics, and next steps.",
      },
    ],
    technologies: [
      "Google Search Console",
      "Bing Webmaster Tools",
      "Google Business Profile",
      "PageSpeed Insights",
      "Schema.org",
      "Next.js",
    ],
    benefits: [
      {
        title: "Visibility for the right searches",
        description: "Pages that match what your customers actually type.",
      },
      {
        title: "A technically sound website",
        description: "Fast, indexable and free of errors that hold rankings back.",
      },
      {
        title: "Ready for AI search",
        description: "Clear, structured answers that AI assistants can understand and cite.",
      },
      {
        title: "Measurable progress",
        description: "Reports based on real data from Google, not vanity numbers.",
      },
    ],
    relatedProjects: [],
    relatedServices: ["website-development", "web-application-development", "ui-ux-design"],
    relatedIndustries: ["hospitality", "restaurant-management"],
    faqs: [
      {
        question: "How long does SEO take?",
        answer:
          "Technical fixes take effect once search engines crawl the website again, often within weeks. Better positions for competitive searches usually take months, because they depend on content and the website's reputation.",
      },
      {
        question: "Can you guarantee first place on Google?",
        answer:
          "No, and you should be careful with anyone who does. We can make your website technically strong and build content that deserves to rank, and we measure progress transparently.",
      },
      {
        question: "Do you also optimise for ChatGPT and other AI assistants?",
        answer:
          "Yes. AI assistants rely on clear, well-structured and trustworthy content. The same work that helps Google, such as clear answers, structured data and consistent company information, also helps AI assistants understand and recommend you.",
      },
      {
        question: "Do you work on websites you did not build?",
        answer:
          "Yes. We start with an audit of your existing website and tell you what can be improved where it is, and when a new website makes more sense.",
      },
      {
        question: "What is local SEO?",
        answer:
          "Optimisation for searches tied to a location, such as a service plus a city. It includes your Google Business Profile, consistent company details across the web, reviews and location information on your website.",
      },
    ],
    cta: {
      title: "Want more customers to find you on Google?",
      body: "Send us your website address and the searches you want to appear for. We will tell you where the biggest opportunities are.",
    },
  },
];
