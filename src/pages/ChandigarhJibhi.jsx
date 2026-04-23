import ParallaxHero from "../components/ParallaxHero";
import FareCalculator from "../components/FareCalculator";
import Reviews from "../components/Reviews";
import Gallery from "../components/Gallery";
import { motion } from "framer-motion";

export default function ChandigarhJibhi() {
  return (
    <div className="bg-gray-50">

      {/* HERO */}
      <ParallaxHero
        title="Chandigarh to Jibhi Taxi 🚖"
        subtitle="Direct Cab • Safe Travel • Best Price Guaranteed"
        image="https://source.unsplash.com/1600x900/?mountain,road,himachal"
      />

      {/* QUICK BOOK CTA (HIGH CONVERSION) */}
      <section className="max-w-5xl mx-auto px-6 py-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold">
          Book Chandigarh to Jibhi Taxi Instantly
        </h2>

        <p className="text-gray-600 mt-3">
          Get a direct cab from Chandigarh to Jibhi with experienced drivers.
          Comfortable journey through scenic Himachal roads.
        </p>

        <a
          href="https://wa.me/91XXXXXXXXXX"
          className="inline-block mt-6 bg-black text-white px-8 py-3 rounded-full hover:scale-105 transition"
        >
          Book on WhatsApp
        </a>
      </section>

      {/* ROUTES / PACKAGES */}
      <motion.section
        className="max-w-7xl mx-auto px-6 py-16"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-center">
          Chandigarh to Jibhi Cab Options
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

          {[
            "One Way Taxi",
            "Round Trip Package",
            "Tempo Traveller (Group)"
          ].map((item, i) => (

            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white/70 backdrop-blur-lg border p-6 rounded-2xl shadow-lg hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-semibold mb-2">{item}</h3>

              <p className="text-gray-600 mb-4">
                Comfortable long-distance travel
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

      {/* TRAVEL INFO */}
      <motion.section
        className="max-w-6xl mx-auto px-6 py-12"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl font-bold text-center">
          Travel Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 text-center">

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold">Distance</h3>
            <p className="text-gray-600">~250 km</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold">Time</h3>
            <p className="text-gray-600">7–9 hours</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold">Fare</h3>
            <p className="text-gray-600">Starts ₹12/km</p>
          </div>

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
          Chandigarh to Jibhi Taxi Service
        </h2>

        <p className="mb-4 text-gray-700">
          Looking for a reliable taxi from Chandigarh to Jibhi? We provide
          direct cab services with professional drivers, ensuring a safe
          and comfortable journey through Himachal Pradesh.
        </p>

        <p className="mb-4 text-gray-700">
          This route is popular among tourists traveling to Jibhi,
          Tirthan Valley, and Banjar. Our taxi service is available
          24/7 with flexible pickup options.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          Why Book Our Taxi?
        </h3>

        <ul className="list-disc ml-6 text-gray-700">
          <li>Experienced hill drivers</li>
          <li>Clean and comfortable cars</li>
          <li>Affordable pricing</li>
          <li>Instant WhatsApp booking</li>
        </ul>

        {/* INTERNAL LINKS (SEO BOOST) */}
        <div className="mt-6 space-y-2">
          <a href="/taxi-in-banjar-himachal" className="block text-blue-500 underline">
            Banjar Taxi Service
          </a>

          <a href="/jibhi-cab-service" className="block text-blue-500 underline">
            Jibhi Cab Service
          </a>

          <a href="/tirthan-valley-taxi" className="block text-blue-500 underline">
            Tirthan Valley Taxi
          </a>
        </div>

      </section>

    </div>
  );
}