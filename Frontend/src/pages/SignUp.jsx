/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useAuth } from "../hook/useAuth";
import { useNavigate } from "react-router-dom";
import Input from "../componenets/Input";
import Button from "../componenets/Button";
import Loader from "../componenets/Loader";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loading, handleSignUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await handleSignUp({ username, email, password });
    if (success) {
      navigate("/profile");
    }
  };
  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      <form
        className="
          w-96 
          p-6 
          shadow-lg 
          rounded-xl 
          space-y-4
        "
        onSubmit={handleSubmit}
      >
        <h1>Sign Up Form</h1>
        <Input
          type={"text"}
          onChange={(e) => setUsername(e.target.value)}
          placeholder={"Enter Username"}
        />
        <Input
          type={"email"}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={"Enter Email"}
        />
        <Input
          type={"password"}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={"Enter Password"}
        />
        <Button type="click">Submit</Button>
      </form>
    </div>
  );
};

export default SignUp;
