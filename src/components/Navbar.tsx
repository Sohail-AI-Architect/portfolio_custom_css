import React, { useEffect, useState } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className={`navbar-container ${scrolled ? "navbar-container-scrolled" : ""}`}>
      <div className="navbar">
        <a className="navbar-brand" href="#hero" aria-label="Sohail Nawaz home">
          <span className="navbar-brand-dot" aria-hidden="true"></span>
          Sohail Nawaz
        </a>

        <ul className={`navbar-links ${isMenuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <li className="navbar-link" key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>

        <button
          className="navbar-menu-icon"
          onClick={() => setIsMenuOpen((v) => !v)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          type="button"
        >
          {isMenuOpen ? <AiOutlineClose size={28} /> : <AiOutlineMenu size={28} />}
        </button>
      </div>

      <ul id="mobile-nav" className={`navbar-menu ${isMenuOpen ? "open" : ""}`}>
        {navItems.map((item) => (
          <li className="navbar-link" key={item.href}>
            <a href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Navbar;
