import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-lg shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-xl font-bold">
          Banjar Taxi
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-6 items-center">
          <a href="/" className="hover:text-gray-600">Home</a>
          <a href="/jibhi-cab-service" className="hover:text-gray-600">Jibhi</a>
          <a href="/tirthan-valley-taxi" className="hover:text-gray-600">Tirthan</a>
          <a href="/chandigarh-to-jibhi-taxi" className="hover:text-gray-600">Chandigarh</a>

          <a
            href="https://wa.me/91XXXXXXXXXX"
            className="bg-black text-white px-5 py-2 rounded-full hover:scale-105 transition"
          >
            Book Now
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white px-6 pb-6 space-y-4">
          <a href="/" className="block">Home</a>
          <a href="/jibhi-cab-service" className="block">Jibhi</a>
          <a href="/tirthan-valley-taxi" className="block">Tirthan</a>
          <a href="/chandigarh-to-jibhi-taxi" className="block">Chandigarh</a>

          <a
            href="https://wa.me/91XXXXXXXXXX"
            className="block bg-black text-white text-center py-2 rounded-full"
          >
            Book Now
          </a>
        </div>
      )}
    </div>
  );
}