import { useState } from "react";

export default function FareCalculator() {
  const [distance, setDistance] = useState("");
  const [price, setPrice] = useState(null);

  const ratePerKm = 12; // ₹ per km

  const calculateFare = () => {
    if (!distance) return;
    const total = distance * ratePerKm;
    setPrice(total);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg mt-10 max-w-md mx-auto">

      <h2 className="text-2xl font-bold mb-4 text-center">
        🚖 Fare Calculator
      </h2>

      <input
        type="number"
        placeholder="Enter distance (km)"
        value={distance}
        onChange={(e) => setDistance(e.target.value)}
        className="w-full border p-3 rounded mb-4"
      />
      <select
        onChange={(e) => setDistance(e.target.value)}
        className="w-full border p-3 rounded mb-4"
      >
        <option value="">Select route</option>
        <option value="10">Banjar → Jibhi</option>
        <option value="15">Banjar → Tirthan</option>
      </select>

      <button
        onClick={calculateFare}
        className="w-full bg-black text-white py-3 rounded"
      >
        Calculate Fare
      </button>

      {price && (
        <div className="mt-4 text-center">
          <p className="text-lg">
            Estimated Fare:
          </p>
          <p className="text-3xl font-bold">
            ₹{price}
          </p>

          <a
            href={`https://wa.me/91XXXXXXXXXX?text=Hi, I want to book taxi. Distance is ${distance} km, fare shown ₹${price}`}
            className="block mt-4 bg-green-500 text-white py-2 rounded"
          >
            Book on WhatsApp
          </a>
        </div>
      )}

    </div>
  );
}