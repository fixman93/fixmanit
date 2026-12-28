import type { IndustryContent } from "@/content/types";

export const industries: IndustryContent[] = [
  {
    slug: "hospitality",
    icon: "hotel",
    name: "Gostinstvo in turizem",
    summary:
      "Programska oprema za hotele, penzione in turistična podjetja: kadrovska operativa, storitve za goste in integracije.",
    seoTitle: "Razvoj programske opreme za gostinstvo in turizem",
    seoDescription:
      "Programska oprema po meri za hotele in turistična podjetja: načrtovanje izmen, operativne nadzorne plošče, aplikacije za goste in integracije z obstoječimi sistemi.",
    h1: "Razvoj programske opreme za gostinstvo in turizem",
    intro: [
      "Gostinstvo temelji na ljudeh, času in usklajevanju. Izmene, sezonske konice, več oddelkov in gostje, ki pričakujejo, da vse deluje, so odvisni od tega, da informacija pravočasno doseže pravo osebo.",
      "Razvijamo programsko opremo, ki podpira operativo v ozadju in izboljšuje izkušnjo gostov, zasnovano okoli realnosti izmenskega dela, sezonskih ekip in nizkih marž.",
    ],
    challenges: [
      {
        title: "Zahtevno načrtovanje izmen",
        description:
          "Izmene po oddelkih, delo s krajšim delovnim časom in sezonski delavci, razpoložljivost, dopusti in pravila, ki se razlikujejo po vlogah.",
      },
      {
        title: "Sezonska nihanja",
        description:
          "Velikost ekipe in obseg dela se med letom močno spreminjata, orodja pa morajo temu slediti.",
      },
      {
        title: "Razdrobljeni sistemi",
        description:
          "Sistemi za upravljanje nastanitev, blagajne, plače in rezervacije le redko dobro delijo podatke.",
      },
      {
        title: "Ročno poročanje",
        description: "Stroški dela, nadure in kazalniki zasedenosti se pogosto pripravljajo ročno.",
      },
    ],
    solutions: [
      {
        title: "Upravljanje kadrov",
        description:
          "Načrtovanje izmen, evidenca prisotnosti, dopusti in nadure, prilagojeni izmenskemu delu.",
      },
      {
        title: "Operativne nadzorne plošče",
        description: "En pregled kadrov, nalog in ključnih številk po oddelkih ali lokacijah.",
      },
      {
        title: "Aplikacije za goste",
        description:
          "Aplikacije za rezervacije, naročila in storitve, neposredno povezane z operativo.",
      },
      {
        title: "Povezovanje sistemov",
        description: "Povežite PMS, blagajno, računovodstvo in plače, da podatki tečejo samodejno.",
      },
    ],
    capabilities: [
      "Načrtovanje izmen in razporedov",
      "Zahtevki za dopust in odobritve",
      "Evidenca nadur in delovnega časa",
      "Upravljanje več lokacij",
      "Mobilni dostop za zaposlene",
      "Priprava podatkov za plače",
      "Mesečna kadrovska statistika",
      "Integracije z obstoječimi gostinskimi sistemi",
    ],
    relatedServices: [
      "custom-software-development",
      "business-automation",
      "mobile-app-development",
    ],
    relatedProjects: ["fixmanhr", "foodnesi"],
    faqs: [
      {
        question: "Ali se lahko povežete z našim sistemom za upravljanje nastanitev ali blagajno?",
        answer:
          "V mnogih primerih da. Integracija je odvisna od API-jev ali izvozov podatkov, ki jih ponujajo vaši ponudniki. Možnosti preverimo zgodaj, da veste, kaj je izvedljivo.",
      },
      {
        question: "Ali imate izkušnje s programsko opremo za izmensko delo?",
        answer:
          "Da. Razvili smo FixmanHR, lastno aplikacijo za upravljanje kadrov v restavracijah, ki pokriva urnike, dopuste, nadure, plačila in mesečno statistiko.",
      },
      {
        question: "Ali lahko zaposleni sistem uporabljajo na telefonu?",
        answer:
          "Da. Zaposleni v gostinstvu redko sedijo za mizo, zato vmesnike že od začetka načrtujemo za mobilne naprave.",
      },
    ],
  },
  {
    slug: "restaurant-management",
    icon: "utensils",
    name: "Upravljanje restavracij",
    summary:
      "Programska oprema za kadre, operativo in zmanjševanje zavržene hrane v restavracijah in kavarnah.",
    seoTitle: "Programska oprema za upravljanje restavracij",
    seoDescription:
      "Programska oprema po meri za restavracije: urniki zaposlenih, dopusti in nadure, plačila, statistika ter orodja za zmanjševanje zavržene hrane.",
    h1: "Programska oprema za restavracije, zgrajena za resnične kuhinje in jedilnice",
    intro: [
      "Restavracije delujejo z nizkimi maržami in z malo časa za administracijo. Vodje usklajujejo urnike, nenadne odsotnosti, nadure, naročila dobaviteljem in mesečne plače, pogosto s papirjem, klepetalnimi skupinami in preglednicami.",
      "Za to okolje smo že razvijali programsko opremo. Izkušnje z razvojem FixmanHR za restavracijske ekipe in Foodnesi za zmanjševanje zavržene hrane pomenijo, da razumemo vsakdanji ritem gostinskih podjetij.",
    ],
    challenges: [
      {
        title: "Urniki, ki se spreminjajo vsak teden",
        description:
          "Izmene so odvisne od rezervacij, dogodkov in sezone, spremembe pa morajo zaposleni izvedeti takoj.",
      },
      {
        title: "Evidenca ur in nadur",
        description:
          "Natančen delovni čas je ključen za pošteno plačilo in skladnost z delovno zakonodajo, a se pogosto vodi ročno.",
      },
      {
        title: "Priprava plač",
        description:
          "Zbiranje ur, dopustov, dodatkov in akontacij za obračun plač vsak mesec vzame ure.",
      },
      {
        title: "Presežki hrane",
        description:
          "Neprodana hrana ob koncu dneva pomeni izgubljen prihodek in nepotrebno zavrženje.",
      },
    ],
    solutions: [
      {
        title: "Urniki zaposlenih",
        description:
          "Hitro pripravite in objavite urnike ob upoštevanju razpoložljivosti, vlog in dopustov.",
      },
      {
        title: "Upravljanje dopustov in nadur",
        description: "Digitalni zahtevki, odobritve in samodejni izračun nadur.",
      },
      {
        title: "Plačila in statistika",
        description: "Mesečni pregledi ur, plačil in stroškov dela po zaposlenih in lokacijah.",
      },
      {
        title: "Prodaja presežkov hrane",
        description:
          "Hrano ob koncu dneva po znižani ceni ponudite strankam v bližini prek namenske aplikacije.",
      },
    ],
    capabilities: [
      "Evidenca zaposlenih in vlog",
      "Tedenski in mesečni urniki",
      "Upravljanje dopustov in odsotnosti",
      "Izračun nadur",
      "Evidenca plačil",
      "Mesečna statistika in izvozi",
      "Ponudbe in rezervacije presežkov hrane",
      "Podpora za več lokacij",
    ],
    relatedServices: [
      "custom-software-development",
      "mobile-app-development",
      "business-automation",
    ],
    relatedProjects: ["fixmanhr", "foodnesi"],
    faqs: [
      {
        question: "Ali je FixmanHR na voljo tudi drugim restavracijam?",
        answer:
          "FixmanHR je naš lasten produkt za upravljanje kadrov v restavracijah. Kontaktirajte nas, da preverimo, ali ustreza vašim potrebam ali je primernejša rešitev po meri.",
      },
      {
        question: "Ali lahko razvijete rešitev po meri za našo skupino restavracij?",
        answer:
          "Da. Če ima vaše poslovanje posebne procese, kot so centralne kuhinje, več blagovnih znamk ali franšize, lahko programsko opremo zgradimo okoli njih.",
      },
      {
        question: "Ali se lahko programska oprema poveže z blagajno in računovodstvom?",
        answer: "Pogosto da. Možnosti integracije vaših ponudnikov preverimo v fazi raziskave.",
      },
    ],
  },
];
