import { motion } from "framer-motion";

export default function ScrollSection({ children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
      className="max-w-7xl mx-auto px-6 py-24"
    >
      {children}
    </motion.section>
  );
}