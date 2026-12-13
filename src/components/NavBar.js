"use client";

import { useEffect, useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";

const MOBILE_QUERY = "(max-width: 767px)";
const phoneNumber = "201092313486";

export const NavBar = () => {
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const onChange = () => {
      setIsMobile(mediaQuery.matches);
      if (!mediaQuery.matches) {
        setExpanded(false);
      }
    };

    onChange();
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => setExpanded(false);

  const onUpdateActiveLink = (value) => {
    setActiveLink(value);
    closeMenu();
  };

  return (
    <>
      {isMobile && expanded && (
        <button
          type="button"
          className="mobile-menu-backdrop"
          aria-label="Close menu"
          onClick={closeMenu}
        />
      )}
      <Navbar
        expand="md"
        expanded={expanded}
        onToggle={setExpanded}
        className={scrolled ? "scrolled" : ""}
      >
        <Container>
          <Navbar.Brand href="/">
            <img src="/assets/img/logo-me.svg" alt="Logo" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav">
            <span className="navbar-toggler-icon"></span>
          </Navbar.Toggle>
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link
                href="#home"
                className={activeLink === "home" ? "active navbar-link" : "navbar-link"}
                onClick={() => onUpdateActiveLink("home")}
              >
                Home
              </Nav.Link>
              <Nav.Link
                href="#skills"
                className={activeLink === "skills" ? "active navbar-link" : "navbar-link"}
                onClick={() => onUpdateActiveLink("skills")}
              >
                Skills
              </Nav.Link>
              <Nav.Link
                href="#education"
                className={activeLink === "education" ? "active navbar-link" : "navbar-link"}
                onClick={() => onUpdateActiveLink("education")}
              >
                Education
              </Nav.Link>
              <Nav.Link
                href="#projects"
                className={activeLink === "projects" ? "active navbar-link" : "navbar-link"}
                onClick={() => onUpdateActiveLink("projects")}
              >
                Projects
              </Nav.Link>
            </Nav>
            <span className="navbar-text">
              <div className="social-icon">
                <a href="https://www.linkedin.com/in/ahmed-mahmoud-fathy-a82a94207" target="_blank" rel="noreferrer">
                  <img src="/assets/img/nav-icon1.svg" alt="" />
                </a>
                <a href="https://github.com/Ahmedbenoo" target="_blank" rel="noreferrer">
                  <img src="/assets/img/github-icon.png" alt="" className="scal" />
                </a>
                <a href={`https://wa.me/${phoneNumber}`} target="_blank" rel="noreferrer">
                  <img src="/assets/img/whatsapp-xl.png" alt="" className="scal2" />
                </a>
              </div>
              <a href="#connect" onClick={closeMenu}>
                <button type="button" className="vvd">
                  <span>Let’s Connect</span>
                </button>
              </a>
            </span>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};
