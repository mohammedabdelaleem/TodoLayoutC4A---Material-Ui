import { useEffect, useRef } from "react";
import { Link } from "react-router";
import "./LostAtSea.scss";

type Props = {
  code: string;                 // "404", "403", "500"...
  title: string;                // "You're lost" / "Access denied"
  message?: string;             // small subtitle
  islandText?: string;          // hint near the island
  islandLink?: string;          // where clicking the island goes
};

export default function LostAtSea({
  code,
  title,
  message = "Click on the island to return",
  islandLink = "/",
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = () => window.innerWidth < 768;

    const handleMove = (e: MouseEvent) => {
      if (isMobile()) return;

      const rect = container.getBoundingClientRect();
      const halfWidth = rect.width / 2;
      const halfHeight = rect.height / 2;

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const newX = (x - halfWidth) / 30;
      const newY = (y - halfHeight) / 30;

      const waves = container.querySelectorAll<HTMLElement>('[class*="wave"]');
      waves.forEach((wave, index) => {
        wave.style.transition = "";
        wave.style.transform = `translate3d(${index * newX}px, ${index * newY}px, 0px)`;
      });
    };

    const handleLeave = () => {
      const waves = container.querySelectorAll<HTMLElement>('[class*="wave"]');
      waves.forEach((wave) => {
        wave.style.transform = "translate(0px, 0px)";
        wave.style.transition = "all .7s";
      });

      window.setTimeout(() => {
        waves.forEach((wave) => {
          wave.style.transition = "";
        });
      }, 700);
    };

    container.addEventListener("mousemove", handleMove);
    container.addEventListener("mouseleave", handleLeave);

    return () => {
      container.removeEventListener("mousemove", handleMove);
      container.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div className="not-found parallax" ref={containerRef}>
      <div className="sky-bg" />
      <div className="wave-7" />
      <div className="wave-6" />

      <Link className="wave-island" to={islandLink}>
        <img
          src="https://res.cloudinary.com/andrewhani/image/upload/v1524501929/404/island.svg"
          alt="Return home"
        />
      </Link>

      <div className="wave-5" />

      {/* Split code into animated spans: "403" → "4","0","3" */}
      <div className="wave-lost wrp">
        {code.split("").map((char, i) => (
          <span key={i}>{char}</span>
        ))}
      </div>

      <div className="wave-4" />

      <div className="wave-boat">
        <img
          className="boat"
          src="https://res.cloudinary.com/andrewhani/image/upload/v1524501894/404/boat.svg"
          alt="Boat"
        />
      </div>

      <div className="wave-3" />
      <div className="wave-2" />
      <div className="wave-1" />

      <div className="wave-message">
        <p>{title}</p>
        <p>{message}</p>
      </div>
    </div>
  );
}