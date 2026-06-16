import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Card = ({ title, subtitle, children, className = "" }) => {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.from(ref.current, {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      });
      gsap.from(ref.current.querySelectorAll("[data-stagger]"), {
        y: 14,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        delay: 0.25,
      });
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className={`glass w-full max-w-md p-8 rounded-3xl ${className}`}
    >
      {title && (
        <div className="mb-6" data-stagger>
          <h1 className="text-3xl font-bold">{title}</h1>
          {subtitle && (
            <p className="text-sm text-[var(--muted)] mt-1">{subtitle}</p>
          )}
        </div>
      )}
      <div className="space-y-3">{children}</div>
    </div>
  );
};

export default Card;
