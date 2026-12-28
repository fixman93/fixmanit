import type { ProjectData } from "@/content/types";

/**
 * Default case studies. They are served when the database has no published
 * projects, and they can be imported into MongoDB from the admin panel
 * (Projects → "Import default projects") for editing.
 *
 * Results are described qualitatively on purpose: no customer metrics are claimed.
 */
export const defaultProjects: ProjectData[] = [
  {
    slug: "fixmanhr",
    status: "published",
    featured: true,
    order: 1,
    industries: ["restaurant-management", "hospitality"],
    services: ["custom-software-development", "web-application-development", "business-automation"],
    technologies: ["TypeScript", "React", "Node.js", "MongoDB", "Responsive web app"],
    websiteUrl: "",
    coverImage: "",
    translations: {
      en: {
        title: "FixmanHR",
        tagline: "Workforce management built for restaurant teams",
        summary:
          "A workforce management application that brings employee records, scheduling, leave, overtime, payments and monthly statistics for restaurants into one place.",
        category: "Workforce management · SaaS",
        challenge: [
          "Restaurant managers spend a surprising amount of time on administration. Rotas change weekly, staff swap shifts at short notice, leave requests arrive through chat messages, and at the end of the month someone has to reconstruct hours, overtime and payments for payroll.",
          "General-purpose HR tools are often designed for office teams with fixed hours. They struggle with split shifts, part-time and student workers, and the pace of hospitality, so many restaurants fall back on spreadsheets and paper.",
        ],
        approach: [
          "We designed FixmanHR around the daily and monthly rhythm of a restaurant rather than around generic HR concepts. The core is a reliable model of employees, roles, shifts and working hours, and every other module builds on it.",
          "The interface was designed for managers who work on their feet: quick to scan, usable on a phone and focused on the few actions they perform most often. Monthly views turn the operational data that is already in the system into the statistics and payment overviews needed for payroll.",
        ],
        features: [
          {
            title: "Employee management",
            description:
              "Central records for every employee, including roles, contract details and employment status.",
          },
          {
            title: "Scheduling",
            description:
              "Plan and adjust shifts, see who is working when and keep the rota up to date for the whole team.",
          },
          {
            title: "Leave management",
            description:
              "Track leave requests and absences so planning takes availability into account.",
          },
          {
            title: "Overtime tracking",
            description: "Record working hours and keep an accurate view of overtime per employee.",
          },
          {
            title: "Payments",
            description:
              "Keep track of employee payments in the same system as hours and schedules.",
          },
          {
            title: "Monthly statistics",
            description:
              "Monthly overviews of hours, overtime and payments that simplify payroll preparation and planning.",
          },
        ],
        outcome: [
          "FixmanHR replaces a patchwork of spreadsheets, paper rotas and messages with one system that managers and staff can rely on.",
          "Because schedules, hours, leave and payments live in the same place, month-end preparation becomes a review of data that already exists instead of a reconstruction exercise.",
        ],
        seoTitle: "FixmanHR Case Study: Restaurant Workforce Management",
        seoDescription:
          "How we built FixmanHR, a workforce management app for restaurants covering employees, scheduling, leave, overtime, payments and monthly statistics.",
      },
      sl: {
        title: "FixmanHR",
        tagline: "Upravljanje kadrov, zgrajeno za restavracijske ekipe",
        summary:
          "Aplikacija za upravljanje kadrov, ki na enem mestu združuje evidenco zaposlenih, urnike, dopuste, nadure, plačila in mesečno statistiko za restavracije.",
        category: "Upravljanje kadrov · SaaS",
        challenge: [
          "Vodje restavracij porabijo presenetljivo veliko časa za administracijo. Urniki se spreminjajo vsak teden, zaposleni si izmene menjajo v zadnjem trenutku, zahtevki za dopust prihajajo prek sporočil, ob koncu meseca pa mora nekdo za obračun plač rekonstruirati ure, nadure in plačila.",
          "Splošna kadrovska orodja so pogosto zasnovana za pisarniške ekipe s stalnim delovnim časom. Težko se spopadajo z deljenimi izmenami, delom s krajšim delovnim časom, študentskim delom in tempom gostinstva.",
        ],
        approach: [
          "FixmanHR smo zasnovali okoli dnevnega in mesečnega ritma restavracije, ne okoli splošnih kadrovskih konceptov. Jedro je zanesljiv model zaposlenih, vlog, izmen in delovnih ur, na katerem gradijo vsi drugi moduli.",
          "Vmesnik je zasnovan za vodje, ki delajo na nogah: pregleden, uporaben na telefonu in osredotočen na dejanja, ki jih izvajajo najpogosteje. Mesečni pregledi operativne podatke, ki so že v sistemu, spremenijo v statistiko in preglede plačil za obračun plač.",
        ],
        features: [
          {
            title: "Upravljanje zaposlenih",
            description:
              "Osrednja evidenca vseh zaposlenih z vlogami, podatki o pogodbi in statusom zaposlitve.",
          },
          {
            title: "Urniki",
            description:
              "Načrtujte in prilagajajte izmene, preglejte, kdo dela kdaj, in imejte urnik vedno ažuren.",
          },
          {
            title: "Upravljanje dopustov",
            description:
              "Evidenca zahtevkov za dopust in odsotnosti, da načrtovanje upošteva razpoložljivost.",
          },
          {
            title: "Evidenca nadur",
            description: "Beležite delovni čas in imejte natančen pregled nadur po zaposlenih.",
          },
          {
            title: "Plačila",
            description: "Spremljajte plačila zaposlenim v istem sistemu kot ure in urnike.",
          },
          {
            title: "Mesečna statistika",
            description:
              "Mesečni pregledi ur, nadur in plačil, ki poenostavijo pripravo plač in načrtovanje.",
          },
        ],
        outcome: [
          "FixmanHR nadomešča mešanico preglednic, papirnatih urnikov in sporočil z enim sistemom, na katerega se lahko zanesejo vodje in zaposleni.",
          "Ker so urniki, ure, dopusti in plačila na istem mestu, priprava ob koncu meseca postane pregled že obstoječih podatkov namesto njihove rekonstrukcije.",
        ],
        seoTitle: "FixmanHR: upravljanje kadrov v restavracijah",
        seoDescription:
          "Kako smo razvili FixmanHR, aplikacijo za upravljanje kadrov v restavracijah: zaposleni, urniki, dopusti, nadure, plačila in mesečna statistika.",
      },
    },
  },
  {
    slug: "foodnesi",
    status: "published",
    featured: true,
    order: 2,
    industries: ["restaurant-management", "hospitality"],
    services: [
      "mobile-app-development",
      "web-application-development",
      "custom-software-development",
    ],
    technologies: ["TypeScript", "React", "React Native", "Node.js", "MongoDB"],
    websiteUrl: "",
    coverImage: "",
    translations: {
      en: {
        title: "Foodnesi",
        tagline: "Helping food businesses sell surplus food instead of wasting it",
        summary:
          "A food-saving application that lets restaurants, bakeries and shops offer surplus food at discounted prices to customers nearby.",
        category: "Marketplace · Sustainability",
        challenge: [
          "Every day, food businesses end up with perfectly good food they could not sell: pastries at a bakery, prepared meals at a restaurant, fresh products close to their best-before date. Most of it is thrown away, which means lost revenue for the business and unnecessary waste.",
          "Businesses need a simple way to offer this food quickly at the end of the day, and customers need an easy way to discover offers nearby and reserve them before they are gone.",
        ],
        approach: [
          "Foodnesi connects two sides with very different needs. For businesses, publishing an offer has to take seconds, because staff are busy closing up. For customers, the experience has to be fast and clear: what is available, where, at what price and until when.",
          "We designed the product around these moments, with a streamlined flow for listing surplus food and a customer experience focused on discovery, reservation and pick-up.",
        ],
        features: [
          {
            title: "Surplus food listings",
            description:
              "Businesses publish available surplus food with a discounted price and pick-up time.",
          },
          {
            title: "Discovery nearby",
            description: "Customers find current offers from food businesses around them.",
          },
          {
            title: "Reservations",
            description:
              "Customers reserve an offer and collect it from the business during the pick-up window.",
          },
          {
            title: "Business tools",
            description: "A simple interface for partner businesses to manage their offers.",
          },
        ],
        outcome: [
          "Foodnesi gives food businesses a practical way to recover value from food that would otherwise be discarded, and gives customers access to good food at a lower price.",
          "Each reserved offer is food that is eaten rather than thrown away.",
        ],
        seoTitle: "Foodnesi Case Study: Surplus Food Marketplace App",
        seoDescription:
          "How we built Foodnesi, a food-saving app that helps restaurants, bakeries and shops sell surplus food at discounted prices to customers nearby.",
      },
      sl: {
        title: "Foodnesi",
        tagline: "Pomagamo prehranskim podjetjem prodati presežke hrane, namesto da bi jih zavrgli",
        summary:
          "Aplikacija za reševanje hrane, ki restavracijam, pekarnam in trgovinam omogoča, da presežke hrane po znižani ceni ponudijo strankam v bližini.",
        category: "Tržnica · Trajnostnost",
        challenge: [
          "Prehranska podjetja vsak dan ostanejo z neprodano, a povsem dobro hrano: pecivom v pekarni, pripravljenimi obroki v restavraciji, svežimi izdelki tik pred iztekom roka. Večina se zavrže, kar pomeni izgubljen prihodek in nepotrebno zavrženje.",
          "Podjetja potrebujejo preprost način, da to hrano hitro ponudijo ob koncu dneva, stranke pa enostaven način, da ponudbe v bližini odkrijejo in rezervirajo, preden pošle.",
        ],
        approach: [
          "Foodnesi povezuje dve strani z zelo različnimi potrebami. Za podjetja mora objava ponudbe trajati nekaj sekund, saj je osebje zaposleno z zapiranjem. Za stranke mora biti izkušnja hitra in jasna: kaj je na voljo, kje, po kakšni ceni in do kdaj.",
          "Produkt smo zasnovali okoli teh trenutkov, s poenostavljenim postopkom objave presežkov in izkušnjo za stranke, osredotočeno na odkrivanje, rezervacijo in prevzem.",
        ],
        features: [
          {
            title: "Ponudbe presežkov hrane",
            description:
              "Podjetja objavijo razpoložljive presežke z znižano ceno in časom prevzema.",
          },
          {
            title: "Ponudbe v bližini",
            description: "Stranke najdejo aktualne ponudbe prehranskih podjetij v svoji okolici.",
          },
          {
            title: "Rezervacije",
            description: "Stranka rezervira ponudbo in jo prevzame v podjetju v času prevzema.",
          },
          {
            title: "Orodja za podjetja",
            description:
              "Preprost vmesnik, v katerem partnerska podjetja upravljajo svoje ponudbe.",
          },
        ],
        outcome: [
          "Foodnesi prehranskim podjetjem ponuja praktičen način, da ohranijo vrednost hrane, ki bi jo sicer zavrgli, strankam pa dostop do dobre hrane po nižji ceni.",
          "Vsaka rezervirana ponudba je hrana, ki je pojedena in ne zavržena.",
        ],
        seoTitle: "Foodnesi: aplikacija za prodajo presežkov hrane",
        seoDescription:
          "Kako smo razvili Foodnesi, aplikacijo za reševanje hrane, ki restavracijam, pekarnam in trgovinam pomaga prodati presežke hrane po znižani ceni.",
      },
    },
  },
];
