/* eslint-disable no-unused-vars */
import React, { useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { FiMail, FiLock, FiArrowRight, FiLogIn } from "react-icons/fi";
import { useAuth } from "../hook/useAuth";
import { useToast } from "../hook/useToast";
import Input from "../componenets/Input";
import Button from "../componenets/Button";
import Loader from "../componenets/Loader";
import Card from "../componenets/Card";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loading, handleSignIn } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const wrapRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".login-badge", { y: -20, opacity: 0, duration: 0.6 })
        .from(".login-title", { y: 30, opacity: 0, duration: 0.7 }, "-=0.3")
        .from(".login-sub", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4");
      // .from(
      //   "[data-stagger]",
      //   {
      //     y: 24,
      //     opacity: 0,
      //     duration: 0.6,
      //     stagger: 0.1,
      //   },
      //   "-=0.3",
      // );

      // floating orbs
      gsap.to(".orb-1", {
        y: 30,
        x: 20,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".orb-2", {
        y: -25,
        x: -15,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: wrapRef },
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    const success = await handleSignIn({ email, password });
    if (success) {
      showToast("Logged in successfully", "success");
      navigate("/profile");
    } else {
      showToast("Invalid email or password", "error");
    }
  };

  return (
    <div
      ref={wrapRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-4 py-12"
    >
      {/* Decorative orbs */}
      <div className="orb-1 pointer-events-none absolute top-10 -left-20 w-72 h-72 rounded-full bg-gradient-to-br from-indigo-500/40 to-fuchsia-500/30 blur-3xl" />
      <div className="orb-2 pointer-events-none absolute bottom-0 -right-20 w-80 h-80 rounded-full bg-gradient-to-br from-cyan-400/30 to-purple-500/30 blur-3xl" />
      <Card className="sm:p-10">
        <div className="login-badge inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium tracking-wide bg-white/10 border border-white/15 text-[var(--fg-muted)] mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Secure Sign In
        </div>

        <h1 className="login-title text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-[var(--fg)] to-[var(--fg-muted)] bg-clip-text text-transparent">
          Welcome back
        </h1>
        <p className="login-sub mt-2 text-sm text-[var(--fg-muted)]">
          Sign in to continue your journey.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div data-stagger>
            <Input
              type="email"
              icon={FiMail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div data-stagger>
            <Input
              type="password"
              icon={FiLock}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <div
            data-stagger
            className="flex items-center justify-between text-xs text-[var(--fg-muted)]"
          >
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-indigo-500" />
              Remember me
            </label>
            <Link
              to="/forgot-password"
              className="hover:text-[var(--fg)] transition-colors"
            >
              Forgot password?
            </Link>
          </div>

          <div data-stagger>
            <Button
              type="submit"
              variant="primary"
              className="w-full group"
              disabled={loading}
            >
              {loading ? (
                <Loader />
              ) : (
                <span className="inline-flex items-center justify-center gap-2">
                  <FiLogIn className="text-base" />
                  Sign In
                  <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </span>
              )}
            </Button>
          </div>

          <div data-stagger className="relative my-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] bg-transparent">
                or
              </span>
            </div>
          </div>

          <p
            data-stagger
            className="text-center text-sm text-[var(--fg-muted)]"
          >
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-[var(--fg)] hover:underline underline-offset-4"
            >
              Create one
            </Link>
          </p>
        </form>
      </Card>
    </div>
  );
};

export default Login;
