import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollEngine({ sections }) {
  useEffect(() => {
    const ctx = gsap.context(() => {

      sections.forEach((section, i) => {
        gsap.fromTo(
          `.panel-${i}`,
          {
            opacity: 0,
            y: 100,
            scale: 0.95,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            scrollTrigger: {
              trigger: `.panel-${i}`,
              start: "top 80%",
              end: "top 40%",
              scrub: 1,
            },
          }
        );
      });

    });

    return () => ctx.revert();
  }, [sections]);

  return null;
}