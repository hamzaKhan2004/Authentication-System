/* eslint-disable no-unused-vars */
import React, { useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { FiLock, FiShield, FiArrowLeft, FiCheck } from "react-icons/fi";
import { useProfile } from "../hook/useProfile";
import { useToast } from "../hook/useToast";
import Card from "../componenets/Card";
import Input from "../componenets/Input";
import Button from "../componenets/Button";
import Loader from "../componenets/Loader";

const UpdatePassword = () => {
  const { loading, handlePasswordUpdate } = useProfile();
  const { showToast } = useToast();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const wrapRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".up-badge", { y: -20, opacity: 0, duration: 0.6 })
        .from(".up-title", { y: 30, opacity: 0, duration: 0.7 }, "-=0.3")
        .from(".up-sub", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4");

      gsap.to(".orb-a", {
        y: 25,
        x: -20,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".orb-b", {
        y: -30,
        x: 20,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: wrapRef },
  );

  // Password strength (visual only)
  const strength = (() => {
    let s = 0;
    if (newPassword.length >= 8) s++;
    if (/[A-Z]/.test(newPassword)) s++;
    if (/[0-9]/.test(newPassword)) s++;
    if (/[^A-Za-z0-9]/.test(newPassword)) s++;
    return s; // 0..4
  })();
  const strengthLabel = ["Too weak", "Weak", "Okay", "Strong", "Excellent"][
    strength
  ];
  const strengthColor = [
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-emerald-500",
    "bg-emerald-400",
  ][strength];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    const success = await handlePasswordUpdate({
      currentPassword,
      newPassword,
    });
    if (success) {
      showToast("Password Changed Successfully", "success");
      navigate("/signin");
    } else {
      showToast("Invalid Current Password", "error");
    }
  };

  return (
    <div
      ref={wrapRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-4 py-12"
    >
      <div className="orb-a pointer-events-none absolute top-16 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-fuchsia-500/30 to-indigo-500/30 blur-3xl" />
      <div className="orb-b pointer-events-none absolute -bottom-10 -left-20 w-80 h-80 rounded-full bg-gradient-to-br from-cyan-400/30 to-emerald-400/20 blur-3xl" />

      <Card className="sm:p-10">
        <Link
          to="/profile"
          className="inline-flex items-center gap-2 text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors mb-6"
        >
          <FiArrowLeft /> Back to profile
        </Link>

        <div className="up-badge inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium tracking-wide bg-white/10 border border-white/15 text-[var(--fg-muted)] mb-5">
          <FiShield className="text-emerald-400" />
          Account Security
        </div>

        <h1 className="up-title text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-[var(--fg)] to-[var(--fg-muted)] bg-clip-text text-transparent">
          Update password
        </h1>
        <p className="up-sub mt-2 text-sm text-[var(--fg-muted)]">
          Choose a strong password you don&apos;t use anywhere else.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div data-stagger>
            <label className="block text-xs font-medium text-[var(--fg-muted)] mb-2 uppercase tracking-wider">
              Current password
            </label>
            <Input
              type="password"
              icon={FiLock}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              required
            />
          </div>

          <div data-stagger>
            <label className="block text-xs font-medium text-[var(--fg-muted)] mb-2 uppercase tracking-wider">
              New password
            </label>
            <Input
              type="password"
              icon={FiLock}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Create a new password"
              required
            />

            {/* Strength meter */}
            {newPassword && (
              <div className="mt-3">
                <div className="flex gap-1.5">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                        i < strength ? strengthColor : "bg-white/10"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-[var(--fg-muted)]">
                  Strength:{" "}
                  <span className="text-[var(--fg)] font-medium">
                    {strengthLabel}
                  </span>
                </p>
              </div>
            )}

            <ul className="mt-4 space-y-1.5 text-xs text-[var(--fg-muted)]">
              <Requirement
                ok={newPassword.length >= 8}
                label="At least 8 characters"
              />
              <Requirement
                ok={/[A-Z]/.test(newPassword)}
                label="One uppercase letter"
              />
              <Requirement ok={/[0-9]/.test(newPassword)} label="One number" />
              <Requirement
                ok={/[^A-Za-z0-9]/.test(newPassword)}
                label="One symbol"
              />
            </ul>
          </div>

          <div data-stagger className="pt-2">
            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={loading}
            >
              {loading ? (
                <Loader />
              ) : (
                <span className="inline-flex items-center justify-center gap-2">
                  <FiShield />
                  Update Password
                </span>
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

const Requirement = ({ ok, label }) => (
  <li
    className={`flex items-center gap-2 transition-colors ${
      ok ? "text-emerald-400" : ""
    }`}
  >
    <span
      className={`w-4 h-4 inline-flex items-center justify-center rounded-full border ${
        ok ? "bg-emerald-500/20 border-emerald-400/40" : "border-white/15"
      }`}
    >
      {ok && <FiCheck className="text-[10px]" />}
    </span>
    {label}
  </li>
);

export default UpdatePassword;
