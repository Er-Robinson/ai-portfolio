import ParallaxHero from "../components/ParallaxHero";
import FareCalculator from "../components/FareCalculator";
import Reviews from "../components/Reviews";
import Gallery from "../components/Gallery";
import { motion } from "framer-motion";

export default function JibhiCab() {
  return (
    <div className="bg-gray-50">

      {/* HERO */}
      <ParallaxHero
        title="Jibhi Cab Service 🚖"
        subtitle="Banjar to Jibhi Taxi • Safe • Affordable • 24/7"
        image="https://source.unsplash.com/1600x900/?jibhi,himachal"
      />

      {/* SERVICES */}
      <motion.section
        className="max-w-7xl mx-auto px-6 py-20"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-center">
          Jibhi Taxi Routes
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {[
            "Banjar → Jibhi (15 km)",
            "Chandigarh → Jibhi",
            "Delhi → Jibhi"
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white/70 backdrop-blur-lg border p-6 rounded-2xl shadow-lg hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-semibold mb-2">{item}</h3>

              <p className="text-gray-600 mb-4">
                Comfortable ride with local driver
              </p>

              <a
                href="https://wa.me/91XXXXXXXXXX"
                className="text-black font-medium"
              >
                Book →
              </a>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* TRUST */}
      <motion.section
        className="max-w-7xl mx-auto px-6 py-10 text-center"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold">
          Why Our Jibhi Taxi Service?
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
          {[
            "Local Drivers",
            "On-time Pickup",
            "Clean Vehicles",
            "Affordable Pricing"
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow"
            >
              {item}
            </div>
          ))}
        </div>
      </motion.section>

      {/* CALCULATOR */}
      <section id="calculator" className="py-20">
        <FareCalculator />
      </section>

      {/* REVIEWS */}
      <Reviews />

      {/* GALLERY */}
      <Gallery />

      {/* SEO CONTENT */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-bold mb-4">
          Best Cab Service for Jibhi Himachal Pradesh
        </h2>

        <p className="mb-4 text-gray-700">
          Jibhi is one of the most beautiful offbeat destinations in Himachal Pradesh.
          Our taxi service provides easy and comfortable travel from Banjar,
          Chandigarh, and Delhi to Jibhi.
        </p>

        <p className="mb-4 text-gray-700">
          Whether you are visiting for waterfalls, riverside stays, or peaceful nature,
          our cab service ensures a safe and enjoyable journey.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          Distance & Travel Info
        </h3>

        <ul className="list-disc ml-6 text-gray-700">
          <li>Banjar to Jibhi: 15 km (30–40 mins)</li>
          <li>Chandigarh to Jibhi: ~250 km</li>
          <li>Delhi to Jibhi: ~500 km</li>
        </ul>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          Taxi Fare for Jibhi
        </h3>

        <p className="text-gray-700">
          Taxi fares start from <strong>₹12/km</strong> depending on route,
          vehicle type, and season.
        </p>

        {/* INTERNAL LINKS */}
        <div className="mt-6 space-y-2">
          <a href="/taxi-in-banjar-himachal" className="block text-blue-500 underline">
            ← Banjar Taxi Service
          </a>

          <a href="/tirthan-valley-taxi" className="block text-blue-500 underline">
            Tirthan Valley Taxi →
          </a>
        </div>
      </section>

    </div>
  );
}