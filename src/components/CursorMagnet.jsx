import { useEffect } from "react";

export default function CursorMagnet() {
  useEffect(() => {
    const move = (e) => {
      const btns = document.querySelectorAll(".magnetic");

      btns.forEach((btn) => {
        const rect = btn.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return null;
}