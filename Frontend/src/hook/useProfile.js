/* eslint-disable no-unused-vars */
import { useContext } from "react";
import { updateUserPassword, updateUserProfile } from "../api/user.api";
import { AuthContext } from "../context/AuthContext";

export const useProfile = () => {
    const context = useContext(AuthContext);
    const { loading, setLoading, user, setUser, token, setToken } = context;
    const handleProfileUpdate = async ({ username, email }) => {
        setLoading(true);
        try {
            const data = await updateUserProfile({ username, email, token });
            setUser(data.user);
            return true;

        } catch (error) {
            console.log(error);
            return false;
        } finally {
            setLoading(false);
        }
    }

    const handlePasswordUpdate = async ({ currentPassword, newPassword }) => {
        setLoading(true);
        try {
            const data = await updateUserPassword({ currentPassword, newPassword, token });
            setUser(data.user);
            return true;
        } catch (error) {
            console.log(error);
            return false;
        } finally {
            setLoading(false)
        }
    }

    return { user, loading, token, handleProfileUpdate, handlePasswordUpdate }
}
