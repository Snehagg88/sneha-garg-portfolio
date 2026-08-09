import { motion } from "framer-motion";
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
} from "react-icons/fi";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 lg:px-8"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/5 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-blue-400">
            Get in touch
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Let's build something meaningful.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            I'm always open to discussing software engineering opportunities,
            interesting projects, and ideas worth building.
          </p>
        </motion.div>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-12 max-w-3xl rounded-2xl border border-white/10 bg-slate-900/60 p-7 text-center shadow-xl shadow-blue-950/10 sm:p-10"
        >
          {/* Email */}
          <a
            href="mailto:snehagarg88@gmail.com"
            className="group inline-flex items-center gap-3 rounded-xl border border-blue-500/20 bg-blue-500/10 px-5 py-3.5 text-sm font-semibold text-blue-400 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/15 hover:text-blue-300"
          >
            <FiMail size={18} />

            <span>snehagarg88@gmail.com</span>

            <FiArrowUpRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {/* Social Links */}
          <div className="mt-8 flex items-center justify-center gap-3">

            <a
              href="https://github.com/Snehagg88"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900 text-slate-400 transition-all duration-300 hover:border-white/20 hover:bg-slate-800 hover:text-white"
            >
              <FiGithub size={19} />
            </a>

            <a
              href="https://www.linkedin.com/in/sneha-garg-3915ba28a/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900 text-slate-400 transition-all duration-300 hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-400"
            >
              <FiLinkedin size={19} />
            </a>

          </div>

          {/* Availability */}
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-500">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Open to software engineering opportunities
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;