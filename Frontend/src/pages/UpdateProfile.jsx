/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useAuth } from "../hook/useAuth";
import { useProfile } from "../hook/useProfile";
import { useNavigate } from "react-router-dom";
import Loader from "../componenets/Loader";
import Card from "../componenets/Card";
import Input from "../componenets/Input";
import Button from "../componenets/Button";

const UpdateProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { handleProfileUpdate, loading } = useProfile();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) {
      return <Loader />;
    }
    const success = await handleProfileUpdate({ username, email });
    if (success) {
      navigate("/profile");
    }
  };
  return (
    <div className="h-screen w-full p-1">
      <Card className="update-profile m-5">
        <h3>Current Username : {user.username}</h3>
        <h3>Current Email : {user.email}</h3>
        <form onSubmit={handleSubmit}>
          <Input
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            placeholder="Enter New Username"
          />
          <Input
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Enter New Email"
          />
          <Button type="click">Change</Button>
        </form>
      </Card>
    </div>
  );
};

export default UpdateProfile;
