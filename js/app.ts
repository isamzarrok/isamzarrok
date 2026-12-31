    document.addEventListener("DOMContentLoaded", function () {
      "use strict";

      /* =====================================================================
         1. BILINGUAL DICTIONARY (Zero-orphan EN / DA)
         ===================================================================== */
      var I18N = {
        en: {
          pageTitle: "Isam Zarrok | Senior QA & Test Automation Engineer",
          skip: "Skip to content",
          homeAria: "Isam Zarrok Home",
          navAria: "Primary navigation",
          langGroupAria: "Language switch",
          themeAria: "Toggle dark mode",
          menuOpenAria: "Open navigation menu",
          menuCloseAria: "Close navigation menu",
          cycleAria: "Interactive 6-step testing cycle",
          step0Aria: "01 Frame",
          step1Aria: "02 Model",
          step2Aria: "03 Explore",
          step3Aria: "04 Experiment",
          step4Aria: "05 Check",
          step5Aria: "06 Report",
          dialogCloseAria: "Close specimen viewer",
          navAbout: "About",
          navApproach: "Approach",
          navWork: "Work",
          navExperience: "Experience",
          navReferences: "References",
          navSkills: "Skills",
          navContact: "Contact",
          heroLocation: "Copenhagen, DK",
          heroTitle: "testing as art, science & craft.",
          heroIntro: "Senior QA & Test Automation Engineer turning risk and behavior into clear evidence.",
          heroCta: "Selected work →",
          dialTitle: "testing",
          dialSub: "art · science",
          step0Label: "Frame",
          step1Label: "Model",
          step2Label: "Explore",
          step3Label: "Experiment",
          step4Label: "Check",
          step5Label: "Report",
          step0Cat: "01 · CONTEXT",
          step0Title: "Frame",
          step0Desc: "Clarify the mission, users, and immediate risks so testing follows context rather than rigid scripts.",
          step1Cat: "02 · STRUCTURE",
          step1Title: "Model",
          step1Desc: "Map data flows, integrations, boundaries, and state transitions to surface blind spots before release.",
          step2Cat: "03 · INVESTIGATION",
          step2Title: "Explore",
          step2Desc: "Time-boxed charters let human curiosity probe accessibility, edge cases, and unexpected user flows.",
          step3Cat: "04 · PROBES",
          step3Title: "Experiment",
          step3Desc: "Rapid hypotheses test how the system bends under invalid inputs, latency, and fragile seams.",
          step4Cat: "05 · AUTOMATION",
          step4Title: "Check",
          step4Desc: "Focused API and UI checks run in CI to catch regressions fast while humans explore deeper risks.",
          step5Cat: "06 · EVIDENCE",
          step5Title: "Report",
          step5Desc: "Risk-framed findings and reproducible traces help leads decide what to fix and when to ship.",
          cycleHint: "Click a step to lock · Hover to preview",
          aboutTitle: "About",
          aboutP1: "I am Isam Zarrok, a QA and test automation engineer with over twelve years of experience working primarily with agile web and SaaS teams.",
          aboutP2: "Quality is a shared team responsibility. Tools perform checks while humans perform testing, and my role is to give stakeholders honest evidence about how the product behaves.",
          aboutP3: "I combine active, human-led investigation with disciplined UI and API automation so pipelines catch regressions while judgment guides deeper exploration.",
          aboutP4: "Joining early alongside developers, designers, and product owners keeps assumptions cheap to change. To me, testing is ongoing investigation rather than a sprint-end sign-off.",
          approachTitle: "Approach",
          approachSub: "Balancing craft and structure across external user risk and internal engineering confidence.",
          philosophyQuote: "“Human interaction and accessible software are core to how I work. Testing for me is never just about scripts passing. It is about deeply investigating the product to help ensure real people can actually trust and use what we build.”",
          pr1Title: "Context over checklists",
          pr1Desc: "Every product carries different risks. I adapt the strategy to the team, architecture, and users rather than forcing a generic template.",
          pr2Title: "Testing vs. checking",
          pr2Desc: "Automated checks verify expected behavior quickly. Human testing is active learning that asks what could go wrong in the real world.",
          pr3Title: "Session-based charters",
          pr3Desc: "Light, time-boxed charters keep exploratory work focused, auditable, and easy to share without burying engineers in paperwork.",
          pr4Title: "Evidence, not gatekeeping",
          pr4Desc: "My job is to illuminate the true state of the product so product owners and leads can make informed release decisions.",
          craftCat: "CRAFT",
          craftTitle: "The art",
          art1Lead: "Curiosity:",
          art1Body: "questioning unspoken assumptions and spotting edge cases happy paths miss.",
          art2Lead: "Experimentation:",
          art2Body: "probing unexpected flows quickly to see how the system bends.",
          art3Lead: "Judgment & framing:",
          art3Body: "explaining defect impact clearly and deciding which AI-assisted checks merit trust.",
          sciCat: "STRUCTURE",
          sciTitle: "The science",
          sci1Lead: "Risk models:",
          sci1Body: "light structured risk models and clear test charters keep work repeatable and transparent.",
          sci2Lead: "Coverage:",
          sci2Body: "boundary analysis, API suites, and telemetry show what was exercised.",
          sci3Lead: "Falsification:",
          sci3Body: "exposing weaknesses early instead of merely confirming green runs.",
          approachBridge: "Strong testing pairs context-driven human judgment with practical, repeatable evidence.",
          extCat: "EXTERNAL · OUTSIDE-IN",
          extTitle: "Customer journeys & business risk",
          extDesc: "Critical flows, WCAG accessibility, and payment seams where failures directly erode customer trust.",
          intCat: "INTERNAL · INSIDE-OUT",
          intTitle: "Developer confidence & release speed",
          intDesc: "Targeting fragile integrations and CI checks where engineers hesitate so teams ship without drag.",
          workTitle: "Selected work",
          workSub: "SaaS QA specimens from strategy and exploration to automated regression.",
          spec1Title: "1-page Test Strategy",
          spec1Meta: "Strategy · 2 min",
          spec1Desc: "Risk prioritization, human exploration vs. automated checks, and release criteria for a SaaS launch.",
          spec2Title: "Exploratory Session Charter",
          spec2Meta: "Exploration · SBTM",
          spec2Desc: "Time-boxed charter with mission, heuristics, risk areas, and structured notes.",
          spec3Title: "Defect Investigation DEF 418",
          spec3Meta: "Cypress · API",
          spec3Desc: "Minimal reproduction, root cause analysis, and a concise cy.request regression check.",
          inspectBtn: "Inspect →",
          expTitle: "Experience",
          expSub: "12+ years across web and SaaS engineering teams.",
          expandAll: "Expand all",
          collapseAll: "Collapse all",
          seeMoreExp: "See more · 5 earlier roles",
          showLessExp: "Show less · 5 earlier roles",
          refTitle: "References",
          refSub: "Feedback from former managers, CTOs, and colleagues.",
          ref1Proof: "Built QA from zero",
          ref1Quote: "Isam is an absolute pleasure to work with. He has a great sense of detail and built a QA unit from scratch that has turned into a very smooth operation. He is patient, persistent, and communicates well with technical colleagues.",
          ref1Author: "Former manager",
          ref2Proof: "Direction under pressure",
          ref2Quote: "He has been an essential part of the team building up QA automation capabilities. He is a team player and really good at setting and maintaining direction even in the most stressful environment. He is a fast learner and a great educator of others.",
          ref2Author: "Former manager, CTO",
          ref3Proof: "Defect reduction",
          ref3Quote: "He has introduced an agile testing framework that works really well. Quality of the software has greatly improved, and bugs and errors dramatically reduced. Isam is deeply involved in the product, from early exploration all the way to release.",
          ref3Author: "Former colleague",
          ref4Proof: "Structured & collaborative",
          ref4Quote: "Isam has very high work ethics and is extremely structured, thorough, and methodical. He plans his work well, so he can do deeply focused sessions and still be collaborative without losing sight of overall goals.",
          ref4Author: "Former colleague",
          ref5Proof: "Scaling QA teams",
          ref5Quote: "It is very easy to work with Isam. He has a great sense of humor, excellent communication skills, and he is always there when you need him. I would never hesitate to recommend him to anyone looking to scale up or run a QA function.",
          ref5Author: "Former colleague",
          seeMoreRefs: "See more · 2 more references",
          showLessRefs: "Show less · 2 more references",
          skillsTitle: "Skills & Certifications",
          sk1Title: "Testing craft",
          sk1Desc: "Test strategy and planning, exploratory testing, regression, API and accessibility (WCAG 2.2) testing, quality gates, root cause analysis",
          sk2Title: "Automation & tooling",
          sk2Desc: "Cypress, Playwright, TypeScript/JavaScript, Nightwatch.js, Cucumber, Postman, AI-assisted test generation",
          sk3Title: "CI/CD & observability",
          sk3Desc: "Bitbucket Pipelines, GitHub, GitLab, Jenkins, CircleCI, TeamCity, Grafana",
          sk4Title: "Process & leadership",
          sk4Desc: "Agile delivery, Jira, Zephyr, TestRail, mentoring, onboarding, cross-team collaboration",
          certsLabel: "CERTIFICATIONS",
          cert1Name: "Atlassian Agile Project Management",
          cert1Sub: "Professional Certificate",
          cert1Date: "Mar 2026",
          cert2Name: "ISTQB Certified Tester",
          cert2Sub: "Foundation Level (CTFL)",
          cert2Date: "Jan 2026",
          cert3Name: "LambdaTest AI Software Testing",
          cert3Sub: "Professional Certificate",
          cert3Date: "Nov 2025",
          contactTitle: "Contact",
          contactStatus: "Available · On site or remote in Copenhagen",
          contactDesc: "Connect on LinkedIn or browse public testing examples on GitHub.",
          contactLinkedIn: "Connect",
          contactGitHub: "See my work",
          footerCopy: "© 2026 Isam Zarrok",
          footerA11y: "Built and continuously verified against WCAG 2.2 AA web accessibility standards, because human interaction and inclusive software are core to how I work."
        },
        da: {
          pageTitle: "Isam Zarrok | Senior QA & Test Automation Engineer",
          skip: "Spring til indhold",
          homeAria: "Isam Zarrok forside",
          navAria: "Primær navigation",
          langGroupAria: "Sprogskift",
          themeAria: "Skift mørkt tema",
          menuOpenAria: "Åbn navigationsmenu",
          menuCloseAria: "Luk navigationsmenu",
          cycleAria: "Interaktiv 6-trins testcyklus",
          step0Aria: "01 Ramme",
          step1Aria: "02 Model",
          step2Aria: "03 Udforsk",
          step3Aria: "04 Eksperimentér",
          step4Aria: "05 Tjek",
          step5Aria: "06 Rapportér",
          dialogCloseAria: "Luk eksempelvisning",
          navAbout: "Om",
          navApproach: "Tilgang",
          navWork: "Arbejde",
          navExperience: "Erfaring",
          navReferences: "Referencer",
          navSkills: "Kompetencer",
          navContact: "Kontakt",
          heroLocation: "København, DK",
          heroTitle: "test som kunst, videnskab & håndværk.",
          heroIntro: "Senior QA & Test Automation Engineer, der omsætter risiko og adfærd til klar evidens.",
          heroCta: "Udvalgt arbejde →",
          dialTitle: "test",
          dialSub: "kunst · videnskab",
          step0Label: "Ramme",
          step1Label: "Model",
          step2Label: "Udforsk",
          step3Label: "Eksperimentér",
          step4Label: "Tjek",
          step5Label: "Rapportér",
          step0Cat: "01 · KONTEKST",
          step0Title: "Ramme",
          step0Desc: "Afklar mission, brugere og aktuelle risici, så test følger kontekst frem for stive scripts.",
          step1Cat: "02 · STRUKTUR",
          step1Title: "Model",
          step1Desc: "Kortlæg dataflows, integrationer, grænseværdier og tilstandsskift for at se blinde vinkler før release.",
          step2Cat: "03 · UNDERSØGELSE",
          step2Title: "Udforsk",
          step2Desc: "Tidsbegrænsede charters lader menneskelig nysgerrighed undersøge tilgængelighed og edge cases.",
          step3Cat: "04 · EKSPERIMENTER",
          step3Title: "Eksperimentér",
          step3Desc: "Hurtige hypoteser tester, hvordan systemet reagerer på fejldata, latens og skrøbelige snitflader.",
          step4Cat: "05 · AUTOMATION",
          step4Title: "Tjek",
          step4Desc: "Målrettede API- og UI-tjek kører i CI for at fange regressioner hurtigt, mens mennesker udforsker dybere.",
          step5Cat: "06 · EVIDENS",
          step5Title: "Rapportér",
          step5Desc: "Risikovurderede fund og reproducerbare spor hjælper ledelsen med at prioritere rettelser og release.",
          cycleHint: "Klik for at låse et trin · Hold musen over for forhåndsvisning",
          aboutTitle: "Om",
          aboutP1: "Jeg er Isam Zarrok, QA- og testautomationsingeniør med over tolv års erfaring i agile web- og SaaS-teams.",
          aboutP2: "Kvalitet er et fælles ansvar. Værktøjer udfører tjek, mens mennesker udfører test, og min rolle er at give ærlig evidens om produktets tilstand.",
          aboutP3: "Jeg kombinerer aktiv, menneskelig undersøgelse med disciplineret UI- og API-automation, så pipelines fanger regressioner, mens dømmekraft styrer dybden.",
          aboutP4: "At træde tidligt ind sammen med udviklere, designere og product owners holder antagelser billige at ændre. For mig er test løbende undersøgelse frem for en tjekliste.",
          approachTitle: "Tilgang",
          approachSub: "Balance mellem håndværk og struktur på tværs af ekstern brugerrisiko og intern udviklertillid.",
          philosophyQuote: "“Menneskelig interaktion og tilgængelig software er kernen i den måde, jeg arbejder på. Test handler for mig aldrig kun om, at scripts består. Det handler om at undersøge produktet i dybden, så rigtige mennesker kan stole på og bruge det, vi bygger.”",
          pr1Title: "Kontekst over tjeklister",
          pr1Desc: "Hvert produkt har forskellige risici. Jeg tilpasser strategien til teamet, arkitekturen og brugerne frem for at presse en generisk skabelon ned over arbejdet.",
          pr2Title: "Test vs. tjek",
          pr2Desc: "Automatiserede tjek verificerer forventet adfærd hurtigt. Menneskelig test er aktiv læring, der spørger, hvad der kan gå galt i virkeligheden.",
          pr3Title: "Sessionsbaserede charters",
          pr3Desc: "Lette, tidsbegrænsede charters holder eksplorativt arbejde fokuseret, sporbart og let at dele uden tung dokumentation.",
          pr4Title: "Evidens, ikke gatekeeping",
          pr4Desc: "Mit job er at belyse produktets reelle tilstand, så product owners og ledere kan træffe informerede release-beslutninger.",
          craftCat: "HÅNDVÆRK",
          craftTitle: "Kunsten",
          art1Lead: "Nysgerrighed:",
          art1Body: "at udfordre uudtalte antagelser og spotte edge cases, som happy paths overser.",
          art2Lead: "Eksperimenter:",
          art2Body: "at afprøve uventede flows hurtigt for at se, hvordan systemet reagerer.",
          art3Lead: "Dømmekraft & formidling:",
          art3Body: "at forklare fejls konsekvens klart og vurdere, hvilke AI-tjek der fortjener tillid.",
          sciCat: "STRUKTUR",
          sciTitle: "Videnskaben",
          sci1Lead: "Risikomodeller:",
          sci1Body: "lette, strukturerede risikomodeller og tydelige test-charters holder arbejdet repeterbart og gennemsigtigt.",
          sci2Lead: "Dækning:",
          sci2Body: "grænseværdianalyse, API-suiter og telemetri viser, hvad der er afprøvet.",
          sci3Lead: "Falsifikation:",
          sci3Body: "at afdække svagheder tidligt frem for blot at bekræfte grønne kørsler.",
          approachBridge: "Stærk test kombinerer kontekstdreven menneskelig dømmekraft med praktisk, gentagelig evidens.",
          extCat: "EKSTERN · UDEFRA OG IND",
          extTitle: "Kunderejser & forretningsrisiko",
          extDesc: "Kritiske flows, WCAG-tilgængelighed og betalings-snitflader, hvor fejl direkte svækker kundetilliden.",
          intCat: "INTERN · INDEFRA OG UD",
          intTitle: "Udviklertillid & release-hastighed",
          intDesc: "Målrettede CI-tjek ved skrøbelige integrationer, så teams kan levere uden unødig friktion.",
          workTitle: "Udvalgt arbejde",
          workSub: "SaaS QA-eksempler fra strategi og udforskning til automatiseret regression.",
          spec1Title: "1-siders Teststrategi",
          spec1Meta: "Strategi · 2 min",
          spec1Desc: "Risikoprioritering, menneskelig udforskning vs. automatiserede tjek og release-kriterier.",
          spec2Title: "Eksplorativt Session Charter",
          spec2Meta: "Udforskning · SBTM",
          spec2Desc: "Tidsbegrænset charter med mission, heuristikker, risikoområder og noter.",
          spec3Title: "Fejlundersøgelse DEF 418",
          spec3Meta: "Cypress · API",
          spec3Desc: "Minimal reproduktion, rodårsagsanalyse og et præcist cy.request regressionstjek.",
          inspectBtn: "Inspicér →",
          expTitle: "Erfaring",
          expSub: "12+ år på tværs af web- og SaaS-udviklingsteams.",
          expandAll: "Fold alle ud",
          collapseAll: "Luk alle",
          seeMoreExp: "Se mere · 5 tidligere roller",
          showLessExp: "Vis færre · 5 tidligere roller",
          refTitle: "Referencer",
          refSub: "Feedback fra tidligere ledere, CTO'er og kolleger.",
          ref1Proof: "Opbygget QA fra bunden",
          ref1Quote: "Isam er en absolut fornøjelse at arbejde sammen med. Han har stor sans for detaljer og byggede en QA-enhed op fra bunden, som i dag kører utrolig smidigt. Han er tålmodig, vedholdende og kommunikerer godt med tekniske kolleger.",
          ref1Author: "Tidligere leder",
          ref2Proof: "Retning under pres",
          ref2Quote: "Han har været en afgørende del af teamet i opbygningen af QA-automation. Han er en holdspiller og rigtig god til at sætte og fastholde retningen selv i pressede situationer. Han lærer hurtigt og er en dygtig underviser for andre.",
          ref2Author: "Tidligere leder, CTO",
          ref3Proof: "Færre fejl",
          ref3Quote: "Han har introduceret et agilt test-framework, der fungerer rigtig godt. Softwarekvaliteten er forbedret markant, og fejl er reduceret dramatisk. Isam er dybt involveret i produktet fra tidlig udforskning hele vejen til release.",
          ref3Author: "Tidligere kollega",
          ref4Proof: "Struktureret & samarbejdende",
          ref4Quote: "Isam har en meget høj arbejdsmoral og er ekstremt struktureret, grundig og metodisk. Han planlægger sit arbejde godt, så han både kan fordybe sig i fokuserede sessioner og samarbejde uden at miste overblikket.",
          ref4Author: "Tidligere kollega",
          ref5Proof: "Skalering af QA",
          ref5Quote: "Det er meget nemt at arbejde sammen med Isam. Han har god humor, stærke kommunikationsevner, og han er der altid, når man har brug for ham. Jeg vil til enhver tid anbefale ham til at skalere eller lede en QA-funktion.",
          ref5Author: "Tidligere kollega",
          seeMoreRefs: "Se mere · 2 flere referencer",
          showLessRefs: "Vis færre · 2 flere referencer",
          skillsTitle: "Kompetencer & Certificeringer",
          sk1Title: "Testhåndværk",
          sk1Desc: "Teststrategi og -planlægning, eksplorativ test, regression, API- og tilgængelighedstest (WCAG 2.2), quality gates, rodårsagsanalyse",
          sk2Title: "Automation & værktøjer",
          sk2Desc: "Cypress, Playwright, TypeScript/JavaScript, Nightwatch.js, Cucumber, Postman, AI-assisteret testgenerering",
          sk3Title: "CI/CD & observabilitet",
          sk3Desc: "Bitbucket Pipelines, GitHub, GitLab, Jenkins, CircleCI, TeamCity, Grafana",
          sk4Title: "Proces & ledelse",
          sk4Desc: "Agil leverance, Jira, Zephyr, TestRail, mentoring, onboarding, tværfagligt samarbejde",
          certsLabel: "CERTIFICERINGER",
          cert1Name: "Atlassian Agile Project Management",
          cert1Sub: "Professional Certificate",
          cert1Date: "Mar 2026",
          cert2Name: "ISTQB Certified Tester",
          cert2Sub: "Foundation Level (CTFL)",
          cert2Date: "Jan 2026",
          cert3Name: "LambdaTest AI Software Testing",
          cert3Sub: "Professional Certificate",
          cert3Date: "Nov 2025",
          contactTitle: "Kontakt",
          contactStatus: "Tilgængelig · On-site eller remote i København",
          contactDesc: "Forbind på LinkedIn eller se offentlige testeksempler på GitHub.",
          contactLinkedIn: "Forbind",
          contactGitHub: "Se mit arbejde",
          footerCopy: "© 2026 Isam Zarrok",
          footerA11y: "Bygget og løbende verificeret mod WCAG 2.2 AA-standarder for webtilgængelighed, fordi menneskelig interaktion og inkluderende software er kernen i mit arbejde."
        }
      };

      /* =====================================================================
         2. EXPERIENCE DATA (4 recent + 5 earlier roles)
         ===================================================================== */
      var RECENT_ROLES = [
        {
          role: "Senior QA & Test Automation Engineer",
          company: "OnlineFundraising",
          dateEn: "Oct 2026 to present · Copenhagen",
          dateDa: "Okt 2026 til nu · København",
          descEn: "Automating API and payment flow checks, including payment gateway APIs. Checks run with Cypress cy.request on every push and on a schedule through Bitbucket Pipelines. Managing test cases in Zephyr Essentials, tracking work in Jira, and monitoring service health in Grafana.",
          descDa: "Automatiserer API- og betalingsflow-tjek, inklusiv payment gateway API'er. Tjek kører med Cypress cy.request ved hvert push og på skema via Bitbucket Pipelines. Håndterer testcases i Zephyr Essentials, opgaver i Jira og overvåger drift i Grafana.",
          tags: ["Cypress", "Postman", "Bitbucket Pipelines", "Zephyr Essentials", "Jira", "Grafana"]
        },
        {
          role: "Technical Test Consultant",
          company: "Q Nation",
          dateEn: "Nov 2025 to Jun 2026 · Copenhagen",
          dateDa: "Nov 2025 til jun 2026 · København",
          descEn: "Consulting on AI-assisted test generation and test automation.",
          descDa: "Rådgivning om AI-assisteret testgenerering og testautomation.",
          tags: ["AI test generation", "Test automation"]
        },
        {
          role: "Senior QA Engineer",
          company: "GAN Integrity",
          dateEn: "Oct 2024 to Oct 2025 · Copenhagen",
          dateDa: "Okt 2024 til okt 2025 · København",
          descEn: "Led test planning, execution, and daily QA operations for a global compliance and risk SaaS platform. Owned quality gates before each release, ran bi-weekly QA status meetings with engineering, drove agile improvements, and used GitHub Copilot to support automation. Reported to the Director of Engineering.",
          descDa: "Ledte testplanlægning, eksekvering og daglig QA-drift for en global compliance- og risiko-SaaS-platform. Ejede quality gates før hvert release, holdt statusmøder hver anden uge med engineering, drev agile forbedringer og brugte GitHub Copilot til automation. Rapporterede til Director of Engineering.",
          tags: ["Cypress", "Jira", "GitLab", "Postman", "TestRail", "GitHub Copilot"]
        },
        {
          role: "Senior QA Test Engineer",
          company: "Monsido, powered by Acquia",
          dateEn: "Oct 2022 to Sep 2024 · Denmark",
          dateDa: "Okt 2022 til sep 2024 · Danmark",
          descEn: "Helped set quality and testing standards in a rapidly evolving team and defined QA strategy for a web governance and accessibility platform. Maintained manual and automated suites, raised automation coverage, introduced Cypress axe-core for WCAG checks, and trained new QA colleagues. Reported to the CTO.",
          descDa: "Satte kvalitets- og teststandarder i et hurtigt voksende team og definerede QA-strategien for en web governance- og tilgængelighedsplatform. Vedligeholdt manuelle og automatiserede suiter, løftede automationsdækningen, introducerede Cypress axe-core til WCAG-tjek og oplærte nye QA-kolleger. Rapporterede til CTO.",
          tags: ["Cypress", "Jira", "GitHub", "Postman", "Jenkins", "GitHub Copilot"]
        }
      ];

      var EARLIER_ROLES = [
        {
          role: "QA Automation Engineer",
          company: "Planday",
          dateEn: "Sep 2021 to Sep 2022 · Copenhagen",
          dateDa: "Sep 2021 til sep 2022 · København",
          descEn: "Balanced exploratory testing with UI and API automation for workforce management software. Designed regression and integration suites, led bug bash sessions, drove root cause analysis for timely fixes, and took part in sprints and retrospectives.",
          descDa: "Balancerede eksplorativ test med UI- og API-automation for workforce management-software. Designede regressions- og integrationssuiter, ledte bug bash-sessioner, drev rodårsagsanalyse og deltog i sprints og retrospektiver.",
          tags: ["Nightwatch.js", "Jira", "Postman", "TeamCity"]
        },
        {
          role: "QA Test Lead",
          company: "Mono Solutions",
          dateEn: "Jan 2020 to Aug 2021 · Copenhagen",
          dateDa: "Jan 2020 til aug 2021 · København",
          descEn: "Led QA for core SaaS website builder products covering test planning, coverage, and automation strategy. Established regression and smoke checks, mentored teammates, and embedded quality into daily delivery. Reported to the CTO.",
          descDa: "Ledte QA for centrale SaaS website builder-produkter med ansvar for testplanlægning, dækning og automationsstrategi. Etablerede regressions- og smoke-tjek, var mentor for kolleger og indlejrede kvalitet i den daglige leverance. Rapporterede til CTO.",
          tags: ["Playwright", "Cucumber", "CircleCI", "Jira", "GitHub"]
        },
        {
          role: "QA Engineer",
          company: "Mono Solutions",
          dateEn: "Jan 2019 to Dec 2019 · Copenhagen",
          dateDa: "Jan 2019 til dec 2019 · København",
          descEn: "Established the QA department and core processes. Wrote test plans and documentation, worked with two teams in Copenhagen and one in Portugal, and converted critical defects from exploratory testing into automated checks.",
          descDa: "Etablerede QA-afdelingen og dens kerneprocesser. Skrev testplaner og dokumentation, samarbejdede med to teams i København og ét i Portugal og omdannede kritiske fejl fra eksplorativ test til automatiserede tjek.",
          tags: ["Cypress", "Playwright", "Jira", "GitHub"]
        },
        {
          role: "Senior Technical Support Engineer",
          company: "Mono Solutions",
          dateEn: "Oct 2015 to Dec 2018 · Copenhagen",
          dateDa: "Okt 2015 til dec 2018 · København",
          descEn: "Helped grow the technical support unit by building support tools and testing new features and bug fixes before release. Presented monthly metrics to the COO and product owners and trained colleagues, including the US support team.",
          descDa: "Var med til at udbygge den tekniske supportenhed ved at bygge supportværktøjer og teste nye funktioner og fejlrettelser før release. Præsenterede månedlige målinger for COO og product owners og oplærte kolleger, inklusiv det amerikanske supportteam.",
          tags: ["Jira", "Postman", "Confluence", "SQL"]
        },
        {
          role: "Support Engineer",
          company: "one.com",
          dateEn: "Jan 2014 to Oct 2015 · Copenhagen",
          dateDa: "Jan 2014 til okt 2015 · København",
          descEn: "Technical support for Danish customers at a European web hosting company offering domains, hosting, email, and website builders.",
          descDa: "Teknisk support til danske kunder hos en europæisk webhosting-virksomhed med domæner, hosting, e-mail og website builders.",
          tags: []
        }
      ];

      /* =====================================================================
         3. SPECIMEN VIEWER DATA (Full EN / DA)
         ===================================================================== */
      var SPECIMENS = [
        {
          metaEn: "01 · Strategy · 2 min",
          metaDa: "01 · Strategi · 2 min",
          titleEn: "1-page Test Strategy",
          titleDa: "1-siders Teststrategi",
          sections: [
            {
              hEn: "Mission & Scope", hDa: "Mission & Omfang",
              pEn: "Deliver confidence for the billing API v2 release without slowing continuous deployment. Focus on payment authorization, idempotency, webhook retries, and WCAG 2.2 AA checkout accessibility.",
              pDa: "Skab tryghed ved release af billing API v2 uden at bremse continuous deployment. Fokus på betalingsautorisation, idempotens, webhook-retries og WCAG 2.2 AA tilgængelighed i checkout."
            },
            {
              hEn: "Human Testing vs. Automated Checking", hDa: "Menneskelig test vs. automatiseret tjek",
              pEn: "Automated cy.request checks verify schema contracts, HTTP status codes, and happy-path state transitions on every push. Human exploratory sessions investigate partial refunds, expired tokens, screen reader announcements, and degraded gateway responses.",
              pDa: "Automatiserede cy.request-tjek verificerer skemaer, HTTP-statuskoder og happy-path tilstandsskift ved hvert push. Menneskelige eksplorative sessioner undersøger delvise refunderinger, udløbne tokens, skærmlæsere og ustabile gateway-svar."
            }
          ],
          code: null
        },
        {
          metaEn: "02 · Exploration · SBTM",
          metaDa: "02 · Udforskning · SBTM",
          titleEn: "Exploratory Session Charter",
          titleDa: "Eksplorativt Session Charter",
          sections: [
            {
              hEn: "Charter", hDa: "Charter",
              pEn: "Explore the recurring donation checkout using keyboard-only navigation and throttled network profiles to discover error-recovery and focus-trap risks. Time box: 45 minutes.",
              pDa: "Udforsk checkout for faste donationer med ren tastaturnavigation og begrænset netværk for at afdække risici i fejlhåndtering og focus-traps. Tidsramme: 45 minutter."
            },
            {
              hEn: "Observed Findings", hDa: "Observationer",
              pEn: "Focus dropped to <body> when invalid card number banner mounted dynamically. Logged accessibility defect with exact reproduction steps and recommended role='alert'.",
              pDa: "Fokus faldt tilbage til <body>, når fejlbanneret for ugyldigt kortnummer blev vist. Oprettede tilgængelighedsfejl med præcise reproduktionstrin og forslag om role='alert'."
            }
          ],
          code: null
        },
        {
          metaEn: "03 · Cypress · API",
          metaDa: "03 · Cypress · API",
          titleEn: "Defect Investigation DEF 418",
          titleDa: "Fejlundersøgelse DEF 418",
          sections: [
            {
              hEn: "Summary", hDa: "Opsummering",
              pEn: "POST /v1/subscriptions allowed duplicate charges when two identical requests arrived within 120ms without an idempotency lock check.",
              pDa: "POST /v1/subscriptions tillod dobbelte trækninger, når to identiske kald ankom inden for 120ms uden idempotens-lås."
            }
          ],
          code: "it('prevents duplicate charge on same Idempotency-Key', () => {\n  const key = 'idem-def-418-' + Date.now();\n  const payload = { amount: 25000, currency: 'DKK', planId: 'monthly' };\n\n  cy.request({\n    method: 'POST',\n    url: '/api/v1/subscriptions',\n    headers: { 'Idempotency-Key': key },\n    body: payload\n  }).then((first) => {\n    expect(first.status).to.eq(201);\n    cy.request({\n      method: 'POST',\n      url: '/api/v1/subscriptions',\n      headers: { 'Idempotency-Key': key },\n      body: payload,\n      failOnStatusCode: false\n    }).then((second) => {\n      expect([200, 409]).to.include(second.status);\n    });\n  });\n});"
        }
      ];

      /* =====================================================================
         4. DOM REFERENCES & STATE
         ===================================================================== */
          var currentLang: "en" | "da" = document.documentElement.lang === "da" ? "da" : "en";
      var lockedStep = 0;
      var recentOpen = RECENT_ROLES.map(function (_, i) { return i === 0; });
      var earlierOpen = EARLIER_ROLES.map(function () { return false; });
      var showEarlierExp = false;
      var showMoreRefs = false;
      var activeSpecimenIndex: number | null = null;
      var lastDialogTrigger: HTMLElement | null = null;

      var themeBtn = document.getElementById("themeToggle");
      var siteHeader = document.querySelector(".site-header");
      var mainNav = document.getElementById("mainNav");
      var navToggle = document.getElementById("navToggle");
      var cycleNodes = document.querySelectorAll<HTMLElement>(".cycle-node");
      var cyclePanels = document.querySelectorAll(".cycle-panel");
      var cycleLive = document.getElementById("cycleLive");
      var dialCount = document.getElementById("dialCount");

      var recentExpList = document.getElementById("recentExpList");
      var earlierExpList = document.getElementById("earlierExpList");
      var earlierExpWrap = document.getElementById("earlierExpWrap");
      var toggleEarlierBtn = document.getElementById("toggleEarlierExp");
      var toggleAllBtn = document.getElementById("toggleAllExp");

      var moreRefsWrap = document.getElementById("moreRefsWrap");
      var toggleMoreRefs = document.getElementById("toggleMoreRefs");

      var dialog = document.getElementById("specimenDialog") as HTMLDialogElement | null;
      var dialogMeta = document.getElementById("dialogMeta");
      var dialogTitle = document.getElementById("dialogTitle");
      var dialogBody = document.getElementById("dialogBody");
      var dialogClose = document.getElementById("dialogClose");

      /* =====================================================================
         5. FAVICON, THEME & LANGUAGE HELPERS
         ===================================================================== */
      function syncFavicon() {
        var favicon = document.getElementById("dynamicFavicon") as HTMLLinkElement | null;
        var isDark = document.documentElement.getAttribute("data-theme") === "dark";
        if (favicon) {
          var color = isDark ? "%2395B09F" : "%2324332A";
          favicon.href = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='6' y='10' width='16' height='16' fill='" + color + "'/%3E%3Cpolygon points='6,46 22,30 22,68 68,26 32,26 48,10 92,10 92,26 24,90 6,90' fill='" + color + "'/%3E%3Cpolygon points='44,90 60,74 92,74 92,90' fill='" + color + "'/%3E%3C/svg%3E";
        }
      }

      function syncThemeButton() {
        var isDark = document.documentElement.getAttribute("data-theme") === "dark";
        if (themeBtn) themeBtn.setAttribute("aria-pressed", String(isDark));
        var themeColor = document.getElementById("themeColor");
        if (themeColor) themeColor.setAttribute("content", isDark ? "#141715" : "#F4F2EC");
        syncFavicon();
      }

      function syncNavToggleLabel() {
        if (!navToggle) return;
        var isOpen = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-label", isOpen ? I18N[currentLang].menuCloseAria : I18N[currentLang].menuOpenAria);
      }

      function setMobileNavOpen(open: boolean, returnFocus?: boolean) {
        if (!navToggle || !mainNav) return;
        navToggle.setAttribute("aria-expanded", String(open));
        mainNav.classList.toggle("is-open", open);
        syncNavToggleLabel();
        if (!open && returnFocus) navToggle.focus();
      }

      function applyLanguage(lang: string) {
        currentLang = (lang === "da") ? "da" : "en";
        document.documentElement.lang = currentLang;
        try { localStorage.setItem("iz_lang", currentLang); } catch (e) {}

        document.querySelectorAll<HTMLElement>(".lang-btn").forEach(function (btn) {
          btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
        });

        var dict = I18N[currentLang];
        document.title = dict.pageTitle;

        document.querySelectorAll<HTMLElement>("[data-i18n]").forEach(function (el) {
          var key = el.dataset.i18n as keyof typeof dict | undefined;
          if (key && dict[key] !== undefined) el.textContent = dict[key];
        });

        document.querySelectorAll<Element>("[data-i18n-aria]").forEach(function (el) {
          var key = el.getAttribute("data-i18n-aria") as keyof typeof dict | null;
          if (key && dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
        });

        syncNavToggleLabel();
        renderExperienceLists();
        updateExpButtons();
        updateRefsButton();

        if (dialog && dialog.open && activeSpecimenIndex !== null) {
          renderDialogContent(activeSpecimenIndex);
        }
      }

      if (themeBtn) {
        themeBtn.addEventListener("click", function () {
          var isDark = document.documentElement.getAttribute("data-theme") === "dark";
          var next = isDark ? "light" : "dark";
          document.documentElement.setAttribute("data-theme", next);
          try { localStorage.setItem("iz_theme", next); } catch (e) {}
          syncThemeButton();
        });
      }

      document.querySelectorAll<HTMLElement>(".lang-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyLanguage(btn.dataset.lang || "en");
        });
      });

      if (navToggle && mainNav) {
        navToggle.addEventListener("click", function () {
          var isOpen = navToggle!.getAttribute("aria-expanded") === "true";
          setMobileNavOpen(!isOpen);
        });
        mainNav.querySelectorAll("a").forEach(function (link) {
          link.addEventListener("click", function () {
            setMobileNavOpen(false);
          });
        });
        document.addEventListener("keydown", function (e: KeyboardEvent) {
          if (e.key === "Escape" && navToggle!.getAttribute("aria-expanded") === "true") {
            setMobileNavOpen(false, true);
          }
        });
        document.addEventListener("click", function (e: MouseEvent) {
          if (
            navToggle!.getAttribute("aria-expanded") === "true" &&
            siteHeader &&
            !siteHeader.contains(e.target as Node)
          ) {
            setMobileNavOpen(false);
          }
        });
      }

      /* =====================================================================
         6. INTERACTIVE 6-STEP SVG TESTING CYCLE
         ===================================================================== */
      function showStep(index: number, lock: boolean) {
        if (lock) lockedStep = index;
        if (dialCount) dialCount.textContent = String(index + 1).padStart(2, "0") + " / 06";

        cycleNodes.forEach(function (node, i) {
          node.classList.toggle("is-active", i === index);
          if (lock) node.setAttribute("aria-pressed", String(i === lockedStep));
        });
        cyclePanels.forEach(function (panel, i) {
          var isVisible = i === index;
          panel.classList.toggle("is-visible", isVisible);
          panel.setAttribute("aria-hidden", String(!isVisible));
        });
        if (lock && cycleLive) {
          var dict = I18N[currentLang];
          var catKey = ("step" + index + "Cat") as keyof typeof dict;
          var titleKey = ("step" + index + "Title") as keyof typeof dict;
          var descKey = ("step" + index + "Desc") as keyof typeof dict;
          cycleLive.textContent = dict[catKey] + " — " + dict[titleKey] + ": " + dict[descKey];
        }
      }
      cycleNodes.forEach(function (el) {
        var node = el as HTMLElement;
        var idx = Number(node.dataset.step);
        node.addEventListener("mouseenter", function () { showStep(idx, false); });
        node.addEventListener("mouseleave", function () { showStep(lockedStep, false); });
        node.addEventListener("click", function () { showStep(idx, true); });
        node.addEventListener("keydown", function (e: KeyboardEvent) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            showStep(idx, true);
          } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
            e.preventDefault();
            var next = (idx + 1) % 6;
            showStep(next, true);
            (cycleNodes[next] as HTMLElement | undefined)?.focus();
          } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
            e.preventDefault();
            var prev = (idx + 5) % 6;
            showStep(prev, true);
            (cycleNodes[prev] as HTMLElement | undefined)?.focus();
          }
        });
      });


      /* =====================================================================
         7. EXPERIENCE ACCORDIONS + SEE MORE / SHOW LESS
         ===================================================================== */
      type RoleItem = (typeof RECENT_ROLES)[number];

      function buildExpRow(
        item: RoleItem,
        isOpen: boolean,
        onToggle: () => boolean,
        idPrefix: string,
        idx: number
      ) {
        var wrapper = document.createElement("div");
        wrapper.className = "exp-item";

        var trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "exp-trigger";
        trigger.setAttribute("aria-expanded", String(isOpen));
        trigger.setAttribute("aria-controls", idPrefix + idx);

        var left = document.createElement("span");
        var roleEl = document.createElement("span");
        roleEl.className = "exp-role";
        roleEl.textContent = item.role;
        var compEl = document.createElement("span");
        compEl.className = "exp-company";
        compEl.textContent = " · " + item.company;
        left.appendChild(roleEl);
        left.appendChild(compEl);

        var meta = document.createElement("span");
        meta.className = "exp-meta";
        var dateEl = document.createElement("span");
        dateEl.textContent = currentLang === "en" ? item.dateEn : item.dateDa;
        var iconEl = document.createElement("span");
        iconEl.className = "exp-icon";
        iconEl.setAttribute("aria-hidden", "true");
        iconEl.textContent = "+";
        meta.appendChild(dateEl);
        meta.appendChild(iconEl);

        trigger.appendChild(left);
        trigger.appendChild(meta);

        var panel = document.createElement("div");
        panel.className = "exp-panel";
        panel.id = idPrefix + idx;
        panel.hidden = !isOpen;

        var inner = document.createElement("div");
        inner.className = "exp-panel-inner";

        var desc = document.createElement("p");
        desc.className = "exp-desc";
        desc.textContent = currentLang === "en" ? item.descEn : item.descDa;
        inner.appendChild(desc);

        if (item.tags.length > 0) {
          var tagRow = document.createElement("div");
          tagRow.className = "tag-row";
          item.tags.forEach(function (t: string) {
            var badge = document.createElement("span");
            badge.className = "tag";
            badge.textContent = t;
            tagRow.appendChild(badge);
          });
          inner.appendChild(tagRow);
        }

        panel.appendChild(inner);

        trigger.addEventListener("click", function () {
          var nextState = onToggle();
          trigger.setAttribute("aria-expanded", String(nextState));
          panel.hidden = !nextState;
          updateExpButtons();
        });

        wrapper.appendChild(trigger);
        wrapper.appendChild(panel);
        return wrapper;
      }

      function renderExperienceLists() {
        if (recentExpList) {
          recentExpList.textContent = "";
          RECENT_ROLES.forEach(function (item, idx) {
            recentExpList!.appendChild(
              buildExpRow(item, recentOpen[idx], function () {
                recentOpen[idx] = !recentOpen[idx];
                return recentOpen[idx];
              }, "recent-exp-", idx)
            );
          });
        }

        if (earlierExpList) {
          earlierExpList.textContent = "";
          EARLIER_ROLES.forEach(function (item, idx) {
            earlierExpList!.appendChild(
              buildExpRow(item, earlierOpen[idx], function () {
                earlierOpen[idx] = !earlierOpen[idx];
                return earlierOpen[idx];
              }, "earlier-exp-", idx)
            );
          });
        }
      }

      function updateExpButtons() {
        var allOpen = recentOpen.every(Boolean) && showEarlierExp && earlierOpen.every(Boolean);
        if (toggleAllBtn) {
          toggleAllBtn.setAttribute("aria-expanded", String(allOpen));
          toggleAllBtn.textContent = allOpen ? I18N[currentLang].collapseAll : I18N[currentLang].expandAll;
        }
        if (toggleEarlierBtn) {
          toggleEarlierBtn.setAttribute("aria-expanded", String(showEarlierExp));
          toggleEarlierBtn.textContent = showEarlierExp ? I18N[currentLang].showLessExp : I18N[currentLang].seeMoreExp;
        }
        if (earlierExpWrap) {
          earlierExpWrap.hidden = !showEarlierExp;
        }
      }

      if (toggleEarlierBtn) {
        toggleEarlierBtn.addEventListener("click", function () {
          showEarlierExp = !showEarlierExp;
          updateExpButtons();
        });
      }

      if (toggleAllBtn) {
        toggleAllBtn.addEventListener("click", function () {
          var shouldOpen = !(recentOpen.every(Boolean) && showEarlierExp && earlierOpen.every(Boolean));
          recentOpen = recentOpen.map(function () { return shouldOpen; });
          earlierOpen = earlierOpen.map(function () { return shouldOpen; });
          showEarlierExp = shouldOpen;
          renderExperienceLists();
          updateExpButtons();
        });
      }

      /* =====================================================================
         8. REFERENCES SEE MORE / SHOW LESS
         ===================================================================== */
      function updateRefsButton() {
        if (toggleMoreRefs) {
          toggleMoreRefs.setAttribute("aria-expanded", String(showMoreRefs));
          toggleMoreRefs.textContent = showMoreRefs ? I18N[currentLang].showLessRefs : I18N[currentLang].seeMoreRefs;
        }
        if (moreRefsWrap) {
          moreRefsWrap.hidden = !showMoreRefs;
        }
      }

      if (toggleMoreRefs) {
        toggleMoreRefs.addEventListener("click", function () {
          showMoreRefs = !showMoreRefs;
          updateRefsButton();
        });
      }

      /* =====================================================================
         9. NATIVE <dialog> SPECIMEN VIEWER + FOCUS RESTORATION
         ===================================================================== */
      function renderDialogContent(index: number) {
        var spec = SPECIMENS[index];
        if (!spec || !dialogMeta || !dialogTitle || !dialogBody) return;

        dialogMeta.textContent = currentLang === "en" ? spec.metaEn : spec.metaDa;
        dialogTitle.textContent = currentLang === "en" ? spec.titleEn : spec.titleDa;
        dialogBody.textContent = "";

        spec.sections.forEach(function (sec) {
          var h4 = document.createElement("h4");
          h4.textContent = currentLang === "en" ? sec.hEn : sec.hDa;
          var p = document.createElement("p");
          p.textContent = currentLang === "en" ? sec.pEn : sec.pDa;
          dialogBody!.appendChild(h4);
          dialogBody!.appendChild(p);
        });

        if (spec.code) {
          var pre = document.createElement("pre");
          pre.className = "dialog-code";
          var codeEl = document.createElement("code");
          codeEl.textContent = spec.code;
          pre.appendChild(codeEl);
          dialogBody.appendChild(pre);
        }
      }

      function openSpecimen(index: number, triggerEl: HTMLElement | null) {
        if (!SPECIMENS[index] || !dialog) return;
        activeSpecimenIndex = index;
        lastDialogTrigger = triggerEl || null;
        renderDialogContent(index);
        if (typeof dialog.showModal === "function") {
          dialog.showModal();
        } else {
          dialog.setAttribute("open", "");
        }
      }

      function closeSpecimen() {
        if (!dialog) return;
        if (typeof dialog.close === "function" && dialog.open) {
          dialog.close();
        } else {
          dialog.removeAttribute("open");
        }
      }

      document.querySelectorAll<HTMLElement>("[data-open-specimen]").forEach(function (btn) {
        btn.addEventListener("click", function () {
openSpecimen(Number(btn.dataset.openSpecimen), btn);
});
});
if (dialogClose) {
dialogClose.addEventListener("click", closeSpecimen);
}
if (dialog) {
dialog.addEventListener("click", function (e) {
if (e.target === dialog) closeSpecimen();
});
dialog.addEventListener("close", function () {
activeSpecimenIndex = null;
if (lastDialogTrigger && typeof lastDialogTrigger.focus === "function") {
lastDialogTrigger.focus();
}
lastDialogTrigger = null;
});
}
/* =====================================================================
10. ACTIVE NAV INDICATOR (IntersectionObserver)
===================================================================== */
var navLinks = document.querySelectorAll(".nav-link");
var observedSections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
var observer = new IntersectionObserver(
function (entries) {
entries.forEach(function (entry) {
if (entry.isIntersecting) {
var id = entry.target.getAttribute("id");
navLinks.forEach(function (link) {
var isActive = link.getAttribute("href") === "#" + id;
if (isActive) link.setAttribute("aria-current", "true");
else link.removeAttribute("aria-current");
});
}
});
},
{ rootMargin: "-35% 0px -55% 0px", threshold: 0 }
);
observedSections.forEach(function (sec) { observer.observe(sec); });
}
// Initial render
syncThemeButton();
applyLanguage(currentLang);
});