/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useAuth } from "../hook/useAuth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loading, handleSignIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await handleSignIn({ email, password });
    if (success) {
      navigate("/profile");
    }
  };
  if (loading) {
    return <h1>Loading...</h1>;
  }
  return (
    <div>
      <h1>Sign In Form</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email"
        />
        <input
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
        />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default Login;
