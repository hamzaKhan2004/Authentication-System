/* eslint-disable no-unused-vars */
import { Link } from "react-router-dom";
import { useAuth } from "../hook/useAuth";
import { useTheme } from "../hook/useTheme";

const Navbar = () => {
  const { user, handleLogOut } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav
      className="
        flex
        justify-between
        items-center
        px-8
        py-4
        shadow-md
      "
    >
      <h1 className="text-xl font-bold">Auth System</h1>

      <div className="flex gap-4 items-center">
        <button
          onClick={toggleTheme}
          className="cursor-pointer border border-black/60 dark:border-white/60 flex items-center justify-center rounded-full p-1"
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        {user ? (
          <>
            <Link to="/profile" className="cursor-pointer">
              Profile
            </Link>

            <button onClick={handleLogOut} className="cursor-pointer">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/signin" className="cursor-pointer">
              Sign In
            </Link>

            <Link to="/signup" className="cursor-pointer">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
