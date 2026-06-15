/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { getMe, refreshToken } from "../api/auth.api";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      setLoading(true);

      try {
        const refreshData = await refreshToken();

        if (refreshData?.accessToken) {
          setToken(refreshData.accessToken);

          const userData = await getMe(refreshData.accessToken);
          setUser(userData.user);
        }
      } catch (error) {
        setUser(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);
  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, setLoading, token, setToken }}
    >
      {children}
    </AuthContext.Provider>
  );
};
