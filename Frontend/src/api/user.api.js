/* eslint-disable no-useless-catch */
import Axios from "./axios";

export const getUserProfile = async () => {
    try {
        const response = await Axios.get("/user/profile");
        return response.data
    } catch (error) {
        throw error;
    }
}

export const updateUserProfile = async ({ username, email, token }) => {
    try {
        const response = await Axios.patch("/user/profile", { username, email }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const updateUserPassword = async ({ currentPassword, newPassword, token }) => {
    try {
        const response = await Axios.patch("/user/password", { currentPassword, newPassword }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return response.data;
    } catch (error) {
        throw error;
    }
}