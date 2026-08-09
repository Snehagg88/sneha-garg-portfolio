import { motion } from "framer-motion";
import {
  FiAward,
  FiExternalLink,
  FiBookOpen,
  FiCpu,
} from "react-icons/fi";

const certifications = [
  {
    icon: FiCpu,
    title: "IBM Prompt Engineering",
    issuer: "Coursera",
    description: "Generative AI prompt design and engineering.",
    date: "July 2025",
    link: "https://drive.google.com/file/d/1D3qkK2JRpNptOUS6PFR5zx-CTFe3fTJv/view",
  },
  {
    icon: FiAward,
    title: "Deloitte Technology Job Simulation",
    issuer: "Forage",
    description:
      "Hands-on software engineering experience through a virtual job simulation.",
    date: "June 2025",
    link: "https://drive.google.com/file/d/1MFiZk7K73hpPW4um7z4OXZoodUSc_qx_/view",
  },
  {
    icon: FiBookOpen,
    title: "AI & Data Science Fundamentals",
    issuer: "Infosys Springboard",
    description:
      "Foundations of artificial intelligence and data science.",
    date: "July 2025",
    link: "https://drive.google.com/file/d/1snsOzLVaBtfOI6iD6AKZRnaosmw8GBZM/view",
  },
];

function Certifications() {
  return (
    <section
      id="certifications"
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
            Certifications
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Certifications & learning
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
            Certifications and learning experiences that complement my
            software engineering and AI background.
          </p>
        </motion.div>

        {/* Certification Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification, index) => {
            const Icon = certification.icon;

            return (
              <motion.article
                key={certification.title}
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
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-600/5 blur-3xl transition-all duration-500 group-hover:bg-blue-600/10" />

                <div className="relative flex flex-1 flex-col">

                  {/* Icon */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                    <Icon size={20} />
                  </div>

                  {/* Content */}
                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-400">
                      {certification.issuer}
                    </p>

                    <h3 className="mt-2 text-lg font-semibold leading-7 text-white">
                      {certification.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      {certification.description}
                    </p>
                  </div>

                  {/* Bottom */}
                  <div className="mt-auto pt-7">

                    <div className="mb-5 border-t border-white/10 pt-5">
                      <p className="text-xs font-medium text-slate-500">
                        Issued
                      </p>

                      <p className="mt-1 text-sm text-slate-300">
                        {certification.date}
                      </p>
                    </div>

                    <a
                      href={certification.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                    >
                      View Certificate
                      <FiExternalLink
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </a>

                  </div>

                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Certifications;