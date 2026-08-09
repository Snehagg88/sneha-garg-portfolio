import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiCalendar,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";

const experiences = [
  {
    company: "American Express",
    role: "Analyst Intern — Site Reliability Engineering (SRE)",
    location: "Bengaluru, India",
    date: "May 2026 — July 2026",
    project: "Enterprise Code Health & Resilience Engine",
    summary:
      "Backend platform for automated repository analysis and AI-powered code quality assessment.",
    contributions: [
      <>
        Contributed to a backend platform exposing{" "}
        <strong>21 REST API endpoints</strong> for automated repository
        analysis and AI-powered code quality assessment.
      </>,
      <>
        Designed a repository ingestion pipeline using{" "}
        <strong>GitHub GraphQL APIs</strong> with recursive file discovery,
        intelligent filtering, and batched retrieval of{" "}
        <strong>20 files per request</strong>.
      </>,
      <>
        Built <strong>Flask-based workflows</strong> for asynchronous
        long-context LLM analysis with polling, status tracking, and
        AI-generated code quality reports.
      </>,
      <>
        Improved workflow reliability by debugging LLM response
        inconsistencies, implementing response validation, and stabilizing
        AI-generated reports.
      </>,
    ],
    technologies: [
      "Python",
      "Flask",
      "REST APIs",
      "GitHub GraphQL",
      "LLMs",
      "Agentic AI",
    ],
    featured: true,
  },

  {
    company: "Internshala Trainings",
    role: "Web Development Intern",
    location: "Remote",
    date: "June 2025 — July 2025",
    project: "Full-Stack Web Development",
    summary:
      "Hands-on full-stack development experience across frontend, backend, and database technologies.",
    contributions: [
      <>
        Developed responsive web applications using{" "}
        <strong>HTML, CSS, JavaScript, Bootstrap, React, PHP, and MySQL</strong>.
      </>,
      <>
        Built and integrated frontend and backend components through
        structured full-stack development modules.
      </>,
      <>
        Explored <strong>AI integration</strong> in web projects and
        implemented real-world application features.
      </>,
    ],
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "PHP",
      "MySQL",
    ],
    featured: false,
  },

  {
    company: "Centre of Excellence (CoE) in Artificial Intelligence (AI) — IGDTUW",
    role: "Python & Machine Learning Intern",
    location: "Delhi, India",
    date: "June 2024 — July 2024",
    project: "SOSH-AURA",
    summary:
      "Machine learning project analyzing emotional trends in social media data.",
    contributions: [
      <>
        Built <strong>SOSH-AURA</strong>, an ML-based project analyzing
        social media emotions using supervised learning.
      </>,
      <>
        Performed <strong>data preprocessing and feature engineering</strong>
        to prepare social media data for model training.
      </>,
      <>
        Evaluated and optimized machine learning models, achieving{" "}
        <strong>85% prediction accuracy</strong>.
      </>,
    ],
    technologies: [
      "Python",
      "Machine Learning",
      "Scikit-learn",
      "Pandas",
      "NLP",
    ],
    featured: false,
  },
];

function Experience() {
  return (
    <section
      id="experience"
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
            Experience
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Where I've worked
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
            Building reliable software and solving real-world engineering
            problems through hands-on industry experience.
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="space-y-6">

          {experiences.map((experience, index) => (
            <motion.article
              key={experience.company}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
              }}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition-all duration-300 hover:border-blue-500/20 hover:bg-slate-900 sm:p-8 ${
                experience.featured ? "shadow-lg shadow-blue-950/10" : ""
              }`}
            >
              {/* Subtle background glow */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-blue-600/5 blur-3xl transition-all duration-500 group-hover:bg-blue-600/10" />

              <div className="relative">

                {/* Top Row */}
                <div className="flex flex-col gap-6 border-b border-white/10 pb-7 lg:flex-row lg:items-start lg:justify-between">

                  {/* Company + Role */}
                  <div className="flex gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                      <FiBriefcase size={20} />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {experience.company}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-blue-400">
                        {experience.role}
                      </p>
                    </div>

                  </div>

                  {/* Date + Location */}
                  <div className="flex flex-col gap-2 text-sm text-slate-400 lg:items-end">

                    <div className="flex items-center gap-2">
                      <FiCalendar size={14} />
                      <span>{experience.date}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <FiMapPin size={14} />
                      <span>{experience.location}</span>
                    </div>

                  </div>

                </div>

                {/* Project */}
                <div className="pt-7">

                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-400">
                    Project
                  </p>

                  <h4 className="mt-3 text-lg font-bold text-white">
                    {experience.project}
                  </h4>

                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
                    {experience.summary}
                  </p>

                </div>

                {/* Contributions */}
                <div className="pt-7">

                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                    Key Contributions
                  </p>

                  <ul className="mt-5 space-y-4">
                    {experience.contributions.map((contribution, contributionIndex) => (
                      <li
                        key={contributionIndex}
                        className="flex gap-3 text-sm leading-6 text-slate-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />

                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>

                </div>

                {/* Technologies */}
                <div className="mt-8 border-t border-white/10 pt-6">

                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-slate-500">
                    Technologies
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                </div>

              </div>
            </motion.article>
          ))}

        </div>

        {/* Projects Link */}
        <motion.a
          href="#projects"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
        >
          Explore my projects
          <FiArrowUpRight size={15} />
        </motion.a>

      </div>
    </section>
  );
}

export default Experience;