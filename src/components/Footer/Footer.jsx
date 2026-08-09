import { FiGithub, FiLinkedin, FiArrowUp } from "react-icons/fi";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-slate-950 px-6 py-8 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          {/* Name */}
          <div>
            <a
              href="#home"
              className="text-lg font-bold tracking-tight text-white"
            >
              Sneha<span className="text-blue-500">.</span>
            </a>

            <p className="mt-1 text-xs text-slate-500">
              Building reliable software & AI-powered solutions.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap items-center gap-5 text-xs text-slate-500">
            <a
              href="#experience"
              className="transition-colors hover:text-white"
            >
              Experience
            </a>

            <a
              href="#projects"
              className="transition-colors hover:text-white"
            >
              Projects
            </a>

            <a
              href="#skills"
              className="transition-colors hover:text-white"
            >
              Skills
            </a>

            <a
              href="#contact"
              className="transition-colors hover:text-white"
            >
              Contact
            </a>
          </nav>

          {/* Social + Back to Top */}
          <div className="flex items-center gap-3">

            <a
              href="https://github.com/Snehagg88"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-500 transition-all hover:border-white/20 hover:text-white"
            >
              <FiGithub size={16} />
            </a>

            <a
              href="https://www.linkedin.com/in/sneha-garg-3915ba28a/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-500 transition-all hover:border-blue-500/30 hover:text-blue-400"
            >
              <FiLinkedin size={16} />
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-500 transition-all hover:border-white/20 hover:text-white"
            >
              <FiArrowUp size={16} />
            </a>

          </div>
        </div>

        {/* Bottom Line */}
        <div className="mt-7 border-t border-white/5 pt-6 text-center text-xs text-slate-600">
          © {currentYear} Sneha Garg. Built with React.
        </div>

      </div>
    </footer>
  );
}

export default Footer;