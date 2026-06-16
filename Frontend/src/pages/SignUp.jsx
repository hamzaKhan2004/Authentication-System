/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiUser, FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import { useAuth } from "../hook/useAuth";
import { useToast } from "../hook/useToast";
import Input from "../componenets/Input";
import Button from "../componenets/Button";
import Card from "../componenets/Card";
import Loader from "../componenets/Loader";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loading, handleSignUp } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await handleSignUp({ username, email, password });
    if (success) {
      showToast("User Registered Successfully", "success");
      navigate("/profile");
    } else {
      showToast("Username or Email already Exists", "error");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-4 py-12">
      <div className="orb-1 pointer-events-none absolute top-10 -left-20 w-72 h-72 rounded-full bg-gradient-to-br from-indigo-500/40 to-fuchsia-500/30 blur-3xl" />
      <div className="orb-2 pointer-events-none absolute bottom-0 -right-20 w-80 h-80 rounded-full bg-gradient-to-br from-cyan-400/30 to-purple-500/30 blur-3xl" />

      <Card title="Create account" subtitle="Start your journey in seconds.">
        <form onSubmit={handleSubmit} className="space-y-2">
          <div data-stagger>
            <Input
              icon={FiUser}
              type="text"
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div data-stagger>
            <Input
              icon={FiMail}
              type="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div data-stagger>
            <Input
              icon={FiLock}
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div data-stagger className="pt-2">
            <Button type="submit" icon={FiArrowRight}>
              Create account
            </Button>
          </div>
        </form>
        <p
          data-stagger
          className="text-sm text-center text-[var(--muted)] pt-4"
        >
          Already have an account?{" "}
          <Link to="/signin" className="text-indigo-500 hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default SignUp;
