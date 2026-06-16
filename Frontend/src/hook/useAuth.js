/* eslint-disable no-unused-vars */
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { getMe, logIn, logOut, refreshToken, signUp } from "../api/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext);

    const { user, setUser, loading, setLoading, token, setToken } = context;

    const handleSignUp = async ({ username, email, password }) => {
        setLoading(true);
        try {
            const data = await signUp({ username, email, password });
            setUser(data.user);
            setToken(data.accessToken);

            return true;
        } catch (error) {
            console.log(error);
            return false;
        } finally {
            setLoading(false);
        }
    }

    const handleSignIn = async ({ email, password }) => {
        setLoading(true);
        try {
            const data = await logIn({ email, password })
            setUser(data.user);
            setToken(data.accessToken);
            return true;
        } catch (error) {
            console.log(error);
            return false;
        } finally {
            setLoading(false);
        }
    }

    const handleLogOut = async () => {
        setLoading(true)
        try {
            await logOut();
            setUser(null);
            setToken(null);
            return true;
        } catch (error) {
            return false;
        } finally {
            setLoading(false)
        }
    }

    return { user, loading, token, handleSignUp, handleSignIn, handleLogOut }
}