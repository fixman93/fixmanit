# Blog plan: FIXMAN

Cilj bloga je dovoditi potencijalne klijente s Googlea i AI tražilica (ChatGPT, Gemini, Perplexity, Copilot): ljude koji traže odgovor na pitanje prije nego što naruče razvoj softvera. Svaki članak odgovara na jedno konkretno pitanje i vodi prema jednoj usluzi i kontakt formi.

## Kome pišemo

1. **Vlasnici i direktori malih i srednjih firmi** (Slovenija, regija, EU) koji razmišljaju o vlastitom softveru, aplikaciji ili automatizaciji, ali nisu tehničari.
2. **Voditelji IT-a i produkta** kojima treba vanjski tim ili dodatni developeri.
3. **Gostinstvo i hoteli**: restorani, hoteli i catering kojima trebaju naručivanje, raspored smjena, HR i digitalizacija.

## Pravila pisanja (Google + AI)

Svaki članak mora imati:

- [ ] **Kratak odgovor u prvom odlomku** (2–4 rečenice). AI alati najčešće citiraju upravo taj dio.
- [ ] **Ključne zaključke** kao listu od 4–6 točaka.
- [ ] **H2 naslove formulirane kao pitanja ili jasne teme** koje ljudi stvarno traže.
- [ ] **Konkretne liste, korake i kontrolne liste**, a ne opći tekst.
- [ ] **Sekciju "Frequently asked questions" / "Pogosta vprašanja"** s 4–5 H3 pitanja i kratkim odgovorima.
- [ ] **2–4 interna linka**: na uslugu (`/en/services/...`), na srodni članak i na kontakt.
- [ ] **SEO naslov do 51 znak** (stranica dodaje " | FIXMAN") i **meta opis do 160 znakova**.
- [ ] **Između 1.200 i 2.000 riječi**: dovoljno za temu, bez punjenja.
- [ ] **Ključnu frazu u naslovu, prvom odlomku i jednom H2**, prirodno i bez ponavljanja.

Što nikad ne radimo:

- Ne izmišljamo statistike, klijente, rezultate, nagrade ni citate. Tvrdnje o zakonima i rokovima provjerimo prije objave.
- Ne pišemo cijene dok ih FIXMAN ne potvrdi.
- Ne prevodimo strojno: SL verzija je prilagođena slovenskom čitatelju i lokalnom kontekstu.
- Ne dodajemo tablice: editor u adminu ih ne podržava i briše ih kod spremanja. Usporedbe pišemo kao liste.

## Kategorije

| Slug                      | EN                      | SL                                   |
| ------------------------- | ----------------------- | ------------------------------------ |
| `custom-software`         | Custom software         | Programska oprema po meri            |
| `working-with-developers` | Working with developers | Sodelovanje z razvijalci             |
| `web-and-mobile`          | Web and mobile apps     | Spletne in mobilne aplikacije        |
| `automation-and-ai`       | Automation and AI       | Avtomatizacija in umetna inteligenca |
| `hospitality-tech`        | Hospitality technology  | Tehnologija za gostinstvo            |

## Plan za sljedeće 2 godine

Svakih 4 dana izlazi jedna tema na EN i SL, što je oko 90 tema godišnje. Plan se oslanja na tri principa:

1. **Tematski autoritet.** Google i AI alati preporučuju izvore koji temu pokrivaju u širinu i dubinu, a ne pojedinačne članke. Zato su teme podijeljene u 12 skupina, a svaka skupina pokriva jednu uslugu ili temu iz više kutova. Članci se međusobno linkaju i svi vode na stranicu usluge.
2. **Jedna tema, jedan upit.** Svaka tema ima svoju glavnu ključnu frazu po jeziku i nijedna se ne ponavlja. Kad dva članka ciljaju isti upit, natječu se jedan s drugim i oba lošije rangiraju.
3. **Iskustvo i točnost.** Ništa izmišljeno, pravne tvrdnje se provjeravaju, a tvoji primjeri iz prakse dodaju ono što konkurencija i AI ne mogu prepisati.

| Razdoblje     | Fokus                                                                                                                                  |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Mjeseci 1–6   | Temelji: po 3–4 teme iz svake skupine (odluke o softveru, izbor partnera, MVP, automatizacija, gostinstvo, AI, GDPR, troškovi).        |
| Mjeseci 7–12  | Dubina: ostatak banke, uključujući lokalne teme (e-računi, davčno potrjevanje, poticaji, Maribor) i teme koje traže tvoje cijene.      |
| Mjeseci 13–18 | Kraj banke, a zatim teme koje cron predlaže sam. Prema podacima iz Search Consolea dodajemo teme za upite za koje se već pojavljujemo. |
| Mjeseci 19–24 | Uz nove teme i osvježavanje: članke starije od 12 mjeseci s najviše prikaza ažuriramo (nove informacije, bolji odgovori).              |

## Banka tema

Sve teme su u [src/content/blog-topics.ts](../src/content/blog-topics.ts): **144 teme u 15 skupina**, dovoljno za oko godinu i pol do dvije. Cron uzima teme redom, po jednu iz svake skupine, pa uzastopni članci pokrivaju različite usluge. Prve tri skupine ciljaju ljude koji traže izvođača (izrada web stranica, popravke i održavanje, SEO i UX) i idu prve u svakom krugu. Blog teme namjerno ne ciljaju glavne ključne riječi stranica usluga (npr. „izdelava spletnih strani”, „vzdrževanje programske opreme”), da članci ne konkuriraju vlastitim stranicama usluga.

| Skupina                   | Broj tema | Vodi na uslugu                     |
| ------------------------- | --------- | ---------------------------------- |
| Spletne strani            | 5         | Website development                |
| Popravke i održavanje     | 4         | Software maintenance & repair      |
| SEO i UX                  | 6         | SEO, UI/UX design                  |
| Programska oprema po meri | 13        | Custom software, Consulting        |
| Sodelovanje z razvijalci  | 13        | Consulting, Dedicated developers   |
| Spletne aplikacije        | 13        | Web applications                   |
| Avtomatizacija            | 12        | Business automation                |
| Gostinstvo                | 13        | Hospitality, Restaurants, Foodnesi |
| Mobilne aplikacije        | 11        | Mobile apps                        |
| Umetna inteligenca        | 11        | Business automation                |
| Kadri i HR (FixmanHR)     | 9         | FixmanHR                           |
| Sigurnost i GDPR          | 10        | Custom software, Consulting        |
| Razvoj proizvoda          | 10        | Web, Consulting                    |
| Slovenija (lokalno)       | 8         | Automation, Consulting             |
| Troškovi i budžet         | 6         | Consulting, Web, Mobile            |

- **25 tema s pravnim ili regulatornim tvrdnjama** označeno je za provjeru (`factCheck`). Uz te skice dobiješ popis tvrdnji koje treba provjeriti.
- **3 teme čekaju tvoje cijene** (`requires`): koliko košta softver po mjeri, web aplikacija i mobilna aplikacija. Cron ih preskače dok ne dobijem okvirne cijene.
- **Kad se banka potroši**, cron sam predloži novu temu: dobije popis svih postojećih tema i članaka, a prijedlog koji je previše sličan nekoj postojećoj odbija i traži drugi.

Kako se sprječavaju duplikati:

1. Svaka tema ima trajan ključ (`key`). Cron uzima samo temu čiji ključ još nema nijedan članak, bez obzira je li skica ili objavljen.
2. Ključne fraze u banci su jedinstvene, što se provjerava prije svakog pokretanja.
3. Claude kod pisanja dobije popis svih postojećih članaka, s uputom da ne ponavlja njihov sadržaj i da linka na objavljene.
4. Slug je jedinstven po jeziku.

Ako skicu obrišeš, tema se vraća u red i cron je drugi put piše ispočetka.

## Kako radi cron

Cron radi unutar Vercela (Vercel Cron Jobs), bez posebnog servera:

1. Vercel u 6:00 UTC (7:00 po našem vremenu) 1., 5., 9., 13., 17., 21., 25. i 29. u mjesecu pozove `/api/cron/draft-post`. Raspored je u `vercel.json`.
2. Ruta provjerava `CRON_SECRET`, uzme sljedeću temu i preko Claude API-ja (Claude Opus 5.5) paralelno napiše EN i SL verziju. Traje oko 2–3 minute.
3. Članci se spremaju kao **skice**: ništa nije javno.
4. Na `CONTACT_NOTIFICATION_EMAIL` (ili `BLOG_REVIEW_EMAIL`) stiže email s linkovima na pregled i popisom tvrdnji za provjeru.
5. **Ti pregledaš i objaviš.** Admin → Posts → Preview: napomene za provjeru vidiš na vrhu, samo ti. Ako je sve u redu, klikni Publish.

Zaštite:

- Ako 3 teme već čekaju pregled, cron ne piše nove, da se skice ne gomilaju.
- Dva pokretanja u razmaku manjem od 3 dana ne prave dvije teme.
- Nikad se ne pokreću dva pisanja istovremeno.

Za skicu odmah, bez čekanja crona: Admin → Posts → **Write next draft now**.

Trošak: jedna tema na dva jezika je oko 0,30–0,60 USD na Claude API-ju, odnosno oko 30–50 USD godišnje uz ovaj ritam. Točan trošak vidiš na console.anthropic.com.

Postojeći ručni put i dalje radi: Markdown datoteke u `blog/posts/` i `npm run blog:import`, za članke koje pišeš sam ili ovdje sa mnom.

## Kako pregledati AI skicu (5–10 minuta)

- [ ] Je li **kratak odgovor** na početku stvarno odgovor na pitanje iz naslova?
- [ ] Ima li išta **izmišljeno**: brojke, klijenti, rezultati, tvrdnje o FIXMAN-u?
- [ ] Jesu li **tvrdnje iz napomena** točne? Za pravne teme provjeri službeni izvor.
- [ ] Zvuči li **slovenski** prirodno? Ako ne, popravi u editoru.
- [ ] Možeš li dodati **jednu rečenicu iz vlastitog iskustva**? To najviše podiže kvalitetu, i za Google i za AI.
- [ ] Ima li članak **naslovnu sliku** (upload u editoru)?
- [ ] Objavi **obje jezične verzije**.

Ako tema ne valja, obriši obje skice. Ako želiš da se tema nikad ne vrati, javi mi da je uklonim iz banke.

## Tehnički koraci za Google i AI tražilice

Prije starta bloga:

- [ ] **Popraviti kontakt formu na Vercelu.** Bez nje blog ne donosi upite.
- [ ] **Google Search Console**: verificirati domenu i poslati `https://fixmanit.com/sitemap.xml`.
- [ ] **Bing Webmaster Tools**: verificirati (može uvoz iz Search Consolea) i poslati sitemap. ChatGPT i Copilot se u pretraživanju jako oslanjaju na Bingov indeks.
- [ ] **Profil autora** (Admin → Account): pravo ime, funkcija, kratka biografija i LinkedIn. Sada je autor "Fixman" bez opisa. Google i AI daju veću težinu sadržaju s prepoznatljivim stručnim autorom.
- [x] **Podaci tvrtke**: naziv, adresa, matični i davčni broj su u kodu. U Admin → Settings dodaj još LinkedIn i telefon.

Nakon starta:

- [ ] **Naslovna slika za svaki članak** (upload u adminu), za ljepše dijeljenje na LinkedInu i u rezultatima.
- [ ] **Vanjski spomeni**: LinkedIn stranica tvrtke i dijeljenje svakog članka, Google Business Profile, poslovni imenici (npr. Bizi.si) i B2B imenici IT tvrtki (Clutch, GoodFirms). AI alati preporučuju firme koje se spominju na više mjesta na internetu.
- [ ] **IndexNow**: automatska obavijest Bingu kad se članak objavi (može biti dio crona).
- [ ] Opcionalno: podrška za tablice u editoru, FAQ strukturirani podaci za članke, `llms.txt`.

AI crawleri (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended) trenutno smiju čitati stranicu, jer `robots.txt` blokira samo `/admin` i `/api`. Tako treba ostati.

## Mjerenje (jednom mjesečno)

- **Search Console**: prikazi, klikovi i stvarni upiti po članku. Prema njima prilagođavamo naslove i nove teme.
- **GA4 → izvori prometa**: posjete s `chatgpt.com`, `perplexity.ai`, `gemini.google.com` i `copilot.microsoft.com`.
- **Upiti s kontakt forme**: s koje stranice je klijent došao.
- **Ručni test**: postaviti ChatGPT-u, Geminiju i Perplexityju 5–10 ciljnih pitanja (npr. "kako izabrati firmu za razvoj softvera u Sloveniji") i bilježiti spominje li se FIXMAN.

Prvi rezultati na Googleu obično dolaze nakon 2–4 mjeseca redovnog objavljivanja.

## Što trebaš potvrditi

1. **Okvirne cijene** za tri blokirane teme (softver po mjeri, web aplikacija, mobilna aplikacija): rasponi po veličini projekta, ako ih želiš javno. Upišem ih u `facts`, pa ih cron koristi.
2. **Autor**: tko potpisuje članke (ime, funkcija, LinkedIn). Postavi `BLOG_AUTHOR_EMAIL` na Vercelu ako to nije prvi admin.
3. **Primjeri iz prakse**: kad imaš iskustvo vezano uz neku temu iz banke, javi mi 1–2 rečenice. Upišem ih u `facts` te teme.
