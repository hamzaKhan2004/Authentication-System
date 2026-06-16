/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useAuth } from "../hook/useAuth";
import { useNavigate } from "react-router-dom";
import Input from "../componenets/Input";
import Button from "../componenets/Button";
import Loader from "../componenets/Loader";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loading, handleSignIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) {
      return <Loader />;
    }
    const success = await handleSignIn({ email, password });
    if (success) {
      navigate("/profile");
    }
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="
        w-96 
        p-6 
        shadow-lg 
        rounded-xl 
        space-y-4
        "
      >
        <h1>Sign In Form</h1>
        <Input
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter Email"
        />
        <Input
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter Password"
        />
        <Button type="click">Submit</Button>
      </form>
    </div>
  );
};

export default Login;
