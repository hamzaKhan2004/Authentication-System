import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Button = ({
  children,
  type = "button",
  onClick,
  variant = "primary",
  icon: Icon,
}) => {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      const enter = () =>
        gsap.to(el, { y: -2, scale: 1.02, duration: 0.25, ease: "power2.out" });
      const leave = () =>
        gsap.to(el, { y: 0, scale: 1, duration: 0.3, ease: "power2.out" });
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      return () => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      };
    },
    { scope: ref },
  );

  const styles = {
    primary:
      "bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500 text-white shadow-lg shadow-indigo-500/30",
    ghost:
      "bg-transparent border border-[var(--border)] text-[var(--fg)] hover:bg-white/5",
    danger:
      "bg-transparent border border-red-500/60 text-red-500 hover:bg-red-500/10",
  };

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      className={`btn-shine w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-medium tracking-wide cursor-pointer transition-colors ${styles[variant]}`}
    >
      {Icon && <Icon className="text-lg" />}
      {children}
    </button>
  );
};

export default Button;
