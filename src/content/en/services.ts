import type { ServiceContent } from "@/content/types";

export const services: ServiceContent[] = [
  {
    slug: "custom-software-development",
    icon: "code",
    name: "Custom Software Development",
    summary: "Software built around how your business actually operates, not the other way around.",
    seoTitle: "Custom Software Development Company in Slovenia",
    seoDescription:
      "FIXMAN designs and builds custom software for European businesses: internal platforms, SaaS products and integrations, delivered in iterations you can review.",
    h1: "Custom software development for businesses that have outgrown off-the-shelf tools",
    intro: [
      "Most companies reach a point where spreadsheets, generic SaaS subscriptions and manual workarounds start costing more than they save. Data lives in five places, processes depend on one person who knows how everything fits together, and every new requirement turns into another tool.",
      "We build custom software that models your real workflows: the rules, exceptions and approvals that make your operation work. The result is one system your team trusts, that you own, and that can grow with the business instead of holding it back.",
    ],
    problems: [
      {
        title: "Processes held together by spreadsheets",
        description:
          "Critical data is copied between files and tools by hand, so errors creep in and nobody is sure which version is correct.",
      },
      {
        title: "Off-the-shelf software that almost fits",
        description:
          "You pay for features you do not use while the ones you need require workarounds, extra licences or paid customisation.",
      },
      {
        title: "Systems that do not talk to each other",
        description:
          "Accounting, sales, operations and HR each have their own tool, and reporting means exporting and stitching data together every month.",
      },
      {
        title: "Legacy applications nobody wants to touch",
        description:
          "An older system still runs core operations, but it is slow, undocumented and risky to change.",
      },
      {
        title: "A product idea without an engineering team",
        description:
          "You know the market and the problem, but need a technical partner to turn the idea into a reliable, maintainable product.",
      },
    ],
    sections: [
      {
        title: "What we build",
        body: [
          "Internal business platforms such as operations dashboards, scheduling and resource planning tools, approval workflows and customer portals. We also build SaaS products with multi-tenant architecture, subscription billing and role-based access, as well as integration layers that connect your existing systems through clean, documented APIs.",
          "Every project starts from your domain, not from a template. We map who uses the system, what decisions they make and which data they need, then design a data model and architecture that reflect those realities.",
        ],
      },
      {
        title: "Built to be owned and maintained",
        body: [
          "You receive the full source code, infrastructure configuration and technical documentation. We use mainstream, well-supported technologies such as TypeScript, React, Next.js, Node.js, PostgreSQL and MongoDB, so any competent team can work on the system in the future, including your own.",
          "Code is reviewed, tested where it matters most and deployed through automated pipelines. We avoid clever abstractions that only the original author understands.",
        ],
      },
      {
        title: "Incremental delivery, visible progress",
        body: [
          "Instead of disappearing for months, we deliver working software in short iterations. You see and use real features early, give feedback while changes are still cheap, and decide priorities based on what you learn.",
        ],
      },
    ],
    process: [
      {
        title: "Discovery",
        description:
          "Workshops with the people who will use the system. We document workflows, edge cases, integrations and constraints, and agree on what success looks like.",
      },
      {
        title: "Architecture and scope",
        description:
          "A data model, system architecture and prioritised backlog. You get a clear proposal for a first release that delivers value quickly.",
      },
      {
        title: "Iterative development",
        description:
          "Two-week iterations with a demo at the end of each. You test features on a staging environment as they are built.",
      },
      {
        title: "Launch",
        description:
          "Data migration, user onboarding, monitoring and a controlled rollout so day-to-day operations are not disrupted.",
      },
      {
        title: "Ongoing improvement",
        description:
          "Maintenance, security updates and new features based on how the system is actually used.",
      },
    ],
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "REST & GraphQL APIs",
    ],
    benefits: [
      {
        title: "A system that fits your workflow",
        description: "Your team stops adapting to software and the software adapts to them.",
      },
      {
        title: "Full ownership",
        description: "Source code, data and infrastructure belong to you, with no vendor lock-in.",
      },
      {
        title: "One source of truth",
        description: "Integrated data means reliable reporting without manual exports.",
      },
      {
        title: "Room to grow",
        description: "An architecture designed for new modules, users and markets.",
      },
    ],
    relatedProjects: ["fixmanhr", "foodnesi"],
    relatedServices: ["web-application-development", "software-consulting", "business-automation"],
    relatedIndustries: ["hospitality", "restaurant-management"],
    faqs: [
      {
        question: "How much does custom software development cost?",
        answer:
          "It depends on scope, integrations and how much of the system is needed for a first release. After a short discovery phase we provide a written estimate broken down by feature, so you can decide what goes into the first version and what can wait.",
      },
      {
        question: "How long does it take to build custom software?",
        answer:
          "A focused first release is often achievable within a few months. Larger platforms are delivered in stages, so your team starts using working software early rather than waiting for everything at once.",
      },
      {
        question: "Who owns the source code?",
        answer:
          "You do. On full payment, the source code, documentation and infrastructure configuration are transferred to you. There are no licence fees for the software we build for you.",
      },
      {
        question: "Can you work with our existing systems?",
        answer:
          "Yes. Most projects involve integrating with accounting software, ERPs, payment providers or legacy databases. We assess the available APIs and data early in discovery.",
      },
      {
        question: "Do you sign an NDA?",
        answer:
          "Yes, we are happy to sign a non-disclosure agreement before you share sensitive details.",
      },
    ],
    cta: {
      title: "Have a process that deserves better software?",
      body: "Tell us how things work today and where it hurts. We will tell you honestly whether custom software is the right answer.",
    },
  },
  {
    slug: "web-application-development",
    icon: "browser",
    name: "Web Application Development",
    summary:
      "Fast, secure web applications and SaaS platforms built with modern, proven technology.",
    seoTitle: "Custom Web Application Development in Slovenia",
    seoDescription:
      "Custom web application development: customer portals, booking systems, dashboards and SaaS platforms, built in Slovenia for businesses across the EU.",
    h1: "Custom web application development: fast, secure and easy to use",
    intro: [
      "A web application is often the main way customers, partners and employees interact with your business. It has to load quickly, work on any device, stay secure and remain easy to change as requirements evolve.",
      "We design and build web applications such as customer portals, SaaS platforms, dashboards and booking systems, using a modern TypeScript stack that is fast for users and maintainable for developers.",
    ],
    problems: [
      {
        title: "Slow, dated interfaces",
        description:
          "Users abandon tasks because pages are slow, forms are confusing or the application does not work properly on mobile.",
      },
      {
        title: "A codebase that resists change",
        description:
          "Every new feature breaks something else, and releases are stressful events instead of routine.",
      },
      {
        title: "Scaling a product beyond its prototype",
        description:
          "An MVP proved the idea, but it was not built for more customers, more data or a growing development team.",
      },
      {
        title: "Security and compliance concerns",
        description:
          "You handle customer data and need proper authentication, permissions, audit trails and GDPR-conscious data handling.",
      },
    ],
    sections: [
      {
        title: "Applications we deliver",
        body: [
          "SaaS products with tenant isolation, subscriptions and admin tooling. Customer and partner portals with secure accounts and self-service features. Internal dashboards that turn operational data into decisions. Marketplaces and booking platforms that coordinate several types of users.",
        ],
      },
      {
        title: "Performance as a feature",
        body: [
          "We use server rendering, static generation and careful bundle management so pages load quickly even on slower mobile connections. Core Web Vitals are measured during development, not left as an afterthought.",
          "Fast applications rank better in search, convert better and simply feel more trustworthy.",
        ],
      },
      {
        title: "Security by default",
        body: [
          "Authentication, role-based access, input validation, rate limiting and secure headers are part of the foundation. We follow OWASP recommendations and keep dependencies up to date.",
        ],
      },
    ],
    process: [
      {
        title: "Product discovery",
        description:
          "Users, goals, key journeys and the smallest release that delivers real value.",
      },
      {
        title: "UX and interface design",
        description: "Wireframes and interactive prototypes validated before development starts.",
      },
      {
        title: "Development",
        description:
          "Iterative delivery with continuous deployment to a staging environment you can access.",
      },
      {
        title: "Quality assurance",
        description:
          "Automated and manual testing across browsers and devices, plus accessibility checks.",
      },
      {
        title: "Launch and growth",
        description: "Monitoring, analytics, performance tuning and a roadmap for what comes next.",
      },
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Vercel",
      "AWS",
    ],
    benefits: [
      {
        title: "Fast for users",
        description: "Server-rendered pages and lean JavaScript for quick, responsive interfaces.",
      },
      {
        title: "Easy to evolve",
        description: "Typed, modular code that new developers can understand quickly.",
      },
      {
        title: "Works everywhere",
        description: "Responsive design and accessibility built in from the first screen.",
      },
      {
        title: "Search-friendly",
        description: "Technical SEO foundations for public-facing applications.",
      },
    ],
    relatedProjects: ["fixmanhr", "foodnesi"],
    relatedServices: [
      "custom-software-development",
      "mobile-app-development",
      "dedicated-developers",
    ],
    relatedIndustries: ["hospitality"],
    faqs: [
      {
        question: "Why do you use React and Next.js?",
        answer:
          "They are mature, widely adopted and supported by a large ecosystem. That means good performance, strong tooling and a large talent pool, so your application is not tied to a niche technology or to a single agency.",
      },
      {
        question: "Can you take over an existing web application?",
        answer:
          "Yes. We start with a code and infrastructure review, identify risks and quick wins, and then propose whether to improve the existing system incrementally or rebuild specific parts.",
      },
      {
        question: "Do you also design the user interface?",
        answer:
          "Yes. We handle UX and interface design together with development, which keeps design decisions realistic and speeds up delivery.",
      },
      {
        question: "Where will the application be hosted?",
        answer:
          "Usually on Vercel, AWS or another provider with EU data centres, depending on your requirements. The infrastructure is set up in your accounts so you keep full control.",
      },
    ],
    cta: {
      title: "Planning a new web application?",
      body: "Share your idea or your current product. We will help you define a realistic first release and the right architecture for it.",
    },
  },
  {
    slug: "mobile-app-development",
    icon: "phone",
    name: "Mobile App Development",
    summary: "Cross-platform iOS and Android apps that share logic with your web platform.",
    seoTitle: "Mobile App Development for iOS & Android",
    seoDescription:
      "Mobile app development for iOS and Android, from idea to App Store and Google Play release. One codebase, a native feel and integration with your systems.",
    h1: "Mobile app development for iOS and Android, from idea to store release",
    intro: [
      "Your customers and employees carry their phones everywhere. A well-built mobile app puts your service in their pocket, whether that is booking a table, checking a shift schedule or reserving a discounted meal before closing time.",
      "We build cross-platform mobile apps with React Native, so iOS and Android share one codebase while still delivering a native look, feel and performance. When your business also has a web platform, the app can share business logic and APIs with it.",
    ],
    problems: [
      {
        title: "Two separate apps, double the cost",
        description:
          "Maintaining native iOS and Android codebases separately doubles development and slows down every release.",
      },
      {
        title: "A mobile experience that feels like a website",
        description:
          "Users expect push notifications, offline support and smooth interactions, not a wrapped web page.",
      },
      {
        title: "Disconnected from your back office",
        description:
          "The app needs real-time data from your existing systems, such as inventory, schedules or orders.",
      },
      {
        title: "Store submission and release headaches",
        description:
          "App Store and Google Play reviews, signing, versioning and updates are new territory for your team.",
      },
    ],
    sections: [
      {
        title: "One codebase, two platforms",
        body: [
          "React Native lets us deliver iOS and Android apps from a shared TypeScript codebase. Platform-specific details such as navigation patterns, permissions and notifications are handled natively where it matters.",
        ],
      },
      {
        title: "Connected to your platform",
        body: [
          "Mobile apps rarely live alone. We design the API layer, authentication and data synchronisation together with the app, or integrate it with your existing back-end systems, so data stays consistent across web, mobile and administration tools.",
        ],
      },
      {
        title: "From build to store",
        body: [
          "We handle App Store and Google Play submission, release pipelines and over-the-air updates where appropriate, and we set up crash reporting so problems are visible before users report them.",
        ],
      },
    ],
    process: [
      {
        title: "Concept and user flows",
        description:
          "Who uses the app, in which situations and what they need to achieve in a few taps.",
      },
      {
        title: "Prototype",
        description: "Clickable prototypes tested with real users before development begins.",
      },
      {
        title: "Development",
        description:
          "Iterative builds distributed to your team through TestFlight and internal testing tracks.",
      },
      {
        title: "Store release",
        description: "Store listings, review submission, signing and release management.",
      },
      {
        title: "Maintenance",
        description: "OS updates, dependency upgrades, monitoring and new features.",
      },
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Push notifications",
      "Node.js APIs",
      "MongoDB",
      "PostgreSQL",
    ],
    benefits: [
      {
        title: "Lower total cost",
        description:
          "One shared codebase for iOS and Android reduces build and maintenance effort.",
      },
      {
        title: "Faster releases",
        description: "Features ship to both platforms at the same time.",
      },
      {
        title: "Consistent data",
        description:
          "The app, web platform and admin tools share the same APIs and business rules.",
      },
      {
        title: "Native experience",
        description: "Smooth interactions, notifications and device features users expect.",
      },
    ],
    relatedProjects: ["foodnesi", "fixmanhr"],
    relatedServices: [
      "web-application-development",
      "custom-software-development",
      "dedicated-developers",
    ],
    relatedIndustries: ["restaurant-management", "hospitality"],
    faqs: [
      {
        question: "Should we build a native or cross-platform app?",
        answer:
          "For most business applications, cross-platform development with React Native offers the best balance of cost, speed and quality. If your app relies heavily on advanced device-specific capabilities, we will tell you during discovery whether native development is the better option.",
      },
      {
        question: "Do you publish the app to the App Store and Google Play?",
        answer:
          "Yes. We prepare store listings, handle the submission and review process and set up release management. The apps are published under your own developer accounts.",
      },
      {
        question: "Can the app work offline?",
        answer:
          "Yes, where it makes sense. We design local storage and synchronisation strategies based on what users need to do without a connection.",
      },
      {
        question: "Do you also build the back end?",
        answer:
          "Yes. We can build the API, database and admin panel that power the app, or connect the app to your existing systems.",
      },
    ],
    cta: {
      title: "Thinking about a mobile app?",
      body: "Let us look at who will use it and why. Sometimes a responsive web app is enough, and when it is not, we will help you build the right app.",
    },
  },
  {
    slug: "software-consulting",
    icon: "compass",
    name: "Software Consulting",
    summary: "Independent technical advice on architecture, technology choices and delivery.",
    seoTitle: "Software Consulting & Technical Advisory Services",
    seoDescription:
      "Independent software consulting: architecture reviews, technology selection, code audits and technical roadmaps that help you make confident decisions.",
    h1: "Software consulting that helps you make confident technical decisions",
    intro: [
      "Technical decisions made early, such as architecture, technology stack or build-versus-buy choices, shape costs and possibilities for years. Yet many companies make them without an experienced, independent perspective.",
      "Our consulting gives you a clear, honest assessment and practical recommendations you can act on, whether you are planning a new product, rescuing a struggling project or preparing your systems for growth.",
    ],
    problems: [
      {
        title: "Unclear technology direction",
        description:
          "Several vendors propose different solutions and you need an independent view on what fits your business.",
      },
      {
        title: "A project that keeps slipping",
        description: "Deadlines move, costs rise and nobody can clearly explain why.",
      },
      {
        title: "Unknown quality of an existing codebase",
        description:
          "Before investing further, buying a company or changing vendors, you need to know what you actually have.",
      },
      {
        title: "Performance and scaling problems",
        description:
          "The system worked well at first, but now it is slow, expensive to run or unstable under load.",
      },
    ],
    sections: [
      {
        title: "Consulting engagements",
        body: [
          "Architecture reviews that assess structure, scalability, security and maintainability, with prioritised recommendations. Code and infrastructure audits that give a clear picture of technical debt, risks and quick wins. Technology selection for comparing platforms, frameworks and vendors against your real requirements. Technical roadmaps that turn business goals into a phased, realistic plan.",
        ],
      },
      {
        title: "Practical, not theoretical",
        body: [
          "We build software ourselves, so our recommendations are grounded in delivery experience. Every report focuses on what to do next, in what order and why, written so that both technical and non-technical stakeholders can understand it.",
        ],
      },
      {
        title: "Independent advice",
        body: [
          "We are not tied to any software vendor. If the best solution for you is an existing product rather than custom development, we will say so.",
        ],
      },
    ],
    process: [
      {
        title: "Initial conversation",
        description: "Your goals, concerns and the decisions you need to make.",
      },
      {
        title: "Assessment",
        description:
          "Interviews, documentation and code review, plus hands-on analysis of systems and infrastructure.",
      },
      {
        title: "Findings",
        description: "A written report with risks, options and prioritised recommendations.",
      },
      {
        title: "Walkthrough",
        description: "A session with your team to discuss findings and answer questions.",
      },
      {
        title: "Optional support",
        description:
          "Help implementing the recommendations, either alongside your team or through our developers.",
      },
    ],
    technologies: [
      "Architecture reviews",
      "Code audits",
      "Cloud cost analysis",
      "Security reviews",
      "Technical due diligence",
    ],
    benefits: [
      {
        title: "Clarity",
        description: "Understand your options, trade-offs and risks before committing budget.",
      },
      {
        title: "Reduced risk",
        description: "Spot architectural and security issues before they become expensive.",
      },
      {
        title: "Independent view",
        description: "Advice that is not influenced by vendor incentives.",
      },
      {
        title: "Actionable plan",
        description: "Concrete next steps, not just a list of problems.",
      },
    ],
    relatedProjects: ["fixmanhr"],
    relatedServices: ["custom-software-development", "dedicated-developers", "business-automation"],
    relatedIndustries: ["hospitality", "restaurant-management"],
    faqs: [
      {
        question: "How long does a typical consulting engagement take?",
        answer:
          "A focused architecture review or code audit usually takes between one and three weeks, depending on the size of the system. Longer advisory engagements can be arranged as a monthly retainer.",
      },
      {
        question: "Do we need to give you access to our source code?",
        answer:
          "For a code audit, yes. Access is handled under an NDA, limited to what is necessary and revoked when the engagement ends.",
      },
      {
        question: "Will you push us to build custom software?",
        answer:
          "No. Our recommendations are based on your situation. Sometimes the right answer is an existing product, a small integration or simply changing a process.",
      },
      {
        question: "Can you help implement your recommendations?",
        answer:
          "Yes. Many clients continue with us for implementation, but the report is written so that your own team or another vendor can act on it as well.",
      },
    ],
    cta: {
      title: "Facing a technical decision?",
      body: "Book a conversation. We will listen first, then suggest the most useful way to help, even if that is a short call.",
    },
  },
  {
    slug: "dedicated-developers",
    icon: "users",
    name: "Dedicated Developers",
    summary: "Experienced developers who join your team and work in your processes.",
    seoTitle: "Hire Dedicated Developers | EU-Based Development Team",
    seoDescription:
      "Extend your team with dedicated developers from Slovenia. Experienced TypeScript, React and Node.js engineers working in your time zone and your processes.",
    h1: "Dedicated developers who integrate with your team",
    intro: [
      "Sometimes you do not need an agency to run a project. You need capable engineers who join your team, understand your product and help you ship faster.",
      "Our dedicated developers work as part of your organisation, in your tools, rituals and codebase, while FIXMAN handles employment, equipment and continuity. Based in Slovenia, we work in Central European Time and communicate fluently in English.",
    ],
    problems: [
      {
        title: "Hiring takes too long",
        description:
          "Recruiting experienced developers locally can take months, while your roadmap keeps moving.",
      },
      {
        title: "Peaks in workload",
        description:
          "A launch, migration or major feature needs extra capacity for a limited period.",
      },
      {
        title: "Missing specific expertise",
        description:
          "Your team needs experience in a technology or domain that is not currently in-house.",
      },
      {
        title: "Offshore collaboration challenges",
        description:
          "Large time-zone differences and communication gaps have slowed down previous outsourcing attempts.",
      },
    ],
    sections: [
      {
        title: "How it works",
        body: [
          "We start by understanding your product, stack and team culture, then propose developers whose experience matches your needs. After an introduction call, the developer joins your team, typically within a few weeks, and works on your backlog under your technical leadership.",
          "You can scale the engagement up or down with reasonable notice. If a developer needs to be replaced, we handle the handover to protect continuity.",
        ],
      },
      {
        title: "Close collaboration",
        body: [
          "European working hours make real-time collaboration with teams across the EU and the UK straightforward, and give meaningful overlap with the US East Coast. Our developers participate in stand-ups, planning, code reviews and retrospectives just like any team member.",
        ],
      },
      {
        title: "Engineering standards",
        body: [
          "Our developers write typed, tested and reviewed code, document decisions and care about maintainability. They adopt your conventions and help improve them where appropriate.",
        ],
      },
    ],
    process: [
      {
        title: "Requirements",
        description: "Skills, seniority, team setup and expected duration.",
      },
      {
        title: "Matching",
        description: "We propose developers with relevant experience and arrange introductions.",
      },
      {
        title: "Onboarding",
        description: "Access, tooling and a first well-defined task to get productive quickly.",
      },
      {
        title: "Collaboration",
        description: "Daily work inside your team, with regular check-ins with us.",
      },
      { title: "Flexible scaling", description: "Adjust team size as your roadmap changes." },
    ],
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "React Native",
      "MongoDB",
      "PostgreSQL",
      "AWS",
    ],
    benefits: [
      {
        title: "Faster capacity",
        description: "Add experienced engineers without a lengthy recruitment process.",
      },
      {
        title: "Time-zone overlap",
        description: "Real-time collaboration during the European working day.",
      },
      { title: "Flexibility", description: "Scale up or down according to your roadmap." },
      {
        title: "Continuity",
        description: "We handle employment, equipment and knowledge transfer.",
      },
    ],
    relatedProjects: ["fixmanhr", "foodnesi"],
    relatedServices: [
      "web-application-development",
      "custom-software-development",
      "software-consulting",
    ],
    relatedIndustries: ["hospitality"],
    faqs: [
      {
        question: "How quickly can a developer start?",
        answer:
          "Typically within a few weeks of agreeing on requirements, depending on the profile you need and current availability.",
      },
      {
        question: "Who manages the developer day to day?",
        answer:
          "Your team does. The developer works on your backlog under your technical leadership. We stay in touch with both sides to make sure the collaboration works well.",
      },
      {
        question: "What is the minimum engagement?",
        answer:
          "We prefer engagements of at least three months, as that gives the developer time to learn your product and deliver real value.",
      },
      {
        question: "Who owns the code our dedicated developer writes?",
        answer:
          "You do. All intellectual property created for you is assigned to your company under the contract.",
      },
    ],
    cta: {
      title: "Need more engineering capacity?",
      body: "Tell us about your team, stack and roadmap. We will tell you honestly whether we have the right people available.",
    },
  },
  {
    slug: "business-automation",
    icon: "workflow",
    name: "Business Automation",
    summary: "Automate repetitive work and connect your tools so data flows without manual effort.",
    seoTitle: "Business Process Automation & System Integration",
    seoDescription:
      "Automate repetitive business processes and connect your systems. Custom integrations, workflow automation and reporting that save your team time.",
    h1: "Business process automation that frees your team for meaningful work",
    intro: [
      "Copying data between systems, preparing the same reports every month, chasing approvals by email: these tasks consume hours every week and introduce avoidable errors.",
      "We analyse your processes, identify what can be automated reliably and build integrations and workflows that move data where it needs to go. Your team keeps control over decisions, and the software handles the repetitive work.",
    ],
    problems: [
      {
        title: "Manual data entry",
        description:
          "The same information is typed into multiple systems, wasting time and causing inconsistencies.",
      },
      {
        title: "Slow approvals",
        description:
          "Requests get lost in email threads and nobody knows what is pending or who is responsible.",
      },
      {
        title: "Time-consuming reporting",
        description: "Monthly reports require exporting, cleaning and combining data by hand.",
      },
      {
        title: "Errors in critical processes",
        description:
          "Payroll inputs, invoicing or stock levels depend on manual steps that are easy to get wrong.",
      },
    ],
    sections: [
      {
        title: "What we automate",
        body: [
          "Integrations between accounting, ERP, CRM, e-commerce and HR systems. Approval workflows with notifications, escalations and audit trails. Automated reports and dashboards fed directly from source systems. Document generation for invoices, contracts and summaries. Scheduled jobs for imports, synchronisation and data quality checks.",
        ],
      },
      {
        title: "Reliable by design",
        body: [
          "Automation is only valuable if you can trust it. We build integrations with logging, retries, alerts and clear error handling, so issues are visible and recoverable instead of silently corrupting data.",
        ],
      },
      {
        title: "Start small, prove value",
        body: [
          "We usually start with the process that costs your team the most time, automate it end to end and measure the effect. Then we move to the next one.",
        ],
      },
    ],
    process: [
      {
        title: "Process mapping",
        description: "We document how work flows today, including exceptions and manual steps.",
      },
      {
        title: "Opportunity assessment",
        description: "Which steps can be automated reliably, and what the effort and benefit are.",
      },
      {
        title: "Implementation",
        description: "Integrations, workflows and dashboards built and tested with real data.",
      },
      { title: "Rollout", description: "Gradual switch-over with monitoring and fallbacks." },
      {
        title: "Continuous improvement",
        description: "Further automation based on results and feedback.",
      },
    ],
    technologies: [
      "Node.js",
      "TypeScript",
      "REST & webhook integrations",
      "Scheduled jobs",
      "MongoDB",
      "PostgreSQL",
      "Email & PDF generation",
    ],
    benefits: [
      {
        title: "Hours back every week",
        description: "Repetitive tasks run automatically and consistently.",
      },
      { title: "Fewer errors", description: "Data is entered once and validated automatically." },
      {
        title: "Faster decisions",
        description: "Up-to-date reports without waiting for month-end.",
      },
      { title: "Transparency", description: "Clear audit trails for approvals and data changes." },
    ],
    relatedProjects: ["fixmanhr"],
    relatedServices: [
      "custom-software-development",
      "software-consulting",
      "web-application-development",
    ],
    relatedIndustries: ["restaurant-management", "hospitality"],
    faqs: [
      {
        question: "Which processes are best suited for automation?",
        answer:
          "Processes that are repetitive, rule-based and frequent, such as data transfers between systems, recurring reports, approvals and notifications. We help you identify where automation brings the clearest benefit.",
      },
      {
        question: "Can you integrate with the software we already use?",
        answer:
          "In most cases, yes. Many business applications provide APIs or data exports. During assessment we check the integration options available for each system.",
      },
      {
        question: "What happens if an automated process fails?",
        answer:
          "Our integrations log every run, retry temporary failures and alert the right people when manual attention is required, so problems never go unnoticed.",
      },
      {
        question: "Do we need a large budget to start?",
        answer:
          "No. We often begin with a single, well-defined process. It delivers value quickly and helps decide what to automate next.",
      },
    ],
    cta: {
      title: "Which task does your team repeat every week?",
      body: "Describe it to us. We will assess whether it can be automated reliably and what it would take.",
    },
  },
];
