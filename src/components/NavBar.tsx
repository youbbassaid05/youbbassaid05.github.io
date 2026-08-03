import { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const useSolidHeader = scrolled || !isHomePage;

  // Scroll effect to change navbar style
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scrolling
  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    const section = document.querySelector(sectionId);
    if (section) {
      e.preventDefault();
      const offset = headerRef.current?.offsetHeight || 0;
      window.scrollTo({
        top: (section as HTMLElement).offsetTop - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      ref={headerRef}
      id="header"
      className={`fixed-top ${useSolidHeader ? "header-scrolled" : "transparent"}`}
    >
      <div className="container d-flex align-items-center justify-content-between">
        <h1 className="logo">
          <a href="/">Bassaid.</a>
        </h1>
        <nav
          id="navbar"
          className={`navbar ${mobileNavOpen ? "navbar-mobile" : ""}`}
        >
          <ul>
            {["hero", "about", "projects", "skills", "contact"].map(
              (section) => (
                <li key={section}>
                  <a
                    className="nav-link scrollto"
                    href={`/#${section}`}
                    onClick={(e) => scrollToSection(e, `#${section}`)}
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </a>
                </li>
              )
            )}
          </ul>
          <i
            className={`bi ${
              mobileNavOpen ? "bi-x" : "bi-list"
            } mobile-nav-toggle`}
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
          ></i>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
