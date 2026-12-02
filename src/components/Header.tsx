"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "Affordability", href: "/rent-affordability-calculator/" },
  { label: "Guides", href: "/guides/" },
  { label: "About", href: "/about/" },
];

const calculatorLinks = [
  { label: "Rent Affordability Calculator", href: "/rent-affordability-calculator" },
  { label: "Rent by US State (HUD Data)", href: "/income-needed-to-rent-by-state" },
  { label: "Co-signer Income Calculator", href: "/cosigner-income-calculator" },
  { label: "Roommate Affordability Calculator", href: "/roommate-affordability-calculator" },
  { label: "Move-In Cost Calculator", href: "/move-in-cost-calculator" },
  { label: "Rent Split Calculator", href: "/rent-split-calculator" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);
  const toolsButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  // Set when the mouse opened the menu, so the click that follows the hover
  // keeps it open instead of toggling it shut.
  const openedByHover = useRef(false);

  useEffect(() => {
    if (!toolsOpen && !open) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }

      if (toolsOpen) {
        setToolsOpen(false);
        toolsButtonRef.current?.focus();
      }

      if (open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (toolsOpen && !toolsRef.current?.contains(event.target as Node)) {
        setToolsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [toolsOpen, open]);

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <Link href="/" className="app-header__logo" onClick={() => setOpen(false)}>
          RentReady<span>Check</span>
        </Link>

        <nav className="app-header__nav" aria-label="Main navigation">
          <Link href="/rent-affordability-calculator/" className="app-header__link">
            Affordability
          </Link>
          <div
            ref={toolsRef}
            className="app-header__dropdown"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                openedByHover.current = !toolsOpen;
                setToolsOpen(true);
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") {
                openedByHover.current = false;
                setToolsOpen(false);
              }
            }}
            onBlur={(event) => {
              // Close when keyboard focus moves out of the menu.
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setToolsOpen(false);
              }
            }}
          >
            <button
              ref={toolsButtonRef}
              type="button"
              className="app-header__dropdown-button"
              aria-expanded={toolsOpen}
              aria-controls="calculator-menu"
              onClick={() => {
                if (openedByHover.current) {
                  openedByHover.current = false;
                  return;
                }
                setToolsOpen((value) => !value);
              }}
            >
              Tools
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {toolsOpen ? (
              <div id="calculator-menu" className="app-header__dropdown-menu">
                {calculatorLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="app-header__dropdown-link"
                    onClick={() => setToolsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          {navItems.slice(1).map((item) => (
            <Link key={item.label} href={item.href} className="app-header__link">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/rent-readiness-score/" className="app-header__cta">
          Readiness Score
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className="app-header__menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {open ? (
        <nav className="app-header__mobile-menu" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="app-header__mobile-link"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="app-header__mobile-tools" aria-label="Calculator links">
            <p className="app-header__mobile-tools-label">Tools</p>
            {calculatorLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="app-header__mobile-tool-link"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link href="/rent-readiness-score/" className="app-header__mobile-cta" onClick={() => setOpen(false)}>
            Readiness Score
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
