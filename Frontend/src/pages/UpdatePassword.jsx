/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useProfile } from "../hook/useProfile";
import { useNavigate } from "react-router-dom";
import Card from "../componenets/Card";
import Input from "../componenets/Input";
import Button from "../componenets/Button";
import Loader from "../componenets/Loader";

const UpdatePassword = () => {
  const { loading, handlePasswordUpdate } = useProfile();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) {
      return <Loader />;
    }
    const success = await handlePasswordUpdate({
      currentPassword,
      newPassword,
    });
    if (success) {
      navigate("/signin");
    }
  };
  return (
    <div className="h-screen w-full p-1">
      <Card className="mt-5">
        <form onSubmit={handleSubmit}>
          <span>
            Current Password :{" "}
            <Input
              type="password"
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter Current Password"
            />
          </span>
          <span>
            New Password :{" "}
            <Input
              type="password"
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter New Password"
            />
          </span>
          <Button type="click">Update Password</Button>
        </form>
      </Card>
    </div>
  );
};

export default UpdatePassword;
