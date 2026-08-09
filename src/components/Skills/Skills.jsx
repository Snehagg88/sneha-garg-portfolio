import { motion } from "framer-motion";
import {
  FiCode,
  FiServer,
  FiCpu,
  FiDatabase,
  FiTool,
  FiLayers,
} from "react-icons/fi";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: FiCode,
    skills: ["C++", "Python", "JavaScript", "C"],
  },
  {
    title: "Core Computer Science",
    icon: FiLayers,
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "Operating Systems",
      "DBMS",
      "Computer Networks",
    ],
  },
  {
    title: "Backend & Web Development",
    icon: FiServer,
    skills: [
      "Flask",
      "Node.js",
      "Express.js",
      "React.js",
      "REST APIs",
      "GraphQL",
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: FiCpu,
    skills: [
      "Generative AI",
      "LLMs",
      "RAG",
      "Agentic AI",
      "LangChain",
      "NLP",
      "Scikit-learn",
    ],
  },
  {
    title: "Databases",
    icon: FiDatabase,
    skills: [
      "MySQL",
      "MongoDB",
      "Firebase",
      "SQLAlchemy",
    ],
  },
  {
    title: "Developer Tools",
    icon: FiTool,
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Docker",
      "Bash",
      "Pytest",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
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
            Skills
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            My technical toolkit
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
            Technologies and tools I use to build backend systems,
            full-stack applications, and AI-powered solutions.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-slate-900"
              >

                {/* Card Header */}
                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
                    <Icon size={19} />
                  </div>

                  <h3 className="text-base font-semibold text-white">
                    {group.title}
                  </h3>

                </div>

                {/* Skills */}
                <div className="mt-6 flex flex-wrap gap-2">

                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors duration-200 group-hover:border-slate-600"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Skills;