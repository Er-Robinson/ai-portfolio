import { motion } from "framer-motion";

const images = [
  "https://source.unsplash.com/600x400/?jibhi,himachal",
  "https://source.unsplash.com/600x400/?tirthan,valley",
  "https://source.unsplash.com/600x400/?himachal,mountains",
  "https://source.unsplash.com/600x400/?taxi,car,india",
  "https://source.unsplash.com/600x400/?banjar,himachal",
  "https://source.unsplash.com/600x400/?mountain,road,india",
];

export default function Gallery() {
  return (
    <div className="py-20 max-w-6xl mx-auto px-6">

      <h2 className="text-3xl font-bold text-center mb-10">
        🌄 Explore Banjar, Jibhi & Tirthan
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {images.map((src, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="overflow-hidden rounded-2xl shadow-md"
          >
            <img
              src={src}
              alt="Himachal travel"
              className="w-full h-64 object-cover"
              loading="lazy"
            />
          </motion.div>
        ))}

      </div>

    </div>
  );
}