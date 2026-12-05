/* ============================================================================
   content.js — Alex Poliak Portfolio
   Jediný súbor, ktorý meníš pri úprave obsahu. Bez admin panelu.
   Texty sú dvojjazyčné: { sk: "...", en: "..." }. Farby a poradie sekcií nižšie.
   ============================================================================ */

window.CV_DATA = {

  meta: {
    name: "Alex Poliak",
    accent:  "#d6ff4b",   // hlavná farba (limetková)
    accent2: "#ff9d54",   // doplnková farba (oranžová)
    accent3: "#7cc5ff",   // treťia farba (jemná modrá — použitá pri certifikátoch)
    photo: "",            // vlož URL fotky; ak je prázdne, zobrazí sa monogram "AP"
    cvFile: "",           // odkaz na hotové PDF; ak je prázdne, tlačidlo "Stiahnuť CV (PDF)" vytlačí túto stránku
    siteUrl: "https://apoliak.sk/",  // plná URL stránky — pre OG náhľad a SEO
    ogImage: "og-image.png",      // náhľad pri zdieľaní odkazu (PNG — WhatsApp, Messenger ani LinkedIn nevedia SVG)
    location: { sk: "Nová Dedinka, Slovensko", en: "Nová Dedinka, Slovakia" },
    locality: "Nová Dedinka",     // obec pre JSON-LD (schema.org PostalAddress)
    birth: { sk: "25. 8. 2008", en: "25 Aug 2008" },
    birthISO: "2008-08-25",       // strojovo čitateľný dátum pre JSON-LD
    title: { sk: "Alex Poliak — weby, AI a programy pre malé firmy", en: "Alex Poliak — websites, AI and software for small businesses" },
    description: { sk: "Študent elektrotechniky, ktorý popri škole podniká pod značkou Apoliak: weby na mieru pre malé firmy, AI školenia, programy na opakovanú prácu a osobný AI asistent Jarvis.", en: "Electrical engineering student running a business under the Apoliak brand alongside school: custom websites for small businesses, AI training, programs for repetitive work and Jarvis, a personal AI assistant." }
  },

  hero: {
    available: true,
    /* veľká veta v úvode stránky; časť v [hranatých zátvorkách] dostane zvýrazňovač */
    headline: { sk: "Som Alex. Robím [weby, AI a programy] pre malé firmy.", en: "I'm Alex. I build [websites, AI and software] for small businesses." },
    status: { sk: "podnikám a beriem nové zákazky", en: "running my own business, open to new projects" },
    role: { sk: "Študent elektrotechniky • Web, AI & Odoo", en: "Electrical Engineering Student • Web, AI & Odoo" },
    bio: { sk: "Študujem elektrotechniku a popri škole podnikám pod značkou Apoliak. Robím weby na mieru pre malé firmy, učím firmy pracovať s AI, píšem programy na prácu, ktorú ľudia robia stále dookola, a vyvíjam osobného AI asistenta Jarvis. Vo firmách 4B2B advisory a Implemento mám na starosti administratívu, Odoo a IT. Rád tvorím webové projekty a testujem nové AI modely.", en: "I study electrical engineering and run my own business under the Apoliak brand alongside school. I build custom websites for small businesses, teach companies to work with AI, write programs for the work people keep repeating and develop Jarvis, a personal AI assistant. At 4B2B advisory and Implemento I look after administration, Odoo and IT. I enjoy building web projects and testing new AI models." }
  },

  links: [
    { label: { sk: "e-mail", en: "email" }, url: "mailto:alexpoliak21@gmail.com" },
    { label: { sk: "telefón", en: "phone" }, url: "tel:+421918223478" },
    { label: { sk: "GitHub", en: "GitHub" }, url: "https://github.com/Apoliak7777" }
  ],

  sections: {
    order: ["businesses", "experience", "projects", "skills", "education", "certificates", "interests"],
    businesses:   { show: true, label: { sk: "Biznisy a projekty", en: "Businesses & projects" },
                    nav: { sk: "Projekty", en: "Projects" },
                    lead: { sk: "Všetko, čo som postavil a prevádzkujem pod značkou Apoliak. Každý riadok vedie na živý web.", en: "Everything I have built and run under the Apoliak brand. Every row leads to a live site." },
                    servicesLabel: { sk: "Ďalšie služby", en: "More services" },
                    /* skupiny služieb — poradie tu = poradie na stránke; služba sa zaradí poľom cat */
                    groups: [
                      { key: "web",  label: { sk: "Weby a viditeľnosť", en: "Websites & visibility" } },
                      { key: "ai",   label: { sk: "AI pre firmy", en: "AI for businesses" } },
                      { key: "soft", label: { sk: "Programy a výroba na mieru", en: "Custom software & making" } }
                    ] },
    experience:   { show: true, label: { sk: "Skúsenosti", en: "Experience" },
                    /* skúsenosti a vzdelanie sú na stránke spolu ako jedna časová os */
                    journey: { sk: "Cesta", en: "Journey" },
                    journeyLead: { sk: "Práca, škola a certifikáty rok po roku.", en: "Work, school and certificates, year by year." } },
    projects:     { show: true, label: { sk: "Vlastné projekty", en: "Own projects" },
                    /* odkaz pod sekciou na podstránku so všetkými projektami */
                    more: { url: "projekty.html", count: 9,
                            label: { sk: "Pozrieť všetky projekty", en: "See all projects" } } },
    skills:       { show: true, label: { sk: "Schopnosti", en: "Skills" } },
    education:    { show: true, label: { sk: "Vzdelanie", en: "Education" } },
    certificates: { show: true, label: { sk: "Certifikáty", en: "Certificates" } },
    interests:    { show: true, label: { sk: "Záujmy", en: "Interests" } },
    contact:      { label: { sk: "Kontakt", en: "Contact" },
                    title: { sk: "Napíšte mi.", en: "Get in touch." },
                    lead: { sk: "Potrebujete web, nastaviť AI alebo program na mieru? Napíšte mi alebo zavolajte.", en: "Need a website, an AI setup or custom software? Write to me or give me a call." } }
  },

  experience: [
    {
      current: true, year: 2026, kind: { sk: "podnikanie", en: "business" },
      when: { sk: "2026 — teraz", en: "2026 — present" },
      title: { sk: "Vlastné podnikanie", en: "Own business" },
      company: { sk: "Apoliak — weby, AI a online služby pre firmy", en: "Apoliak — websites, AI and online services for businesses" },
      desc: { sk: "Pod vlastnou značkou prevádzkujem jedenásť online služieb: od webov na mieru pre malé firmy cez AI školenia a e-faktúry až po osobného AI asistenta Jarvis. Služby navrhujem, staviam a prevádzkujem sám.", en: "Under my own brand I run eleven online services: from custom websites for small businesses through AI training and e-invoicing to Jarvis, a personal AI assistant. I design, build and run them myself." }
    },
    {
      current: true, year: 2026,
      when: { sk: "2026 — teraz", en: "2026 — present" },
      title: { sk: "Administratíva, Odoo a IT", en: "Administration, Odoo & IT" },
      company: { sk: "4B2B advisory s. r. o. a IMPLEMENTO s. r. o., Bratislava", en: "4B2B advisory s. r. o. and IMPLEMENTO s. r. o., Bratislava" },
      desc: { sk: "Dve firmy s tým istým majiteľom. Administratívna agenda, práca v ERP systéme Odoo vrátane demo inštancií pre klientov a IT úlohy.", en: "Two companies with the same owner. Administration, work in the Odoo ERP system including demo instances for clients, and IT tasks." }
    },
    {
      year: 2026,
      when: { sk: "Január – Júl 2026", en: "January – July 2026" },
      title: { sk: "Zamestnanec", en: "Employee" },
      company: { sk: "Cinema City Slovakia — Eurovea, Bratislava", en: "Cinema City Slovakia — Eurovea, Bratislava" },
      desc: { sk: "Zákaznícky servis, predaj lístkov a starostlivosť o návštevníkov. Rozvinul som komunikačné a organizačné zručnosti v rýchlom prostredí.", en: "Customer service, ticket sales and guest care. Developed communication and organizational skills in a fast-paced environment." }
    },
    {
      year: 2026,
      when: { sk: "Máj – Jún 2026", en: "May – June 2026" },
      title: { sk: "Erazmus stáž — Servisný technik", en: "Erasmus Internship — Service Technician" },
      company: { sk: "Penax — Petr Sýba s.r.o., Teplice-Kladruby, Česko", en: "Penax — Petr Sýba s.r.o., Teplice-Kladruby, Czech Republic" },
      desc: { sk: "Praktická stáž v servise. Získavanie skúseností s technickou prácou, náradím a riešením problémov.", en: "Practical service internship. Gaining hands-on experience with technical work, tools and problem solving." }
    },
    {
      year: 2025,
      when: { sk: "November 2025", en: "November 2025" },
      title: { sk: "Web Developer (projektová spolupráca)", en: "Web Developer (project collaboration)" },
      company: { sk: "wireadvise, Miami, USA", en: "wireadvise, Miami, USA" },
      desc: { sk: "Kompletný vývoj a realizácia webovej stránky na mieru. Zabezpečenie technickej správy a pravidelnej údržby firemných webových portálov, optimalizácia výkonu a používateľského prostredia pre vyššiu stabilitu webu.", en: "Full custom website development and deployment. Technical maintenance and regular updates of company web portals, performance and UX optimization for better site stability." }
    },
    {
      year: 2024,
      when: { sk: "November 2024 – November 2025", en: "November 2024 – November 2025" },
      title: { sk: "Zamestnanec", en: "Crew Member" },
      company: { sk: "McDonald's — DH Gastronomy s. r. o., Bratislava", en: "McDonald's — DH Gastronomy s. r. o., Bratislava" },
      desc: { sk: "Práca v tíme, obsluha zákazníkov a dodržiavanie štandardov. Rozvíjal som schopnosť pracovať pod tlakom a v tíme.", en: "Team work, customer service and following standards. Developed the ability to work under pressure and in a team." }
    }
  ],

  /* Biznisy — vlastné služby pod značkou Apoliak, všetky bežia naživo.
     featured = veľká karta hore; ostatné sú riadky v skupine podľa poľa cat
     (skupiny: sections.businesses.groups). img = náhľad webu v projekty-nahlady/.
     Názov píš ako „Meno — čo to je“: časť za pomlčkou sa v riadku ukáže ako popisok. */
  businesses: [
    {
      featured: true, cat: "web",
      title: { sk: "apoliak.online — weby a e-shopy na mieru", en: "apoliak.online — Custom Websites & E-shops" },
      desc: { sk: "Moja hlavná služba: weby a e-shopy pre reštaurácie, salóny, autoservisy, ambulancie a remeselníkov. Na webe je 63 živých ukážok na preklikanie a celý je v 9 jazykoch.", en: "My main service: websites and e-shops for restaurants, salons, car services, clinics and tradespeople. The site has 63 live demos to click through and runs in 9 languages." },
      url: "https://apoliak.online/",
      img: "projekty-nahlady/apoliak-online.webp",
      tags: ["Weby a e-shopy", "63 ukážok", "9 jazykov", "Vlastná doména"]
    },
    {
      featured: true, cat: "ai",
      title: { sk: "Jarvis — osobný AI asistent", en: "Jarvis — Personal AI Assistant" },
      desc: { sk: "Môj vlastný program: ChatGPT, Claude a Gemini v jednom okne, pošta s návrhmi odpovedí, klienti, úlohy, hlas a vyše 70 appiek. Predáva sa ako predplatné.", en: "My own program: ChatGPT, Claude and Gemini in one window, email with suggested replies, clients, tasks, voice and over 70 apps. Sold as a subscription." },
      url: "https://jarvis.apoliak.sk/",
      img: "projekty-nahlady/jarvis.webp",
      tags: ["Windows", "AI", "70+ appiek", "Predplatné"]
    },
    {
      cat: "ai",
      title: { sk: "AI Učenie — školenia práce s AI", en: "AI Učenie — AI Training" },
      desc: { sk: "Online školenie pre malé firmy a živnostníkov: ako pracovať s ChatGPT a Claude na vlastných mailoch, ponukách a tabuľkách, jeden na jedného.", en: "Online training for small businesses and sole traders: working with ChatGPT and Claude on their own emails, quotes and spreadsheets, one to one." },
      url: "https://aiucenie.online/",
      img: "projekty-nahlady/ai-ucenie.webp",
      tags: ["AI", "Školenia", "Online"]
    },
    {
      cat: "ai",
      title: { sk: "Nastavenie AI pre firmu — ChatGPT a Claude napojené na prácu", en: "AI Setup for Businesses — ChatGPT and Claude Connected to Your Work" },
      desc: { sk: "Firme nastavím ChatGPT alebo Claude tak, aby poznal jej ceny, služby a tón a videl do mailu, kalendára a dokumentov. Odpovede a ponuky potom pripraví AI, človek ich len skontroluje a odošle.", en: "I set up ChatGPT or Claude for a company so it knows its prices, services and tone and can see its email, calendar and documents. AI then drafts the replies and quotes; a person just checks and sends them." },
      url: "https://aiucenie.online/nastavenie-ai/",
      img: "projekty-nahlady/nastavenie-ai.webp",
      tags: ["AI", "Nastavenie na mieru", "Pre firmy"]
    },
    {
      cat: "soft",
      title: { sk: "Rutino — programy na opakovanú prácu", en: "Rutino — Programs for Repetitive Work" },
      desc: { sk: "Napíšem firme program na prácu, ktorú robí stále dookola: cenové ponuky, faktúry z PDF či zákazky v Exceli. Program aj zdrojový kód potom patria firme.", en: "I write a company a program for the work it keeps repeating: quotes, invoices from PDF or orders in Excel. The program and its source code then belong to the company." },
      url: "https://rutino.online/",
      img: "projekty-nahlady/rutino.webp",
      tags: ["Automatizácie", "Na mieru"]
    },
    {
      cat: "soft",
      title: { sk: "Revízor — e-faktúry od roku 2027", en: "Revízor — E-invoices from 2027" },
      desc: { sk: "Od 1. 1. 2027 budú firmám chodiť faktúry ako XML. Revízor z nich spraví normálnu faktúru a skontroluje ich podľa 1 144 pravidiel, bez internetu.", en: "From 1 January 2027 companies will receive invoices as XML. Revízor turns them into a normal invoice and checks them against 1,144 rules, offline." },
      url: "https://efaktury.apoliak.sk/",
      img: "projekty-nahlady/efaktury.webp",
      tags: ["E-faktúry", "Peppol", "Offline"]
    },
    {
      cat: "web",
      title: { sk: "Okejo — STK pre e-shopy", en: "Okejo — E-shop Check-up" },
      desc: { sk: "Prejdem e-shop ako zákazník, skontrolujem nákup, rýchlosť a povinnosti zo zákona o ochrane spotrebiteľa a doplním funkciu na odstúpenie od zmluvy.", en: "I go through an e-shop as a customer, check the checkout, speed and consumer-protection duties, and add the withdraw-from-contract function." },
      url: "https://okejo.online/",
      img: "projekty-nahlady/okejo.webp",
      tags: ["E-shopy", "Kontrola"]
    },
    {
      cat: "web",
      title: { sk: "ťukni — NFC tabuľky na Google recenzie", en: "ťukni — NFC Cards for Google Reviews" },
      desc: { sk: "Tabuľka na pult: zákazník k nej priloží mobil a hneď sa mu otvorí hodnotenie firmy na Googli. Tabuľku prepojím s profilom firmy a osobne namontujem.", en: "A card for the counter: a customer taps it with their phone and the company's Google review page opens straight away. I link it to the company profile and mount it in person." },
      url: "https://tukni.online/",
      img: "projekty-nahlady/tukni.webp",
      tags: ["NFC", "Google recenzie"]
    },
    {
      cat: "web",
      title: { sk: "Apoliak Mapy — profily na Google Mapách", en: "Apoliak Mapy — Google Maps Profiles" },
      desc: { sk: "Nastavím a udržiavam profil podniku na Google Mapách: otváracie hodiny, fotky, príspevky a odpovede na recenzie.", en: "I set up and look after a business profile on Google Maps: opening hours, photos, posts and replies to reviews." },
      url: "https://mapy.apoliak.sk/",
      img: "projekty-nahlady/mapy.webp",
      tags: ["Google Mapy", "Lokálne firmy"]
    },
    {
      cat: "soft",
      title: { sk: "Apoliak 3D — 3D tlač na zákazku", en: "Apoliak 3D — 3D Printing to Order" },
      desc: { sk: "Náhradné diely, držiaky, kryty a prototypy pre firmy z materiálov PLA a PETG, do veľkosti 30 × 30 × 30 cm.", en: "Spare parts, holders, covers and prototypes for businesses in PLA and PETG, up to 30 × 30 × 30 cm." },
      url: "https://3d.apoliak.sk/",
      img: "projekty-nahlady/3d-tlac.webp",
      tags: ["3D tlač", "PLA", "PETG"]
    },
    {
      cat: "soft",
      title: { sk: "Chyby na skúšku — tréning na príjem objednávok", en: "Chyby na skúšku — Order-desk Training" },
      desc: { sk: "Krátky tréning v prehliadači, na ktorom sa nový človek na príjme objednávok naučí chyby, ktoré sa vo firme opakujú, skôr než ich spraví u zákazníka.", en: "A short in-browser training where a new order-desk employee learns the mistakes a company keeps repeating before making them with a real customer." },
      url: "https://chybynaskusku.online/",
      img: "projekty-nahlady/chyby-na-skusku.webp",
      tags: ["Tréning", "Veľkoobchod"]
    }
  ],

  projects: [
    {
      featured: true,
      title: { sk: "wireadvise.net — firemný web (USA)", en: "wireadvise.net — Business Website (USA)" },
      desc: { sk: "Kompletný vývoj a nasadenie responzívnej webovej stránky pre americkú spoločnosť wireadvise. Frontend, optimalizácia rýchlosti, technická údržba a priebežné aktualizácie.", en: "Full development and deployment of a responsive website for US company wireadvise. Frontend, performance optimization, technical maintenance and ongoing updates." },
      url: "https://www.wireadvise.net/",
      img: "projekty-nahlady/wireadvise.webp",
      tags: ["HTML", "CSS", "Responsive", "Client Project", "Live"]
    },
    {
      /* tímový projekt z hackathonu; náhľad je záber z verejného traileru (release trailer-30s, 8,6 s) */
      title: { sk: "OUT OF REACH — hra z hackathonu NASA Space Apps", en: "OUT OF REACH — a game from the NASA Space Apps hackathon" },
      desc: { sk: "Tímová hra o prežití vo vesmíre v Unity a C#: misiu na Mars si navrhneš a potom ju 30 dní prežívaš, s výpočtami podľa dát NASA. Moja časť je simulácia misie, pohyb v beztiaži a testy.", en: "A team space-survival game in Unity and C#: you design a mission to Mars and then survive it for 30 days, with calculations based on NASA data. My part is the mission simulation, zero-gravity movement and tests." },
      url: "https://github.com/alex-slovakia/out-of-reach",
      img: "projekty-nahlady/out-of-reach.webp",
      tags: ["Unity", "C#", "NASA dáta", "Hackathon"]
    },
    {
      title: { sk: "Vianočný odpočet", en: "Christmas Countdown" },
      desc: { sk: "Odpočet do Vianoc v štýle tlačenej pohľadnice: nočná dedinka pod Tatrami so snežením, adventný kalendár, veniec, Tichá noc a pozdrav, ktorý sa dá poslať odkazom.", en: "A Christmas countdown styled as a printed postcard: a night village below the Tatras with snowfall, an advent calendar, a wreath, Silent Night and a greeting you can send as a link." },
      url: "https://apoliak7777.github.io/Christmas-timer/",
      img: "projekty-nahlady/christmas-timer.webp",
      tags: ["HTML", "CSS", "JavaScript", "Animácie", "Live"]
    },
    {
      title: { sk: "IP Infos — moja IP a údaje o adrese", en: "IP Infos — My IP and Address Details" },
      desc: { sk: "Ukáže tvoju verejnú IP hneď po otvorení a k tomu geolokáciu a poskytovateľa. Do poľa sa dá zadať aj cudzia IP alebo doména.", en: "It shows your public IP straight away, along with geolocation and provider. You can also type in someone else's IP or a domain." },
      url: "https://ipinfo.apoliak.sk/",
      img: "projekty-nahlady/ipinfo.webp",
      tags: ["Vanilla JS", "API", "Vlastná subdoména", "Live"]
    },
    {
      title: { sk: "Minecraft Hosting — web hostingu serverov", en: "Minecraft Hosting — Server Hosting Website" },
      desc: { sk: "Web pre hosting Minecraft serverov s balíčkami a cenníkom, postavený v Reacte a Vite.", en: "A Minecraft server hosting website with plans and pricing, built with React and Vite." },
      url: "https://apoliak7777.github.io/Hosting_Website/",
      img: "projekty-nahlady/minecraft-hosting.webp",
      tags: ["React", "Vite", "JavaScript"]
    },
    {
      title: { sk: "Maintenance stránka", en: "Maintenance Page" },
      desc: { sk: "Odstávková stránka, ktorá sa dá nasadiť na web počas údržby, aby návštevník nevidel chybu servera.", en: "A maintenance page to put up while a site is down for work, so a visitor does not hit a server error." },
      url: "https://apoliak7777.github.io/maintenance-website/",
      img: "projekty-nahlady/maintenance.webp",
      tags: ["HTML", "CSS", "PHP"]
    },
    {
      title: { sk: "Navždy spolu", en: "Navždy spolu" },
      desc: { sk: "Osobná stránka s odpočtom spoločného času a vlastnými animáciami v CSS, spravená ako darček.", en: "A personal page counting shared time with custom CSS animations, made as a gift." },
      url: "https://apoliak7777.github.io/love-website/",
      tags: ["CSS", "Animácie", "Osobný projekt"]
    },
    {
      title: { sk: "Toto portfólio (cvonline)", en: "This Portfolio (cvonline)" },
      desc: { sk: "Statické dvojjazyčné CV/portfólio bez frameworku — obsah v jednom súbore, svetlý aj tmavý režim, SEO, tlač do PDF a pripravené na bezplatný hosting.", en: "Static bilingual CV/portfolio without a framework — content in a single file, light and dark mode, SEO, print-to-PDF and ready for free hosting." },
      url: "https://github.com/Apoliak7777/Apoliak-CV-online",
      img: "projekty-nahlady/cv-online.webp",
      tags: ["HTML", "CSS", "JavaScript", "Open Source"]
    }
  ],

  skills: [
    { name: { sk: "Web Development", en: "Web Development" }, detail: { sk: "HTML5, CSS3, JavaScript, responzívny dizajn, weby na vlastných doménach", en: "HTML5, CSS3, JavaScript, responsive design, sites on my own domains" } },
    { name: { sk: "Programovanie", en: "Programming" }, detail: { sk: "JavaScript a Python (certifikáty Cisco vrátane Python Essentials 2 a Data Science Essentials), základy z kurzu IT Step Academy", en: "JavaScript and Python (Cisco certificates including Python Essentials 2 and Data Science Essentials), fundamentals from the IT Step Academy course" } },
    { name: { sk: "Umelá inteligencia", en: "Artificial Intelligence" }, detail: { sk: "ChatGPT a Claude v praxi, prompt engineering, AI asistenti a automatizácie, 20 certifikátov od Anthropicu", en: "ChatGPT and Claude in practice, prompt engineering, AI assistants and automation, 20 certificates from Anthropic" } },
    { name: { sk: "Odoo ERP", en: "Odoo ERP" }, detail: { sk: "Nastavenie aplikácií, demo inštancie pre klientov, import dát a PDF šablóny", en: "App configuration, demo instances for clients, data import and PDF templates" } },
    { name: { sk: "Siete a kyberbezpečnosť", en: "Networking & Cybersecurity" }, detail: { sk: "Základy sietí a Cisco Packet Tracer, etický hacking, zabezpečenie koncových zariadení, bezpečnosť na internete (certifikáty Cisco)", en: "Networking basics and Cisco Packet Tracer, ethical hacking, endpoint security, online safety (Cisco certificates)" } },
    { name: { sk: "Hardvér a IT podpora", en: "Hardware & IT Support" }, detail: { sk: "Hardvér počítačov a mobilov, operačné systémy, IT podpora a riešenie problémov používateľov (certifikáty Cisco)", en: "Computer and mobile hardware, operating systems, IT support and user troubleshooting (Cisco certificates)" } },
    { name: { sk: "Technické nástroje", en: "Technical Tools" }, detail: { sk: "Git a GitHub, Linux, Microsoft Office (Word, Excel, PowerPoint)", en: "Git and GitHub, Linux, Microsoft Office suite (Word, Excel, PowerPoint)" } },
    { name: { sk: "Jazyky", en: "Languages" }, detail: { sk: "Slovenčina (C2 – rodný), Angličtina (B1 – mierne pokročilý)", en: "Slovak (C2 – native), English (B1 – intermediate)" } }
  ],

  education: [
    {
      current: true, year: 2023,
      when: { sk: "September 2023 — doteraz", en: "September 2023 — present" },
      title: { sk: "Elektrotechnika v doprave a telekomunikáciách", en: "Electrical Engineering in Transport and Telecommunications" },
      place: { sk: "Stredná priemyselná škola dopravná, Kvačalova 20, Bratislava", en: "Secondary Industrial School of Transport, Kvačalova 20, Bratislava" },
      desc: { sk: "Štúdium zamerané na elektrotechniku, telekomunikácie a technické systémy v doprave.", en: "Studies focused on electrical engineering, telecommunications and technical systems in transport." }
    },
    {
      year: 2019,
      when: { sk: "September 2019 – September 2023", en: "September 2019 – September 2023" },
      title: { sk: "Programovací kurz – STEP IT Academy Junior", en: "Programming Course – STEP IT Academy Junior" },
      place: { sk: "IT Step Academy, Bratislava", en: "IT Step Academy, Bratislava" },
      desc: { sk: "Viacročný kurz programovania a základov IT pre mladých.", en: "Multi-year programming and IT fundamentals course for youth." }
    }
  ],

  /* Certifikáty — v render sa automaticky zoskupia podľa poľa "issuer".
     Poradie skupín = poradie prvého výskytu vydavateľa v tomto zozname.
     img = originál certifikátu (otvorí sa vo veľkom), náhľad je certifikaty/nahlady/<názov>.webp,
     w/h = rozmery náhľadu, url = overovací odkaz vydavateľa (tlačidlo „Overiť certifikát"). */
  certificates: [
    { issuer: "NASA Space Apps Challenge", when: { sk: "November 2026", en: "November 2026" }, title: "Galactic Problem Solver", img: "certifikaty/nasa-space-apps-2026.jpg", w: 560, h: 433,
      /* projekt z hackathonu: po otvorení certifikátu sa vedľa neho ukáže popis, odkazy a ukážka kódu.
         Kód je kópia súborov z GitHubu vo verzii odovzdanej na súťaž (projekty-kod/out-of-reach.json, vyrába ju
         _nastroje/projekt_kod.py), takže web nič nenačítava z cudzích serverov. Cesty vo files = FILES v skripte. */
      project: {
        kicker: { sk: "Projekt z hackathonu", en: "Hackathon project" },
        name: "OUT OF REACH",
        lead: { sk: "Hra o prežití vo vesmíre pre Windows. Najprv si navrhneš vlastnú misiu na Mars – náklad, kyslík, vodu, jedlo a energiu – a potom ju musíš 30 dní prežiť. Spotrebu, vzduch v kabíne aj oneskorenie spojenia so Zemou počíta zo skutočných dát NASA.",
                en: "A space-survival game for Windows. First you design your own mission to Mars – cargo, oxygen, water, food and power – and then you have to survive it for 30 days. Consumption, cabin air and the signal delay to Earth are calculated from real NASA data." },
        facts: [
          { k: { sk: "Súťaž", en: "Event" }, v: { sk: "NASA Space Apps Challenge, 14. – 15. 11. 2026, výzva Space Mission Design Game", en: "NASA Space Apps Challenge, 14–15 Nov 2026, challenge Space Mission Design Game" } },
          { k: { sk: "Tím", en: "Team" }, v: { sk: "Polish Alex Goats, 2 ľudia", en: "Polish Alex Goats, 2 people" } },
          { k: { sk: "Moja časť", en: "My part" }, v: { sk: "simulácia misie a zásob, pohyb aj v beztiaži, výstup do vesmíru na lane, kapitoly prežitia a automatické testy – programované s Claude Code", en: "mission and supply simulation, movement including zero gravity, the tethered spacewalk, survival chapters and automated tests – built with Claude Code" } },
          { k: { sk: "Technológie", en: "Tech" }, v: { sk: "Unity 6.3, C#, 544 + 178 automatických testov", en: "Unity 6.3, C#, 544 + 178 automated tests" } },
          { k: { sk: "Dáta NASA", en: "NASA data" }, v: { sk: "JPL Horizons (vzdialenosť Zem – Mars, oneskorenie spojenia), BVAD (kyslík, voda, jedlo), EPIC, GIBS, sieť DSN", en: "JPL Horizons (Earth–Mars distance, signal delay), BVAD (oxygen, water, food), EPIC, GIBS, the DSN" } }
        ],
        links: [
          { label: { sk: "Kód na GitHube", en: "Code on GitHub" }, url: "https://github.com/alex-slovakia/out-of-reach" },
          { label: { sk: "Hra pre Windows", en: "Game for Windows" }, url: "https://github.com/alex-slovakia/out-of-reach/releases/tag/spaceapps-2026-final" },
          { label: { sk: "Trailer (30 s)", en: "Trailer (30 s)" }, url: "https://github.com/alex-slovakia/out-of-reach/releases/tag/trailer-30s" },
          { label: { sk: "Projekt na Space Apps", en: "Project on Space Apps" }, url: "https://www.spaceappschallenge.org/2026/find-a-team/polish-alex-goats/" }
        ],
        codeTitle: { sk: "Ukážka môjho kódu", en: "A look at my code" },
        codeNote: { sk: "5 z 374 súborov C#, verzia odovzdaná na súťaž", en: "5 of 374 C# files, as submitted" },
        code: "projekty-kod/out-of-reach.json",
        files: [
          { path: "Assets/_OutOfReach/Scripts/Simulation/SignalDelay.cs", label: { sk: "Oneskorenie spojenia", en: "Signal delay" } },
          { path: "Assets/_OutOfReach/Scripts/Simulation/CrewMetabolicAssumptions.cs", label: { sk: "Spotreba posádky", en: "Crew consumption" } },
          { path: "Assets/_OutOfReach/Scripts/Simulation/CabinAtmosphere.cs", label: { sk: "Vzduch v kabíne", en: "Cabin air" } },
          { path: "Assets/_OutOfReach/Scripts/Simulation/EarthMarsReference.cs", label: { sk: "Vzdialenosť Zem – Mars", en: "Earth–Mars distance" } },
          { path: "Assets/_OutOfReach/Scripts/Player/TetheredRoute.cs", label: { sk: "Lano pri výstupe", en: "Tethered spacewalk" } }
        ]
      } },

    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "Claude 101", img: "certifikaty/claude-101.jpg", w: 560, h: 424, url: "https://verify.skilljar.com/c/uq8homniz6fr" },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "Claude Code 101", img: "certifikaty/claude-code-101.jpg", w: 560, h: 417 },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "Claude Code in Action", img: "certifikaty/claude-code-in-action.jpg", w: 560, h: 415, url: "https://verify.skilljar.com/c/ru8sua8vsdww" },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "Introduction to Claude Cowork", img: "certifikaty/claude-cowork.jpg", w: 560, h: 416 },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "AI Fluency: Framework & Foundations", img: "certifikaty/ai-fluency-framework-foundations.jpg", w: 560, h: 415 },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "Claude with the Anthropic API", img: "certifikaty/claude-anthropic-api.jpg", w: 560, h: 420, url: "https://verify.skilljar.com/c/gsan9wqwnmam" },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "AI Fluency: AI Capabilities & Limitations", img: "certifikaty/ai-fluency-capabilities-limitations.jpg", w: 560, h: 423 },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "Introduction to Subagents", img: "certifikaty/subagents.jpg", w: 560, h: 408 },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "Introduction to Agent Skills", img: "certifikaty/agent-skills.jpg", w: 560, h: 426 },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "AI Fluency for Nonprofits", img: "certifikaty/ai-fluency-nonprofits.jpg", w: 560, h: 414 },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "AI Fluency for Students", img: "certifikaty/ai-fluency-students.jpg", w: 560, h: 417 },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "AI Fluency for Educators", img: "certifikaty/ai-fluency-educators.jpg", w: 560, h: 418 },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "Model Context Protocol: Advanced Topics", img: "certifikaty/mcp-advanced-topics.jpg", w: 560, h: 418, url: "https://verify.skilljar.com/c/f8zjfiwfvasv" },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "Introduction to Model Context Protocol", img: "certifikaty/mcp-introduction.jpg", w: 560, h: 421, url: "https://verify.skilljar.com/c/jadk83o69zeh" },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "Claude with Google Vertex AI", img: "certifikaty/claude-google-vertex-ai.jpg", w: 560, h: 413, url: "https://verify.skilljar.com/c/k9tphskgvvax" },
    { issuer: "Anthropic", when: { sk: "Máj 2026", en: "May 2026" }, title: "Claude with Amazon Bedrock", img: "certifikaty/claude-amazon-bedrock.jpg", w: 560, h: 425, url: "https://verify.skilljar.com/c/e6nupvti8u4d" },
    { issuer: "Anthropic", when: { sk: "September 2026", en: "September 2026" }, title: "Claude Platform 101", img: "certifikaty/claude-platform-101.jpg", w: 560, h: 422 },
    { issuer: "Anthropic", when: { sk: "September 2026", en: "September 2026" }, title: "AI Fluency for Builders", img: "certifikaty/ai-fluency-builders.jpg", w: 560, h: 410 },
    { issuer: "Anthropic", when: { sk: "September 2026", en: "September 2026" }, title: "AI Fluency for K-12 Educators", img: "certifikaty/ai-fluency-k12-educators.jpg", w: 560, h: 421 },
    { issuer: "Anthropic", when: { sk: "September 2026", en: "September 2026" }, title: "AI Fluency for Creative Work", img: "certifikaty/ai-fluency-creative-work.jpg", w: 560, h: 412 },

    { issuer: "Vanderbilt University · Coursera", when: { sk: "December 2025", en: "December 2025" }, title: "Prompt Engineering for ChatGPT", img: "certifikaty/coursera-prompt-engineering-chatgpt.jpg", w: 560, h: 425, url: "https://coursera.org/verify/8A5BH7JHN4SU" },

    { issuer: "Cisco Networking Academy", when: { sk: "September 2026", en: "September 2026" }, title: "Introduction to Cybersecurity", img: "certifikaty/cisco-introduction-cybersecurity.jpg", w: 560, h: 421, url: "https://www.credly.com/badges/3cd04039-59c4-49fd-9889-2e5d6ffbaf48" },
    { issuer: "Cisco Networking Academy", when: { sk: "September 2026", en: "September 2026" }, title: "Networking Basics", img: "certifikaty/cisco-networking-basics.jpg", w: 560, h: 433, url: "https://www.credly.com/badges/e5372be5-b76c-4a9e-af8c-898a6799c603" },
    { issuer: "Cisco Networking Academy", when: { sk: "September 2026", en: "September 2026" }, title: "Getting Started with Cisco Packet Tracer", img: "certifikaty/cisco-packet-tracer-getting-started.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/181b1a5d-f118-4b5f-8b3f-f8331e4a54e5" },
    { issuer: "Cisco Networking Academy", when: { sk: "September 2026", en: "September 2026" }, title: "Exploring Networking with Cisco Packet Tracer", img: "certifikaty/cisco-packet-tracer-networking.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/015ff1a8-0595-46ab-8460-75b1ed5657c7" },
    { issuer: "Cisco Networking Academy", when: { sk: "September 2026", en: "September 2026" }, title: "Exploring Internet of Things with Cisco Packet Tracer", img: "certifikaty/cisco-packet-tracer-iot.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/53d06dcb-a145-470d-99b4-f797294dbf40" },
    { issuer: "Cisco Networking Academy", when: { sk: "September 2026", en: "September 2026" }, title: "JavaScript Essentials 1", img: "certifikaty/cisco-javascript-essentials-1.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/33f5eeec-381f-4bf1-9811-77ddff47a8b6" },
    { issuer: "Cisco Networking Academy", when: { sk: "September 2026", en: "September 2026" }, title: "Python Essentials 1", img: "certifikaty/cisco-python-essentials-1.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/1e5bf43b-4c55-4dab-a279-c980f046035e" },
    { issuer: "Cisco Networking Academy", when: { sk: "September 2026", en: "September 2026" }, title: "Creating Compelling Reports", img: "certifikaty/cisco-creating-compelling-reports.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/db563fc7-a355-46c3-ac87-d28c928c6cbd" },
    { issuer: "Cisco Networking Academy", when: { sk: "Október 2026", en: "October 2026" }, title: "Computer Hardware Basics", img: "certifikaty/cisco-computer-hardware-basics.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/82aeee2e-d13f-44d9-abee-04aab89a190b" },
    { issuer: "Cisco Networking Academy", when: { sk: "Október 2026", en: "October 2026" }, title: "Operating Systems Basics", img: "certifikaty/cisco-operating-systems-basics.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/c1b1bde6-82c3-43b3-b863-21774d9f9b30" },
    { issuer: "Cisco Networking Academy", when: { sk: "Október 2026", en: "October 2026" }, title: "Find Insights with AI", img: "certifikaty/cisco-find-insights-with-ai.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/7149b19d-a098-4dc5-a728-9dc54bd8d5c3" },
    { issuer: "Cisco Networking Academy", when: { sk: "Október 2026", en: "October 2026" }, title: "Python Essentials 2", img: "certifikaty/cisco-python-essentials-2.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/82c5052f-22c9-46ef-8071-954e8b75ddc6" },
    { issuer: "Cisco Networking Academy", when: { sk: "Október 2026", en: "October 2026" }, title: "IT Customer Support Basics", img: "certifikaty/cisco-it-customer-support-basics.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/9f38c420-4735-43e4-932e-750ad5229b35" },
    { issuer: "Cisco Networking Academy", when: { sk: "Október 2026", en: "October 2026" }, title: "Endpoint Security", img: "certifikaty/cisco-endpoint-security.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/980066bf-8269-462c-88e9-0007161e1335" },
    { issuer: "Cisco Networking Academy", when: { sk: "Október 2026", en: "October 2026" }, title: "Prompt Like an Engineer", img: "certifikaty/cisco-prompt-like-an-engineer.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/e7e13a40-869a-48e8-bf7e-b3bab8505cd3" },
    { issuer: "Cisco Networking Academy", when: { sk: "Október 2026", en: "October 2026" }, title: "Digital Safety and Security Awareness", img: "certifikaty/cisco-digital-safety-security-awareness.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/8e7f12d8-9a4c-420d-b33a-688537a06238" },
    { issuer: "Cisco Networking Academy", when: { sk: "November 2026", en: "November 2026" }, title: "Ethical Hacker", img: "certifikaty/cisco-ethical-hacker.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/99ce1649-5048-44c9-94ec-763dcee6133e" },
    { issuer: "Cisco Networking Academy", when: { sk: "November 2026", en: "November 2026" }, title: "Data Science Essentials with Python", img: "certifikaty/cisco-data-science-essentials-python.jpg", w: 560, h: 379, url: "https://www.netacad.com/recognitions/verify/dec79e7b-9bbb-476c-a8a9-bc671a6d8204" },

    { issuer: "Odoo S.A.", when: { sk: "September 2026", en: "September 2026" }, title: "Odoo Functional Certification - Sample", img: "certifikaty/odoo-functional-certification-sample.jpg", w: 560, h: 396 },

    { issuer: "STEP IT Academy", when: "2023", title: "STEP IT Academy Junior", img: "certifikaty/step-it-academy-junior.jpg", w: 560, h: 391 }
  ],

  /* Záujmy a koníčky — jednoduchý zoznam, každý s krátkym popisom */
  interests: [
    { name: { sk: "Programovanie a AI", en: "Programming & AI" }, detail: { sk: "Tvorba vlastných projektov, testovanie a porovnávanie nových AI modelov", en: "Building my own projects, testing and comparing new AI models" } },
    { name: { sk: "Šport", en: "Sport" }, detail: { sk: "Behanie, plávanie a bicyklovanie", en: "Running, swimming and cycling" } },
    { name: { sk: "YouTube tvorba", en: "YouTube Content" }, detail: { sk: "Natáčanie a strih vlastného obsahu", en: "Recording and editing my own content" } },
    { name: { sk: "Hry", en: "Gaming" }, detail: { sk: "PC hry a modding vo voľnom čase", en: "PC gaming and modding in my free time" } }
  ],

  footer: {
    email: "alexpoliak21@gmail.com",
    /* stránka ponúka služby, preto v pätičke odkaz na zákonné údaje o podnikateľovi (sú na hlavnom webe) */
    legal: { label: { sk: "Údaje o podnikateľovi", en: "Business details" },
             url: "https://apoliak.online/udaje-o-podnikatelovi.html" }
  }
};
