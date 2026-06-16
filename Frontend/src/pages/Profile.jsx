import { Link, useNavigate } from "react-router-dom";
import { FiEdit3, FiKey, FiLogOut, FiMail, FiUser } from "react-icons/fi";
import { useAuth } from "../hook/useAuth";
import Card from "../componenets/Card";
import Button from "../componenets/Button";
import Loader from "../componenets/Loader";

const Profile = () => {
  const { user, loading, handleLogOut } = useAuth();
  const navigate = useNavigate();

  if (loading) return <Loader />;

  const onLogout = async () => {
    const success = await handleLogOut();
    if (success) navigate("/signin");
  };

  const initial = user?.username?.[0]?.toUpperCase() ?? "?";

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-4 py-20">
      <div className="orb-1 pointer-events-none absolute top-10 -left-20 w-72 h-72 rounded-full bg-gradient-to-br from-indigo-500/40 to-fuchsia-500/30 blur-3xl" />
      <div className="orb-2 pointer-events-none absolute bottom-0 -right-20 w-80 h-80 rounded-full bg-gradient-to-br from-cyan-400/30 to-purple-500/30 blur-3xl" />

      <Card title="Your profile" subtitle="Manage your account & security.">
        <div data-stagger className="flex items-center gap-4 py-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-indigo-500/30">
            {initial}
          </div>
          <div>
            <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
              <FiUser /> Username
            </div>
            <div className="font-semibold">{user?.username}</div>
          </div>
        </div>

        <div
          data-stagger
          className="flex items-center gap-2 text-sm text-[var(--muted)] pt-2"
        >
          <FiMail /> Email
        </div>
        <div
          data-stagger
          className="font-medium pb-4 border-b border-[var(--border)]"
        >
          {user?.email}
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <div data-stagger>
            <Link to="/profile-update">
              <Button variant="ghost" icon={FiEdit3}>
                Update profile
              </Button>
            </Link>
          </div>
          <div data-stagger>
            <Link to="/password-update">
              <Button variant="ghost" icon={FiKey}>
                Change password
              </Button>
            </Link>
          </div>
          <div data-stagger>
            <Button variant="danger" icon={FiLogOut} onClick={onLogout}>
              Logout
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
