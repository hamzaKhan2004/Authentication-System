/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useAuth } from "../hook/useAuth";
import { useProfile } from "../hook/useProfile";
import { useNavigate } from "react-router-dom";

const UpdateProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { handleProfileUpdate, loading } = useProfile();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault;
    const success = await handleProfileUpdate({ username, email });
    if (success) {
      navigate("/profile");
    }
    if (loading) {
      return <h1>Loading...</h1>;
    }
  };
  return (
    <div className="p-5">
      <h3>Current Username : {user.username}</h3>
      <h3>Current Email : {user.email}</h3>
      <form onSubmit={handleSubmit}>
        <input
          onChange={(e) => setUsername(e.target.value)}
          type="text"
          placeholder="Enter New Username"
        />
        <input
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="Enter New Email"
        />
        <button>Change</button>
      </form>
    </div>
  );
};

export default UpdateProfile;
