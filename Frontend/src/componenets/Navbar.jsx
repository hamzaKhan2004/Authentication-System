/* eslint-disable no-unused-vars */
import { Link } from "react-router-dom";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { HiOutlineSun, HiOutlineMoon } from "react-icons/hi2";
import { FiUser, FiLogOut, FiLogIn, FiUserPlus } from "react-icons/fi";
import { useAuth } from "../hook/useAuth";
import { useTheme } from "../hook/useTheme";

const Navbar = () => {
  const { user, handleLogOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.from(ref.current, {
        y: -30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    },
    { scope: ref },
  );

  return (
    <nav ref={ref} className="sticky top-4 z-50 mx-4 md:mx-8">
      <div className="glass flex justify-between items-center px-6 py-3 rounded-2xl">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500" />
          <span className="font-bold text-lg tracking-tight">
            Auth<span className="text-indigo-500">.</span>
          </span>
        </Link>

        <div className="flex gap-2 items-center">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-[var(--border)] hover:bg-white/10 transition"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <HiOutlineMoon /> : <HiOutlineSun />}
          </button>

          {user ? (
            <>
              <Link
                to="/profile"
                className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-white/10 transition"
              >
                <FiUser /> Profile
              </Link>
              <button
                onClick={handleLogOut}
                className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-red-500/10 text-red-500 transition"
              >
                <FiLogOut /> Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signin"
                className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-white/10 transition"
              >
                <FiLogIn /> Sign In
              </Link>
              <Link
                to="/signup"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--fg)] text-[var(--bg)] hover:opacity-90 transition"
              >
                <FiUserPlus /> Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
