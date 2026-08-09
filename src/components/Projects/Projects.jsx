import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
  FiCode,
} from "react-icons/fi";

function Projects() {
  return (
    <section
      id="projects"
      className="relative bg-slate-950 px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-blue-400">
            Projects
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Things I've built
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
            A selection of projects focused on backend engineering,
            full-stack development, and machine learning.
          </p>
        </motion.div>

        {/* Featured Project */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="group relative overflow-hidden rounded-2xl border border-blue-500/20 bg-slate-900/70 p-6 shadow-xl shadow-black/10 sm:p-8"
        >
          {/* Background Glow */}
          <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl transition-all duration-500 group-hover:bg-blue-600/15" />

          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">

            {/* Left Content */}
            <div>

              {/* Featured Label */}
              <div className="mb-5 flex items-center gap-3">
                <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Featured Project
                </span>

                <span className="text-xs font-medium text-slate-400">
                  Backend Engineering
                </span>
              </div>

              {/* Project Title */}
              <h3 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Scalable URL Shortener
              </h3>

              {/* Description */}
              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                A production-style backend application for creating and
                managing shortened URLs with authentication, custom aliases,
                validation, persistent storage, and RESTful API design.
              </p>

              {/* Key Features */}
              <div className="mt-7">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Highlights
                </p>

                <div className="grid gap-3 sm:grid-cols-2">

                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    JWT authentication
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    Custom URL aliases
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    HTTP 302 redirection
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    Collision handling
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    Layered architecture
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    Pytest unit testing
                  </div>

                </div>
              </div>

              {/* Technologies */}
              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "Python",
                  "Flask",
                  "SQLAlchemy",
                  "MySQL",
                  "JWT",
                  "REST APIs",
                  "Pytest",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* GitHub Link */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="https://github.com/Snehagg88/scalable-url-shortener"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
                >
                  <FiGithub />
                  View on GitHub
                </a>
              </div>
            </div>

            {/* Right - Architecture Visual */}
            <div className="relative">

              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6 shadow-2xl">

                <div className="mb-5 flex items-center gap-2">
                  <FiCode className="text-blue-400" />

                  <span className="text-sm font-semibold text-slate-300">
                    Backend Architecture
                  </span>
                </div>

                <div className="space-y-3 text-sm">

                  <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-4 py-3">
                    <span className="text-blue-400">
                      Client
                    </span>
                  </div>

                  <div className="flex justify-center text-slate-600">
                    ↓
                  </div>

                  <div className="rounded-lg border border-white/10 bg-slate-900 px-4 py-3">
                    <span className="text-slate-300">
                      Flask REST API
                    </span>
                  </div>

                  <div className="flex justify-center text-slate-600">
                    ↓
                  </div>

                  <div className="grid grid-cols-2 gap-3">

                    <div className="rounded-lg border border-white/10 bg-slate-900 px-4 py-3 text-center">
                      <span className="text-slate-300">
                        Service Layer
                      </span>
                    </div>

                    <div className="rounded-lg border border-white/10 bg-slate-900 px-4 py-3 text-center">
                      <span className="text-slate-300">
                        JWT Auth
                      </span>
                    </div>

                  </div>

                  <div className="flex justify-center text-slate-600">
                    ↓
                  </div>

                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
                    <span className="text-emerald-400">
                      SQLAlchemy ORM → MySQL
                    </span>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </motion.article>

        {/* Other Projects */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">

          {/* Student Management System */}
          <motion.article
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-slate-900 sm:p-8"
          >

            <div className="flex items-start justify-between gap-4">

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Full-Stack
                </p>

                <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                  Student Management System
                </h3>
              </div>

              <FiArrowUpRight className="mt-1 text-slate-600 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              Full-stack student portal with GPA calculation, timetable,
              profile management, PDF export, and JWT-authenticated REST APIs.
            </p>

            {/* Project Metric */}
            <div className="mt-5">
              <p className="text-lg font-bold text-white">
                15+
              </p>

              <p className="text-xs text-slate-500">
                REST API Endpoints
              </p>
            </div>

            {/* Technologies */}
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "React",
                "Redux Toolkit",
                "Node.js",
                "Express.js",
                "MySQL",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="mt-7 flex gap-5">
              <a
                href="https://github.com/Snehagg88/student-portal"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <FiGithub />
                GitHub
              </a>

              <a
                href="https://student-portal-snehagg88.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <FiExternalLink />
                Live Demo
              </a>
            </div>

          </motion.article>

          {/* Employee Salary Prediction */}
          <motion.article
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-slate-900 sm:p-8"
          >

            <div className="flex items-start justify-between gap-4">

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Machine Learning
                </p>

                <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                  Employee Salary Prediction
                </h3>
              </div>

              <FiArrowUpRight className="mt-1 text-slate-600 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              ML-based web application for employee salary classification
              using an end-to-end preprocessing and prediction pipeline.
            </p>

            {/* Project Metrics */}
            <div className="mt-5 flex gap-8">

              <div>
                <p className="text-lg font-bold text-white">
                  48K+
                </p>

                <p className="text-xs text-slate-500">
                  Training Records
                </p>
              </div>

              <div>
                <p className="text-lg font-bold text-white">
                  86%
                </p>

                <p className="text-xs text-slate-500">
                  Accuracy
                </p>
              </div>

            </div>

            {/* Technologies */}
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Python",
                "Scikit-learn",
                "Pandas",
                "Streamlit",
                "Machine Learning",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="mt-7 flex gap-5">

              <a
                href="https://github.com/Snehagg88/employee-salary-predictor"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <FiGithub />
                GitHub
              </a>

              <a
                href="https://employee-salary-predictor-snehagg88.streamlit.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <FiExternalLink />
                Live Demo
              </a>

            </div>

          </motion.article>

        </div>

      </div>
    </section>
  );
}

export default Projects;