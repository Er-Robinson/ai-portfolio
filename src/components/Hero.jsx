import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="relative h-screen overflow-hidden">

      {/* BACKGROUND LAYER */}
      <div className="absolute inset-0 scale-110 bg-[url('https://source.unsplash.com/1600x900/?himachal,mountains,road')] bg-cover bg-center" />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />

      {/* CONTENT */}
      <div className="relative h-full flex flex-col justify-center items-center text-center px-6">

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold text-white tracking-tight"
        >
          Himalayan Travel <br />
          <span className="text-green-400">Reimagined</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-300 mt-6 text-lg max-w-xl"
        >
          Premium taxi experience across Banjar • Jibhi • Tirthan Valley
        </motion.p>

        {/* MAGNETIC CTA */}
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          href="https://wa.me/91XXXXXXXXXX"
          className="mt-10 bg-green-500 text-white px-8 py-4 rounded-full font-medium shadow-xl"
        >
          Book Your Ride
        </motion.a>

      </div>
    </div>
  );
}