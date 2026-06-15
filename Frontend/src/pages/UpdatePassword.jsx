/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useProfile } from "../hook/useProfile";
import { useNavigate } from "react-router-dom";

const UpdatePassword = () => {
  const { loading, handlePasswordUpdate } = useProfile();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault;
    const success = await handlePasswordUpdate({
      currentPassword,
      newPassword,
    });
    if (success) {
      navigate("/signin");
    }
    if (loading) {
      return <h1>Loading...</h1>;
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <span>
          Current Password :{" "}
          <input
            type="password"
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter Current Password"
          />
        </span>
        <span>
          New Password :{" "}
          <input
            type="password"
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter New Password"
          />
        </span>
        <button>Update Password</button>
      </form>
    </div>
  );
};

export default UpdatePassword;
