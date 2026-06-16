import { Route, Routes } from "react-router";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import UpdateProfile from "./pages/UpdateProfile";
import UpdatePassword from "./pages/UpdatePassword";
import ProtectedRoutes from "./routes/ProtectedRoutes";
import Layout from "./componenets/Layout";

const App = () => {
  return (
    <Layout>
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
    </Layout>
  );
};

export default App;
