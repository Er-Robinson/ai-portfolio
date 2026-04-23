import { motion } from "framer-motion";

const reviews = [
  {
    name: "Rahul Sharma",
    text: "Very smooth ride from Banjar to Jibhi. Driver was professional and friendly.",
    rating: 5,
  },
  {
    name: "Priya Verma",
    text: "Booked Chandigarh to Jibhi taxi. Clean car and on-time service. Highly recommended!",
    rating: 5,
  },
  {
    name: "Amit Singh",
    text: "Best taxi service in Tirthan Valley. Affordable and safe journey.",
    rating: 4,
  },
];

export default function Reviews() {
  return (
    <div className="py-20 max-w-6xl mx-auto px-6">

      <h2 className="text-3xl font-bold text-center mb-10">
        ⭐ What Our Customers Say
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {reviews.map((r, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition"
          >
            {/* Stars */}
            <div className="mb-3 text-yellow-500">
              {"★".repeat(r.rating)}
              {"☆".repeat(5 - r.rating)}
            </div>

            {/* Text */}
            <p className="text-gray-700 mb-4">
              {r.text}
            </p>

            {/* Name */}
            <h4 className="font-semibold">
              {r.name}
            </h4>
          </motion.div>
        ))}

      </div>

    </div>
  );
}