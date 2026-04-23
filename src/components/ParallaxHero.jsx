import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxHero({ title, subtitle, image }) {
  const { scrollY } = useScroll();

  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <div className="relative h-[80vh] overflow-hidden flex items-center justify-center text-center">

      {/* PARALLAX IMAGE */}
      <motion.img
        src={image}
        style={{ y }}
        className="absolute inset-0 w-full h-[120%] object-cover"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />

      {/* CONTENT */}
      <div className="relative z-10 text-white px-6">
        <h1 className="text-4xl md:text-6xl font-bold">
          {title}
        </h1>

        <p className="mt-4 text-lg md:text-xl opacity-90">
          {subtitle}
        </p>

        <a
          href="https://wa.me/91XXXXXXXXXX"
          className="inline-block mt-6 bg-white text-black px-6 py-3 rounded-full hover:scale-105 transition"
        >
          Book Now
        </a>
      </div>

    </div>
  );
}