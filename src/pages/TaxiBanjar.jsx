import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import Reviews from "../components/Reviews";
import Gallery from "../components/Gallery";

export default function TaxiBanjar() {
  return (
    <div className="bg-black text-white">

      {/* HERO */}
      <Hero />

      {/* STORY SECTION */}
      <section className="py-32 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold">
          Travel in Himachal should feel effortless.
        </h2>

        <p className="text-gray-400 mt-6">
          We redesigned taxi travel in Banjar Valley for comfort, safety and experience.
        </p>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-6 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <ServiceCard title="Local Drivers" desc="Experts in mountain roads" />
        <ServiceCard title="Safe Travel" desc="Verified vehicles & drivers" />
        <ServiceCard title="24/7 Booking" desc="Instant WhatsApp support" />
      </section>

      {/* REVIEWS */}
      <section className="bg-white text-black py-20">
        <Reviews />
      </section>

      {/* GALLERY */}
      <section className="py-20">
        <Gallery />
      </section>

      {/* FINAL CTA */}
      <section className="py-32 text-center">
        <h2 className="text-5xl font-bold">
          Ready to explore Himachal?
        </h2>

        <a
          href="https://wa.me/91XXXXXXXXXX"
          className="inline-block mt-10 bg-green-500 px-10 py-4 rounded-full text-white text-lg hover:scale-110 transition"
        >
          Book Now
        </a>
      </section>

    </div>
  );
}