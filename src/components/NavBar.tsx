import { useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";

  // Scroll effect to change navbar style
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname, location.hash]);

  // Smooth scrolling
  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileNavOpen(false);

    if (!isHomePage) {
      navigate(`/${sectionId}`);
      return;
    }

    const section = document.querySelector(sectionId);
    if (section) {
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
      className={`fixed-top ${scrolled ? "header-scrolled" : "transparent"}`}
    >
      <div className="container d-flex align-items-center justify-content-between">
        <h1 className="logo">
          <Link to="/">Bassaid.</Link>
        </h1>
        {isHomePage && (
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
        )}
      </div>
    </header>
  );
};

export default NavBar;
