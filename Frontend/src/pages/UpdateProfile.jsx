/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiUser, FiMail, FiSave } from "react-icons/fi";
import { useAuth } from "../hook/useAuth";
import { useProfile } from "../hook/useProfile";
import { useToast } from "../hook/useToast";
import Loader from "../componenets/Loader";
import Card from "../componenets/Card";
import Input from "../componenets/Input";
import Button from "../componenets/Button";

const UpdateProfile = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { handleProfileUpdate, loading } = useProfile();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  if (loading) return <Loader />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await handleProfileUpdate({ username, email });
    if (success) {
      showToast("Profile Updated Successfully", "success");
      navigate("/profile");
    } else {
      showToast("Username or Email Already Exists", "error");
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-4 py-20">
      <div className="orb-a pointer-events-none absolute top-16 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-fuchsia-500/30 to-indigo-500/30 blur-3xl" />
      <div className="orb-b pointer-events-none absolute -bottom-10 -left-20 w-80 h-80 rounded-full bg-gradient-to-br from-cyan-400/30 to-emerald-400/20 blur-3xl" />
      <Card title="Update profile" subtitle="Change your username or email.">
        <div
          data-stagger
          className="text-sm text-[var(--muted)] space-y-1 pb-2"
        >
          <div>
            Current username:{" "}
            <span className="text-[var(--fg)] font-medium">
              {user?.username}
            </span>
          </div>
          <div>
            Current email:{" "}
            <span className="text-[var(--fg)] font-medium">{user?.email}</span>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-2 pt-2">
          <div data-stagger>
            <Input
              icon={FiUser}
              type="text"
              placeholder="New username"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div data-stagger>
            <Input
              icon={FiMail}
              type="email"
              placeholder="New email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div data-stagger className="pt-2">
            <Button type="submit" icon={FiSave}>
              Save changes
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default UpdateProfile;
