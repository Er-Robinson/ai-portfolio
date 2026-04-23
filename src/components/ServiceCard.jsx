import { motion } from "framer-motion";

export default function ServiceCard({ title, desc }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotateX: 5, rotateY: 5 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-2xl shadow-2xl"
    >
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="text-gray-300 mt-2">{desc}</p>
    </motion.div>
  );
}