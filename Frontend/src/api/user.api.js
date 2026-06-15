import Axios from "./axios";

export const getUserProfile = async () => {
    try {
        const response = await Axios.get("/user/profile");
        return response.data
    } catch (error) {
        console.log(error);
    }
}

export const updateUserProfile = async ({ username, email }) => {
    try {
        const response = await Axios.patch("/user/profile", { username, email })
        return response.data;
    } catch (error) {
        console.log(error);
    }
}

export const updateUserPassword = async ({ currentPassword, newPassword }) => {
    try {
        const response = await Axios.patch("/user/password", { currentPassword, newPassword })
        return response.data;
    } catch (error) {
        console.log(error);
    }
}