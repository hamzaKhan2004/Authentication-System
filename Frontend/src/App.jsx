import { Route, Routes } from "react-router";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import UpdateProfile from "./pages/UpdateProfile";
import UpdatePassword from "./pages/UpdatePassword";
import ProtectedRoutes from "./routes/ProtectedRoutes";

const App = () => {
  return (
    <div className="bg-zinc-900 text-zinc-200 h-screen w-full">
      <Routes>
        <Route path={"/signup"} element={<SignUp />} />
        <Route path={"/signin"} element={<Login />} />
        <Route
          path={"/profile"}
          element={
            <ProtectedRoutes>
              <Profile />
            </ProtectedRoutes>
          }
          Route
        />
        <Route
          path={"/profile-update"}
          element={
            <ProtectedRoutes>
              <UpdateProfile />
            </ProtectedRoutes>
          }
        />
        <Route
          path={"/password-update"}
          element={
            <ProtectedRoutes>
              <UpdatePassword />
            </ProtectedRoutes>
          }
        />
        <Route />
      </Routes>
    </div>
  );
};

export default App;
