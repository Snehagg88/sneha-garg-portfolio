import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiSearch,
  FiLayers,
  FiCode,
  FiCheckCircle,
  FiTrendingUp,
  FiArrowRight,
} from "react-icons/fi";

const buildSteps = [
  {
    number: "01",
    title: "Understand",
    shortDescription: "Break the problem down.",
    description:
      "Start by understanding the problem, requirements, constraints, and what a successful solution should look like.",
    points: [
      "Clarify requirements",
      "Break complex problems into smaller pieces",
      "Identify constraints and edge cases",
    ],
    icon: FiSearch,
  },
  {
    number: "02",
    title: "Design",
    shortDescription: "Think before building.",
    description:
      "Design the architecture, APIs, data flow, and key interactions before jumping into implementation.",
    points: [
      "Define API contracts",
      "Think through data flow",
      "Consider edge cases and failure scenarios",
    ],
    icon: FiLayers,
  },
  {
    number: "03",
    title: "Build",
    shortDescription: "Turn ideas into software.",
    description:
      "Build modular, maintainable solutions using the right technologies and keep the implementation focused on the actual problem.",
    points: [
      "Write modular and readable code",
      "Build reliable APIs and services",
      "Integrate AI where it adds real value",
    ],
    icon: FiCode,
  },
  {
    number: "04",
    title: "Test",
    shortDescription: "Make sure it works.",
    description:
      "Validate the solution through testing, error handling, and realistic scenarios instead of assuming the happy path is enough.",
    points: [
      "Test expected and unexpected inputs",
      "Validate API behavior",
      "Handle failures gracefully",
    ],
    icon: FiCheckCircle,
  },
  {
    number: "05",
    title: "Improve",
    shortDescription: "Make good software better.",
    description:
      "Look beyond functionality and improve reliability, performance, maintainability, and the overall developer experience.",
    points: [
      "Optimize performance",
      "Improve reliability",
      "Refine maintainability and scalability",
    ],
    icon: FiTrendingUp,
  },
];

function HowIBuild() {
  const [activeStep, setActiveStep] = useState(0);

  const active = buildSteps[activeStep];
  const ActiveIcon = active.icon;

  return (
    <section
      id="how-i-build"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 lg:px-8"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-blue-400">
            How I Build
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From problem to production
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
            My approach to turning complex problems into reliable,
            maintainable software.
          </p>
        </motion.div>

        {/* Process */}
        <div className="relative">

          {/* Connecting Line */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-slate-800 md:block" />

          <div className="grid gap-4 md:grid-cols-5">
            {buildSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === activeStep;

              return (
                <motion.button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                  }}
                  className="group relative text-left focus:outline-none"
                >
                  {/* Step Circle */}
                  <div
                    className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? "border-blue-500 bg-blue-500/15 text-blue-400 shadow-lg shadow-blue-500/10"
                        : "border-slate-700 bg-slate-900 text-slate-500 group-hover:border-slate-500 group-hover:text-slate-300"
                    }`}
                  >
                    <Icon size={19} />
                  </div>

                  {/* Step Number */}
                  <p
                    className={`mt-5 text-xs font-semibold tracking-[0.15em] transition-colors ${
                      isActive ? "text-blue-400" : "text-slate-600"
                    }`}
                  >
                    {step.number}
                  </p>

                  {/* Title */}
                  <h3
                    className={`mt-2 text-lg font-semibold transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-slate-400 group-hover:text-slate-200"
                    }`}
                  >
                    {step.title}
                  </h3>

                  {/* Short Description */}
                  <p className="mt-2 text-sm leading-5 text-slate-500">
                    {step.shortDescription}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detail */}
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-12 rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

            {/* Left */}
            <div>
              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                  <ActiveIcon size={21} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
                    Step {active.number}
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-white">
                    {active.title}
                  </h3>
                </div>

              </div>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
                {active.description}
              </p>
            </div>

            {/* Right */}
            <div className="rounded-xl border border-white/5 bg-slate-950/60 p-5">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                What this means in practice
              </p>

              <div className="space-y-3">
                {active.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 text-sm text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>

        {/* Bottom Hint */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-600">
          <span>Explore each step</span>
          <FiArrowRight size={13} />
        </div>

      </div>
    </section>
  );
}

export default HowIBuild;