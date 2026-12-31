import type { Result } from "axe-core";

const AXE_OPTIONS = {
  runOnly: {
    type: "tag" as const,
    values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
  },
};

function reportViolations(violations: Result[]) {
  if (!violations.length) return;
  const summary = violations.map(
    (v) =>
      `[${v.impact ?? "unknown"}] ${v.id}: ${v.help} (${v.nodes.length} node${v.nodes.length === 1 ? "" : "s"}) — ${v.nodes
        .map((n) => n.target.join(" "))
        .join(", ")}`
  );
  cy.task("log", `\naxe-core violations:\n${summary.join("\n")}\n`);
}

function visitWithState(lang: "en" | "da", theme: "light" | "dark") {
  cy.visit("/", {
    onBeforeLoad(win) {
      win.localStorage.setItem("iz_lang", lang);
      win.localStorage.setItem("iz_theme", theme);
    },
  });
  cy.get("html").should("have.attr", "lang", lang);
  cy.get("html").should("have.attr", "data-theme", theme);
  cy.get("#themeColor").should(
    "have.attr",
    "content",
    theme === "dark" ? "#141715" : "#F4F2EC"
  );
}

describe("Accessibility & interactive smoke tests (WCAG 2.2 AA)", () => {
  const viewports: Array<{ name: string; width: number; height: number }> = [
    { name: "desktop", width: 1280, height: 800 },
    { name: "mobile", width: 390, height: 844 },
  ];

  const states: Array<{ lang: "en" | "da"; theme: "light" | "dark" }> = [
    { lang: "en", theme: "light" },
    { lang: "en", theme: "dark" },
    { lang: "da", theme: "light" },
    { lang: "da", theme: "dark" },
  ];

  for (const vp of viewports) {
    describe(`${vp.name} (${vp.width}x${vp.height})`, () => {
      beforeEach(() => {
        cy.viewport(vp.width, vp.height);
      });

      for (const state of states) {
        it(`has no WCAG 2.2 AA violations in ${state.lang.toUpperCase()} / ${state.theme}`, () => {
          visitWithState(state.lang, state.theme);
          cy.injectAxe();
          cy.checkA11y(undefined, AXE_OPTIONS, reportViolations);
        });
      }
    });
  }

  it("toggles theme and language cleanly on a single click", () => {
    cy.viewport(1280, 800);
    visitWithState("en", "light");

    cy.get("#themeToggle").should("have.attr", "aria-pressed", "false").click();
    cy.get("html").should("have.attr", "data-theme", "dark");
    cy.get("#themeToggle").should("have.attr", "aria-pressed", "true");
    cy.get("#themeColor").should("have.attr", "content", "#141715");

    cy.get("#themeToggle").click();
    cy.get("html").should("have.attr", "data-theme", "light");
    cy.get("#themeToggle").should("have.attr", "aria-pressed", "false");

    cy.get('.lang-btn[data-lang="da"]').click();
    cy.get("html").should("have.attr", "lang", "da");
    cy.get('.cycle-node[data-step="0"]').should("have.attr", "aria-label", "01 Ramme");
    cy.get("#navToggle").should("have.attr", "aria-label", "Åbn navigationsmenu");
    cy.get(".status-pill").should("not.exist");
    cy.get('[data-i18n="contactLinkedIn"]').should("have.text", "Forbind");
    cy.get('[data-i18n="contactGitHub"]').should("have.text", "Se mit arbejde");

    cy.get('.lang-btn[data-lang="en"]').click();
    cy.get("html").should("have.attr", "lang", "en");
    cy.get('.cycle-node[data-step="0"]').should("have.attr", "aria-label", "01 Frame");
    cy.get('[data-i18n="contactLinkedIn"]').should("have.text", "Connect");
    cy.get('[data-i18n="contactGitHub"]').should("have.text", "See my work");
  });

  it("updates cycle panels, aria-hidden, and live region on lock and keyboard nav", () => {
    cy.viewport(1280, 800);
    visitWithState("en", "light");

    cy.get('.cycle-panel[data-panel="0"]').should("have.attr", "aria-hidden", "false");
    cy.get('.cycle-panel[data-panel="1"]').should("have.attr", "aria-hidden", "true");

    cy.get('.cycle-node[data-step="1"] .node-label').click();
    cy.get("#dialCount").should("have.text", "02 / 06");
    cy.get('.cycle-panel[data-panel="0"]').should("have.attr", "aria-hidden", "true");
    cy.get('.cycle-panel[data-panel="1"]').should("have.attr", "aria-hidden", "false");
    cy.get("#cycleLive").should("contain.text", "02 · STRUCTURE");

    cy.get('.cycle-node[data-step="1"]').focus();
    cy.get('.cycle-node[data-step="1"] .node-label').trigger("keydown", { key: "ArrowRight" });
    cy.get("#dialCount").should("have.text", "03 / 06");
    cy.get('.cycle-node[data-step="2"]').should("have.attr", "aria-pressed", "true");
    cy.get('.cycle-panel[data-panel="2"]').should("have.attr", "aria-hidden", "false");
  });

  it("toggles experience and reference accordions once per click", () => {
    cy.viewport(1280, 800);
    visitWithState("en", "light");

    cy.get("#toggleEarlierExp").should("have.attr", "aria-expanded", "false").click();
    cy.get("#toggleEarlierExp").should("have.attr", "aria-expanded", "true");
    cy.get("#earlierExpWrap").should("not.have.attr", "hidden");

    cy.get("#toggleEarlierExp").click();
    cy.get("#toggleEarlierExp").should("have.attr", "aria-expanded", "false");
    cy.get("#earlierExpWrap").should("have.attr", "hidden");

    cy.get("#toggleAllExp").should("have.attr", "aria-expanded", "false").click();
    cy.get("#toggleAllExp").should("have.attr", "aria-expanded", "true");
    cy.get("#earlierExpWrap").should("not.have.attr", "hidden");

    cy.get("#toggleMoreRefs").should("have.attr", "aria-expanded", "false").click();
    cy.get("#toggleMoreRefs").should("have.attr", "aria-expanded", "true");
    cy.get("#moreRefsWrap").should("not.have.attr", "hidden");
  });

  it("supports accessible mobile navigation and Escape focus restore", () => {
    cy.viewport(390, 844);
    visitWithState("en", "light");

    cy.get("#navToggle").should("be.visible").and("have.attr", "aria-expanded", "false").click();
    cy.get("#navToggle").should("have.attr", "aria-expanded", "true");
    cy.get("#mainNav").should("be.visible");

    cy.injectAxe();
    cy.checkA11y(undefined, AXE_OPTIONS, reportViolations);

    cy.get("#mainNav a").first().focus().trigger("keydown", { key: "Escape" });
    cy.get("#navToggle").should("have.attr", "aria-expanded", "false").and("be.focused");
    cy.get("#mainNav").should("not.be.visible");
  });

  it("opens specimen dialog with zero axe violations and restores focus on close", () => {
    cy.viewport(1280, 800);
    visitWithState("en", "light");

    cy.get('[data-open-specimen="0"]').as("trigger").click();
    cy.get("#specimenDialog").should("have.attr", "open");

    cy.injectAxe();
    cy.checkA11y("#specimenDialog", AXE_OPTIONS, reportViolations);

    cy.get("#dialogClose").click();
    cy.get("#specimenDialog").should("not.have.attr", "open");
    cy.get("@trigger").should("be.focused");
  });
});
