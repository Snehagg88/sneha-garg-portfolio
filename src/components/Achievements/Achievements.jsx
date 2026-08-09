import { motion } from "framer-motion";
import {
  FiAward,
  FiCode,
  FiTrendingUp,
  FiBookOpen,
  FiGitBranch,
} from "react-icons/fi";

const achievements = [
  {
    icon: FiAward,
    title: "Adobe India Hackathon 2025",
    description:
      "Ranked among the top 5% of participants nationwide.",
    year: "2025",
    featured: true,
  },
  {
    icon: FiCode,
    title: "500+ DSA Problems",
    description:
      "Solved 500+ Data Structures & Algorithms problems across competitive programming platforms.",
    year: "2025",
    featured: true,
  },
  {
    icon: FiTrendingUp,
    title: "Smart India Hackathon 2024",
    description:
      "Selected among the Top 15 teams at the university level after clearing the internal selection round.",
    year: "2024",
    featured: true,
  },
  {
    icon: FiGitBranch,
    title: "GSSoC’24 Contributor",
    description:
      "Contributed to open-source projects under the GirlScript Summer of Code program.",
    year: "2024",
    featured: false,
  },
  {
    icon: FiBookOpen,
    title: "Academic Excellence",
    description:
      "B.Tech in Information Technology at IGDTUW, maintaining a 9.18/10 CGPA.",
    year: "B.Tech IT",
    featured: false,
  },
];

function Achievements() {
  return (
    <section
      id="achievements"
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
            Achievements
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Achievements & milestones
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
            A few milestones that reflect my problem-solving,
            competitive programming, and technical journey.
          </p>
        </motion.div>

        {/* Top Row — 3 Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {achievements.slice(0, 3).map((achievement, index) => {
            const Icon = achievement.icon;

            return (
              <motion.article
                key={achievement.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group relative overflow-hidden rounded-2xl border border-blue-500/20 bg-slate-900/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-slate-900 sm:p-7"
              >
                {/* Subtle Glow */}
                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-600/10 blur-3xl transition-all duration-500 group-hover:bg-blue-600/15" />

                <div className="relative">

                  {/* Icon */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                    <Icon size={20} />
                  </div>

                  {/* Content */}
                  <div className="mt-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold leading-7 text-white">
                        {achievement.title}
                      </h3>

                      <span className="text-xs font-medium text-slate-500">
                        {achievement.year}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      {achievement.description}
                    </p>
                  </div>

                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Row — 2 Centered Cards */}
        <div className="mx-auto mt-5 grid max-w-4xl gap-5 md:grid-cols-2">
          {achievements.slice(3).map((achievement, index) => {
            const Icon = achievement.icon;

            return (
              <motion.article
                key={achievement.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: (index + 3) * 0.08,
                }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-slate-900/70 sm:p-7"
              >
                <div className="relative">

                  {/* Icon */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/70 text-slate-400">
                    <Icon size={20} />
                  </div>

                  {/* Content */}
                  <div className="mt-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold leading-7 text-white">
                        {achievement.title}
                      </h3>

                      <span className="text-xs font-medium text-slate-500">
                        {achievement.year}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      {achievement.description}
                    </p>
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

export default Achievements;