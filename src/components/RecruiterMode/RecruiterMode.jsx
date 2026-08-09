import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
  FiBriefcase,
  FiCode,
  FiAward,
  FiBookOpen,
} from "react-icons/fi";

function RecruiterMode({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] overflow-y-auto bg-slate-950/95 backdrop-blur-xl"
        >
          {/* Background Glow */}
          <div className="pointer-events-none fixed left-1/4 top-1/4 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />
          <div className="pointer-events-none fixed bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-violet-600/10 blur-3xl" />

          <div className="relative mx-auto min-h-screen max-w-6xl px-6 py-8 lg:px-8">

            {/* Top Bar */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-bold tracking-tight text-white">
                  Sneha<span className="text-blue-500">.</span>
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Recruiter View
                </p>
              </div>

              <button
                onClick={onClose}
                aria-label="Close recruiter mode"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-slate-900 text-slate-400 transition-all hover:border-white/20 hover:text-white"
              >
                <FiX size={20} />
              </button>
            </motion.div>

            {/* Main */}
            <div className="mt-16">

              {/* Intro */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-blue-400">
                  Recruiter Snapshot
                </p>

                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                  Sneha Garg
                </h1>

                <p className="mt-4 text-xl font-medium text-slate-300 sm:text-2xl">
                  Software Engineer{" "}
                  <span className="text-blue-500">·</span>{" "}
                  Backend & AI
                </p>

                <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
                  B.Tech IT student at IGDTUW with hands-on experience in
                  backend engineering, REST APIs, machine learning, and
                  AI-powered applications.
                </p>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-10 grid gap-4 sm:grid-cols-3"
              >
                <Stat
                  icon={FiBookOpen}
                  value="9.18/10"
                  label="CGPA · B.Tech IT"
                />

                <Stat
                  icon={FiCode}
                  value="500+"
                  label="DSA Problems"
                />

                <Stat
                  icon={FiAward}
                  value="Top 5%"
                  label="Adobe India Hackathon"
                />
              </motion.div>

              {/* Experience */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-12"
              >
                <SectionLabel icon={FiBriefcase}>
                  Experience
                </SectionLabel>

                <div className="mt-5 rounded-2xl border border-blue-500/20 bg-slate-900/70 p-6 sm:p-7">

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        American Express
                      </h3>

                      <p className="mt-1 text-sm font-medium text-blue-400">
                        Analyst Intern — Site Reliability Engineering
                      </p>
                    </div>

                    <span className="text-sm text-slate-500">
                      May 2026 — July 2026
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-6 text-slate-400">
                    Contributed to the Enterprise Code Health & Resilience
                    Engine, a backend platform for automated repository
                    analysis and AI-powered code quality assessment.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {[
                      "21 REST APIs",
                      "Flask",
                      "GitHub GraphQL",
                      "LLMs",
                      "Agentic AI",
                    ].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.section>

              {/* Featured Projects */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-12"
              >
                <SectionLabel icon={FiCode}>
                  Featured Projects
                </SectionLabel>

                <div className="mt-5 grid gap-4 md:grid-cols-3">

                  <ProjectCard
                    title="Scalable URL Shortener"
                    stack="Flask · MySQL · SQLAlchemy · JWT"
                  />

                  <ProjectCard
                    title="Student Management System"
                    stack="React · Node.js · Express · MySQL"
                  />

                  <ProjectCard
                    title="Employee Salary Prediction"
                    stack="Python · Scikit-learn · Streamlit"
                  />

                </div>
              </motion.section>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center"
              >
                <a
                  href="/SnehaGarg_Resume1.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
                >
                  <FiDownload size={17} />
                  Download Resume
                </a>

                <a
                  href="https://github.com/Snehagg88"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-300 transition-all hover:border-slate-500 hover:bg-slate-900 hover:text-white"
                >
                  <FiGithub size={17} />
                  GitHub
                  <FiArrowUpRight size={14} />
                </a>

                <a
                  href="https://www.linkedin.com/in/sneha-garg-3915ba28a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-300 transition-all hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-white"
                >
                  <FiLinkedin size={17} />
                  LinkedIn
                  <FiArrowUpRight size={14} />
                </a>
              </motion.div>

              {/* Close */}
              <div className="pb-10 pt-8 text-center">
                <button
                  onClick={onClose}
                  className="text-sm text-slate-500 transition-colors hover:text-white"
                >
                  ← Back to portfolio
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Small Components ---------- */

function Stat({ icon: Icon, value, label }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
          <Icon size={17} />
        </div>

        <div>
          <p className="text-xl font-bold text-white">
            {value}
          </p>

          <p className="mt-0.5 text-xs text-slate-500">
            {label}
          </p>
        </div>
      </div>
    </div>
  );
}

function SectionLabel({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
        <Icon size={15} />
      </div>

      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
        {children}
      </h2>
    </div>
  );
}

function ProjectCard({ title, stack }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-5 transition-all duration-300 hover:border-white/20 hover:bg-slate-900/80">
      <h3 className="text-base font-semibold text-white">
        {title}
      </h3>

      <p className="mt-2 text-xs leading-5 text-slate-500">
        {stack}
      </p>
    </div>
  );
}

export default RecruiterMode;