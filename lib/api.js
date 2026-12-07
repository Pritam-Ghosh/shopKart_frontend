import axios from "axios"

export const ENDPOINT = {
    login: "/auth/login",
    signup: "/auth/signup",
    profile: "/auth/profile",
    forgetPassword: "/auth/forgetPassword",
    resetPassword: "/auth/resetPassword",
    logout: "/auth/logout"

}



export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true
})
