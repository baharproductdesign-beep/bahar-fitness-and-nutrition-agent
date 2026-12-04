"use client";

import { useEffect, useState } from "react";

const desktopLinks = [
  { href: "#today", label: "Today" },
  { href: "#product-demo", label: "Demo" },
  { href: "#workouts", label: "Workouts" },
  { href: "#log", label: "Log" },
  { href: "#week", label: "Week" },
  { href: "#recipes", label: "Recipes" },
  { href: "#grocery", label: "Grocery" },
  { href: "#prep", label: "Prep" },
];

const mobileBottomLinks = [
  { href: "#today", label: "Today", icon: "◉" },
  { href: "#workouts", label: "Train", icon: "✦" },
  { href: "#log", label: "Log", icon: "＋" },
  { href: "#recipes", label: "Meals", icon: "◈" },
  { href: "#grocery", label: "Shop", icon: "☑" },
];

const drawerLinks = [
  { href: "#today", label: "Today Hub", hint: "Plan, readiness & next action" },
  { href: "#workouts", label: "Weekly Workouts", hint: "7 movement & safety plans" },
  { href: "#log", label: "Daily Tracker", hint: "Readiness, food & exercise log" },
  { href: "#week", label: "7-Day Meal Plan", hint: "Daily meals & snacks checklist" },
  { href: "#recipes", label: "Recipe Library", hint: "9 meals with grocery & log actions" },
  { href: "#grocery", label: "Shopping List", hint: "Categorized haul & custom items" },
  { href: "#prep", label: "Prep Guide", hint: "90-minute prep timeline" },
  { href: "#review", label: "Weekly Review", hint: "Saved reflection notes" },
  { href: "#product-demo", label: "Product Demo", hint: "Plan-to-progress walkthrough" },
];

const observedSections = [
  "today",
  "product-demo",
  "workouts",
  "log",
  "week",
  "recipes",
  "grocery",
  "prep",
  "review",
];

export default function MobileNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("today");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateActiveSection = () => {
      rafId = 0;
      let current = observedSections[0];
      for (const id of observedSections) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="site-header">
      <nav className="topbar" aria-label="Primary navigation">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          <span>BF</span>
          <span className="brand-name">Bahar Fitness &amp; Nutrition</span>
        </a>

        <div className="navlinks">
          {desktopLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeId === item.href.slice(1) ? "location" : undefined}
              data-active={activeId === item.href.slice(1)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close sections menu" : "Open all sections menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "✕" : "≡"}</span>
          <small>{menuOpen ? "Close" : "Sections"}</small>
        </button>
      </nav>

      {menuOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setMenuOpen(false)}
          role="presentation"
        >
          <div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-label="Jump to section"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mobile-drawer-head">
              <strong>Jump to any section</strong>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                ✕
              </button>
            </div>
            <div className="mobile-drawer-list">
              {drawerLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  data-active={activeId === item.href.slice(1)}
                  onClick={() => {
                    setActiveId(item.href.slice(1));
                    setMenuOpen(false);
                  }}
                >
                  <strong>{item.label}</strong>
                  <small>{item.hint}</small>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <nav className="mobile-bottom-nav" aria-label="Quick mobile navigation">
        {mobileBottomLinks.map((item) => {
          const isCurrent = activeId === item.href.slice(1);
          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={isCurrent ? "location" : undefined}
              data-active={isCurrent}
              onClick={() => setActiveId(item.href.slice(1))}
            >
              <span aria-hidden="true">{item.icon}</span>
              <small>{item.label}</small>
            </a>
          );
        })}
      </nav>
    </header>
  );
}
