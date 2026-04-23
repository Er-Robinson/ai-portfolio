import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxScene() {
  useEffect(() => {
    gsap.to(".layer-back", {
      y: 200,
      scrollTrigger: {
        scrub: true,
      },
    });

    gsap.to(".layer-mid", {
      y: 120,
      scrollTrigger: {
        scrub: true,
      },
    });

    gsap.to(".layer-front", {
      y: 50,
      scrollTrigger: {
        scrub: true,
      },
    });
  }, []);

  return (
    <div className="relative h-screen overflow-hidden">

      <img
        className="layer-back absolute inset-0 w-full h-full object-cover scale-110"
        src="https://source.unsplash.com/1600x900/?mountains,sky"
      />

      <img
        className="layer-mid absolute inset-0 w-full h-full object-cover opacity-80"
        src="https://source.unsplash.com/1600x900/?forest,hills"
      />

      <img
        className="layer-front absolute inset-0 w-full h-full object-cover opacity-60"
        src="https://source.unsplash.com/1600x900/?road,himalaya"
      />

    </div>
  );
}