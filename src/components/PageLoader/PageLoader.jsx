import { motion } from "framer-motion";

function PageLoader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center bg-slate-950"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-2xl font-bold tracking-tight text-white"
      >
        Sneha<span className="text-blue-500">.</span>
      </motion.div>
    </motion.div>
  );
}

export default PageLoader;