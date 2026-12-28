import type { IndustryContent } from "@/content/types";

export const industries: IndustryContent[] = [
  {
    slug: "hospitality",
    icon: "hotel",
    name: "Hospitality",
    summary:
      "Software for hotels, guesthouses and hospitality groups: staff operations, guest services and integrations.",
    seoTitle: "Hospitality Software Development",
    seoDescription:
      "Custom software for hotels and hospitality businesses: staff scheduling, operations dashboards, guest-facing apps and integrations with your existing systems.",
    h1: "Software development for the hospitality industry",
    intro: [
      "Hospitality runs on people, timing and coordination. Rotating shifts, seasonal peaks, multiple departments and guests who expect everything to work all depend on information reaching the right person at the right moment.",
      "We build software that supports hospitality operations behind the scenes and improves the guest experience in front of them, designed around the realities of shift work, seasonal teams and tight margins.",
    ],
    challenges: [
      {
        title: "Complex staff scheduling",
        description:
          "Shifts across departments, part-time and seasonal staff, availability, leave and labour rules that change by role.",
      },
      {
        title: "Seasonal fluctuations",
        description:
          "Team size and workload change dramatically throughout the year, and your tools need to keep up.",
      },
      {
        title: "Fragmented systems",
        description:
          "Property management, point of sale, payroll and booking platforms rarely share data well.",
      },
      {
        title: "Manual reporting",
        description:
          "Labour costs, overtime and occupancy-related metrics are often compiled by hand.",
      },
    ],
    solutions: [
      {
        title: "Workforce management",
        description:
          "Scheduling, attendance, leave and overtime tracking tailored to shift-based teams.",
      },
      {
        title: "Operations dashboards",
        description: "One view of staffing, tasks and key figures across departments or locations.",
      },
      {
        title: "Guest-facing applications",
        description: "Booking, ordering and service apps that connect directly to your operations.",
      },
      {
        title: "System integrations",
        description: "Connect PMS, POS, accounting and payroll so data flows automatically.",
      },
    ],
    capabilities: [
      "Shift planning and rota management",
      "Leave requests and approvals",
      "Overtime and working-hours tracking",
      "Multi-location management",
      "Mobile access for staff",
      "Payroll data preparation",
      "Monthly labour statistics",
      "Integrations with existing hospitality systems",
    ],
    relatedServices: [
      "custom-software-development",
      "business-automation",
      "mobile-app-development",
    ],
    relatedProjects: ["fixmanhr", "foodnesi"],
    faqs: [
      {
        question: "Can you integrate with our property management or POS system?",
        answer:
          "In many cases, yes. Integration depends on the APIs or data exports your providers offer. We assess these options early so you know what is possible before development starts.",
      },
      {
        question: "Do you have experience with shift-based workforce software?",
        answer:
          "Yes. We built FixmanHR, our own workforce management application for restaurants, which covers scheduling, leave, overtime, payments and monthly statistics.",
      },
      {
        question: "Can staff use the system on their phones?",
        answer:
          "Yes. Hospitality staff rarely sit at a desk, so we design interfaces that work well on mobile devices from the start.",
      },
    ],
  },
  {
    slug: "restaurant-management",
    icon: "utensils",
    name: "Restaurant Management",
    summary:
      "Workforce, operations and food-waste software for restaurants, cafés and multi-location food businesses.",
    seoTitle: "Restaurant Management Software Development",
    seoDescription:
      "Custom restaurant management software: staff scheduling, leave and overtime tracking, payments, statistics and food-waste reduction tools for restaurants.",
    h1: "Restaurant management software built for real kitchens and dining rooms",
    intro: [
      "Restaurants operate with small margins and little time for administration. Managers juggle rotas, last-minute absences, overtime, supplier orders and end-of-month payroll, often with paper, chat groups and spreadsheets.",
      "We have built software specifically for this environment. Our experience developing FixmanHR for restaurant teams and Foodnesi for reducing food waste means we understand the daily rhythm of food businesses and design tools that fit into it.",
    ],
    challenges: [
      {
        title: "Rotas that change every week",
        description:
          "Shifts depend on reservations, events and seasons, and changes need to reach staff immediately.",
      },
      {
        title: "Tracking hours and overtime",
        description:
          "Accurate working hours are essential for fair pay and labour-law compliance, yet often tracked manually.",
      },
      {
        title: "Payroll preparation",
        description:
          "Collecting hours, leave, bonuses and advances for payroll takes hours each month.",
      },
      {
        title: "Surplus food",
        description: "Unsold food at the end of the day is lost revenue and unnecessary waste.",
      },
    ],
    solutions: [
      {
        title: "Staff scheduling",
        description:
          "Build and publish rotas quickly, with availability, roles and leave taken into account.",
      },
      {
        title: "Leave and overtime management",
        description: "Digital requests, approvals and automatic overtime calculation.",
      },
      {
        title: "Payments and statistics",
        description:
          "Monthly overviews of hours, payments and labour costs per employee and location.",
      },
      {
        title: "Surplus food sales",
        description:
          "Sell end-of-day food at a discount to customers nearby through a dedicated app.",
      },
    ],
    capabilities: [
      "Employee records and roles",
      "Weekly and monthly scheduling",
      "Leave and absence management",
      "Overtime calculation",
      "Payment tracking",
      "Monthly statistics and exports",
      "Surplus food listings and reservations",
      "Multi-location support",
    ],
    relatedServices: [
      "custom-software-development",
      "mobile-app-development",
      "business-automation",
    ],
    relatedProjects: ["fixmanhr", "foodnesi"],
    faqs: [
      {
        question: "Is FixmanHR available for other restaurants?",
        answer:
          "FixmanHR is our own product for restaurant workforce management. Contact us to discuss whether it fits your needs or whether a tailored solution is more appropriate.",
      },
      {
        question: "Can you build a custom solution for our restaurant group?",
        answer:
          "Yes. If your operation has specific processes, such as central kitchens, multiple brands or franchise structures, we can build software around them or extend existing building blocks.",
      },
      {
        question: "Can restaurant software integrate with our POS and accounting?",
        answer:
          "Often, yes. We check the integration options of your POS, accounting and payroll providers during the discovery phase.",
      },
    ],
  },
];
