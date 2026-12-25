"use client";

import React, { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import "../app/styles/navbar.css";

const navItems = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#hero");

  useEffect(() => {
    const updateNavigationState = () => {
      setScrolled(window.scrollY > 12);

      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = "#hero";

      for (const item of navItems) {
        const section = document.getElementById(item.href.slice(1));
        if (!section) continue;
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = item.href;
      }

      setActiveHref(current);
    };

    const onResize = () => {
      updateNavigationState();
      if (window.innerWidth > 1024) setIsMenuOpen(false);
    };

    updateNavigationState();
    window.addEventListener("scroll", updateNavigationState, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", updateNavigationState);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav
      className={`navbar-container ${scrolled ? "navbar-container-scrolled" : ""}`}
      aria-label="Primary"
    >
      <div className="navbar">
        <a className="navbar-brand" href="#hero" onClick={closeMenu}>
          <span className="navbar-brand-mark" aria-hidden="true">
            <span></span>
          </span>
          <span>Sohail Nawaz</span>
        </a>

        <ul className="navbar-links">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <li className="navbar-link" key={item.href}>
                <a
                  href={item.href}
                  className={isActive ? "is-active" : undefined}
                  aria-current={isActive ? "location" : undefined}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          className="navbar-menu-icon"
          onClick={() => setIsMenuOpen((value) => !value)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          type="button"
        >
          {isMenuOpen ? <FiX size={21} aria-hidden="true" /> : <FiMenu size={21} aria-hidden="true" />}
        </button>
      </div>

      <ul
        id="mobile-nav"
        className={`navbar-menu ${isMenuOpen ? "open" : ""}`}
        aria-hidden={!isMenuOpen}
      >
        {navItems.map((item) => {
          const isActive = activeHref === item.href;
          return (
            <li className="navbar-link" key={item.href}>
              <a
                href={item.href}
                className={isActive ? "is-active" : undefined}
                aria-current={isActive ? "location" : undefined}
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navbar;
