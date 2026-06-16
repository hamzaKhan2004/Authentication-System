/* eslint-disable no-unused-vars */
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { getMe, logIn, logOut, refreshToken, signUp } from "../api/auth.api";
import { useToast } from "./useToast"
export const useAuth = () => {

    const { showToast } = useToast();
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
            showToast(
                "Logout Successful",
                "success"
            );
            return true;
        } catch (error) {
            showToast(
                "Something went wrong",
                "error"
            );
            return false;
        } finally {
            setLoading(false)
        }
    }

    return { user, loading, token, handleSignUp, handleSignIn, handleLogOut }
}