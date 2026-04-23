import ParallaxHero from "../components/ParallaxHero";
import ScrollSection from "../components/ScrollSection";
import Reviews from "../components/Reviews";
import Gallery from "../components/Gallery";
import FareCalculator from "../components/FareCalculator";

export default function TaxiBanjar() {
  return (
    <div className="bg-gradient-to-br from-white to-gray-100">

      {/* HERO (EMOTION) */}
      <ParallaxHero
        title="Travel Across Banjar Like Never Before 🚖"
        subtitle="Safe • Scenic • Local Taxi Experience"
        image="https://source.unsplash.com/1600x900/?himachal,mountains,road"
      />

      {/* STORY 1 */}
      <ScrollSection>
        <h2 className="text-4xl font-bold text-primary">
          Traveling in Himachal is not easy...
        </h2>

        <p className="mt-4 text-gray-600 text-lg leading-relaxed">
          Narrow roads, unpredictable weather, and unknown routes make travel stressful for tourists.
        </p>
      </ScrollSection>

      {/* STORY 2 */}
      <ScrollSection>
        <h2 className="text-4xl font-bold">
          That’s why we built a better taxi experience.
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          {["Local Drivers", "Safe Routes", "24/7 Support"].map((item, i) => (
            <div key={i}
              className="bg-white/60 backdrop-blur-xl p-6 rounded-2xl shadow-lg"
            >
              {item}
            </div>
          ))}

        </div>
      </ScrollSection>

      {/* STORY 3 - SERVICES */}
      <ScrollSection>
        <h2 className="text-4xl font-bold text-center">
          Travel Without Stress
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Book instant taxis from Banjar to Jibhi, Tirthan, Chandigarh.
        </p>
      </ScrollSection>

      {/* CALCULATOR (INTERACTIVE MOMENT) */}
      <ScrollSection>
        <FareCalculator />
      </ScrollSection>

      {/* REVIEWS (SOCIAL PROOF) */}
      <ScrollSection>
        <Reviews />
      </ScrollSection>

      {/* GALLERY (EXPERIENCE) */}
      <ScrollSection>
        <Gallery />
      </ScrollSection>

      {/* FINAL CTA */}
      <ScrollSection>
        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Ready to explore Himachal?
          </h2>

          <a
            href="https://wa.me/91XXXXXXXXXX"
            className="inline-block mt-6 bg-black text-white px-8 py-3 rounded-full hover:scale-105 transition"
          >
            Book Your Taxi Now
          </a>
        </div>
      </ScrollSection>

    </div>
  );
}