/**
 * Topic bank for the blog. The AI draft cron (src/lib/blog-ai) takes the first topic
 * whose `key` is not yet used by any post (draft or published), writes it in each
 * listed language and saves it as a draft for review.
 *
 * Rules that keep the blog free of duplicates and keyword cannibalisation:
 * - `key` is permanent: it becomes the posts' translationKey. Never rename a used key.
 * - every primary keyword (per language) appears only once in the bank.
 * - topics marked `requires` are skipped until FIXMAN provides the input and the
 *   field is removed (put the input into `facts`).
 * `validateTopics()` enforces the first two rules; the cron refuses to run if it fails.
 *
 * Order: clusters are interleaved (one topic from each cluster in turn), so the blog
 * covers every service evenly. Add new topics at the end of a cluster.
 */

export type BlogLocale = "en" | "sl";
export type BlogCategorySlug =
  | "custom-software"
  | "working-with-developers"
  | "web-and-mobile"
  | "automation-and-ai"
  | "hospitality-tech";

export type BlogTopic = {
  key: string;
  category: BlogCategorySlug;
  /** Working title and primary search phrase per language; a missing language is not written. */
  en?: { title: string; keyword: string };
  sl?: { title: string; keyword: string };
  /** What the article must cover and what makes it different from similar articles. */
  angle: string;
  /** Site path (without locale) the article should lead readers to. */
  cta: string;
  /** Contains legal, regulatory or platform facts the reviewer must verify. */
  factCheck?: boolean;
  /** Blocks generation until FIXMAN supplies this input. */
  requires?: string;
  /** Facts supplied by FIXMAN that the article may state (experience, prices, examples). */
  facts?: string;
};

type Lang = [title: string, keyword: string];
type Opts = Pick<BlogTopic, "factCheck" | "requires" | "facts">;

function topic(
  key: string,
  category: BlogCategorySlug,
  cta: string,
  en: Lang | null,
  sl: Lang | null,
  angle: string,
  opts: Opts = {},
): BlogTopic {
  return {
    key,
    category,
    cta,
    angle,
    ...(en ? { en: { title: en[0], keyword: en[1] } } : {}),
    ...(sl ? { sl: { title: sl[0], keyword: sl[1] } } : {}),
    ...opts,
  };
}

const S = {
  custom: "/services/custom-software-development",
  web: "/services/web-application-development",
  mobile: "/services/mobile-app-development",
  consulting: "/services/software-consulting",
  dedicated: "/services/dedicated-developers",
  automation: "/services/business-automation",
  hospitality: "/industries/hospitality",
  restaurants: "/industries/restaurant-management",
  fixmanhr: "/projects/fixmanhr",
  foodnesi: "/projects/foodnesi",
  website: "/services/website-development",
  maintenance: "/services/software-maintenance",
  uiux: "/services/ui-ux-design",
  seo: "/services/seo-optimization",
} as const;

const customSoftware: BlogTopic[] = [
  topic(
    "custom-vs-off-the-shelf",
    "custom-software",
    S.custom,
    ["Custom software vs off-the-shelf: how to decide", "custom software vs off the shelf"],
    ["Programska oprema po meri ali gotova rešitev: kako se odločiti", "programska oprema po meri"],
    "Decision framework: when to buy, build or combine; total cost over several years; checklist.",
  ),
  topic(
    "custom-software-cost",
    "custom-software",
    S.custom,
    [
      "How much does custom software cost? What drives the price",
      "custom software development cost",
    ],
    [
      "Koliko stane programska oprema po meri in od česa je odvisna cena",
      "cena programske opreme po meri",
    ],
    "Price drivers (scope, integrations, roles, quality, support), typical project sizes with FIXMAN's indicative ranges, how to get a reliable quote.",
    { requires: "FIXMAN's indicative price ranges per project size" },
  ),
  topic(
    "legacy-modernisation",
    "custom-software",
    S.consulting,
    ["Legacy software: rewrite, refactor or replace?", "legacy software modernization"],
    [
      "Zastarela programska oprema: prepisati, prenoviti ali zamenjati?",
      "posodobitev zastarele programske opreme",
    ],
    "Signs a system is holding the business back; the three options with risks; incremental modernisation (strangler approach) explained without jargon.",
  ),
  topic(
    "software-maintenance",
    "custom-software",
    S.maintenance,
    [
      "Software maintenance after launch: what it includes and why it matters",
      "software maintenance agreement",
    ],
    [
      "Vzdrževanje programske opreme po uvedbi: kaj vključuje in zakaj je pomembno",
      "pogodba o vzdrževanju programske opreme",
    ],
    "Corrective, adaptive, preventive and evolutive maintenance; security updates; what a maintenance agreement should define; risks of skipping it.",
  ),
  topic(
    "total-cost-of-ownership",
    "custom-software",
    S.consulting,
    [
      "Total cost of ownership: the software costs nobody puts in the quote",
      "software total cost of ownership",
    ],
    [
      "Skupni stroški lastništva programske opreme: kar ni zapisano v ponudbi",
      "skupni stroški lastništva programske opreme",
    ],
    "All cost categories over 3-5 years for both bought and built software; a simple worksheet structure readers can copy.",
  ),
  topic(
    "internal-tools",
    "custom-software",
    S.custom,
    ["Internal tools: when your team needs its own software", "internal tools development"],
    ["Interna orodja: kdaj ekipa potrebuje lastno programsko opremo", "interna poslovna orodja"],
    "Typical internal tools (back office, approvals, operations dashboards), signs you need one, how to start small.",
  ),
  topic(
    "outgrowing-spreadsheets",
    "custom-software",
    S.automation,
    ["Outgrowing spreadsheets: signs it is time for a real system", "replace excel with software"],
    [
      "Ko Excel ni več dovolj: znaki, da potrebujete pravi sistem",
      "zamenjava excela s programsko opremo",
    ],
    "Concrete warning signs (versions, errors, access, reporting), what to move first, how to migrate data safely.",
  ),
  topic(
    "software-roi",
    "custom-software",
    S.consulting,
    ["How to calculate the ROI of a software project", "software roi calculation"],
    [
      "Kako izračunati donosnost naložbe v programsko opremo",
      "donosnost naložbe v programsko opremo",
    ],
    "Step-by-step ROI method with a worked example using clearly hypothetical numbers; hard vs soft benefits; payback period.",
  ),
  topic(
    "choosing-tech-stack",
    "custom-software",
    S.consulting,
    ["How to choose a technology stack for a business application", "choosing a tech stack"],
    ["Kako izbrati tehnologije za poslovno aplikacijo", "izbira tehnologij za razvoj aplikacije"],
    "Criteria a business owner can judge: maturity, hiring market, hosting, longevity, vendor lock-in; why boring technology is often right.",
  ),
  topic(
    "technical-debt",
    "custom-software",
    S.consulting,
    ["Technical debt explained for business owners", "technical debt"],
    ["Tehnični dolg: razlaga za lastnike podjetij", "tehnični dolg"],
    "What it is, how it shows up in business terms (slow changes, bugs), when taking it on is fine, how to budget for paying it down.",
  ),
  topic(
    "building-a-saas-product",
    "custom-software",
    S.custom,
    [
      "Building your own SaaS product: from idea to first paying customers",
      "how to build a saas product",
    ],
    ["Razvoj lastnega SaaS izdelka: od ideje do prvih plačljivih strank", "razvoj saas aplikacije"],
    "Validation, MVP scope, multi-tenancy and billing basics, pricing experiments, what to build later.",
  ),
  topic(
    "software-documentation",
    "custom-software",
    S.custom,
    ["What documentation you should get with custom software", "software documentation handover"],
    [
      "Katero dokumentacijo morate prejeti s programsko opremo po meri",
      "dokumentacija programske opreme",
    ],
    "Technical, operational and user documentation; architecture notes; runbooks; what to demand in the contract.",
  ),
  topic(
    "software-scalability",
    "custom-software",
    S.custom,
    ["Software scalability: planning for growth without overbuilding", "software scalability"],
    [
      "Razširljivost programske opreme: načrtovanje rasti brez prevelikih naložb",
      "razširljivost aplikacije",
    ],
    "Which growth to plan for (users, data, locations, features), cheap early decisions that keep options open, when to invest in scaling.",
  ),
];

const workingWithDevelopers: BlogTopic[] = [
  topic(
    "choosing-a-development-partner",
    "working-with-developers",
    S.consulting,
    [
      "How to choose a software development company: questions to ask before you sign",
      "how to choose a software development company",
    ],
    [
      "Kako izbrati podjetje za razvoj programske opreme: vprašanja pred podpisom pogodbe",
      "podjetje za razvoj programske opreme",
    ],
    "Questions about understanding, experience, team, process, estimates, quality, ownership, support, exit; red flags.",
  ),
  topic(
    "engagement-models",
    "working-with-developers",
    S.dedicated,
    ["Fixed price vs time and materials vs dedicated team", "fixed price vs time and materials"],
    ["Fiksna cena, obračun po urah ali namenska ekipa", "fiksna cena ali obračun po urah"],
    "How each model works, who carries the risk, hybrids, contract terms.",
  ),
  topic(
    "software-brief",
    "working-with-developers",
    S.consulting,
    ["How to write a software brief developers can estimate", "software requirements document"],
    [
      "Kako napisati projektno nalogo za razvoj programske opreme",
      "specifikacija zahtev za programsko opremo",
    ],
    "A brief template section by section (goals, users, processes, integrations, constraints, priorities); what to leave out; common mistakes.",
  ),
  topic(
    "nearshore-slovenia",
    "working-with-developers",
    S.dedicated,
    [
      "Nearshore software development in Slovenia: what to expect",
      "nearshore software development slovenia",
    ],
    null,
    "For DACH, Nordic and other EU companies: time zone, EU legal framework, language, working culture, how collaboration is set up. No invented market statistics.",
  ),
  topic(
    "source-code-ownership",
    "working-with-developers",
    S.consulting,
    ["Who owns the code? IP and handover in software contracts", "who owns the source code"],
    [
      "Kdo je lastnik izvorne kode? Avtorske pravice in predaja v pogodbah",
      "lastništvo izvorne kode",
    ],
    "Transfer of economic rights vs licence, open-source components, repositories and accounts, escrow; recommend legal advice for the contract.",
    { factCheck: true },
  ),
  topic(
    "discovery-phase",
    "working-with-developers",
    S.consulting,
    ["What a discovery phase is and why it saves money", "software discovery phase"],
    [
      "Kaj je faza analize pred razvojem in zakaj prihrani denar",
      "analiza pred razvojem programske opreme",
    ],
    "Activities, deliverables, typical duration in weeks, how it reduces estimate uncertainty, what you can do with the results even without continuing.",
  ),
  topic(
    "software-estimates",
    "working-with-developers",
    S.consulting,
    ["Why software estimates go wrong, and how to get better ones", "software estimation"],
    [
      "Zakaj ocene razvoja programske opreme zgrešijo in kako do boljših",
      "ocena razvoja programske opreme",
    ],
    "Cone of uncertainty in plain words, ranges vs single numbers, assumptions, re-estimating, how clients can help.",
  ),
  topic(
    "switching-vendors",
    "working-with-developers",
    S.consulting,
    [
      "Switching software development vendors without losing your project",
      "switching software development company",
    ],
    ["Menjava razvojnega partnerja brez izgube projekta", "menjava razvijalca programske opreme"],
    "Preparation, access and code handover, technical audit of the existing system, transition plan, avoiding downtime.",
  ),
  topic(
    "product-owner-role",
    "working-with-developers",
    S.dedicated,
    ["The product owner: the role your project needs on your side", "product owner role"],
    [
      "Lastnik izdelka: vloga, ki jo projekt potrebuje na vaši strani",
      "lastnik izdelka product owner",
    ],
    "Responsibilities, time commitment, skills, what happens without one, how to support a first-time product owner.",
  ),
  topic(
    "support-sla",
    "working-with-developers",
    S.custom,
    [
      "Software support SLAs explained: response times, priorities and costs",
      "software support sla",
    ],
    [
      "SLA za podporo programski opremi: odzivni časi, prioritete in stroški",
      "sla podpora programski opremi",
    ],
    "Severity levels, response vs resolution time, availability targets, what to measure, realistic expectations for SMEs.",
  ),
  topic(
    "in-house-vs-outsourcing",
    "working-with-developers",
    S.dedicated,
    [
      "In-house team or outsourcing: how to build development capacity",
      "in-house vs outsourcing software development",
    ],
    ["Lastna razvojna ekipa ali zunanji partner", "lastna razvojna ekipa ali zunanji razvoj"],
    "Costs beyond salary, hiring time, knowledge retention, hybrid models, a path from outsourcing to an internal team.",
  ),
  topic(
    "remote-team-collaboration",
    "working-with-developers",
    S.dedicated,
    [
      "Working with a remote development team: practices that work",
      "working with remote developers",
    ],
    [
      "Sodelovanje z oddaljeno razvojno ekipo: prakse, ki delujejo",
      "sodelovanje z oddaljeno ekipo razvijalcev",
    ],
    "Communication rhythm, documentation, demos, tooling access, decision making, building trust.",
  ),
  topic(
    "user-acceptance-testing",
    "working-with-developers",
    S.custom,
    ["User acceptance testing: checking software before you sign off", "user acceptance testing"],
    [
      "Prevzemno testiranje programske opreme: preverjanje pred potrditvijo",
      "prevzemno testiranje",
    ],
    "Acceptance criteria, test scenarios from real processes, who tests, reporting defects, sign-off.",
  ),
];

const webApps: BlogTopic[] = [
  topic(
    "mvp-scope",
    "web-and-mobile",
    S.web,
    ["MVP: how to scope a first version worth building", "mvp development"],
    ["MVP: kako opredeliti prvo različico, ki jo je vredno razviti", "razvoj mvp"],
    "What an MVP is and is not, scoping method (one user, one problem, one flow), what to measure, typical mistakes.",
  ),
  topic(
    "website-vs-web-app",
    "web-and-mobile",
    S.web,
    ["Website or web application: which one do you need?", "web app vs website"],
    [
      "Spletna stran ali spletna aplikacija: kaj potrebujete?",
      "spletna aplikacija ali spletna stran",
    ],
    "Clear definitions, examples of each, hybrid cases (portal behind a website), how scope and cost differ.",
  ),
  topic(
    "customer-portal",
    "web-and-mobile",
    S.web,
    ["Customer portals: what they are and when they pay off", "customer portal development"],
    ["Portal za stranke: kaj je in kdaj se izplača", "portal za stranke"],
    "Typical features (orders, documents, invoices, tickets), benefits for support load, security, rollout.",
  ),
  topic(
    "b2b-ordering-portal",
    "web-and-mobile",
    S.web,
    ["B2B ordering portals: replacing email and phone orders", "b2b ordering portal"],
    ["B2B portal za naročila: namesto naročil po e-pošti in telefonu", "b2b spletno naročanje"],
    "Customer-specific prices and catalogues, ERP integration, approval flows, adoption by existing customers.",
  ),
  topic(
    "online-booking-system",
    "web-and-mobile",
    S.web,
    [
      "Building an online booking system: features that matter",
      "online booking system development",
    ],
    ["Spletni sistem za rezervacije: funkcionalnosti, ki štejejo", "sistem za spletne rezervacije"],
    "Availability logic, payments and deposits, reminders, cancellations, calendar sync, when an existing tool is enough.",
  ),
  topic(
    "web-app-security-checklist",
    "web-and-mobile",
    S.consulting,
    [
      "Web application security checklist for business owners",
      "web application security checklist",
    ],
    [
      "Varnost spletnih aplikacij: kontrolni seznam za lastnike podjetij",
      "varnost spletnih aplikacij",
    ],
    "Questions a non-technical owner can ask: authentication, updates, backups, access, logging, testing; references to OWASP in plain words.",
  ),
  topic(
    "web-app-performance",
    "web-and-mobile",
    S.web,
    ["Why web application speed matters and how to improve it", "web application performance"],
    [
      "Zakaj je hitrost spletne aplikacije pomembna in kako jo izboljšati",
      "hitrost spletne aplikacije",
    ],
    "Impact on users and search, Core Web Vitals explained simply, common causes, how to measure. No invented conversion statistics.",
  ),
  topic(
    "progressive-web-apps",
    "web-and-mobile",
    S.web,
    ["Progressive web apps: when a web app can replace a mobile app", "progressive web app"],
    [
      "Progresivne spletne aplikacije: kdaj lahko nadomestijo mobilno aplikacijo",
      "progresivna spletna aplikacija pwa",
    ],
    "Capabilities and limits (notifications, offline, device access, app stores), cost comparison, decision guide.",
    { factCheck: true },
  ),
  topic(
    "ux-for-business-software",
    "web-and-mobile",
    S.web,
    [
      "UX for business software: why internal users deserve good design",
      "ux for business applications",
    ],
    ["Uporabniška izkušnja poslovne programske opreme", "uporabniška izkušnja poslovnih aplikacij"],
    "Cost of bad internal UX (errors, training, workarounds), principles for data-heavy screens, testing with real staff.",
  ),
  topic(
    "business-dashboards",
    "web-and-mobile",
    S.web,
    ["Dashboards and reports managers actually use", "business dashboard development"],
    ["Nadzorne plošče in poročila, ki jih vodje res uporabljajo", "poslovne nadzorne plošče"],
    "Choosing metrics, real-time vs daily data, drill-down, exports, avoiding vanity charts.",
  ),
  topic(
    "multilingual-web-apps",
    "web-and-mobile",
    S.web,
    ["Building multilingual web applications for European markets", "multilingual web application"],
    ["Večjezične spletne aplikacije za evropske trge", "večjezična spletna aplikacija"],
    "Translation workflow, formats (dates, currencies), SEO with hreflang, legal texts per market, content management.",
  ),
  topic(
    "european-accessibility-act",
    "web-and-mobile",
    S.web,
    [
      "European Accessibility Act: what it means for your website and app",
      "european accessibility act",
    ],
    [
      "Evropski akt o dostopnosti: kaj pomeni za vašo spletno stran in aplikacijo",
      "evropski akt o dostopnosti",
    ],
    "Who is covered, what is required in practice (WCAG basics), exemptions for microenterprises, practical first steps. Verify dates and national implementation.",
    { factCheck: true },
  ),
  topic(
    "hosting-business-apps",
    "web-and-mobile",
    S.consulting,
    [
      "Hosting a business application: cloud options explained",
      "cloud hosting for web applications",
    ],
    ["Gostovanje poslovne aplikacije: možnosti v oblaku", "gostovanje aplikacij v oblaku"],
    "Managed platforms vs virtual servers vs on-premise, EU regions, costs that grow, backups and monitoring.",
  ),
];

const mobileApps: BlogTopic[] = [
  topic(
    "native-vs-cross-platform",
    "web-and-mobile",
    S.mobile,
    ["Native, cross-platform or PWA: how to build a mobile app", "native vs cross platform app"],
    [
      "Nativna, večplatformna ali spletna aplikacija: kako razviti mobilno aplikacijo",
      "razvoj mobilne aplikacije",
    ],
    "Trade-offs in performance, device features, cost and maintenance; when each approach fits; neutral on frameworks.",
  ),
  topic(
    "mobile-app-process",
    "web-and-mobile",
    S.mobile,
    ["The mobile app development process, step by step", "mobile app development process"],
    ["Proces razvoja mobilne aplikacije po korakih", "proces razvoja mobilne aplikacije"],
    "Discovery, design, development, testing on devices, store release, post-launch; client involvement at each step.",
  ),
  topic(
    "app-store-publishing",
    "web-and-mobile",
    S.mobile,
    [
      "Publishing to the App Store and Google Play: what to prepare",
      "publish app to app store and google play",
    ],
    [
      "Objava aplikacije v App Store in Google Play: kaj pripraviti",
      "objava aplikacije v trgovini google play",
    ],
    "Developer accounts in the company's name, store listing, privacy declarations, review process, updates. Verify current store rules.",
    { factCheck: true },
  ),
  topic(
    "offline-first-apps",
    "web-and-mobile",
    S.mobile,
    ["Offline-first apps for field teams", "offline first mobile app"],
    [
      "Mobilne aplikacije, ki delujejo brez povezave, za terenske ekipe",
      "mobilna aplikacija brez internetne povezave",
    ],
    "Use cases (inspections, deliveries, service), sync and conflict handling explained simply, testing in real conditions.",
  ),
  topic(
    "push-notifications",
    "web-and-mobile",
    S.mobile,
    ["Push notifications people do not switch off", "push notification strategy"],
    ["Potisna obvestila, ki jih uporabniki ne izklopijo", "potisna obvestila v aplikaciji"],
    "Transactional vs marketing, permission timing, frequency, personalisation, consent.",
  ),
  topic(
    "employee-app",
    "web-and-mobile",
    S.mobile,
    ["Mobile apps for employees: replacing paper and chat groups", "employee app"],
    [
      "Mobilna aplikacija za zaposlene: namesto papirja in skupin v klepetalnicah",
      "aplikacija za zaposlene",
    ],
    "Shifts, tasks, checklists, announcements, documents; privacy of staff data; device policy (own phones).",
  ),
  topic(
    "loyalty-apps",
    "web-and-mobile",
    S.restaurants,
    ["Loyalty apps for restaurants and retail: what actually works", "loyalty app development"],
    [
      "Aplikacije zvestobe za restavracije in trgovine: kaj zares deluje",
      "aplikacija za zvestobo strank",
    ],
    "Points vs perks vs tiers, app vs wallet card vs web, integration with POS, data and GDPR.",
  ),
  topic(
    "mobile-app-maintenance",
    "web-and-mobile",
    S.maintenance,
    ["Keeping a mobile app alive: updates, OS changes and maintenance", "mobile app maintenance"],
    [
      "Vzdrževanje mobilne aplikacije: posodobitve in nove različice sistemov",
      "vzdrževanje mobilne aplikacije",
    ],
    "Yearly OS releases, store policy changes, dependency updates, crash monitoring, budgeting for maintenance.",
  ),
  topic(
    "mobile-app-analytics",
    "web-and-mobile",
    S.mobile,
    ["Mobile app analytics: what to measure after launch", "mobile app analytics"],
    ["Analitika mobilnih aplikacij: kaj meriti po zagonu", "analitika mobilne aplikacije"],
    "Activation, retention, funnels, crashes, events plan, privacy-friendly analytics and consent.",
  ),
  topic(
    "in-app-payments",
    "web-and-mobile",
    S.mobile,
    ["Payments in mobile apps: in-app purchases vs payment providers", "in app payments"],
    [
      "Plačila v mobilnih aplikacijah: nakupi v aplikaciji ali plačilni ponudniki",
      "plačila v mobilni aplikaciji",
    ],
    "When store billing is mandatory and when card payments are allowed, fees in general terms, user experience. Verify current store rules and fees.",
    { factCheck: true },
  ),
  topic(
    "validating-app-ideas",
    "web-and-mobile",
    S.mobile,
    ["Validating a mobile app idea before you build it", "validate app idea"],
    ["Preverjanje ideje za mobilno aplikacijo pred razvojem", "preverjanje ideje za aplikacijo"],
    "Problem interviews, landing page tests, prototypes, competitor review, deciding to stop or continue.",
  ),
];

const automation: BlogTopic[] = [
  topic(
    "business-process-automation",
    "automation-and-ai",
    S.automation,
    ["Business process automation for SMEs: where to start", "business process automation"],
    [
      "Avtomatizacija poslovnih procesov za mala in srednja podjetja: kje začeti",
      "avtomatizacija poslovnih procesov",
    ],
    "Mapping processes, finding repetitive steps, quick wins vs larger projects, measuring time saved.",
  ),
  topic(
    "system-integration",
    "automation-and-ai",
    S.automation,
    ["Connecting your systems: ERP, accounting, webshop and APIs", "system integration"],
    [
      "Povezovanje poslovnih sistemov: ERP, računovodstvo, spletna trgovina in API-ji",
      "povezovanje poslovnih sistemov",
    ],
    "Integration patterns (direct API, middleware, files), data ownership, error handling and monitoring, typical SME integrations.",
  ),
  topic(
    "apis-explained",
    "automation-and-ai",
    S.automation,
    ["APIs explained for business owners", "what is an api"],
    ["Kaj je API: razlaga za podjetnike", "kaj je api"],
    "Analogy-free clear explanation, what an API enables, questions to ask vendors about their API, limits and costs.",
  ),
  topic(
    "invoice-automation",
    "automation-and-ai",
    S.automation,
    ["Automating invoicing and payment reminders", "invoice automation"],
    ["Avtomatizacija izdajanja računov in opominov", "avtomatizacija računov"],
    "From order to invoice, recurring billing, reminders, reconciliation with bank statements, integration with accounting.",
  ),
  topic(
    "document-processing",
    "automation-and-ai",
    S.automation,
    [
      "Automating document processing: from PDFs to structured data",
      "document processing automation",
    ],
    [
      "Avtomatska obdelava dokumentov: od PDF-jev do strukturiranih podatkov",
      "avtomatska obdelava dokumentov",
    ],
    "Templates vs OCR vs AI extraction, validation steps, human review, archiving.",
  ),
  topic(
    "no-code-vs-custom",
    "automation-and-ai",
    S.automation,
    ["No-code tools vs custom automation: where the limits are", "no code vs custom development"],
    [
      "Orodja brez kode ali avtomatizacija po meri: kje so meje",
      "orodja brez programiranja no-code",
    ],
    "What no-code does well, where it breaks (complex logic, volume, cost per task, ownership), hybrid setups.",
  ),
  topic(
    "automated-reporting",
    "automation-and-ai",
    S.automation,
    ["Automated reporting: stop building the same spreadsheet every month", "automated reporting"],
    ["Avtomatizirana poročila: konec ročnega sestavljanja preglednic", "avtomatizirana poročila"],
    "Data sources, single source of truth, scheduled reports vs dashboards, data quality.",
  ),
  topic(
    "inventory-automation",
    "automation-and-ai",
    S.automation,
    ["Inventory tracking automation for small businesses", "inventory management automation"],
    ["Avtomatizacija vodenja zalog za mala podjetja", "vodenje zalog programska oprema"],
    "Stock movements, barcodes, reorder points, integration with sales and accounting, stocktaking.",
  ),
  topic(
    "approval-workflows",
    "automation-and-ai",
    S.automation,
    [
      "Digital approval workflows: purchase orders, leave and expenses",
      "approval workflow software",
    ],
    ["Digitalni postopki odobritev: naročilnice, dopusti in stroški", "digitalne odobritve"],
    "Designing rules, delegation, audit trail, mobile approvals, avoiding bottlenecks.",
  ),
  topic(
    "data-migration",
    "automation-and-ai",
    S.automation,
    ["Data migration: moving to a new system without losing data", "data migration"],
    ["Migracija podatkov: prehod na nov sistem brez izgube podatkov", "migracija podatkov"],
    "Inventory of data, cleaning, mapping, test migrations, cut-over plan, validation and rollback.",
  ),
  topic(
    "crm-integration",
    "automation-and-ai",
    S.automation,
    ["Getting real value from your CRM through integrations", "crm integration"],
    ["Več koristi od CRM sistema s povezavami", "povezovanje crm sistema"],
    "Connecting email, website forms, invoicing and support; avoiding duplicate data; ownership of customer data.",
  ),
  topic(
    "what-to-automate-first",
    "automation-and-ai",
    S.automation,
    ["Which processes to automate first: a simple scoring method", "which processes to automate"],
    [
      "Katere procese avtomatizirati najprej: preprosta metoda ocenjevanja",
      "kateri procesi za avtomatizacijo",
    ],
    "Scoring by frequency, time, error cost and complexity; a worked example with clearly hypothetical numbers.",
  ),
];

const ai: BlogTopic[] = [
  topic(
    "ai-in-business-software",
    "automation-and-ai",
    S.automation,
    ["Adding AI to business software: use cases, costs and risks", "ai integration for business"],
    [
      "Umetna inteligenca v poslovni programski opremi: primeri, stroški in tveganja",
      "umetna inteligenca v podjetju",
    ],
    "Realistic use cases (summaries, classification, extraction, assistants), where AI is unreliable, human review, cost drivers.",
  ),
  topic(
    "ai-customer-support",
    "automation-and-ai",
    S.automation,
    [
      "AI assistants for customer support: what to automate and what not",
      "ai customer support chatbot",
    ],
    [
      "UI asistenti za podporo strankam: kaj avtomatizirati in česa ne",
      "chatbot za podporo strankam",
    ],
    "Answering from your own knowledge base, handover to humans, tone, measuring quality, transparency to customers.",
  ),
  topic(
    "ai-company-knowledge",
    "automation-and-ai",
    S.automation,
    ["Making company documents searchable with AI", "ai knowledge base"],
    ["Iskanje po dokumentih podjetja z umetno inteligenco", "baza znanja z umetno inteligenco"],
    "Retrieval-based assistants explained simply, permissions, keeping content current, citing sources.",
  ),
  topic(
    "ai-data-privacy",
    "automation-and-ai",
    S.consulting,
    ["Using AI with company data: privacy, GDPR and security", "ai and gdpr"],
    [
      "Umetna inteligenca in podatki podjetja: zasebnost, GDPR in varnost",
      "umetna inteligenca in gdpr",
    ],
    "Data processing terms of AI providers, personal data minimisation, EU processing, internal usage policy.",
    { factCheck: true },
  ),
  topic(
    "eu-ai-act",
    "automation-and-ai",
    S.consulting,
    ["The EU AI Act for businesses that use AI tools", "eu ai act for businesses"],
    [
      "Akt EU o umetni inteligenci za podjetja, ki uporabljajo orodja UI",
      "akt o umetni inteligenci",
    ],
    "Risk categories in plain words, obligations for deployers vs providers, transparency duties, timeline. Verify dates.",
    { factCheck: true },
  ),
  topic(
    "ai-data-extraction",
    "automation-and-ai",
    S.automation,
    ["AI for invoices, orders and forms: extracting data automatically", "ai data extraction"],
    [
      "UI za račune, naročila in obrazce: samodejno izločanje podatkov",
      "izločanje podatkov iz dokumentov z ui",
    ],
    "Accuracy expectations, validation rules, human-in-the-loop, integration into accounting or ERP.",
  ),
  topic(
    "ai-pilot-project",
    "automation-and-ai",
    S.consulting,
    ["Running an AI pilot: how to test before you invest", "ai pilot project"],
    [
      "Pilotni projekt z umetno inteligenco: preizkus pred naložbo",
      "pilotni projekt umetna inteligenca",
    ],
    "Choosing one use case, success criteria, evaluation set, time box, deciding to scale or stop.",
  ),
  topic(
    "ai-or-rules",
    "automation-and-ai",
    S.automation,
    ["AI or simple rules? Choosing the right tool for automation", "when to use ai in automation"],
    [
      "Umetna inteligenca ali preprosta pravila: izbira pravega orodja za avtomatizacijo",
      "kdaj uporabiti umetno inteligenco",
    ],
    "Deterministic rules vs probabilistic models, cost, explainability, combining both.",
  ),
  topic(
    "demand-forecasting",
    "automation-and-ai",
    S.restaurants,
    [
      "Demand forecasting for restaurants and shops with data and AI",
      "demand forecasting for restaurants",
    ],
    [
      "Napovedovanje povpraševanja v restavracijah in trgovinah s podatki in UI",
      "napovedovanje povpraševanja",
    ],
    "Data needed (sales history, weather, events), simple methods first, using forecasts for purchasing and staffing.",
  ),
  topic(
    "ai-search-visibility",
    "automation-and-ai",
    S.web,
    ["How AI search tools find and recommend businesses", "ai search visibility"],
    [
      "Kako iskalniki z umetno inteligenco najdejo in priporočajo podjetja",
      "vidnost v ai iskalnikih",
    ],
    "How assistants with web search pick sources, structured data, clear factual pages, consistent business information, third-party mentions. No guarantees.",
    { factCheck: true },
  ),
  topic(
    "ai-running-costs",
    "automation-and-ai",
    S.automation,
    ["What it costs to run AI features in your software", "cost of ai features"],
    [
      "Koliko stane delovanje funkcij umetne inteligence v programski opremi",
      "stroški umetne inteligence",
    ],
    "Usage-based pricing explained, what drives cost (volume, length, model choice), caching and limits, budgeting. No specific prices.",
    { factCheck: true },
  ),
];

const hospitality: BlogTopic[] = [
  topic(
    "restaurant-online-ordering",
    "hospitality-tech",
    S.restaurants,
    [
      "Restaurant online ordering: your own system vs delivery platforms",
      "restaurant online ordering system",
    ],
    [
      "Spletno naročanje za restavracije: lasten sistem ali dostavne platforme",
      "spletno naročanje hrane za restavracije",
    ],
    "Commission vs ownership trade-off in general terms, customer data, marketing reach, combining both, integration with kitchen and POS.",
  ),
  topic(
    "hospitality-shift-scheduling",
    "hospitality-tech",
    S.fixmanhr,
    ["Shift scheduling software for hospitality teams", "restaurant staff scheduling software"],
    [
      "Programska oprema za razporejanje izmen v gostinstvu",
      "razporejanje zaposlenih v gostinstvu",
    ],
    "Split shifts, swaps, availability, labour rules, communicating rotas; mention FixmanHR as FIXMAN's own product without invented results.",
  ),
  topic(
    "digitalising-hospitality",
    "hospitality-tech",
    S.hospitality,
    [
      "Digitalising a restaurant or hotel: a practical roadmap",
      "hospitality digital transformation",
    ],
    [
      "Digitalizacija gostinstva: praktičen načrt za restavracije in hotele",
      "digitalizacija gostinstva",
    ],
    "Order of steps (operations, staff, guests, data), quick wins, integration, avoiding too many disconnected tools.",
  ),
  topic(
    "food-waste-technology",
    "hospitality-tech",
    S.foodnesi,
    [
      "Reducing food waste with technology: options for restaurants and shops",
      "food waste reduction app",
    ],
    [
      "Manj zavržene hrane s tehnologijo: možnosti za restavracije in trgovine",
      "zmanjševanje zavržene hrane",
    ],
    "Tracking waste, better forecasting, selling surplus through apps; mention Foodnesi as FIXMAN's project without invented results.",
  ),
  topic(
    "qr-menu-ordering",
    "hospitality-tech",
    S.restaurants,
    ["QR menus and table ordering: benefits and pitfalls", "qr code menu ordering"],
    ["QR meniji in naročanje pri mizi: prednosti in pasti", "qr meni za restavracije"],
    "Guest experience, staff workflow, payments at the table, accessibility, when traditional service is better.",
  ),
  topic(
    "hotel-guest-apps",
    "hospitality-tech",
    S.hospitality,
    ["Guest apps for hotels: what guests actually use", "hotel guest app"],
    ["Aplikacije za hotelske goste: kaj gostje zares uporabljajo", "aplikacija za hotelske goste"],
    "Web app vs native, check-in, requests, upselling, integration with PMS, adoption.",
  ),
  topic(
    "restaurant-pos-integration",
    "hospitality-tech",
    S.restaurants,
    ["Connecting POS, ordering and accounting in a restaurant", "restaurant pos integration"],
    [
      "Povezovanje blagajne, naročil in računovodstva v restavraciji",
      "povezava blagajne in računovodstva",
    ],
    "Data flows, menus in one place, end-of-day reports, open APIs of POS vendors, what to ask before buying a POS.",
  ),
  topic(
    "kitchen-display-systems",
    "hospitality-tech",
    S.restaurants,
    ["Kitchen display systems: from paper tickets to screens", "kitchen display system"],
    ["Kuhinjski zasloni: od papirnatih listkov do zaslonov", "kuhinjski zaslon za naročila"],
    "Routing to stations, timing, order sources, hardware in hot environments, staff training.",
  ),
  topic(
    "multi-location-management",
    "hospitality-tech",
    S.restaurants,
    [
      "Managing several restaurant locations with one system",
      "multi location restaurant management",
    ],
    ["Upravljanje več restavracij z enim sistemom", "upravljanje več poslovalnic"],
    "Central menus and prices, location reporting, staff across sites, permissions, standard procedures.",
  ),
  topic(
    "reservations-no-shows",
    "hospitality-tech",
    S.restaurants,
    ["Table reservations and no-shows: what software can fix", "restaurant reservation system"],
    [
      "Rezervacije miz in gostje, ki ne pridejo: kaj lahko reši programska oprema",
      "rezervacija mize v restavraciji",
    ],
    "Reminders, deposits, waitlists, overbooking rules, guest data and consent.",
  ),
  topic(
    "digital-haccp",
    "hospitality-tech",
    S.restaurants,
    ["Digital HACCP records and checklists in commercial kitchens", "digital haccp"],
    ["Digitalne HACCP evidence in kontrolni seznami v kuhinji", "haccp evidence"],
    "Temperature logs, cleaning checklists, sensors, inspections, keeping records accessible. Verify regulatory statements.",
    { factCheck: true },
  ),
  topic(
    "catering-software",
    "hospitality-tech",
    S.hospitality,
    [
      "Software for catering businesses: orders, events and logistics",
      "catering management software",
    ],
    [
      "Programska oprema za catering: naročila, dogodki in logistika",
      "programska oprema za catering",
    ],
    "Quotes, menus per event, ingredient planning, staffing, delivery, invoicing.",
  ),
  topic(
    "hotel-pms-integration",
    "hospitality-tech",
    S.hospitality,
    ["Integrating with hotel PMS and channel managers", "hotel pms integration"],
    ["Povezovanje s hotelskim PMS in upravitelji kanalov", "integracija hotelskega pms"],
    "What PMS and channel managers do, typical integration points, vendor APIs and limits, testing.",
  ),
];

const workforce: BlogTopic[] = [
  topic(
    "hr-software-small-business",
    "custom-software",
    S.fixmanhr,
    ["HR software for small businesses: what you really need", "hr software for small business"],
    [
      "Kadrovska programska oprema za mala podjetja: kaj zares potrebujete",
      "kadrovska programska oprema",
    ],
    "Core records, time, leave, documents, payroll export; generic vs industry-specific tools; mention FixmanHR neutrally.",
  ),
  topic(
    "working-time-records",
    "custom-software",
    S.fixmanhr,
    ["Digital working time records for teams", "employee time tracking"],
    ["Digitalna evidenca delovnega časa za ekipe", "evidenca delovnega časa"],
    "Why records are needed, methods (terminals, mobile, web), accuracy and trust, employee privacy. Verify Slovenian legal requirements.",
    { factCheck: true },
  ),
  topic(
    "leave-management",
    "custom-software",
    S.fixmanhr,
    ["Leave and absence management without spreadsheets", "leave management software"],
    ["Vodenje dopustov in odsotnosti brez preglednic", "evidenca dopustov"],
    "Requests and approvals, balances, team calendars, sick leave records, integration with scheduling and payroll.",
  ),
  topic(
    "overtime-tracking",
    "custom-software",
    S.fixmanhr,
    ["Tracking overtime fairly and transparently", "overtime tracking"],
    ["Pošteno in pregledno spremljanje nadur", "evidenca nadur"],
    "Defining overtime rules in the system, approvals, transparency for staff, monthly closing. Verify legal limits.",
    { factCheck: true },
  ),
  topic(
    "employee-onboarding",
    "custom-software",
    S.fixmanhr,
    ["Digital onboarding for frontline teams", "employee onboarding software"],
    ["Digitalno uvajanje novih zaposlenih v operativnih ekipah", "uvajanje novih zaposlenih"],
    "Documents, training checklists, mentors, first-week schedule, measuring onboarding completion.",
  ),
  topic(
    "part-time-student-staff",
    "hospitality-tech",
    S.fixmanhr,
    ["Managing student and part-time staff in hospitality", "managing part time staff"],
    [
      "Študentsko delo in krajši delovni čas v gostinstvu: kako to obvladati",
      "študentsko delo v gostinstvu",
    ],
    "Availability, short-notice changes, hour limits, records, fair distribution of shifts. Verify rules on student work.",
    { factCheck: true },
  ),
  topic(
    "payroll-preparation",
    "custom-software",
    S.fixmanhr,
    ["Preparing payroll data: from shifts to payslips", "payroll preparation"],
    [
      "Priprava podatkov za obračun plač: od izmen do plačilnih list",
      "priprava podatkov za obračun plač",
    ],
    "Collecting hours, allowances, leave and overtime; checks before export; working with an accountant or payroll provider.",
  ),
  topic(
    "staff-communication",
    "hospitality-tech",
    S.fixmanhr,
    ["Replacing chat groups with proper staff communication", "staff communication app"],
    ["Komunikacija z zaposlenimi brez skupin v klepetalnicah", "komunikacija z zaposlenimi"],
    "Problems with private chat apps (privacy, lost information, after-hours messages), structured alternatives.",
  ),
  topic(
    "labour-cost-control",
    "hospitality-tech",
    S.fixmanhr,
    ["Controlling labour costs with better scheduling data", "labour cost control restaurant"],
    ["Nadzor stroškov dela z boljšimi podatki o razporedih", "stroški dela v gostinstvu"],
    "Labour cost as share of sales, matching rotas to demand, reports managers need, avoiding understaffing.",
  ),
];

const compliance: BlogTopic[] = [
  topic(
    "gdpr-in-custom-software",
    "custom-software",
    S.custom,
    ["GDPR in custom software: what to build in from day one", "gdpr software development"],
    ["GDPR v programski opremi po meri: kaj vgraditi od prvega dne", "gdpr in programska oprema"],
    "Privacy by design, data minimisation, access rights, deletion and export, logging, processors. Verify legal statements.",
    { factCheck: true },
  ),
  topic(
    "data-processing-agreement",
    "custom-software",
    S.consulting,
    ["Data processing agreements with software vendors explained", "data processing agreement"],
    [
      "Pogodba o obdelavi osebnih podatkov s ponudniki programske opreme",
      "pogodba o obdelavi osebnih podatkov",
    ],
    "When you need one, typical contents, sub-processors, international transfers, what to check.",
    { factCheck: true },
  ),
  topic(
    "backups-disaster-recovery",
    "custom-software",
    S.custom,
    ["Backups and disaster recovery for business applications", "backup and disaster recovery"],
    ["Varnostne kopije in obnova po nesreči za poslovne aplikacije", "varnostne kopije podatkov"],
    "RPO and RTO in plain words, the 3-2-1 idea, testing restores, who is responsible, ransomware considerations.",
  ),
  topic(
    "roles-and-permissions",
    "custom-software",
    S.custom,
    ["User roles and permissions: designing access control", "role based access control"],
    ["Uporabniške vloge in pravice dostopa v poslovnih aplikacijah", "pravice dostopa uporabnikov"],
    "Least privilege, role design from real job functions, approvals, audit logs, offboarding.",
  ),
  topic(
    "nis2-directive",
    "custom-software",
    S.consulting,
    ["NIS2 for software suppliers and their clients", "nis2 directive"],
    ["Direktiva NIS2 za dobavitelje programske opreme in njihove naročnike", "direktiva nis2"],
    "Who is in scope, supply chain security expectations, what clients may ask of suppliers. Verify Slovenian transposition status.",
    { factCheck: true },
  ),
  topic(
    "authentication-security",
    "custom-software",
    S.custom,
    [
      "Passwords, two-factor authentication and single sign-on for business apps",
      "two factor authentication",
    ],
    [
      "Gesla, dvostopenjska prijava in enotna prijava v poslovnih aplikacijah",
      "dvostopenjska avtentikacija",
    ],
    "Password rules that help, 2FA options, SSO with company accounts, account recovery, rollout to staff.",
  ),
  topic(
    "software-security-review",
    "custom-software",
    S.consulting,
    ["What a software security review covers", "software security audit"],
    ["Kaj vključuje varnostni pregled programske opreme", "varnostni pregled aplikacije"],
    "Code review, dependency check, configuration, penetration testing, reporting and fixing; how often.",
  ),
  topic(
    "data-retention",
    "custom-software",
    S.consulting,
    ["Data retention: how long to keep personal data in your systems", "data retention policy"],
    ["Hramba osebnih podatkov: kako dolgo jih hraniti v sistemih", "rok hrambe osebnih podatkov"],
    "Retention schedules, legal minimums vs maximums, automatic deletion, backups. Verify legal periods.",
    { factCheck: true },
  ),
  topic(
    "cookie-consent",
    "web-and-mobile",
    S.web,
    ["Cookie consent done right on business websites", "cookie consent"],
    ["Soglasje za piškotke na poslovnih spletnih straneh", "soglasje za piškotke"],
    "Essential vs non-essential cookies, consent before tracking, Google Consent Mode, design without dark patterns. Verify rules.",
    { factCheck: true },
  ),
  topic(
    "eu-data-residency",
    "custom-software",
    S.consulting,
    ["Keeping data in the EU: hosting and vendor choices", "eu data residency"],
    ["Hramba podatkov v EU: izbira gostovanja in ponudnikov", "hramba podatkov v eu"],
    "Why it matters, EU regions of cloud providers, transfers outside the EU, vendor questionnaire.",
    { factCheck: true },
  ),
];

const slovenia: BlogTopic[] = [
  topic(
    "e-invoicing-slovenia",
    "automation-and-ai",
    S.automation,
    ["E-invoicing in Slovenia: what your business software must support", "e-invoicing slovenia"],
    ["E-računi v Sloveniji: kaj mora podpirati vaša poslovna programska oprema", "e-računi"],
    "Current and upcoming obligations for B2G and B2B, formats and exchange networks, preparing systems. Verify all dates and rules.",
    { factCheck: true },
  ),
  topic(
    "fiscal-verification-invoices",
    "automation-and-ai",
    S.automation,
    [
      "Fiscal verification of invoices in Slovenia: a guide for software buyers",
      "fiscal verification slovenia",
    ],
    [
      "Davčno potrjevanje računov: kaj morate vedeti pri izbiri programske opreme",
      "davčno potrjevanje računov",
    ],
    "Who must verify cash invoices, how integration with FURS works in principle, certificates, offline cases. Verify current rules.",
    { factCheck: true },
  ),
  topic(
    "digitalisation-funding",
    "custom-software",
    S.consulting,
    [
      "Funding digitalisation in Slovenia: grants and vouchers for SMEs",
      "digitalization grants slovenia",
    ],
    [
      "Spodbude za digitalizacijo malih in srednjih podjetij v Sloveniji",
      "spodbude za digitalizacijo",
    ],
    "Types of public support (vouchers, calls), typical eligible costs, preparing a project. Point to official sources; verify current calls.",
    { factCheck: true },
  ),
  topic(
    "software-development-maribor",
    "custom-software",
    S.custom,
    null,
    [
      "Razvoj programske opreme v Mariboru: kako izbrati lokalnega partnerja",
      "razvoj programske opreme maribor",
    ],
    "For companies in Maribor and Štajerska: benefits of a local partner (meetings, knowledge of local business), what to check; FIXMAN is based in Maribor. Avoid thin local-SEO content.",
  ),
  topic(
    "business-register-data",
    "automation-and-ai",
    S.automation,
    [
      "Using Slovenian business register data in your applications",
      "slovenian business register api",
    ],
    ["Uporaba podatkov poslovnega registra v aplikacijah", "podatki ajpes v aplikaciji"],
    "What public company data is available, typical uses (customer onboarding, validation), terms of use. Verify available services.",
    { factCheck: true },
  ),
  topic(
    "bank-integrations",
    "automation-and-ai",
    S.automation,
    ["Connecting business software to banks: payments and statements", "bank api integration"],
    [
      "Povezovanje poslovne programske opreme z bankami: plačila in izpiski",
      "povezava z banko api",
    ],
    "Open banking basics, statement import, payment initiation, security, what banks offer to SMEs. Verify current options.",
    { factCheck: true },
  ),
  topic(
    "localising-for-slovenia",
    "web-and-mobile",
    S.web,
    ["Localising software for the Slovenian market", "software localization slovenia"],
    ["Prilagoditev programske opreme za slovenski trg", "lokalizacija programske opreme"],
    "Language quality, dual forms and grammar in UI texts, formats, legal texts, local integrations and expectations.",
  ),
  topic(
    "public-procurement-software",
    "working-with-developers",
    S.consulting,
    [
      "Software projects in public procurement: what buyers and suppliers should know",
      "public procurement software development",
    ],
    [
      "Javna naročila za razvoj programske opreme: kaj morajo vedeti naročniki in ponudniki",
      "javna naročila programska oprema",
    ],
    "Writing specifications that allow good solutions, evaluation criteria beyond price, ownership of code, agile in tenders. Verify legal statements.",
    { factCheck: true },
  ),
];

const product: BlogTopic[] = [
  topic(
    "user-research",
    "web-and-mobile",
    S.consulting,
    ["Talking to users before you build: a practical guide", "user research for software"],
    ["Pogovori z uporabniki pred razvojem: praktičen vodnik", "raziskava uporabnikov"],
    "Who to talk to, interview questions that avoid leading, observing work, turning notes into requirements.",
  ),
  topic(
    "clickable-prototypes",
    "web-and-mobile",
    S.web,
    ["Clickable prototypes: testing ideas before writing code", "clickable prototype"],
    ["Klikljivi prototipi: preizkus idej pred programiranjem", "prototip aplikacije"],
    "Fidelity levels, what to test, recruiting testers, how prototypes improve estimates.",
  ),
  topic(
    "feature-prioritisation",
    "web-and-mobile",
    S.consulting,
    ["How to prioritise features when everything feels important", "feature prioritization"],
    [
      "Kako določiti prioritete funkcionalnosti, ko se zdi vse pomembno",
      "prioritete funkcionalnosti",
    ],
    "Value vs effort, MoSCoW, cost of delay in plain words, saying no, revisiting priorities.",
  ),
  topic(
    "product-roadmap",
    "web-and-mobile",
    S.consulting,
    ["A product roadmap for your software: planning the next 12 months", "product roadmap"],
    ["Razvojni načrt izdelka: načrtovanje naslednjih 12 mesecev", "razvojni načrt izdelka"],
    "Outcome-based roadmaps, now-next-later, aligning budget, communicating with stakeholders.",
  ),
  topic(
    "go-live-checklist",
    "custom-software",
    S.custom,
    ["Launching new software: a go-live checklist", "software go live checklist"],
    ["Zagon nove programske opreme: kontrolni seznam", "zagon programske opreme"],
    "Data, training, support plan, monitoring, rollback, communication, first-week review.",
  ),
  topic(
    "software-adoption",
    "custom-software",
    S.consulting,
    ["Getting your team to actually use the new system", "software adoption"],
    ["Kako doseči, da ekipa zares uporablja nov sistem", "uvedba nove programske opreme"],
    "Involving users early, champions, training formats, removing old workarounds, measuring usage.",
  ),
  topic(
    "software-kpis",
    "custom-software",
    S.consulting,
    ["Measuring whether your software works: KPIs after launch", "software kpis"],
    [
      "Ali programska oprema deluje? Kazalniki uspešnosti po uvedbi",
      "kazalniki uspešnosti programske opreme",
    ],
    "Business vs usage vs technical metrics, baselines before launch, review rhythm.",
  ),
  topic(
    "agile-for-clients",
    "working-with-developers",
    S.consulting,
    [
      "Agile development explained for non-technical clients",
      "agile software development explained",
    ],
    ["Agilni razvoj programske opreme za netehnične naročnike", "agilni razvoj"],
    "Sprints, backlog, demos, what the client does, budget control in agile, common misunderstandings.",
  ),
  topic(
    "design-systems",
    "web-and-mobile",
    S.web,
    ["Why a design system makes software cheaper to grow", "design system"],
    ["Zakaj oblikovalski sistem poceni nadaljnji razvoj programske opreme", "oblikovalski sistem"],
    "Components, consistency, speed of new features, accessibility, when it is overkill.",
  ),
  topic(
    "in-app-feedback",
    "web-and-mobile",
    S.web,
    ["Collecting user feedback inside your application", "in app user feedback"],
    ["Zbiranje povratnih informacij uporabnikov v aplikaciji", "povratne informacije uporabnikov"],
    "Feedback widgets, surveys, support tickets, analytics; closing the loop with users.",
  ),
];

const costs: BlogTopic[] = [
  topic(
    "software-project-budget",
    "custom-software",
    S.consulting,
    ["How to set a budget for a software project", "software project budget"],
    ["Kako določiti proračun za razvoj programske opreme", "proračun za razvoj programske opreme"],
    "Top-down vs bottom-up budgeting, contingency, phased budgets, what to include beyond development. No specific prices.",
  ),
  topic(
    "web-app-cost",
    "web-and-mobile",
    S.web,
    ["How much does a web application cost?", "web application development cost"],
    ["Koliko stane razvoj spletne aplikacije?", "cena spletne aplikacije"],
    "Cost drivers and FIXMAN's indicative ranges by size.",
    { requires: "FIXMAN's indicative price ranges for web applications" },
  ),
  topic(
    "mobile-app-cost",
    "web-and-mobile",
    S.mobile,
    ["How much does a mobile app cost?", "mobile app development cost"],
    ["Koliko stane razvoj mobilne aplikacije?", "cena mobilne aplikacije"],
    "Cost drivers and FIXMAN's indicative ranges by size.",
    { requires: "FIXMAN's indicative price ranges for mobile apps" },
  ),
  topic(
    "hidden-software-costs",
    "custom-software",
    S.consulting,
    ["Hidden costs in software projects and how to avoid them", "hidden software costs"],
    [
      "Skriti stroški pri razvoju programske opreme in kako se jim izogniti",
      "skriti stroški razvoja programske opreme",
    ],
    "Costs that surprise clients during the project itself (third-party services, data migration, training, scope changes, environments) and how to surface them before signing. Do not repeat the long-term total cost of ownership article.",
  ),
  topic(
    "phased-delivery",
    "custom-software",
    S.custom,
    ["Phased delivery: spreading a software investment over time", "phased software development"],
    [
      "Postopna izvedba: kako investicijo v programsko opremo razporediti skozi čas",
      "postopen razvoj programske opreme",
    ],
    "Releases that deliver value early, planning phases, budgeting per phase, avoiding rework.",
  ),
  topic(
    "software-business-case",
    "custom-software",
    S.consulting,
    ["Writing a business case for a software project", "software business case"],
    ["Poslovni primer za naložbo v programsko opremo", "poslovni primer za investicijo"],
    "Structure (problem, options, costs, benefits, risks), presenting to management, a template outline. Not a repeat of the ROI article: focus on the document.",
  ),
];

// Commercial-intent clusters: people looking for someone to build, fix or promote
// their website or app. They come first in the rotation.

const websites: BlogTopic[] = [
  topic(
    "website-price-factors",
    "web-and-mobile",
    S.website,
    ["How much does a business website cost, and what drives the price?", "business website cost"],
    [
      "Koliko stane izdelava spletne strani in od česa je odvisna cena?",
      "cena izdelave spletne strani",
    ],
    "Price drivers (pages, languages, content, design, features, CMS, maintenance), cheap vs custom trade-offs, how to compare quotes line by line. No prices unless supplied in facts.",
  ),
  topic(
    "website-redesign-seo",
    "web-and-mobile",
    S.website,
    ["Redesigning your website without losing Google rankings", "website redesign seo"],
    ["Prenova spletne strani brez izgube uvrstitev na Googlu", "prenova spletne strani"],
    "Pre-launch inventory of ranking pages, URL mapping and 301 redirects, keeping content, Search Console after launch, common mistakes that drop traffic.",
  ),
  topic(
    "website-project-brief",
    "web-and-mobile",
    S.website,
    ["What to prepare before you order a new website", "website project brief"],
    ["Kaj pripraviti pred naročilom nove spletne strani", "priprava na izdelavo spletne strani"],
    "Goals, target customers, searches to appear for, content and photos, examples you like, domain and hosting access, who approves. Include a short checklist.",
  ),
  topic(
    "wordpress-vs-custom-website",
    "web-and-mobile",
    S.website,
    [
      "WordPress or a custom-built website: which fits your business?",
      "wordpress vs custom website",
    ],
    [
      "WordPress ali spletna stran po meri: kaj je bolje za podjetje?",
      "wordpress ali spletna stran po meri",
    ],
    "Neutral comparison: cost, plugins and updates, security, speed, editing, ownership, when WordPress is the right answer and when custom is.",
  ),
  topic(
    "landing-page-enquiries",
    "web-and-mobile",
    S.website,
    ["Landing pages that turn visitors into enquiries", "landing page that converts"],
    ["Pristajalna stran, ki obiskovalce spremeni v povpraševanja", "pristajalna stran"],
    "One goal per page, headline and offer, proof without invented numbers, form design, speed, measuring results, connecting to ads and SEO.",
  ),
];

const maintenanceRescue: BlogTopic[] = [
  topic(
    "taking-over-software-project",
    "working-with-developers",
    S.maintenance,
    [
      "Taking over a software project from another developer: how it works",
      "taking over a software project",
    ],
    ["Prevzem projekta od drugega razvijalca: kako poteka", "prevzem programske kode"],
    "What access to collect (code, servers, domains, store accounts), technical review, risks of a handover, documentation, first 30 days, protecting yourself contractually.",
  ),
  topic(
    "broken-app-no-developer",
    "working-with-developers",
    S.maintenance,
    ["Your app stopped working and the developer is gone: what to do", "fix a broken app"],
    ["Aplikacija ne deluje, razvijalca pa ni več: kaj storiti?", "popravilo aplikacije"],
    "Immediate steps (do not panic-change things, secure access, back up), finding the cause, choosing a new team, avoiding the same situation again.",
  ),
  topic(
    "app-maintenance-cost",
    "working-with-developers",
    S.maintenance,
    ["What does it cost to maintain an app each year?", "app maintenance cost"],
    ["Koliko stane vzdrževanje aplikacije na leto?", "stroški vzdrževanja aplikacije"],
    "Cost drivers (hosting, third-party services, updates, store fees, monitoring, small changes), fixed monthly hours vs ad hoc, budgeting. No prices unless supplied in facts.",
    { factCheck: true },
  ),
  topic(
    "repair-or-rebuild-app",
    "working-with-developers",
    S.maintenance,
    [
      "Repair or rebuild? Deciding what to do with a problematic application",
      "repair or rebuild software",
    ],
    [
      "Popraviti ali razviti na novo? Odločitev pri problematični aplikaciji",
      "popraviti ali razviti aplikacijo na novo",
    ],
    "Signals for each option from the business side (cost of bugs, speed of change, security), partial rebuilds, how to get an honest assessment. Different from legacy-modernisation: focus on recent apps with quality problems, not old systems.",
  ),
];

const seoUx: BlogTopic[] = [
  topic(
    "appear-in-ai-answers",
    "web-and-mobile",
    S.seo,
    ["How to make your company appear in ChatGPT and Gemini answers", "appear in chatgpt answers"],
    ["Kako se podjetje prikaže v odgovorih ChatGPT in Gemini", "optimizacija za chatgpt"],
    "How AI assistants find and cite sources (search-backed answers), clear question-and-answer content, consistent company data, structured data, Bing indexing, being mentioned elsewhere. No guarantees; verify any claim about how a specific product works.",
    { factCheck: true },
  ),
  topic(
    "google-business-profile",
    "web-and-mobile",
    S.seo,
    [
      "Google Business Profile: how to show up on the map for local searches",
      "google business profile setup",
    ],
    [
      "Google Business profil: kako se prikazati na zemljevidu pri lokalnih iskanjih",
      "google business profil",
    ],
    "Setup and verification, categories, services, photos, reviews and replies, consistent name, address and phone, connecting to the website. Verify current Google rules.",
    { factCheck: true },
  ),
  topic(
    "technical-seo-checklist",
    "web-and-mobile",
    S.seo,
    ["Technical SEO checklist for a company website", "technical seo checklist"],
    ["Tehnični SEO: kontrolni seznam za spletno stran podjetja", "tehnični seo"],
    "Indexing, sitemap and robots, titles and descriptions, headings, internal links, redirects, structured data, mobile and Core Web Vitals, hreflang; what owners can check themselves in Search Console.",
  ),
  topic(
    "choosing-seo-provider",
    "working-with-developers",
    S.seo,
    ["Choosing an SEO provider: promises that should worry you", "choosing an seo agency"],
    ["Kako izbrati SEO izvajalca: obljube, ki bi vas morale skrbeti", "izbira seo agencije"],
    "Red flags (guaranteed first place, bought links, secret methods), what good reporting looks like, technical vs content work, realistic timelines.",
  ),
  topic(
    "ux-audit",
    "web-and-mobile",
    S.uiux,
    ["UX audit: finding where users give up in your app or website", "ux audit"],
    [
      "UX pregled: kje uporabniki odnehajo v vaši aplikaciji ali na strani",
      "ux pregled aplikacije",
    ],
    "Signs you need one, methods (analytics funnels, session review, short user tests), prioritising fixes by impact, what a useful report contains.",
  ),
  topic(
    "app-ui-redesign",
    "web-and-mobile",
    S.uiux,
    ["Redesigning an app's interface without rebuilding the whole app", "app ui redesign"],
    [
      "Prenova vmesnika aplikacije brez ponovnega razvoja celotne aplikacije",
      "prenova uporabniškega vmesnika",
    ],
    "Step-by-step redesign starting with problem screens, design system, keeping users on board during changes, measuring before and after.",
  ),
];

const clusters: BlogTopic[][] = [
  websites,
  maintenanceRescue,
  seoUx,
  customSoftware,
  workingWithDevelopers,
  webApps,
  automation,
  hospitality,
  mobileApps,
  ai,
  workforce,
  compliance,
  product,
  slovenia,
  costs,
];

/** Interleave the clusters so consecutive posts cover different subjects. */
function interleave(lists: BlogTopic[][]): BlogTopic[] {
  const out: BlogTopic[] = [];
  const longest = Math.max(...lists.map((l) => l.length));
  for (let i = 0; i < longest; i++) for (const list of lists) if (list[i]) out.push(list[i]);
  return out;
}

export const blogTopics: readonly BlogTopic[] = interleave(clusters);

/** Returns a list of problems; empty means the bank is consistent. */
export function validateTopics(topics: readonly BlogTopic[] = blogTopics): string[] {
  const problems: string[] = [];
  const keys = new Set<string>();
  const keywords = { en: new Map<string, string>(), sl: new Map<string, string>() };
  for (const t of topics) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(t.key)) problems.push(`invalid key "${t.key}"`);
    if (keys.has(t.key)) problems.push(`duplicate key "${t.key}"`);
    keys.add(t.key);
    if (!t.en && !t.sl) problems.push(`topic "${t.key}" has no language`);
    for (const locale of ["en", "sl"] as const) {
      const kw = t[locale]?.keyword.trim().toLowerCase();
      if (!kw) continue;
      const other = keywords[locale].get(kw);
      if (other) problems.push(`keyword "${kw}" (${locale}) used by "${other}" and "${t.key}"`);
      keywords[locale].set(kw, t.key);
    }
  }
  return problems;
}
