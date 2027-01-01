describe("Critical site flows & release integrity", () => {
  it("loads cleanly with zero console or runtime errors and valid SEO metadata", () => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    cy.visit("/", {
      onBeforeLoad(win) {
        cy.stub(win.console, "error").callsFake((...args: unknown[]) => {
          consoleErrors.push(args.map(String).join(" "));
        });
        win.addEventListener("error", (event) => {
          pageErrors.push(event.message);
        });
      },
    });

    cy.title().should("include", "Isam Zarrok");
    cy.get('meta[name="description"]').should("have.attr", "content").and("not.be.empty");
    cy.get('link[rel="canonical"]')
      .should("have.attr", "href", "https://isamzarrok.github.io/");
    cy.get('meta[property="og:image"]')
      .should("have.attr", "content", "https://isamzarrok.github.io/assets/og-image.png");
    cy.get(".status-pill").should("not.exist");

    cy.get('script[type="application/ld+json"]')
      .invoke("text")
      .then((raw) => {
        const schema = JSON.parse(raw) as {
          "@type": string;
          name: string;
          jobTitle: string;
          sameAs: string[];
        };
        expect(schema["@type"]).to.eq("Person");
        expect(schema.name).to.eq("Isam Zarrok");
        expect(schema.jobTitle).to.be.a("string").and.not.be.empty;
        expect(schema.sameAs).to.have.length.greaterThan(0);
      })
      .then(() => {
        expect(consoleErrors, "console.error calls").to.deep.equal([]);
        expect(pageErrors, "uncaught page errors").to.deep.equal([]);
      });
  });

  it("serves critical static assets, robots.txt, and sitemap.xml", () => {
    for (const path of [
      "/css/style.css",
      "/js/app.js",
      "/assets/og-image.png",
      "/robots.txt",
      "/sitemap.xml",
    ]) {
      cy.request(path).its("status").should("eq", 200);
    }

    cy.request("/robots.txt")
      .its("body")
      .should("include", "Sitemap: https://isamzarrok.github.io/sitemap.xml");
    cy.request("/sitemap.xml")
      .its("body")
      .should("include", "<loc>https://isamzarrok.github.io/</loc>");
  });

  it("persists theme, favicon, theme-color, and language across reload", () => {
    cy.viewport(1280, 800);
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.setItem("iz_lang", "en");
        win.localStorage.setItem("iz_theme", "light");
      },
    });

    cy.get("#themeToggle").click();
    cy.get('.lang-btn[data-lang="da"]').click();

    cy.reload();

    cy.get("html").should("have.attr", "data-theme", "dark");
    cy.get("html").should("have.attr", "lang", "da");
    cy.get("#themeToggle").should("have.attr", "aria-pressed", "true");
    cy.get("#themeColor").should("have.attr", "content", "#141715");
    cy.get("#dynamicFavicon")
      .should("have.attr", "href")
      .and("include", "%2395B09F");
    cy.get("#recentExpList .exp-item")
      .first()
      .should("contain.text", "Okt 2026 til nu");
    cy.get('[data-i18n="contactLinkedIn"]').should("have.text", "Forbind");
    cy.get('[data-i18n="contactGitHub"]').should("have.text", "Se mit arbejde");
  });

  it("manages all experience and reference accordions cleanly", () => {
    cy.viewport(1280, 800);
    cy.visit("/");

    // Initial state: 4 recent (first open), 5 earlier hidden
    cy.get("#recentExpList .exp-item").should("have.length", 4);
    cy.get("#earlierExpList .exp-item").should("have.length", 5);
    cy.get("#recentExpList .exp-trigger").eq(0).should("have.attr", "aria-expanded", "true");
    cy.get("#recentExpList .exp-trigger").eq(1).should("have.attr", "aria-expanded", "false");
    cy.get("#earlierExpWrap").should("have.attr", "hidden");

    // Toggle individual role
    cy.get("#recentExpList .exp-trigger").eq(1).click();
    cy.get("#recentExpList .exp-trigger").eq(1).should("have.attr", "aria-expanded", "true");
    cy.get("#recentExpList .exp-trigger").eq(0).should("have.attr", "aria-expanded", "true");

    // Expand all -> 9/9 open, earlier visible
    cy.get("#toggleAllExp").should("have.text", "Expand all").click();
    cy.get("#toggleAllExp").should("have.text", "Collapse all");
    cy.get("#earlierExpWrap").should("not.have.attr", "hidden");
    cy.get(".exp-trigger[aria-expanded='true']").should("have.length", 9);

    // Collapse all -> 0/9 open, earlier hidden
    cy.get("#toggleAllExp").click();
    cy.get("#toggleAllExp").should("have.text", "Expand all");
    cy.get("#earlierExpWrap").should("have.attr", "hidden");
    cy.get(".exp-trigger[aria-expanded='true']").should("have.length", 0);

    // References accordion
    cy.get("#moreRefsWrap").should("have.attr", "hidden");
    cy.get("#toggleMoreRefs").click();
    cy.get("#moreRefsWrap").should("not.have.attr", "hidden");
    cy.get("#moreRefsWrap .ref-card").should("have.length", 2);
    cy.get("#toggleMoreRefs").should("contain.text", "Show less").click();
    cy.get("#moreRefsWrap").should("have.attr", "hidden");
  });

  it("renders all 3 specimens, code block, live translation, and closes cleanly", () => {
    cy.viewport(1280, 800);
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.setItem("iz_lang", "en");
      },
    });

    // Specimen 1
    cy.get('[data-open-specimen="0"]').click();
    cy.get("#specimenDialog").should("have.attr", "open");
    cy.get("#dialogTitle").should("have.text", "1-page Test Strategy");
    cy.get("#dialogClose").click();
    cy.get("#specimenDialog").should("not.have.attr", "open");

    // Specimen 2
    cy.get('[data-open-specimen="1"]').click();
    cy.get("#dialogTitle").should("have.text", "Exploratory Session Charter");
    cy.get("#dialogClose").click();

    // Specimen 3 with Cypress code snippet
    cy.get('[data-open-specimen="2"]').as("spec3Btn").click();
    cy.get("#dialogTitle").should("have.text", "Defect Investigation DEF 418");
    cy.get("#dialogBody pre.dialog-code code")
      .should("contain.text", "cy.request")
      .and("contain.text", "Idempotency-Key");
    cy.get("#dialogClose").click();
    cy.get("@spec3Btn").should("be.focused");
  });

  it("live-translates dynamic content when switching language", () => {
    cy.viewport(1280, 800);
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.setItem("iz_lang", "en");
      },
    });

    cy.get(".hero-title").should("contain.text", "testing as art");
    cy.get('[data-i18n="contactLinkedIn"]').should("have.text", "Connect");
    cy.get('[data-i18n="contactGitHub"]').should("have.text", "See my work");

    cy.get('.lang-btn[data-lang="da"]').click();
    cy.get(".hero-title").should("contain.text", "test som kunst");
    cy.get("#recentExpList .exp-item")
      .first()
      .should("contain.text", "Okt 2026 til nu");
    cy.get('[data-i18n="contactLinkedIn"]').should("have.text", "Forbind");
    cy.get('[data-i18n="contactGitHub"]').should("have.text", "Se mit arbejde");
  });

  it("handles 6-step cycle hover preview, lock persistence, and arrow wrap-around", () => {
    cy.viewport(1280, 800);
    cy.visit("/");

    // Lock step 3 (index 2)
    cy.get('.cycle-node[data-step="2"] .node-label').click();
    cy.get("#dialCount").should("have.text", "03 / 06");
    cy.get('.cycle-node[data-step="2"]').should("have.attr", "aria-pressed", "true");

    // Hover preview step 5 (index 4) does not overwrite locked state
    cy.get('.cycle-node[data-step="4"] .node-label').trigger("mouseenter");
    cy.get("#dialCount").should("have.text", "05 / 06");
    cy.get('.cycle-node[data-step="2"]').should("have.attr", "aria-pressed", "true");

    // Mouseleave restores locked step 3
    cy.get('.cycle-node[data-step="4"] .node-label').trigger("mouseleave");
    cy.get("#dialCount").should("have.text", "03 / 06");

    // Wrap backward from 01 -> 06
    cy.get('.cycle-node[data-step="0"] .node-label').click();
    cy.get('.cycle-node[data-step="0"]').focus();
    cy.get('.cycle-node[data-step="0"] .node-label').trigger("keydown", { key: "ArrowLeft" });
    cy.get("#dialCount").should("have.text", "06 / 06");
    cy.get('.cycle-node[data-step="5"]').should("have.attr", "aria-pressed", "true");

    // Wrap forward from 06 -> 01
    cy.get('.cycle-node[data-step="5"] .node-label').trigger("keydown", { key: "ArrowRight" });
    cy.get("#dialCount").should("have.text", "01 / 06");
    cy.get('.cycle-node[data-step="0"]').should("have.attr", "aria-pressed", "true");
  });

  it("has valid internal navigation targets and safe external links", () => {
    cy.viewport(1280, 800);
    cy.visit("/");

    cy.get(".skip-link").should("have.attr", "href", "#main");
    cy.get("#main").should("exist");

    cy.get(".main-nav .nav-link").each(($link) => {
      const href = $link.attr("href");
      expect(href, "nav link href").to.match(/^#[a-z]+$/);
      cy.get(href as string).should("exist");
    });

    cy.get('a[target="_blank"]').each(($link) => {
      const rel = $link.attr("rel") || "";
      expect(rel).to.include("noopener");
      expect(rel).to.include("noreferrer");
      const href = $link.attr("href") || "";
      expect(href).to.match(/^https:\/\/(dk\.linkedin\.com|github\.com)\//);
    });
  });

  it("renders without horizontal overflow on desktop and mobile", () => {
    for (const [width, height] of [
      [1280, 800],
      [390, 844],
    ]) {
      cy.viewport(width, height);
      cy.visit("/");
      cy.window().then((win) => {
        expect(
          win.document.documentElement.scrollWidth,
          `scrollWidth at ${width}x${height}`
        ).to.be.at.most(win.innerWidth);
      });
    }
  });
});
