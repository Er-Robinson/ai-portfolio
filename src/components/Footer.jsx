export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

        {/* BRAND */}
        <div>
          <h2 className="text-xl font-bold mb-4">
            Banjar Taxi Service
          </h2>

          <p className="text-gray-400">
            Reliable taxi service in Banjar, Jibhi & Tirthan Valley.
            Available 24/7 for local and outstation travel.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>

          <div className="space-y-2 text-gray-400">
            <a href="/" className="block hover:text-white">Home</a>
            <a href="/jibhi-cab-service" className="block hover:text-white">Jibhi Taxi</a>
            <a href="/tirthan-valley-taxi" className="block hover:text-white">Tirthan Taxi</a>
            <a href="/chandigarh-to-jibhi-taxi" className="block hover:text-white">Chandigarh Taxi</a>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold mb-4">Contact</h3>

          <p className="text-gray-400 mb-2">📍 Banjar, Himachal Pradesh</p>

          <a
            href="https://wa.me/91XXXXXXXXXX"
            className="block text-green-400"
          >
            WhatsApp Booking
          </a>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="text-center text-gray-500 text-sm pb-6">
        © 2026 Banjar Taxi Service. All rights reserved.
      </div>

    </footer>
  );
}