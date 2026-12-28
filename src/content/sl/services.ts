import type { ServiceContent } from "@/content/types";

export const services: ServiceContent[] = [
  {
    slug: "custom-software-development",
    icon: "code",
    name: "Razvoj programske opreme po meri",
    summary: "Programska oprema, zgrajena okoli tega, kako vaše podjetje dejansko deluje.",
    seoTitle: "Razvoj programske opreme po meri v Mariboru",
    seoDescription:
      "Razvoj programske opreme po meri iz Maribora: interni sistemi, SaaS produkti in integracije za podjetja po Sloveniji in EU, dostavljeni v preglednih iteracijah.",
    h1: "Razvoj programske opreme po meri za podjetja, ki so prerasla standardna orodja",
    intro: [
      "Večina podjetij pride do točke, ko preglednice, splošne SaaS naročnine in ročne rešitve stanejo več, kot prihranijo. Podatki so razpršeni na petih mestih, procesi so odvisni od ene osebe, ki ve, kako vse skupaj deluje, vsaka nova zahteva pa pomeni novo orodje.",
      "Razvijamo programsko opremo po meri, ki odraža vaše dejanske delovne procese: pravila, izjeme in odobritve, ki poganjajo vaše poslovanje. Rezultat je en sistem, ki mu ekipa zaupa, ki je v vaši lasti in ki raste skupaj s podjetjem.",
    ],
    problems: [
      {
        title: "Procesi, ki temeljijo na preglednicah",
        description:
          "Ključni podatki se ročno prepisujejo med datotekami in orodji, napake se kopičijo in nihče ni prepričan, katera različica je prava.",
      },
      {
        title: "Standardna programska oprema, ki skoraj ustreza",
        description:
          "Plačujete funkcije, ki jih ne uporabljate, tiste, ki jih potrebujete, pa zahtevajo obvode, dodatne licence ali plačljive prilagoditve.",
      },
      {
        title: "Sistemi, ki se ne povezujejo",
        description:
          "Računovodstvo, prodaja, operativa in kadrovska služba imajo vsak svoje orodje, poročanje pa pomeni mesečno ročno združevanje podatkov.",
      },
      {
        title: "Zastarele aplikacije, ki se jih nihče ne upa dotakniti",
        description:
          "Starejši sistem še vedno poganja ključne procese, vendar je počasen, nedokumentiran in tvegan za spreminjanje.",
      },
      {
        title: "Ideja za produkt brez razvojne ekipe",
        description:
          "Poznate trg in problem, potrebujete pa tehnološkega partnerja, ki bo idejo spremenil v zanesljiv produkt.",
      },
    ],
    sections: [
      {
        title: "Kaj razvijamo",
        body: [
          "Interne poslovne platforme, kot so operativne nadzorne plošče, orodja za načrtovanje virov in urnikov, delovni tokovi odobritev in portali za stranke. Razvijamo tudi SaaS produkte z arhitekturo za več najemnikov, naročninami in dostopom na podlagi vlog ter integracijske sloje, ki povezujejo obstoječe sisteme prek dokumentiranih API-jev.",
          "Vsak projekt začnemo pri vaši domeni, ne pri predlogi. Ugotovimo, kdo bo sistem uporabljal, katere odločitve sprejema in katere podatke potrebuje, nato pa zasnujemo podatkovni model in arhitekturo, ki to odražata.",
        ],
      },
      {
        title: "Zgrajeno za dolgoročno lastništvo",
        body: [
          "Prejmete celotno izvorno kodo, konfiguracijo infrastrukture in tehnično dokumentacijo. Uporabljamo uveljavljene tehnologije, kot so TypeScript, React, Next.js, Node.js, PostgreSQL in MongoDB, zato lahko na sistemu v prihodnosti dela katerakoli usposobljena ekipa, tudi vaša.",
          "Koda je pregledana, testirana tam, kjer je to najpomembneje, in nameščena prek avtomatiziranih postopkov.",
        ],
      },
      {
        title: "Postopna dostava in viden napredek",
        body: [
          "Namesto da bi za več mesecev izginili, delujočo programsko opremo dostavljamo v kratkih iteracijah. Funkcionalnosti vidite in uporabljate zgodaj, povratne informacije pa daste, ko so spremembe še poceni.",
        ],
      },
    ],
    process: [
      {
        title: "Raziskava",
        description:
          "Delavnice z ljudmi, ki bodo sistem uporabljali. Dokumentiramo procese, izjeme, integracije in omejitve.",
      },
      {
        title: "Arhitektura in obseg",
        description:
          "Podatkovni model, arhitektura sistema in prioritiziran seznam funkcionalnosti za prvo izdajo.",
      },
      {
        title: "Iterativni razvoj",
        description:
          "Dvotedenske iteracije s predstavitvijo ob koncu vsake. Funkcionalnosti testirate v testnem okolju.",
      },
      {
        title: "Zagon",
        description:
          "Migracija podatkov, uvajanje uporabnikov, nadzor in nadzorovan prehod brez motenj poslovanja.",
      },
      {
        title: "Nenehne izboljšave",
        description:
          "Vzdrževanje, varnostne posodobitve in nove funkcionalnosti glede na dejansko uporabo.",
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
      "REST in GraphQL API-ji",
    ],
    benefits: [
      {
        title: "Sistem, ki ustreza vašemu delu",
        description: "Ekipa se ne prilagaja več programski opremi, temveč ta njej.",
      },
      {
        title: "Popolno lastništvo",
        description: "Izvorna koda, podatki in infrastruktura so vaši, brez vezave na ponudnika.",
      },
      {
        title: "En vir resnice",
        description: "Povezani podatki omogočajo zanesljivo poročanje brez ročnih izvozov.",
      },
      {
        title: "Prostor za rast",
        description: "Arhitektura, pripravljena na nove module, uporabnike in trge.",
      },
    ],
    relatedProjects: ["fixmanhr", "foodnesi"],
    relatedServices: ["web-application-development", "software-consulting", "business-automation"],
    relatedIndustries: ["hospitality", "restaurant-management"],
    faqs: [
      {
        question: "Koliko stane razvoj programske opreme po meri?",
        answer:
          "Odvisno od obsega, integracij in tega, koliko sistema potrebujete za prvo izdajo. Po kratki fazi raziskave pripravimo pisno oceno po funkcionalnostih, da se lahko odločite, kaj sodi v prvo različico.",
      },
      {
        question: "Kako dolgo traja razvoj?",
        answer:
          "Osredotočeno prvo izdajo je pogosto mogoče pripraviti v nekaj mesecih. Večje platforme dostavljamo postopno, tako da ekipa delujočo programsko opremo uporablja že zgodaj.",
      },
      {
        question: "Kdo je lastnik izvorne kode?",
        answer:
          "Vi. Ob plačilu vam predamo izvorno kodo, dokumentacijo in konfiguracijo infrastrukture. Za programsko opremo, ki jo razvijemo za vas, ni licenčnin.",
      },
      {
        question: "Ali lahko delate z našimi obstoječimi sistemi?",
        answer:
          "Da. Večina projektov vključuje povezovanje z računovodskimi programi, ERP sistemi, plačilnimi ponudniki ali starejšimi bazami podatkov.",
      },
      {
        question: "Ali podpišete pogodbo o nerazkrivanju (NDA)?",
        answer: "Da, z veseljem jo podpišemo, preden z nami delite občutljive podrobnosti.",
      },
    ],
    cta: {
      title: "Imate proces, ki si zasluži boljšo programsko opremo?",
      body: "Povejte nam, kako delate danes in kje se zatika. Iskreno vam bomo povedali, ali je programska oprema po meri pravi odgovor.",
    },
  },
  {
    slug: "web-application-development",
    icon: "browser",
    name: "Razvoj spletnih aplikacij",
    summary:
      "Hitre in varne spletne aplikacije ter SaaS platforme, zgrajene s preverjeno tehnologijo.",
    seoTitle: "Izdelava spletnih aplikacij po meri v Mariboru",
    seoDescription:
      "Izdelava spletnih aplikacij po meri: portali za stranke, rezervacijski sistemi, nadzorne plošče in SaaS platforme. Razvoj v Mariboru, za podjetja po vsej Sloveniji.",
    h1: "Izdelava spletnih aplikacij po meri, ki so hitre, varne in enostavne za uporabo",
    intro: [
      "Spletna aplikacija je pogosto glavni stik strank, partnerjev in zaposlenih z vašim podjetjem. Hitro se mora naložiti, delovati na vseh napravah, biti varna in ostati enostavna za spreminjanje.",
      "Načrtujemo in razvijamo spletne aplikacije, kot so portali za stranke, SaaS platforme, nadzorne plošče in sistemi za rezervacije, s sodobnim TypeScript skladom, ki je hiter za uporabnike in vzdržljiv za razvijalce.",
    ],
    problems: [
      {
        title: "Počasni, zastareli vmesniki",
        description:
          "Uporabniki opuščajo naloge, ker so strani počasne, obrazci nejasni ali aplikacija ne deluje dobro na mobilnih napravah.",
      },
      {
        title: "Koda, ki se upira spremembam",
        description:
          "Vsaka nova funkcionalnost pokvari nekaj drugega, izdaje pa so stresni dogodki.",
      },
      {
        title: "Rast produkta prek prototipa",
        description:
          "MVP je potrdil idejo, vendar ni bil zgrajen za več strank, več podatkov ali večjo ekipo.",
      },
      {
        title: "Varnost in skladnost",
        description:
          "Upravljate podatke strank in potrebujete ustrezno avtentikacijo, pravice, revizijske sledi in skladnost z GDPR.",
      },
    ],
    sections: [
      {
        title: "Aplikacije, ki jih razvijamo",
        body: [
          "SaaS produkte z ločevanjem najemnikov, naročninami in skrbniškimi orodji. Portale za stranke in partnerje z varnimi računi in samopostrežnimi funkcijami. Interne nadzorne plošče, ki operativne podatke spremenijo v odločitve. Tržnice in rezervacijske platforme za več vrst uporabnikov.",
        ],
      },
      {
        title: "Zmogljivost kot funkcionalnost",
        body: [
          "Uporabljamo strežniško upodabljanje, statično generiranje in skrbno upravljanje JavaScripta, zato se strani hitro naložijo tudi na počasnejših mobilnih povezavah. Core Web Vitals merimo že med razvojem.",
          "Hitre aplikacije se bolje uvrščajo v iskalnikih, bolje pretvarjajo in delujejo bolj zaupanja vredno.",
        ],
      },
      {
        title: "Varnost kot privzeta nastavitev",
        body: [
          "Avtentikacija, dostop na podlagi vlog, preverjanje vnosov, omejevanje zahtev in varnostne glave so del temeljev. Sledimo priporočilom OWASP in redno posodabljamo odvisnosti.",
        ],
      },
    ],
    process: [
      {
        title: "Raziskava produkta",
        description:
          "Uporabniki, cilji, ključne poti in najmanjša izdaja, ki prinese resnično vrednost.",
      },
      {
        title: "UX in oblikovanje vmesnika",
        description: "Žični modeli in interaktivni prototipi, potrjeni pred začetkom razvoja.",
      },
      {
        title: "Razvoj",
        description:
          "Iterativna dostava z nenehnim nameščanjem v testno okolje, do katerega imate dostop.",
      },
      {
        title: "Zagotavljanje kakovosti",
        description:
          "Avtomatizirano in ročno testiranje v brskalnikih in na napravah ter preverjanje dostopnosti.",
      },
      {
        title: "Zagon in rast",
        description: "Nadzor, analitika, optimizacija zmogljivosti in načrt nadaljnjega razvoja.",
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
        title: "Hitro za uporabnike",
        description: "Strežniško upodobljene strani in malo JavaScripta za odzivne vmesnike.",
      },
      {
        title: "Enostavno nadgrajevanje",
        description: "Tipizirana, modularna koda, ki jo novi razvijalci hitro razumejo.",
      },
      {
        title: "Deluje povsod",
        description: "Odzivno oblikovanje in dostopnost od prvega zaslona naprej.",
      },
      {
        title: "Prijazno iskalnikom",
        description: "Tehnični SEO temelji za javno dostopne aplikacije.",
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
        question: "Zakaj uporabljate React in Next.js?",
        answer:
          "Sta zrela, razširjena in podprta z velikim ekosistemom. To pomeni dobro zmogljivost, kakovostna orodja in velik nabor razvijalcev, zato vaša aplikacija ni vezana na nišno tehnologijo ali eno agencijo.",
      },
      {
        question: "Ali lahko prevzamete obstoječo spletno aplikacijo?",
        answer:
          "Da. Začnemo s pregledom kode in infrastrukture, prepoznamo tveganja in hitre izboljšave ter predlagamo postopno izboljšanje ali prenovo posameznih delov.",
      },
      {
        question: "Ali oblikujete tudi uporabniški vmesnik?",
        answer:
          "Da. UX in oblikovanje vmesnika izvajamo skupaj z razvojem, kar ohranja odločitve realne in pospeši dostavo.",
      },
      {
        question: "Kje bo aplikacija gostovala?",
        answer:
          "Običajno na Vercelu, AWS ali pri drugem ponudniku s podatkovnimi centri v EU. Infrastrukturo postavimo v vaše račune, tako da ohranite popoln nadzor.",
      },
    ],
    cta: {
      title: "Načrtujete novo spletno aplikacijo?",
      body: "Delite z nami idejo ali obstoječi produkt. Pomagali vam bomo opredeliti realno prvo izdajo in pravo arhitekturo zanjo.",
    },
  },
  {
    slug: "mobile-app-development",
    icon: "phone",
    name: "Razvoj mobilnih aplikacij",
    summary: "Mobilne aplikacije za iOS in Android, ki si logiko delijo z vašo spletno platformo.",
    seoTitle: "Izdelava mobilnih aplikacij za iOS in Android",
    seoDescription:
      "Izdelava mobilnih aplikacij za iOS in Android, od ideje do objave v App Store in Google Play. Ena koda, naravna izkušnja in povezava z vašim sistemom.",
    h1: "Izdelava mobilnih aplikacij za iOS in Android, od ideje do objave v trgovinah",
    intro: [
      "Stranke in zaposleni imajo telefon vedno pri sebi. Dobro zgrajena mobilna aplikacija prinese vašo storitev v njihov žep, naj gre za rezervacijo mize, pregled urnika izmen ali rezervacijo obroka po znižani ceni pred zaprtjem.",
      "Mobilne aplikacije razvijamo z React Native, zato si iOS in Android delita eno kodo, uporabniki pa kljub temu dobijo naravno izkušnjo in zmogljivost.",
    ],
    problems: [
      {
        title: "Dve ločeni aplikaciji, dvojni stroški",
        description:
          "Ločeno vzdrževanje iOS in Android kode podvoji stroške razvoja in upočasni vsako izdajo.",
      },
      {
        title: "Mobilna izkušnja, ki deluje kot spletna stran",
        description:
          "Uporabniki pričakujejo potisna obvestila, delovanje brez povezave in tekoče interakcije.",
      },
      {
        title: "Ločenost od zalednih sistemov",
        description:
          "Aplikacija potrebuje podatke v realnem času iz obstoječih sistemov, kot so zaloge, urniki ali naročila.",
      },
      {
        title: "Težave z objavo v trgovinah",
        description:
          "Pregledi v App Store in Google Play, podpisovanje in posodobitve so za vašo ekipo novo področje.",
      },
    ],
    sections: [
      {
        title: "Ena koda, dve platformi",
        body: [
          "React Native omogoča dostavo aplikacij za iOS in Android iz skupne TypeScript kode. Podrobnosti posamezne platforme, kot so navigacija, dovoljenja in obvestila, rešujemo naravno tam, kjer je to pomembno.",
        ],
      },
      {
        title: "Povezano z vašo platformo",
        body: [
          "Mobilne aplikacije redko delujejo same zase. API sloj, avtentikacijo in sinhronizacijo podatkov načrtujemo skupaj z aplikacijo ali jo povežemo z obstoječimi zalednimi sistemi, da podatki ostanejo usklajeni.",
        ],
      },
      {
        title: "Od razvoja do trgovine",
        body: [
          "Poskrbimo za objavo v App Store in Google Play, postopke izdaj in posodobitve ter vzpostavimo poročanje o napakah, da težave opazimo, preden jih prijavijo uporabniki.",
        ],
      },
    ],
    process: [
      {
        title: "Koncept in uporabniške poti",
        description:
          "Kdo uporablja aplikacijo, v katerih situacijah in kaj mora doseči z nekaj dotiki.",
      },
      {
        title: "Prototip",
        description:
          "Interaktivni prototipi, preizkušeni z resničnimi uporabniki pred začetkom razvoja.",
      },
      {
        title: "Razvoj",
        description:
          "Iterativne različice, ki jih ekipa preizkuša prek TestFlighta in internih testnih kanalov.",
      },
      {
        title: "Objava v trgovinah",
        description: "Opisi v trgovinah, oddaja v pregled, podpisovanje in upravljanje izdaj.",
      },
      {
        title: "Vzdrževanje",
        description:
          "Posodobitve za nove različice operacijskih sistemov, nadzor in nove funkcionalnosti.",
      },
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Potisna obvestila",
      "Node.js API-ji",
      "MongoDB",
      "PostgreSQL",
    ],
    benefits: [
      {
        title: "Nižji skupni stroški",
        description: "Ena skupna koda za iOS in Android zmanjša stroške razvoja in vzdrževanja.",
      },
      {
        title: "Hitrejše izdaje",
        description: "Nove funkcionalnosti so hkrati na voljo na obeh platformah.",
      },
      {
        title: "Usklajeni podatki",
        description:
          "Aplikacija, spletna platforma in skrbniška orodja uporabljajo iste API-je in poslovna pravila.",
      },
      {
        title: "Naravna izkušnja",
        description:
          "Tekoče interakcije, obvestila in funkcije naprave, ki jih uporabniki pričakujejo.",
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
        question: "Naj razvijemo naravno ali večplatformno aplikacijo?",
        answer:
          "Za večino poslovnih aplikacij večplatformni razvoj z React Native ponuja najboljše razmerje med stroški, hitrostjo in kakovostjo. Če aplikacija močno temelji na naprednih funkcijah naprave, vam bomo med raziskavo povedali, ali je primernejši naravni razvoj.",
      },
      {
        question: "Ali aplikacijo objavite v App Store in Google Play?",
        answer:
          "Da. Pripravimo opise, izvedemo postopek oddaje in pregleda ter vzpostavimo upravljanje izdaj. Aplikacije so objavljene pod vašimi razvijalskimi računi.",
      },
      {
        question: "Ali lahko aplikacija deluje brez povezave?",
        answer:
          "Da, kjer je to smiselno. Lokalno shranjevanje in sinhronizacijo načrtujemo glede na to, kaj morajo uporabniki opraviti brez povezave.",
      },
      {
        question: "Ali razvijete tudi zaledni sistem?",
        answer:
          "Da. Razvijemo lahko API, bazo podatkov in skrbniški vmesnik ali aplikacijo povežemo z vašimi obstoječimi sistemi.",
      },
    ],
    cta: {
      title: "Razmišljate o mobilni aplikaciji?",
      body: "Poglejmo, kdo jo bo uporabljal in zakaj. Včasih zadošča odzivna spletna aplikacija, kadar pa ne, vam pomagamo zgraditi pravo aplikacijo.",
    },
  },
  {
    slug: "software-consulting",
    icon: "compass",
    name: "Svetovanje pri razvoju programske opreme",
    summary: "Neodvisni tehnični nasveti o arhitekturi, izbiri tehnologij in izvedbi projektov.",
    seoTitle: "Svetovanje pri razvoju programske opreme",
    seoDescription:
      "Neodvisno svetovanje: pregledi arhitekture, izbira tehnologij, revizije kode in tehnični načrti, ki vam pomagajo pri samozavestnih odločitvah.",
    h1: "Svetovanje, ki vam pomaga pri samozavestnih tehničnih odločitvah",
    intro: [
      "Tehnične odločitve, sprejete zgodaj, kot so arhitektura, tehnološki sklad ali izbira med razvojem in nakupom, za leta določajo stroške in možnosti. Kljub temu jih mnoga podjetja sprejemajo brez izkušenega, neodvisnega pogleda.",
      "Naše svetovanje vam ponudi jasno in iskreno oceno ter praktična priporočila, ne glede na to, ali načrtujete nov produkt, rešujete projekt v težavah ali pripravljate sisteme na rast.",
    ],
    problems: [
      {
        title: "Nejasna tehnološka usmeritev",
        description:
          "Več ponudnikov predlaga različne rešitve, vi pa potrebujete neodvisen pogled na to, kaj ustreza vašemu podjetju.",
      },
      {
        title: "Projekt, ki zamuja",
        description: "Roki se premikajo, stroški rastejo in nihče ne zna jasno pojasniti zakaj.",
      },
      {
        title: "Neznana kakovost obstoječe kode",
        description:
          "Pred nadaljnjo naložbo, prevzemom ali menjavo ponudnika morate vedeti, kaj dejansko imate.",
      },
      {
        title: "Težave z zmogljivostjo in skaliranjem",
        description:
          "Sistem je sprva deloval dobro, zdaj pa je počasen, drag za delovanje ali nestabilen pod obremenitvijo.",
      },
    ],
    sections: [
      {
        title: "Vrste svetovanja",
        body: [
          "Pregledi arhitekture, ki ocenijo strukturo, skalabilnost, varnost in vzdržljivost s prioritiziranimi priporočili. Revizije kode in infrastrukture z jasno sliko tehničnega dolga, tveganj in hitrih izboljšav. Izbira tehnologij, kjer platforme, ogrodja in ponudnike primerjamo z vašimi dejanskimi zahtevami. Tehnični načrti, ki poslovne cilje spremenijo v realen načrt po fazah.",
        ],
      },
      {
        title: "Praktično, ne teoretično",
        body: [
          "Programsko opremo razvijamo tudi sami, zato naša priporočila temeljijo na izkušnjah iz prakse. Vsako poročilo se osredotoča na to, kaj storiti naslednje, v kakšnem vrstnem redu in zakaj.",
        ],
      },
      {
        title: "Neodvisen nasvet",
        body: [
          "Nismo vezani na nobenega ponudnika programske opreme. Če je za vas najboljša rešitev obstoječ produkt in ne razvoj po meri, vam bomo to povedali.",
        ],
      },
    ],
    process: [
      {
        title: "Uvodni pogovor",
        description: "Vaši cilji, pomisleki in odločitve, ki jih morate sprejeti.",
      },
      {
        title: "Ocena",
        description:
          "Intervjuji, pregled dokumentacije in kode ter praktična analiza sistemov in infrastrukture.",
      },
      {
        title: "Ugotovitve",
        description: "Pisno poročilo s tveganji, možnostmi in prioritiziranimi priporočili.",
      },
      {
        title: "Predstavitev",
        description: "Srečanje z vašo ekipo za pogovor o ugotovitvah in odgovore na vprašanja.",
      },
      {
        title: "Podpora po izbiri",
        description: "Pomoč pri izvedbi priporočil skupaj z vašo ekipo ali z našimi razvijalci.",
      },
    ],
    technologies: [
      "Pregledi arhitekture",
      "Revizije kode",
      "Analiza stroškov oblaka",
      "Varnostni pregledi",
      "Tehnični skrbni pregled",
    ],
    benefits: [
      {
        title: "Jasnost",
        description: "Razumete možnosti, kompromise in tveganja, preden namenite proračun.",
      },
      {
        title: "Manjše tveganje",
        description: "Arhitekturne in varnostne težave odkrijemo, preden postanejo drage.",
      },
      {
        title: "Neodvisen pogled",
        description: "Nasveti, na katere ne vplivajo interesi ponudnikov.",
      },
      { title: "Izvedljiv načrt", description: "Konkretni naslednji koraki, ne le seznam težav." },
    ],
    relatedProjects: ["fixmanhr"],
    relatedServices: ["custom-software-development", "dedicated-developers", "business-automation"],
    relatedIndustries: ["hospitality", "restaurant-management"],
    faqs: [
      {
        question: "Koliko časa traja tipično svetovanje?",
        answer:
          "Osredotočen pregled arhitekture ali revizija kode običajno traja od enega do treh tednov, odvisno od velikosti sistema. Daljše svetovanje je mogoče urediti z mesečnim pavšalom.",
      },
      {
        question: "Ali potrebujete dostop do naše izvorne kode?",
        answer:
          "Za revizijo kode da. Dostop je urejen s pogodbo o nerazkrivanju, omejen na nujno potrebno in preklican ob koncu sodelovanja.",
      },
      {
        question: "Nas boste prepričevali v razvoj po meri?",
        answer:
          "Ne. Priporočila temeljijo na vaši situaciji. Včasih je pravi odgovor obstoječ produkt, manjša integracija ali preprosto sprememba procesa.",
      },
      {
        question: "Ali lahko pomagate pri izvedbi priporočil?",
        answer:
          "Da. Mnoge stranke z nami nadaljujejo pri izvedbi, poročilo pa je napisano tako, da ga lahko uporabi tudi vaša ekipa ali drug ponudnik.",
      },
    ],
    cta: {
      title: "Vas čaka tehnična odločitev?",
      body: "Dogovorite se za pogovor. Najprej bomo prisluhnili, nato predlagali najkoristnejšo obliko pomoči, tudi če je to le kratek klic.",
    },
  },
  {
    slug: "dedicated-developers",
    icon: "users",
    name: "Namenski razvijalci",
    summary: "Izkušeni razvijalci, ki se pridružijo vaši ekipi in delajo po vaših procesih.",
    seoTitle: "Namenski razvijalci | Razvojna ekipa iz Slovenije",
    seoDescription:
      "Okrepite ekipo z namenskimi razvijalci iz Slovenije. Izkušeni TypeScript, React in Node.js inženirji, ki delajo v vašem časovnem pasu in po vaših procesih.",
    h1: "Namenski razvijalci, ki se vključijo v vašo ekipo",
    intro: [
      "Včasih ne potrebujete agencije, ki bi vodila projekt. Potrebujete sposobne inženirje, ki se pridružijo ekipi, razumejo vaš produkt in vam pomagajo hitreje dostavljati.",
      "Naši namenski razvijalci delajo kot del vaše organizacije, v vaših orodjih, ritualih in kodi, FIXMAN pa poskrbi za zaposlitev, opremo in kontinuiteto. Delamo v srednjeevropskem času in tekoče komuniciramo v angleščini.",
    ],
    problems: [
      {
        title: "Zaposlovanje traja predolgo",
        description:
          "Iskanje izkušenih razvijalcev lahko traja mesece, vaš načrt razvoja pa se medtem premika naprej.",
      },
      {
        title: "Konice obremenitve",
        description:
          "Zagon, migracija ali večja funkcionalnost za omejen čas zahtevajo dodatne zmogljivosti.",
      },
      {
        title: "Manjkajoče specifično znanje",
        description: "Ekipa potrebuje izkušnje s tehnologijo ali domeno, ki je trenutno nima.",
      },
      {
        title: "Izzivi pri oddaljenem sodelovanju",
        description:
          "Velike časovne razlike in komunikacijske vrzeli so upočasnile pretekle poskuse zunanjega izvajanja.",
      },
    ],
    sections: [
      {
        title: "Kako poteka",
        body: [
          "Najprej spoznamo vaš produkt, tehnološki sklad in kulturo ekipe ter predlagamo razvijalce z ustreznimi izkušnjami. Po uvodnem pogovoru se razvijalec običajno v nekaj tednih pridruži ekipi in dela na vaših nalogah pod vašim tehničnim vodstvom.",
          "Obseg sodelovanja lahko z razumnim odpovednim rokom povečate ali zmanjšate. Če je razvijalca treba zamenjati, poskrbimo za predajo znanja.",
        ],
      },
      {
        title: "Tesno sodelovanje",
        body: [
          "Evropski delovni čas omogoča enostavno sodelovanje v realnem času z ekipami po EU in v Združenem kraljestvu. Naši razvijalci sodelujejo na dnevnih sestankih, načrtovanju, pregledih kode in retrospektivah kot vsak član ekipe.",
        ],
      },
      {
        title: "Inženirski standardi",
        body: [
          "Naši razvijalci pišejo tipizirano, testirano in pregledano kodo, dokumentirajo odločitve in skrbijo za vzdržljivost. Prevzamejo vaše dogovore in jih po potrebi pomagajo izboljšati.",
        ],
      },
    ],
    process: [
      {
        title: "Zahteve",
        description: "Znanja, senioriteta, sestava ekipe in pričakovano trajanje.",
      },
      {
        title: "Izbor",
        description:
          "Predlagamo razvijalce z ustreznimi izkušnjami in organiziramo spoznavne pogovore.",
      },
      {
        title: "Uvajanje",
        description: "Dostopi, orodja in prva jasno opredeljena naloga za hiter začetek.",
      },
      {
        title: "Sodelovanje",
        description: "Vsakodnevno delo v vaši ekipi z rednimi preverjanji z nami.",
      },
      {
        title: "Prilagodljivo skaliranje",
        description: "Velikost ekipe prilagajate spremembam v načrtu razvoja.",
      },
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
        title: "Hitrejše zmogljivosti",
        description: "Izkušeni inženirji brez dolgotrajnega zaposlovanja.",
      },
      {
        title: "Prekrivanje delovnega časa",
        description: "Sodelovanje v realnem času med evropskim delovnim dnem.",
      },
      {
        title: "Prilagodljivost",
        description: "Ekipo povečate ali zmanjšate glede na načrt razvoja.",
      },
      { title: "Kontinuiteta", description: "Poskrbimo za zaposlitev, opremo in prenos znanja." },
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
        question: "Kako hitro lahko razvijalec začne?",
        answer:
          "Običajno v nekaj tednih po dogovoru o zahtevah, odvisno od profila in trenutne razpoložljivosti.",
      },
      {
        question: "Kdo vsakodnevno vodi razvijalca?",
        answer:
          "Vaša ekipa. Razvijalec dela na vaših nalogah pod vašim tehničnim vodstvom, mi pa ostajamo v stiku z obema stranema.",
      },
      {
        question: "Kakšno je najkrajše sodelovanje?",
        answer:
          "Priporočamo vsaj tri mesece, saj razvijalec v tem času spozna produkt in prinese resnično vrednost.",
      },
      {
        question: "Kdo je lastnik kode, ki jo napiše razvijalec?",
        answer:
          "Vi. Vsa intelektualna lastnina, ustvarjena za vas, je s pogodbo prenesena na vaše podjetje.",
      },
    ],
    cta: {
      title: "Potrebujete več razvojnih zmogljivosti?",
      body: "Povejte nam o ekipi, tehnologijah in načrtih. Iskreno vam bomo povedali, ali imamo na voljo prave ljudi.",
    },
  },
  {
    slug: "business-automation",
    icon: "workflow",
    name: "Avtomatizacija poslovnih procesov",
    summary: "Avtomatizirajte ponavljajoče se delo in povežite orodja, da podatki tečejo sami.",
    seoTitle: "Avtomatizacija poslovnih procesov in integracije",
    seoDescription:
      "Avtomatizirajte ponavljajoče se poslovne procese in povežite sisteme. Integracije po meri, avtomatizirani delovni tokovi in poročila, ki ekipi prihranijo čas.",
    h1: "Avtomatizacija poslovnih procesov, ki ekipi sprosti čas za pomembno delo",
    intro: [
      "Prepisovanje podatkov med sistemi, priprava istih poročil vsak mesec, lovljenje odobritev po e-pošti: takšne naloge vsak teden vzamejo ure in povzročajo nepotrebne napake.",
      "Analiziramo vaše procese, prepoznamo, kaj je mogoče zanesljivo avtomatizirati, ter zgradimo integracije in delovne tokove, ki podatke prenesejo tja, kamor morajo. Odločitve ostanejo v rokah ekipe, ponavljajoče se delo pa opravi programska oprema.",
    ],
    problems: [
      {
        title: "Ročni vnos podatkov",
        description:
          "Iste informacije se vnašajo v več sistemov, kar vzame čas in povzroča neskladja.",
      },
      {
        title: "Počasne odobritve",
        description:
          "Zahtevki se izgubijo v e-poštnih nitih in nihče ne ve, kaj čaka in kdo je odgovoren.",
      },
      {
        title: "Zamudno poročanje",
        description:
          "Mesečna poročila zahtevajo ročno izvažanje, čiščenje in združevanje podatkov.",
      },
      {
        title: "Napake v ključnih procesih",
        description:
          "Podatki za plače, izdajanje računov ali stanje zalog so odvisni od ročnih korakov, kjer se hitro zmotimo.",
      },
    ],
    sections: [
      {
        title: "Kaj avtomatiziramo",
        body: [
          "Integracije med računovodskimi, ERP, CRM, spletnimi trgovinami in kadrovskimi sistemi. Delovne tokove odobritev z obvestili, eskalacijami in revizijskimi sledmi. Avtomatizirana poročila in nadzorne plošče neposredno iz izvornih sistemov. Generiranje dokumentov, kot so računi, pogodbe in povzetki. Načrtovana opravila za uvoze, sinhronizacijo in preverjanje kakovosti podatkov.",
        ],
      },
      {
        title: "Zanesljivo že v zasnovi",
        body: [
          "Avtomatizacija ima vrednost le, če ji lahko zaupate. Integracije gradimo z beleženjem, ponovnimi poskusi, opozorili in jasnim obravnavanjem napak, tako da so težave vidne in popravljive.",
        ],
      },
      {
        title: "Začnite z malim, dokažite vrednost",
        body: [
          "Običajno začnemo s procesom, ki ekipi vzame največ časa, ga avtomatiziramo od začetka do konca in izmerimo učinek. Nato nadaljujemo z naslednjim.",
        ],
      },
    ],
    process: [
      {
        title: "Popis procesov",
        description:
          "Dokumentiramo, kako delo poteka danes, vključno z izjemami in ročnimi koraki.",
      },
      {
        title: "Ocena priložnosti",
        description:
          "Kateri koraki se dajo zanesljivo avtomatizirati ter kakšna sta trud in korist.",
      },
      {
        title: "Izvedba",
        description:
          "Integracije, delovni tokovi in nadzorne plošče, zgrajeni in preizkušeni z resničnimi podatki.",
      },
      { title: "Uvedba", description: "Postopen prehod z nadzorom in rezervnimi postopki." },
      {
        title: "Nenehne izboljšave",
        description: "Nadaljnja avtomatizacija na podlagi rezultatov in povratnih informacij.",
      },
    ],
    technologies: [
      "Node.js",
      "TypeScript",
      "REST in webhook integracije",
      "Načrtovana opravila",
      "MongoDB",
      "PostgreSQL",
      "Generiranje e-pošte in PDF",
    ],
    benefits: [
      {
        title: "Prihranjene ure vsak teden",
        description: "Ponavljajoča se opravila tečejo samodejno in dosledno.",
      },
      { title: "Manj napak", description: "Podatki se vnesejo enkrat in samodejno preverijo." },
      { title: "Hitrejše odločitve", description: "Ažurna poročila brez čakanja na konec meseca." },
      {
        title: "Preglednost",
        description: "Jasne revizijske sledi za odobritve in spremembe podatkov.",
      },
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
        question: "Kateri procesi so najprimernejši za avtomatizacijo?",
        answer:
          "Ponavljajoči se procesi, ki temeljijo na pravilih in se pogosto izvajajo, kot so prenosi podatkov med sistemi, redna poročila, odobritve in obvestila.",
      },
      {
        question: "Ali se lahko povežete s programi, ki jih že uporabljamo?",
        answer:
          "V večini primerov da. Mnoge poslovne aplikacije ponujajo API-je ali izvoze podatkov. Med oceno preverimo možnosti za vsak sistem.",
      },
      {
        question: "Kaj se zgodi, če avtomatiziran proces odpove?",
        answer:
          "Naše integracije beležijo vsak zagon, ponovijo začasno neuspešne poskuse in opozorijo prave ljudi, ko je potreben ročni poseg.",
      },
      {
        question: "Ali za začetek potrebujemo velik proračun?",
        answer:
          "Ne. Pogosto začnemo z enim jasno opredeljenim procesom, ki hitro prinese vrednost in pomaga pri odločitvi, kaj avtomatizirati naslednje.",
      },
    ],
    cta: {
      title: "Katero opravilo vaša ekipa ponavlja vsak teden?",
      body: "Opišite nam ga. Ocenili bomo, ali ga je mogoče zanesljivo avtomatizirati in kaj bi to zahtevalo.",
    },
  },
];
