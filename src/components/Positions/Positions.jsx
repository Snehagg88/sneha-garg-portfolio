import { motion } from "framer-motion";
import {
  FiUsers,
  FiCode,
  FiGlobe,
  FiBriefcase,
  FiExternalLink,
} from "react-icons/fi";

const currentPositions = [
  {
    icon: FiBriefcase,
    organization:
      "E-CELL — The Entrepreneurship & Development Cell of IGDTUW",
    role: "Operations Team Member",
    description:
      "Organized Drishti Yuva for 200+ students, focused on civil services career guidance.",
    period: "Current",
  },
  {
    icon: FiGlobe,
    organization:
      "Microsoft Learn Student Ambassador Chapter — IGDTUW",
    role: "Sponsorship Team Member",
    description:
      "Engaged with sponsors and industry partners to support chapter events and initiatives.",
    period: "Current",
  },
];

const formerPositions = [
  {
    icon: FiCode,
    organization: "FINIVESTA — Finance & Economics Society of IGDTUW",
    role: "Technical Team Member",
    description:
      "Launched the official FINIVESTA website to strengthen its online presence and user engagement.",
    period: "Former",
    link: "https://www.finivesta.in/",
  },
  {
    icon: FiUsers,
    organization: "Centre for Sustainable Development — IGDTUW",
    role: "Community Member",
    description:
      "Mentored 10+ peers and contributed to 10+ sustainability initiatives promoting campus sustainability.",
    period: "Former",
  },
];

function PositionCard({ position, index }) {
  const Icon = position.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/20 hover:bg-slate-900 sm:p-7"
    >
      {/* Subtle Glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-600/5 blur-3xl transition-all duration-500 group-hover:bg-blue-600/10" />

      <div className="relative flex h-full flex-col">

        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
            <Icon size={20} />
          </div>

          <span
            className={`rounded-full border px-3 py-1 text-xs font-medium ${
              position.period === "Current"
                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                : "border-slate-700 bg-slate-800/60 text-slate-400"
            }`}
          >
            {position.period}
          </span>
        </div>

        {/* Content */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold leading-7 text-white">
            {position.organization}
          </h3>

          <p className="mt-2 text-sm font-medium text-blue-400">
            {position.role}
          </p>

          <p className="mt-4 text-sm leading-6 text-slate-400">
            {position.description}
          </p>
        </div>

        {/* Website Link */}
        {position.link && (
          <div className="mt-auto pt-6">
            <a
              href={position.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              Visit Website
              <FiExternalLink
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        )}
      </div>
    </motion.article>
  );
}

function Positions() {
  return (
    <section
      id="positions"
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
            Positions of Responsibility
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Beyond the classroom
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
            Taking initiative through student leadership, technical
            communities, and campus organizations.
          </p>
        </motion.div>

        {/* Current Positions */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-blue-500" />

            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Current
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {currentPositions.map((position, index) => (
              <PositionCard
                key={position.organization}
                position={position}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Former Positions */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-slate-600" />

            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Former
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {formerPositions.map((position, index) => (
              <PositionCard
                key={position.organization}
                position={position}
                index={index + 2}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Positions;