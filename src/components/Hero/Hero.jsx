import { motion } from "framer-motion";
import {
  FiArrowDown,
  FiDownload,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";

import profileImage from "../../assets/images/profile.jpeg";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-slate-950"
    >
      {/* Background Glows */}
      <div className="absolute -left-20 top-[15%] h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="absolute bottom-[15%] right-[10%] h-80 w-80 rounded-full bg-violet-600/10 blur-3xl" />

      {/* Main Content */}
      <div className="relative mx-auto w-full max-w-7xl px-6 pt-24 pb-16 lg:px-8 lg:pt-28">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Left - Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Small Label */}
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-blue-400">
              Software Engineer
            </p>

            {/* Name */}
            <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
              Sneha Garg
            </h1>

            {/* Role */}
            <h2 className="mt-4 text-2xl font-semibold text-slate-300 sm:text-3xl">
              Software Engineer{" "}
              <span className="text-blue-500">·</span>{" "}
              Backend & AI
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              I build reliable backend systems, REST APIs, and AI-powered
              applications, with a focus on scalable software and real-world
              engineering problems.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">

              {/* Projects */}
              <a
                href="#projects"
                className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
              >
                View Projects
              </a>

              {/* Resume */}
              <a
                href="/SnehaGarg_Resume1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 transition-all duration-300 hover:border-slate-500 hover:bg-slate-800"
              >
                <FiDownload />
                Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-5">

              {/* GitHub */}
              <a
                href="https://github.com/Snehagg88"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-slate-500 transition-colors duration-200 hover:text-white"
              >
                <FiGithub size={21} />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/sneha-garg-3915ba28a/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-slate-500 transition-colors duration-200 hover:text-white"
              >
                <FiLinkedin size={21} />
              </a>
            </div>

            {/* Currently / Now */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-8 max-w-xl rounded-2xl border border-white/10 bg-slate-900/50 p-5"
            >
              {/* Header */}
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>

                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Now
                </p>
              </div>

              {/* Details */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">

                {/* Focus */}
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Focus
                  </p>

                  <p className="mt-1.5 text-sm font-medium text-slate-200">
                    Software Engineering & Backend Development
                  </p>
                </div>

                {/* Exploring */}
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Exploring
                  </p>

                  <p className="mt-1.5 text-sm font-medium text-slate-200">
                    Generative AI · Agentic AI · System Design
                  </p>
                </div>

                {/* Building */}
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Building
                  </p>

                  <p className="mt-1.5 text-sm font-medium text-slate-200">
                    Full-stack and AI-powered projects
                  </p>
                </div>

                {/* Next Goal */}
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Next Goal
                  </p>

                  <p className="mt-1.5 text-sm font-medium text-slate-200">
                    Turning internship experience into stronger
                    production-ready projects
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.a
              href="#experience"
              animate={{ y: [0, 6, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="mt-10 inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-300"
            >
              <FiArrowDown />
              Scroll to explore
            </motion.a>
          </motion.div>

          {/* Right - Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-md lg:max-w-lg"
          >
            {/* Image Glow */}
            <div className="absolute -inset-4 rounded-3xl bg-blue-600/10 blur-2xl" />

            {/* Image Container */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/30">
              <img
                src={profileImage}
                alt="Sneha Garg"
                className="h-[480px] w-full object-cover object-[center_35%] sm:h-[520px]"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Hero;

// import { motion } from "framer-motion";
// import {
//   FiArrowDown,
//   FiDownload,
//   FiGithub,
//   FiLinkedin,
// } from "react-icons/fi";

// import profileImage from "../../assets/images/profile.jpeg";

// function Hero() {
//   return (
//     <section
//       id="home"
//       className="relative min-h-screen overflow-hidden bg-slate-950"
//     >
//       {/* Background Glows */}
//       <div className="absolute -left-20 top-[15%] h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />
//       <div className="absolute bottom-[15%] right-[10%] h-80 w-80 rounded-full bg-violet-600/10 blur-3xl" />

//       {/* Main Content */}
//       <div className="relative mx-auto w-full max-w-7xl px-6 pt-20 lg:px-8">
//         <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

//           {/* Left - Introduction */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7 }}
//           >
//             {/* Small Label */}
//             <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-blue-400">
//               Software Engineer
//             </p>

//             {/* Name */}
//             <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
//               Sneha Garg
//             </h1>

//             {/* Role */}
//             <h2 className="mt-4 text-2xl font-semibold text-slate-300 sm:text-3xl">
//               Software Engineer{" "}
//               <span className="text-blue-500">·</span>{" "}
//               Backend & AI
//             </h2>

//             {/* Description */}
//             <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
//               I build reliable backend systems, REST APIs, and AI-powered
//               applications, with a focus on scalable software and real-world
//               engineering problems.
//             </p>

//             {/* Action Buttons */}
//             <div className="mt-8 flex flex-wrap items-center gap-4">

//               {/* Projects */}
//               <a
//                 href="#projects"
//                 className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
//               >
//                 View Projects
//               </a>

//               {/* Resume */}
//               <a
//                 href="/SnehaGarg_Resume1.pdf"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 transition-all duration-300 hover:border-slate-500 hover:bg-slate-800"
//               >
//                 <FiDownload />
//                 Resume
//               </a>
//             </div>

//             {/* Social Links */}
//             <div className="mt-7 flex items-center gap-5">

//               <a
//                 href="https://github.com/Snehagg88"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="GitHub"
//                 className="text-slate-500 transition-colors duration-200 hover:text-white"
//               >
//                 <FiGithub size={21} />
//               </a>

//               <a
//                 href="https://www.linkedin.com/in/sneha-garg-3915ba28a/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="LinkedIn"
//                 className="text-slate-500 transition-colors duration-200 hover:text-white"
//               >
//                 <FiLinkedin size={21} />
//               </a>
//             </div>

//             {/* Scroll Indicator */}
//             <motion.a
//               href="#experience"
//               animate={{ y: [0, 6, 0] }}
//               transition={{
//                 duration: 1.8,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//               className="mt-14 inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-300"
//             >
//               <FiArrowDown />
//               Scroll to explore
//             </motion.a>
//           </motion.div>

//           {/* Right - Profile Image */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: 0.15 }}
//             className="relative mx-auto w-full max-w-md lg:max-w-lg"
//           >
//             {/* Image Glow */}
//             <div className="absolute -inset-4 rounded-3xl bg-blue-600/10 blur-2xl" />

//             {/* Image Container */}
//             <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/30">
//               <img
//                 src={profileImage}
//                 alt="Sneha Garg"
//                 className="h-[480px] w-full object-cover object-[center_35%] sm:h-[520px]"
//               />
//             </div>
//           </motion.div>

//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;