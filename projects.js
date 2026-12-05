/* ============================================================================
   projects.js — obsah podstránky projekty.html
   Zoznam verejných GitHub projektov Alexa Poliaka. Rovnaký princíp ako
   content.js: texty sú páry { sk, en }, meniť stačí tento súbor.

   Polia jedného projektu:
     name     — názov tak, ako sa má zobraziť
     repo     — URL repozitára na GitHube (povinné)
     live     — URL bežiacej stránky/appky, ak existuje
     group    — kľúč kategórie (viď GROUPS nižšie)
     year     — rok, kedy projekt vznikol
     lang     — hlavný jazyk podľa GitHubu
     featured — true = vypichnutý, dostane akcentový rám
     short    — jedna veta do zoznamu
     desc     — dlhší popis, čo projekt naozaj robí
     tags     — technológie a kľúčové vlastnosti
   ============================================================================ */

window.PROJECTS_DATA = {

  meta: {
    title: { sk: "Projekty — Alex Poliak", en: "Projects — Alex Poliak" },
    heading: { sk: "Projekty", en: "Projects" },
    lead: {
      sk: "Moje verejné projekty na GitHube — hlavne weby a pár vecí pre zábavu. Väčšinu nástrojov pre Windows a AI pomôcok, ktoré tu boli predtým, som presunul do môjho AI asistenta Jarvis. Každý projekt je moja vlastná práca, nie fork.",
      en: "My public projects on GitHub — mostly websites and a few fun things. Most of the Windows tools and AI utilities that used to be here have moved into my AI assistant Jarvis. Every project is my own work, not a fork."
    },
    description: {
      sk: "Verejné GitHub projekty Alexa Poliaka — weby bez frameworku a pár projektov pre zábavu.",
      en: "Public GitHub projects by Alex Poliak — framework-free websites and a few fun projects."
    },
    backLabel: { sk: "Späť na životopis", en: "Back to CV" },
    profileUrl: "https://github.com/Apoliak7777"
  },

  /* Kategórie — poradie tu určuje poradie skupín na stránke. */
  groups: [
    { key: "web",     label: { sk: "Weby a webové aplikácie", en: "Websites & Web Apps" } },
    { key: "windows", label: { sk: "Nástroje pre Windows",    en: "Windows Tools" } },
    { key: "ai",      label: { sk: "AI a produktivita",       en: "AI & Productivity" } },
    { key: "fun",     label: { sk: "Hry a zábava",            en: "Games & Fun" } }
  ],

  projects: [
    /* ---------------------------------------------------------------- weby */
    {
      name: "Apoliak — hlavný web",
      repo: "https://github.com/Apoliak7777/Apoliak-MAIN_WEB",
      live: "https://apoliak.online/",
      img: "projekty-nahlady/apoliak-online.webp",
      group: "web", year: 2026, lang: "HTML", featured: true,
      short: {
        sk: "Môj web na tvorbu stránok pre malé podniky, so 63 preklikateľnými ukážkami a v 9 jazykoch.",
        en: "My site for building websites for small businesses, with 63 clickable demos and in 9 languages."
      },
      desc: {
        sk: "Statická prezentácia služby a zároveň dôkaz práce: okrem samotného webu obsahuje galériu 63 hotových ukážkových stránok, ktoré si klient môže preklikať ešte pred objednávkou, a celý je v deviatich jazykoch. Je to čisté HTML, CSS a vanilla JavaScript — bez frameworku, bez build stepu, bežiace na vlastnej doméne.",
        en: "A static service presentation that doubles as proof of work: besides the site itself it holds a gallery of 63 finished demo pages a client can click through before ordering, all in nine languages. It is plain HTML, CSS and vanilla JavaScript — no framework, no build step, running on its own domain."
      },
      tags: ["HTML", "CSS", "JavaScript", "63 ukážok", "9 jazykov", "Vlastná doména"]
    },
    {
      name: "Apoliak CV online",
      repo: "https://github.com/Apoliak7777/Apoliak-CV-online",
      live: "https://apoliak.sk/",
      img: "projekty-nahlady/cv-online.webp",
      group: "web", year: 2026, lang: "HTML",
      short: {
        sk: "Toto portfólio — online CV v 21 jazykoch, ktoré si viem vytlačiť do PDF v rovnakom dizajne.",
        en: "This portfolio — an online CV in 21 languages that prints to PDF in the same design."
      },
      desc: {
        sk: "Celý obsah životopisu žije v jedinom objekte v content.js, stránka sa z neho poskladá za behu. Prepínanie medzi 21 jazykmi nepotrebuje reload, jazyk sa pri prvej návšteve vyberie sám podľa krajiny, SEO metadáta aj JSON-LD sa generujú v JavaScripte a tlačový štýl zmení stránku na hotové PDF bez toho, aby z nej spravil holý text.",
        en: "The entire CV content lives in a single object in content.js and the page assembles itself from it at runtime. Switching between 21 languages needs no reload, the language is picked automatically by country on the first visit, the SEO metadata and JSON-LD are generated in JavaScript, and the print stylesheet turns the page into a finished PDF without reducing it to plain text."
      },
      tags: ["HTML", "CSS", "JavaScript", "21 jazykov", "Tlač do PDF", "Open Source"]
    },
    {
      name: "AI učenie",
      repo: "https://github.com/Apoliak7777/ai-ucenie",
      live: "https://aiucenie.online/",
      img: "projekty-nahlady/ai-ucenie.webp",
      group: "web", year: 2026, lang: "HTML",
      short: {
        sk: "Web mojej služby AI Učenie — online školenia práce s AI pre firmy a živnostníkov.",
        en: "The site of my AI Učenie service — online training in working with AI for businesses and sole traders."
      },
      desc: {
        sk: "Stránka služby, na ktorej sa firma dozvie, čo sa naučí, ako školenie prebieha a koľko stojí, a dohodne si úvodný hovor. Beží na vlastnej doméne aiucenie.online.",
        en: "The service page where a company learns what it will be taught, how the training works and what it costs, and books an intro call. It runs on its own domain, aiucenie.online."
      },
      tags: ["HTML", "CSS", "Vlastná doména"]
    },
    {
      name: "Minecraft Hosting",
      repo: "https://github.com/Apoliak7777/Hosting_Website",
      live: "https://apoliak7777.github.io/Hosting_Website/",
      img: "projekty-nahlady/minecraft-hosting.webp",
      group: "web", year: 2026, lang: "JavaScript",
      short: {
        sk: "Web pre hosting Minecraft serverov, postavený v Reacte a Vite.",
        en: "A Minecraft server hosting website, built with React and Vite."
      },
      desc: {
        sk: "Prezentácia hostingovej služby s balíčkami a cenníkom. Na rozdiel od mojich ostatných webov je tento postavený na Reacte a zbalený cez Vite — vyskúšal som si na ňom komponentový prístup a build pipeline.",
        en: "A hosting service presentation with plans and pricing. Unlike my other sites this one is built on React and bundled with Vite — I used it to try out a component-based approach and a build pipeline."
      },
      tags: ["React", "Vite", "JavaScript", "Komponenty"]
    },
    {
      name: "IP info",
      repo: "https://github.com/Apoliak7777/apoliakipinfo",
      live: "https://ipinfo.apoliak.sk/",
      img: "projekty-nahlady/ipinfo.webp",
      group: "web", year: 2026, lang: "HTML",
      short: {
        sk: "Zistí tvoju verejnú IP adresu a vyhľadá údaje k akejkoľvek IPv4 alebo doméne.",
        en: "Shows your public IP address and looks up details for any IPv4 or domain."
      },
      desc: {
        sk: "Ukáže tvoju verejnú IP hneď po otvorení a k tomu geolokáciu, poskytovateľa a ďalšie údaje. Do poľa sa dá zadať aj cudzia IP alebo doména. Napísané vo vanilla JavaScripte, beží na vlastnej subdoméne.",
        en: "It shows your public IP straight away, along with geolocation, provider and other details. You can also type in someone else's IP or a domain. Written in vanilla JavaScript, running on its own subdomain."
      },
      tags: ["Vanilla JS", "API", "Geolokácia", "Vlastná subdoména"]
    },
    {
      name: "Maintenance stránka",
      repo: "https://github.com/Apoliak7777/maintenance-website",
      live: "https://apoliak7777.github.io/maintenance-website/",
      img: "projekty-nahlady/maintenance.webp",
      group: "web", year: 2026, lang: "HTML",
      short: {
        sk: "Odstávková stránka, ktorá sa hodí na web počas údržby.",
        en: "A maintenance page to put up while a site is down for work."
      },
      desc: {
        sk: "Hotová stránka „pracujeme na tom\", ktorá sa dá nasadiť na akýkoľvek web počas odstávky, aby návštevník nevidel chybu servera.",
        en: "A ready-made \"we are working on it\" page that can be deployed to any site during downtime, so a visitor does not hit a server error."
      },
      tags: ["HTML", "CSS", "PHP", "Šablóna"]
    },

    /* ----------------------------------------------------------------- fun */
    {
      /* tímový projekt z hackathonu NASA Space Apps 2026; repo je na účte spoluhráča (alex-slovakia),
         náhľad je záber z verejného traileru (release trailer-30s, 8,6 s) */
      name: "OUT OF REACH",
      repo: "https://github.com/alex-slovakia/out-of-reach",
      img: "projekty-nahlady/out-of-reach.webp",
      group: "fun", year: 2026, lang: "C#",
      short: {
        sk: "Tímová hra o prežití vo vesmíre z hackathonu NASA Space Apps Challenge 2026.",
        en: "A team space-survival game from the NASA Space Apps Challenge 2026 hackathon."
      },
      desc: {
        sk: "Hra pre Windows v Unity. Najprv si navrhneš misiu na Mars – náklad, kyslík, vodu, jedlo a energiu – a potom ju 30 dní prežívaš. Spotrebu, vzduch v kabíne aj oneskorenie spojenia so Zemou počíta z dát NASA (JPL Horizons, BVAD). Robili sme ju dvaja ako tím Polish Alex Goats; moja časť je simulácia misie a zásob, pohyb aj v beztiaži, výstup do vesmíru na lane, kapitoly prežitia a automatické testy, programované s Claude Code. Repozitár je na účte spoluhráča a hra sa dá stiahnuť z jeho vydaní na GitHube.",
        en: "A Windows game made in Unity. First you design a mission to Mars – cargo, oxygen, water, food and power – and then you survive it for 30 days. Consumption, cabin air and the signal delay to Earth are calculated from NASA data (JPL Horizons, BVAD). Two of us made it as team Polish Alex Goats; my part is the mission and supply simulation, movement including zero gravity, the tethered spacewalk, survival chapters and automated tests, built with Claude Code. The repository lives on my teammate's account and the game can be downloaded from its GitHub releases."
      },
      tags: ["Unity", "C#", "NASA dáta", "Hackathon", "Tímový projekt"]
    },
    {
      name: "Vianočný odpočet",
      repo: "https://github.com/Apoliak7777/Christmas-timer",
      live: "https://apoliak7777.github.io/Christmas-timer/",
      img: "projekty-nahlady/christmas-timer.webp",
      group: "fun", year: 2026, lang: "CSS",
      short: {
        sk: "Odpočet do Vianoc v štýle tlačenej pohľadnice — nočná dedinka pod Tatrami, sneženie a Tichá noc.",
        en: "A Christmas countdown styled as a printed postcard — a night village below the Tatras, snowfall and Silent Night."
      },
      desc: {
        sk: "Odpočítava čas do Štedrého dňa, 1. sviatku aj Nového roka. Pod odpočtom je nočná dedinka pod Tatrami so snežením, adventný kalendár, veniec, pieseň Tichá noc a pozdrav, ktorý sa dá poslať odkazom.",
        en: "It counts down to Christmas Eve, Christmas Day and New Year. Below the countdown sits a night village under the Tatras with snowfall, an advent calendar, a wreath, the carol Silent Night and a greeting you can send as a link."
      },
      tags: ["HTML", "CSS", "JavaScript", "Animácie", "Odpočet"]
    },
    {
      name: "Navždy spolu",
      repo: "https://github.com/Apoliak7777/love-website",
      live: "https://apoliak7777.github.io/love-website/",
      group: "fun", year: 2025, lang: "CSS",
      short: {
        sk: "Osobná stránka s odpočtom — spravená ako darček.",
        en: "A personal countdown page — made as a gift."
      },
      desc: {
        sk: "Najstarší projekt v tomto zozname a zároveň jediný, ktorý nevznikol ako cvičenie ani zákazka, ale ako darček. Odpočet spoločného času s vlastnými animáciami v CSS.",
        en: "The oldest project on this list and the only one that was not an exercise or a commission but a gift. A countdown of shared time with custom CSS animations."
      },
      tags: ["CSS", "Animácie", "Osobný projekt"]
    }
  ]
};
