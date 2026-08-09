import { useEffect, useState } from "react";
import { FiMenu, FiX, FiBriefcase } from "react-icons/fi";
import RecruiterMode from "../RecruiterMode/RecruiterMode";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Achievements", href: "#achievements" },
  { name: "Certifications", href: "#certifications" },
  { name: "POR", href: "#positions" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  /* --------------------------------
     Navbar scroll effect
  -------------------------------- */
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* --------------------------------
     Active section detection
  -------------------------------- */
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  /* --------------------------------
     Lock page scrolling when menu
     is open
  -------------------------------- */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /* --------------------------------
     Navigation click
  -------------------------------- */
  const handleNavClick = (href) => {
    setIsOpen(false);

    const section = document.querySelector(href);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      {/* =================================
          MAIN NAVBAR
      ================================= */}
      <nav
        className={`fixed left-0 right-0 top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
          isScrolled
            ? "border-white/10 bg-slate-950/95 shadow-lg shadow-black/10"
            : "border-white/10 bg-slate-950/80"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">

          {/* Logo */}
          <button
            onClick={() => handleNavClick("#home")}
            className="text-xl font-bold tracking-tight text-white"
          >
            Sneha<span className="text-blue-500">.</span>
          </button>

          {/* =================================
              DESKTOP NAVIGATION
          ================================= */}
          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className={`group relative py-2 text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-blue-400"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {link.name}

                  {/* Active Section Indicator */}
                  <span
                    className={`absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-blue-500 transition-all duration-300 ${
                      isActive
                        ? "w-full opacity-100"
                        : "w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-50"
                    }`}
                  />
                </button>
              );
            })}

            {/* Recruiter Mode */}
            <button
              onClick={() => setRecruiterMode(true)}
              className="ml-2 inline-flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-blue-400 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/15 hover:text-blue-300"
            >
              <FiBriefcase size={14} />
              Recruiter Mode
            </button>
          </div>

          {/* =================================
              MOBILE / TABLET CONTROLS
          ================================= */}
          <div className="flex items-center gap-3 lg:hidden">

            {/* Recruiter Mode - Tablet */}
            <button
              onClick={() => setRecruiterMode(true)}
              className="hidden items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-xs font-semibold text-blue-400 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/15 hover:text-blue-300 sm:flex"
            >
              <FiBriefcase size={14} />
              Recruiter Mode
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(true)}
              className="text-2xl text-slate-200 transition-colors hover:text-white"
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
            >
              <FiMenu />
            </button>
          </div>
        </div>
      </nav>

      {/* =================================
          FULL-SCREEN MOBILE MENU
      ================================= */}
      <div
        className={`fixed inset-0 z-[60] bg-slate-950 transition-all duration-300 lg:hidden ${
          isOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      >
        {/* =================================
            MOBILE MENU HEADER
        ================================= */}
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-6">

          {/* Logo */}
          <button
            onClick={() => handleNavClick("#home")}
            className="text-xl font-bold tracking-tight text-white"
          >
            Sneha<span className="text-blue-500">.</span>
          </button>

          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-2xl text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
            aria-label="Close navigation menu"
          >
            <FiX />
          </button>
        </div>

        {/* =================================
            MOBILE MENU CONTENT
        ================================= */}
        <div className="flex h-[calc(100%-4rem)] flex-col px-6 py-8">

          {/* Navigation Links */}
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className={`flex items-center rounded-xl px-4 py-4 text-left text-base font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-blue-500/10 text-blue-400"
                      : "text-slate-300 hover:bg-slate-900 hover:text-white"
                  }`}
                >
                  {/* Active Dot */}
                  <span
                    className={`mr-3 h-1.5 w-1.5 rounded-full transition-opacity ${
                      isActive
                        ? "bg-blue-500 opacity-100"
                        : "opacity-0"
                    }`}
                  />

                  {link.name}
                </button>
              );
            })}
          </div>

          {/* =================================
              BOTTOM AREA
          ================================= */}
          <div className="mt-auto">

            {/* Recruiter Mode */}
            <button
              onClick={() => {
                setIsOpen(false);
                setRecruiterMode(true);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 px-4 py-4 text-sm font-semibold text-blue-400 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/15 hover:text-blue-300"
            >
              <FiBriefcase size={16} />
              Recruiter Mode
            </button>

            {/* Small Footer Text */}
            <p className="mt-5 text-center text-xs text-slate-600">
              Software Engineer · Backend & AI
            </p>
          </div>
        </div>
      </div>

      {/* =================================
          RECRUITER MODE
      ================================= */}
      <RecruiterMode
        isOpen={recruiterMode}
        onClose={() => setRecruiterMode(false)}
      />
    </>
  );
}

export default Navbar;