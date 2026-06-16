/* eslint-disable no-useless-catch */

import Axios from "./axios";

export async function signUp({ username, email, password }) {
    try {
        const response = await Axios.post("/auth/sign-up", {
            username, email, password
        });
        return response.data
    } catch (error) {
        throw error;
    }
}

export async function logIn({ email, password }) {
    try {
        const response = await Axios.post("/auth/sign-in", { email, password });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export async function logOut() {
    try {
        const response = await Axios.get("/auth/logout")
        return response.data
    } catch (error) {
        throw error;
    }
}

export async function getMe(token) {
    try {

        const response = await Axios.get("/auth/get-me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return response.data

    } catch (err) {
        console.log(err)
    }
}

export async function refreshToken() {
    try {

        const response = await Axios.get("/auth/refresh-token")

        return response.data

    } catch (err) {
        console.log(err)
    }
}